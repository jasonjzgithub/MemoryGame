// Utility functions for the Memory Grid game

/**
 * Select N unique random indices from 0 to total-1
 */
export function selectRandomCells(total: number, count: number): Set<number> {
    if (count > total) {
        throw new Error('Cannot select more cells than available');
    }

    const selected = new Set<number>();
    while (selected.size < count) {
        const randomIndex = Math.floor(Math.random() * total);
        selected.add(randomIndex);
    }

    return selected;
}

/**
 * Calculate how many guesses match the targets
 */
export function calculateScore(targets: Set<number>, guesses: Set<number>): number {
    let correct = 0;
    guesses.forEach(guess => {
        if (targets.has(guess)) {
            correct++;
        }
    });
    return correct;
}

/**
 * Convert row/col to linear index
 */
export function getCellIndex(row: number, col: number, cols: number): number {
    return row * cols + col;
}

/**
 * Convert linear index to row/col
 */
export function getRowCol(index: number, cols: number): { row: number; col: number } {
    return {
        row: Math.floor(index / cols),
        col: index % cols,
    };
}
