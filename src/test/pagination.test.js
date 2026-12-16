import { describe, it, expect } from 'vitest';
import { getLayoutGrid, getPageCount, paginateImages } from '../utils/pagination';

describe('Pagination Utilities', () => {
    it('calculates correct page counts for all layouts', () => {
        expect(getPageCount(5, 1)).toBe(5);
        expect(getPageCount(5, 2)).toBe(3);
        expect(getPageCount(10, 4)).toBe(3);
        expect(getPageCount(7, 6)).toBe(2);
        expect(getPageCount(0, 4)).toBe(0);
    });

    it('splits image arrays into pages accurately', () => {
        const imgs = ['a', 'b', 'c', 'd', 'e'];
        expect(paginateImages(imgs, 2)).toEqual([['a', 'b'], ['c', 'd'], ['e']]);
        expect(paginateImages([], 2)).toEqual([]);
    });

    it('returns expected grid dimensions per layout', () => {
        expect(getLayoutGrid(1)).toEqual({ cols: 1, rows: 1 });
        expect(getLayoutGrid(2)).toEqual({ cols: 1, rows: 2 });
        expect(getLayoutGrid(4)).toEqual({ cols: 2, rows: 2 });
        expect(getLayoutGrid(6)).toEqual({ cols: 2, rows: 3 });
    });
});
