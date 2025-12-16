import { describe, it, expect } from 'vitest';

// Logic to be tested (same as in PreviewRenderer but extracted for pure logic testing)
function paginate(totalImages, layout) {
    const pages = Math.ceil(totalImages / layout);
    return pages;
}

describe('Pagination Logic', () => {
    it('calculates correct pages for Layout 1', () => {
        expect(paginate(5, 1)).toBe(5);
    });

    it('calculates correct pages for Layout 2', () => {
        expect(paginate(5, 2)).toBe(3); // 2+2+1
    });

    it('calculates correct pages for Layout 4', () => {
        expect(paginate(10, 4)).toBe(3); // 4+4+2
    });

    it('calculates correct pages for Layout 6', () => {
        expect(paginate(7, 6)).toBe(2); // 6+1
    });

    it('handles zero images', () => {
        expect(paginate(0, 4)).toBe(0);
    });
});
