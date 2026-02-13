import { gameReducer, initialState } from '../gameReducer';

describe('gameReducer', () => {
    describe('START_GAME', () => {
        it('should initialize game with 3 random targets', () => {
            const state = gameReducer(initialState, { type: 'START_GAME' });

            expect(state.phase).toBe('show');
            expect(state.targets.size).toBe(3);
            expect(state.guesses.size).toBe(0);
            expect(state.showMillisRemaining).toBe(5000);
        });

        it('should use settings for grid size', () => {
            const customState = {
                ...initialState,
                settings: { ...initialState.settings, rows: 6, cols: 7 },
            };
            const state = gameReducer(customState, { type: 'START_GAME' });

            expect(state.rows).toBe(6);
            expect(state.cols).toBe(7);
        });
    });

    describe('TICK', () => {
        it('should decrement timer by 100ms', () => {
            const state = {
                ...initialState,
                phase: 'show' as const,
                showMillisRemaining: 2000,
            };
            const newState = gameReducer(state, { type: 'TICK' });

            expect(newState.showMillisRemaining).toBe(1900);
        });

        it('should transition to hide when timer reaches 0', () => {
            const state = {
                ...initialState,
                phase: 'show' as const,
                showMillisRemaining: 100,
            };
            const newState = gameReducer(state, { type: 'TICK' });

            expect(newState.showMillisRemaining).toBe(0);
            expect(newState.phase).toBe('hide');
        });

        it('should not go below 0', () => {
            const state = {
                ...initialState,
                phase: 'show' as const,
                showMillisRemaining: 50,
            };
            const newState = gameReducer(state, { type: 'TICK' });

            expect(newState.showMillisRemaining).toBe(0);
        });
    });

    describe('TOGGLE_GUESS', () => {
        it('should add a guess when less than 3', () => {
            const state = {
                ...initialState,
                phase: 'guess' as const,
                guesses: new Set([0, 1]),
            };
            const newState = gameReducer(state, { type: 'TOGGLE_GUESS', index: 5 });

            expect(newState.guesses.has(5)).toBe(true);
            expect(newState.guesses.size).toBe(3);
        });

        it('should remove a guess when toggling existing', () => {
            const state = {
                ...initialState,
                phase: 'guess' as const,
                guesses: new Set([0, 1, 5]),
            };
            const newState = gameReducer(state, { type: 'TOGGLE_GUESS', index: 1 });

            expect(newState.guesses.has(1)).toBe(false);
            expect(newState.guesses.size).toBe(2);
        });

        it('should not add more than 3 guesses', () => {
            const state = {
                ...initialState,
                phase: 'guess' as const,
                guesses: new Set([0, 1, 2]),
            };
            const newState = gameReducer(state, { type: 'TOGGLE_GUESS', index: 5 });

            expect(newState.guesses.size).toBe(3);
            expect(newState.guesses.has(5)).toBe(false);
        });

        it('should only work in guess phase', () => {
            const state = {
                ...initialState,
                phase: 'show' as const,
                guesses: new Set(),
            };
            const newState = gameReducer(state, { type: 'TOGGLE_GUESS', index: 1 });

            expect(newState.guesses.size).toBe(0);
        });
    });

    describe('SHOW_RESULT', () => {
        it('should calculate correct score', () => {
            const state = {
                ...initialState,
                targets: new Set([0, 1, 2]),
                guesses: new Set([1, 2, 5]),
                stats: { rounds: 0, correctTotal: 0 },
            };
            const newState = gameReducer(state, { type: 'SHOW_RESULT' });

            expect(newState.phase).toBe('result');
            expect(newState.roundScore.correct).toBe(2);
            expect(newState.roundScore.total).toBe(3);
        });

        it('should update session stats', () => {
            const state = {
                ...initialState,
                targets: new Set([0, 1, 2]),
                guesses: new Set([0, 1, 2]),
                stats: { rounds: 2, correctTotal: 4 },
            };
            const newState = gameReducer(state, { type: 'SHOW_RESULT' });

            expect(newState.stats.rounds).toBe(3);
            expect(newState.stats.correctTotal).toBe(7);
        });
    });

    describe('UPDATE_SETTINGS', () => {
        it('should update settings partially', () => {
            const newState = gameReducer(initialState, {
                type: 'UPDATE_SETTINGS',
                settings: { rows: 8 },
            });

            expect(newState.settings.rows).toBe(8);
            expect(newState.settings.cols).toBe(initialState.settings.cols);
        });
    });
});
