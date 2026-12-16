import { describe, it, expect } from 'vitest';
import {
    buildPdfFilename,
    calculateContainRect,
    generatePdfDocument,
} from '../utils/pdfGenerator';

const TINY_PNG =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

describe('PDF Generator Engine', () => {
    it('maintains aspect ratio and centers image within bounding box', () => {
        // Wide image (200x100) inside square box (100x100)
        const wide = calculateContainRect(200, 100, 10, 20, 100, 100);
        expect(wide).toEqual({ x: 10, y: 45, width: 100, height: 50 });

        // Tall image (100x200) inside square box (100x100)
        const tall = calculateContainRect(100, 200, 10, 20, 100, 100);
        expect(tall).toEqual({ x: 35, y: 20, width: 50, height: 100 });
    });

    it('builds deterministic PDF filenames with FolioCraft prefix', () => {
        const name = buildPdfFilename(new Date(2026, 0, 5, 9, 8, 7));
        expect(name).toBe('FolioCraft-20260105-090807.pdf');
    });

    it('generates multi-page A4 PDF documents via jsPDF', async () => {
        const mockNormalizer = async () => ({
            dataUrl: TINY_PNG,
            format: 'PNG',
            width: 100,
            height: 100,
        });

        const { doc, pageCount, filename } = await generatePdfDocument(
            [TINY_PNG, TINY_PNG, TINY_PNG, TINY_PNG, TINY_PNG],
            2,
            { pageLabel: 'Sayfa', imageNormalizer: mockNormalizer }
        );

        expect(pageCount).toBe(3);
        expect(doc.getNumberOfPages()).toBe(3);
        expect(filename).toMatch(/^FolioCraft-.*\.pdf$/);
    });

    it('throws when no images are provided', async () => {
        await expect(generatePdfDocument([], 2)).rejects.toThrow();
    });
});
