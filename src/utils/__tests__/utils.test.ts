import { selectRandomCells, calculateScore, getCellIndex, getRowCol } from '../utils';

describe('selectRandomCells', () => {
    it('should return exactly N unique cells', () => {
        const result = selectRandomCells(20, 3);
        expect(result.size).toBe(3);
    });

    it('should return indices within bounds', () => {
        const total = 20;
        const result = selectRandomCells(total, 3);

        result.forEach(index => {
            expect(index).toBeGreaterThanOrEqual(0);
            expect(index).toBeLessThan(total);
        });
    });

    it('should handle edge case of selecting all cells', () => {
        const result = selectRandomCells(3, 3);
        expect(result.size).toBe(3);
        expect(Array.from(result).sort()).toEqual([0, 1, 2]);
    });

    it('should throw error when count > total', () => {
        expect(() => selectRandomCells(5, 10)).toThrow();
    });
});

describe('calculateScore', () => {
    it('should return 0 when no guesses match', () => {
        const targets = new Set([0, 1, 2]);
        const guesses = new Set([3, 4, 5]);
        expect(calculateScore(targets, guesses)).toBe(0);
    });

    it('should return 1 when one guess matches', () => {
        const targets = new Set([0, 1, 2]);
        const guesses = new Set([1, 4, 5]);
        expect(calculateScore(targets, guesses)).toBe(1);
    });

    it('should return 2 when two guesses match', () => {
        const targets = new Set([0, 1, 2]);
        const guesses = new Set([0, 1, 5]);
        expect(calculateScore(targets, guesses)).toBe(2);
    });

    it('should return 3 when all guesses match', () => {
        const targets = new Set([0, 1, 2]);
        const guesses = new Set([0, 1, 2]);
        expect(calculateScore(targets, guesses)).toBe(3);
    });
});

describe('getCellIndex', () => {
    it('should convert row/col to linear index correctly', () => {
        expect(getCellIndex(0, 0, 5)).toBe(0);
        expect(getCellIndex(0, 4, 5)).toBe(4);
        expect(getCellIndex(1, 0, 5)).toBe(5);
        expect(getCellIndex(2, 3, 5)).toBe(13);
    });
});

describe('getRowCol', () => {
    it('should convert linear index to row/col correctly', () => {
        expect(getRowCol(0, 5)).toEqual({ row: 0, col: 0 });
        expect(getRowCol(4, 5)).toEqual({ row: 0, col: 4 });
        expect(getRowCol(5, 5)).toEqual({ row: 1, col: 0 });
        expect(getRowCol(13, 5)).toEqual({ row: 2, col: 3 });
    });
});
