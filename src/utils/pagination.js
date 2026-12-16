export const VALID_LAYOUTS = [1, 2, 4, 6];

export function getPageCount(totalImages, layout) {
    if (!totalImages || totalImages <= 0 || !layout || layout <= 0) {
        return 0;
    }
    return Math.ceil(totalImages / layout);
}

export function paginateImages(images, layout) {
    if (!Array.isArray(images) || images.length === 0 || !layout || layout <= 0) {
        return [];
    }

    const pages = [];
    for (let i = 0; i < images.length; i += layout) {
        pages.push(images.slice(i, i + layout));
    }
    return pages;
}

export function getLayoutGrid(layout) {
    switch (layout) {
        case 1:
            return { cols: 1, rows: 1 };
        case 2:
            return { cols: 1, rows: 2 };
        case 4:
            return { cols: 2, rows: 2 };
        case 6:
            return { cols: 2, rows: 3 };
        default:
            return { cols: 1, rows: 2 };
    }
}
