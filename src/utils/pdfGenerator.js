import { jsPDF } from 'jspdf';
import { getLayoutGrid, paginateImages } from './pagination';

const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;
const PAGE_MARGIN_MM = 10;
const FOOTER_RESERVE_MM = 6;
const CELL_GAP_MM = 4;
const MAX_CANVAS_EDGE_PX = 2000;

export function calculateContainRect(imgWidth, imgHeight, boxX, boxY, boxWidth, boxHeight) {
    if (!imgWidth || !imgHeight || !boxWidth || !boxHeight) {
        return { x: boxX, y: boxY, width: boxWidth, height: boxHeight };
    }

    const imgRatio = imgWidth / imgHeight;
    const boxRatio = boxWidth / boxHeight;

    let width = boxWidth;
    let height = boxHeight;

    if (imgRatio > boxRatio) {
        height = boxWidth / imgRatio;
    } else {
        width = boxHeight * imgRatio;
    }

    return {
        x: boxX + (boxWidth - width) / 2,
        y: boxY + (boxHeight - height) / 2,
        width,
        height,
    };
}

export function buildPdfFilename(date = new Date()) {
    const pad = (n) => String(n).padStart(2, '0');
    const stamp = [
        date.getFullYear(),
        pad(date.getMonth() + 1),
        pad(date.getDate()),
        '-',
        pad(date.getHours()),
        pad(date.getMinutes()),
        pad(date.getSeconds()),
    ].join('');
    return `FolioCraft-${stamp}.pdf`;
}

function loadImageElement(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = (err) => reject(err);
        img.src = src;
    });
}

export async function normalizeImageForPdf(src) {
    const img = await loadImageElement(src);
    const naturalWidth = img.naturalWidth || img.width || 1;
    const naturalHeight = img.naturalHeight || img.height || 1;

    const longestEdge = Math.max(naturalWidth, naturalHeight);
    const scale = longestEdge > MAX_CANVAS_EDGE_PX ? MAX_CANVAS_EDGE_PX / longestEdge : 1;
    const targetWidth = Math.max(1, Math.round(naturalWidth * scale));
    const targetHeight = Math.max(1, Math.round(naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
        const format = src.startsWith('data:image/png') ? 'PNG' : 'JPEG';
        return { dataUrl: src, format, width: naturalWidth, height: naturalHeight };
    }

    // White background prevents transparent PNGs from turning black in JPEG encoding
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, targetWidth, targetHeight);
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    // Release backing store immediately to keep iOS/Android WebView memory usage low
    canvas.width = 0;
    canvas.height = 0;

    return {
        dataUrl,
        format: 'JPEG',
        width: targetWidth,
        height: targetHeight,
    };
}

export async function generatePdfDocument(images, layout, options = {}) {
    const {
        pageLabel = 'Page',
        imageNormalizer = normalizeImageForPdf,
    } = options;

    if (!Array.isArray(images) || images.length === 0) {
        throw new Error('No images provided for PDF generation');
    }

    const pages = paginateImages(images, layout);
    const { cols, rows } = getLayoutGrid(layout);

    const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true,
    });

    const usableWidth = A4_WIDTH_MM - PAGE_MARGIN_MM * 2;
    const usableHeight = A4_HEIGHT_MM - PAGE_MARGIN_MM * 2 - FOOTER_RESERVE_MM;

    const cellWidth = (usableWidth - CELL_GAP_MM * (cols - 1)) / cols;
    const cellHeight = (usableHeight - CELL_GAP_MM * (rows - 1)) / rows;

    for (let pageIndex = 0; pageIndex < pages.length; pageIndex++) {
        if (pageIndex > 0) {
            doc.addPage('a4', 'portrait');
        }

        const pageImages = pages[pageIndex];

        for (let slotIndex = 0; slotIndex < pageImages.length; slotIndex++) {
            const col = slotIndex % cols;
            const row = Math.floor(slotIndex / cols);

            const cellX = PAGE_MARGIN_MM + col * (cellWidth + CELL_GAP_MM);
            const cellY = PAGE_MARGIN_MM + row * (cellHeight + CELL_GAP_MM);

            const prepared = await imageNormalizer(pageImages[slotIndex]);
            const rect = calculateContainRect(
                prepared.width,
                prepared.height,
                cellX,
                cellY,
                cellWidth,
                cellHeight
            );

            doc.addImage(
                prepared.dataUrl,
                prepared.format,
                rect.x,
                rect.y,
                rect.width,
                rect.height,
                undefined,
                'FAST'
            );
        }

        doc.setFontSize(9);
        doc.setTextColor(150, 150, 150);
        doc.text(
            `${pageLabel} ${pageIndex + 1} / ${pages.length}`,
            A4_WIDTH_MM - PAGE_MARGIN_MM,
            A4_HEIGHT_MM - 6,
            { align: 'right' }
        );
    }

    return {
        doc,
        filename: buildPdfFilename(),
        pageCount: pages.length,
    };
}
