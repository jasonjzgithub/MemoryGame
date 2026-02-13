// Type definitions for the Memory Grid game

export type GamePhase = 'show' | 'hide' | 'guess' | 'result';

export interface Settings {
    rows: number;
    cols: number;
    showSeconds: number;
    haptics: boolean;
    sounds: boolean;
    targetCount: number;
}

export interface RoundScore {
    correct: number;
    total: number;
}

export interface SessionStats {
    rounds: number;
    correctTotal: number;
    wins: number;
    losses: number;
}

export interface GameState {
    phase: GamePhase;
    rows: number;
    cols: number;
    targets: Set<number>;
    guesses: Set<number>;
    showMillisRemaining: number;
    roundScore: RoundScore;
    stats: SessionStats;
    settings: Settings;
    showTrophy?: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
    rows: 4,
    cols: 3,
    showSeconds: 3,
    haptics: true,
    sounds: true,
    targetCount: 2,
};
