import { describe, it, expect, vi, beforeEach } from 'vitest';

const mocks = vi.hoisted(() => ({
    isNativePlatform: vi.fn(),
    writeFile: vi.fn(),
    getUri: vi.fn(),
    share: vi.fn(),
    generatePdfDocument: vi.fn(),
    docSave: vi.fn(),
    docOutput: vi.fn(),
}));

vi.mock('@capacitor/core', () => ({
    Capacitor: {
        isNativePlatform: mocks.isNativePlatform,
    },
}));

vi.mock('@capacitor/filesystem', () => ({
    Directory: { Cache: 'CACHE' },
    Filesystem: {
        writeFile: mocks.writeFile,
        getUri: mocks.getUri,
    },
}));

vi.mock('@capacitor/share', () => ({
    Share: {
        share: mocks.share,
    },
}));

vi.mock('../utils/pdfGenerator', () => ({
    generatePdfDocument: mocks.generatePdfDocument,
}));

import { exportImagesAsPdf, sanitizeExportFilename } from '../services/nativeExport';

describe('Native & Web PDF Export Service', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mocks.docOutput.mockReturnValue('data:application/pdf;filename=generated.pdf;base64,JVBERi0xLjQK');
        mocks.generatePdfDocument.mockResolvedValue({
            doc: {
                save: mocks.docSave,
                output: mocks.docOutput,
            },
            filename: 'FolioCraft-20261216-120000.pdf',
            pageCount: 2,
        });
    });

    it('downloads PDF directly via jsPDF in web mode', async () => {
        mocks.isNativePlatform.mockReturnValue(false);

        const result = await exportImagesAsPdf(['img1', 'img2'], 1, { pageLabel: 'Page' });

        expect(mocks.docSave).toHaveBeenCalledWith('FolioCraft-20261216-120000.pdf');
        expect(mocks.writeFile).not.toHaveBeenCalled();
        expect(mocks.share).not.toHaveBeenCalled();
        expect(result).toEqual({
            mode: 'web',
            filename: 'FolioCraft-20261216-120000.pdf',
            pageCount: 2,
            cancelled: false,
        });
    });

    it('writes PDF to Cache and opens native share sheet on mobile', async () => {
        mocks.isNativePlatform.mockReturnValue(true);
        mocks.writeFile.mockResolvedValue({ uri: 'file:///cache/FolioCraft-20261216-120000.pdf' });
        mocks.getUri.mockResolvedValue({ uri: 'file:///cache/FolioCraft-20261216-120000.pdf' });
        mocks.share.mockResolvedValue({});

        const result = await exportImagesAsPdf(['img1', 'img2'], 2, {
            pageLabel: 'Sayfa',
            shareTitle: 'FolioCraft PDF Belgesi',
            shareText: 'FolioCraft ile oluşturuldu',
            shareDialogTitle: 'PDF Kaydet veya Paylaş',
        });

        expect(mocks.writeFile).toHaveBeenCalledWith({
            path: 'exports/FolioCraft-20261216-120000.pdf',
            data: 'JVBERi0xLjQK',
            directory: 'CACHE',
            recursive: true,
        });
        expect(mocks.getUri).toHaveBeenCalledWith({
            path: 'exports/FolioCraft-20261216-120000.pdf',
            directory: 'CACHE',
        });
        expect(mocks.share).toHaveBeenCalledWith({
            title: 'FolioCraft PDF Belgesi',
            text: 'FolioCraft ile oluşturuldu',
            files: ['file:///cache/FolioCraft-20261216-120000.pdf'],
            dialogTitle: 'PDF Kaydet veya Paylaş',
        });
        expect(result).toEqual({
            mode: 'native',
            filename: 'FolioCraft-20261216-120000.pdf',
            pageCount: 2,
            cancelled: false,
        });
    });

    it('handles user cancellation of native share sheet gracefully', async () => {
        mocks.isNativePlatform.mockReturnValue(true);
        mocks.writeFile.mockResolvedValue({});
        mocks.getUri.mockResolvedValue({ uri: 'file:///cache/FolioCraft-20261216-120000.pdf' });
        mocks.share.mockRejectedValue(new Error('Share canceled'));

        const result = await exportImagesAsPdf(['img1'], 1);

        expect(result).toEqual({
            mode: 'native',
            filename: 'FolioCraft-20261216-120000.pdf',
            pageCount: 2,
            cancelled: true,
        });
    });

    it('sanitizes filenames against path traversal and unsafe characters', () => {
        expect(sanitizeExportFilename('../../evil/secret.pdf')).toBe('secret.pdf');
        expect(sanitizeExportFilename('C:\\Windows\\..\\report <1>.pdf')).toBe('report__1_.pdf');
        expect(sanitizeExportFilename('...')).toBe('FolioCraft-document.pdf');
        expect(sanitizeExportFilename('FolioCraft-20261216-120000.pdf')).toBe('FolioCraft-20261216-120000.pdf');
    });
});
