import { GameState, DEFAULT_SETTINGS } from './types';
import { selectRandomCells, calculateScore } from './utils/utils';

// Action types
export type GameAction =
    | { type: 'START_GAME' }
    | { type: 'TICK' }
    | { type: 'PHASE_TRANSITION'; phase: 'hide' | 'guess' }
    | { type: 'TOGGLE_GUESS'; index: number }
    | { type: 'SHOW_RESULT' }
    | { type: 'UPDATE_SETTINGS'; settings: Partial<GameState['settings']> }
    | { type: 'RESET' }
    | { type: 'DISMISS_TROPHY' }
    | { type: 'SET_STATS'; stats: GameState['stats'] };

export const initialState: GameState = {
    phase: 'result',
    rows: DEFAULT_SETTINGS.rows,
    cols: DEFAULT_SETTINGS.cols,
    targets: new Set(),
    guesses: new Set(),
    showMillisRemaining: 0,
    roundScore: { correct: 0, total: DEFAULT_SETTINGS.targetCount },
    stats: { rounds: 0, correctTotal: 0, wins: 0, losses: 0 },
    settings: DEFAULT_SETTINGS,
    showTrophy: false,
};

export function gameReducer(state: GameState, action: GameAction): GameState {
    switch (action.type) {
        case 'START_GAME': {
            const totalCells = state.settings.rows * state.settings.cols;
            const targets = selectRandomCells(totalCells, state.settings.targetCount);

            return {
                ...state,
                phase: 'show',
                rows: state.settings.rows,
                cols: state.settings.cols,
                targets,
                guesses: new Set(),
                showMillisRemaining: state.settings.showSeconds * 1000,
                roundScore: { correct: 0, total: state.settings.targetCount },
            };
        }

        case 'TICK': {
            const remaining = Math.max(0, state.showMillisRemaining - 100);

            // Auto-transition to hide phase when timer reaches 0
            if (remaining === 0 && state.phase === 'show') {
                return {
                    ...state,
                    showMillisRemaining: 0,
                    phase: 'hide',
                };
            }

            return {
                ...state,
                showMillisRemaining: remaining,
            };
        }

        case 'PHASE_TRANSITION': {
            return {
                ...state,
                phase: action.phase,
            };
        }

        case 'TOGGLE_GUESS': {
            if (state.phase !== 'guess') return state;

            const newGuesses = new Set(state.guesses);

            if (newGuesses.has(action.index)) {
                // Remove guess
                newGuesses.delete(action.index);
            } else if (newGuesses.size < state.settings.targetCount) {
                // Add guess (max targetCount)
                newGuesses.add(action.index);
            }

            return {
                ...state,
                guesses: newGuesses,
            };
        }

        case 'SHOW_RESULT': {
            const correct = calculateScore(state.targets, state.guesses);
            const isWin = correct === state.settings.targetCount; // All targets correct
            const newWins = (state.stats.wins || 0) + (isWin ? 1 : 0);
            const newLosses = (state.stats.losses || 0) + (isWin ? 0 : 1);
            const netWins = newWins - newLosses;
            const showTrophy = netWins > 0 && netWins % 10 === 0;

            return {
                ...state,
                phase: 'result',
                roundScore: { correct, total: state.settings.targetCount },
                stats: {
                    rounds: state.stats.rounds + 1,
                    correctTotal: state.stats.correctTotal + correct,
                    wins: newWins,
                    losses: newLosses,
                },
                showTrophy,
            };
        }

        case 'UPDATE_SETTINGS': {
            return {
                ...state,
                settings: {
                    ...state.settings,
                    ...action.settings,
                },
            };
        }

        case 'DISMISS_TROPHY': {
            return {
                ...state,
                showTrophy: false,
            };
        }

        case 'SET_STATS': {
            return {
                ...state,
                stats: action.stats,
            };
        }

        case 'RESET': {
            return {
                ...initialState,
                settings: state.settings,
                stats: state.stats,
            };
        }

        default:
            return state;
    }
}
