import { Capacitor } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

function extractBase64FromDataUri(dataUri) {
    const commaIndex = dataUri.indexOf(',');
    return commaIndex >= 0 ? dataUri.slice(commaIndex + 1) : dataUri;
}

function isShareCancelError(error) {
    const message = String(error?.message || '').toLowerCase();
    return (
        message.includes('cancel') ||
        message.includes('canceled') ||
        message.includes('cancelled') ||
        message.includes('dismiss')
    );
}

export async function exportImagesAsPdf(images, layout, options = {}) {
    const {
        pageLabel = 'Page',
        shareTitle = 'FolioCraft PDF Document',
        shareText = 'Created with FolioCraft',
        shareDialogTitle = 'Save or Share PDF',
    } = options;

    const { generatePdfDocument } = await import('../utils/pdfGenerator');
    const { doc, filename, pageCount } = await generatePdfDocument(images, layout, {
        pageLabel,
    });

    if (Capacitor.isNativePlatform()) {
        const dataUri = doc.output('datauristring');
        const base64Data = extractBase64FromDataUri(dataUri);

        await Filesystem.writeFile({
            path: filename,
            data: base64Data,
            directory: Directory.Cache,
            recursive: true,
        });

        const { uri } = await Filesystem.getUri({
            path: filename,
            directory: Directory.Cache,
        });

        try {
            await Share.share({
                title: shareTitle,
                text: shareText,
                files: [uri],
                dialogTitle: shareDialogTitle,
            });
            return { mode: 'native', filename, pageCount, cancelled: false };
        } catch (error) {
            if (isShareCancelError(error)) {
                return { mode: 'native', filename, pageCount, cancelled: true };
            }
            throw error;
        }
    }

    doc.save(filename);
    return { mode: 'web', filename, pageCount, cancelled: false };
}
