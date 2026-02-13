Role: You are a senior mobile engineer. Create a complete, production‑quality React Native app using Expo + TypeScript that runs on iOS and Android.
App name: memory-grid
Goal: Build a “memory grid” game with 3 phases and an adjustable grid.
Functional Requirements

Grid size (adjustable):

Default: 4 x 5 (rows x columns).
Allow users to set n in [3..10] for both rows and columns (two steppers/sliders).


Game Phases:

Phase 1 (Show): Randomly highlight exactly 3 unique cells for ~5 seconds. A visible timer/countdown should show remaining seconds.
Phase 2 (Hide): Remove highlights; brief 250–500ms pause before phase 3.
Phase 3 (Guess): Let the user tap cells to mark the 3 they believe were highlighted. Provide visual state for selected cells.
After 3 guesses, reveal correctness (green = correct, red = incorrect), show a score summary for the round, and offer “Play Again”.


Controls:

Start/Restart button.
Settings panel with: rows (3–10), cols (3–10), show time (seconds, default 5), haptics on/off, sounds on/off.
Persist settings locally (AsyncStorage or expo-secure-store).


Scoring:

Track per round: correct count (0–3).
Track session stats: rounds played, total correct, accuracy %.


UX/UI:

Responsive grid with square cells, smooth highlight animations.
Use accessible colors with sufficient contrast; support screen readers (accessibility labels/roles).
Provide subtle haptics on tap (via expo-haptics) and optional click sound (expo-av).


Non‑functional:

Clean TypeScript, modular components, and state via useReducer or a small custom hook.
No external state library required.
Include basic unit tests with Jest + @testing-library/react-native.

State Model

    phase: 'show' | 'hide' | 'guess' | 'result'
    rows: number, cols: number (defaults 4x5; bounds 3..10)
    targets: Set<number> (indices of highlighted cells; length = 3)
    guesses: Set<number> (user taps; max size 3)
    showMillisRemaining: number (countdown for Phase 1)
    roundScore: { correct: number, total: 3 }
    stats: { rounds: number, correctTotal: number }
    settings: { rows, cols, showSeconds, haptics: boolean, sounds: boolean }

Behaviors

    On Start/Play Again: generate 3 unique random targets within grid size; set phase='show'; start countdown.
    After countdown → phase='hide' (short delay) → phase='guess'.
    On cell tap during guess: toggle selection until 3 chosen; then compute score and transition to phase='result'.
    In result: reveal correct/incorrect; update cumulative stats; enable “Play Again”.
    Ensure timers are cleaned up on unmount and phase transitions.

Visual Design (simple but polished)

    Light theme; grid cells are square, spaced evenly; animate highlight fade in/out.
    Buttons: primary (Start/Play Again), secondary (Settings).
    Use React Native Pressable; add accessibility labels like accessibilityLabel={Cell r${r} c${c}}.

Dependencies

    Expo SDK (latest), React Native, TypeScript
    expo-haptics, expo-av (optional toggles)
    @testing-library/react-native, jest-expo for tests

Deliverables

    All files implemented with working code (not stubs).
    A README.md with setup & run steps:
        npx create-expo-app memory-grid --template (TypeScript)
        npm i expo-haptics expo-av
        npm run ios / npm run android or use Expo Go QR
        How to adjust grid size, timer, and toggles
    Unit tests that cover:
        random unique selection of 3 cells within bounds
        phase progression show → hide → guess → result
        scoring correctness for 0..3 matches

Acceptance Criteria

    Runs on iOS and Android via Expo.
    Default grid 4x5; adjustable 3..10 for rows & cols.
    Exactly 3 boxes highlighted during Phase 1 for ~5s; hidden; then player guesses 3 cells.
    Score computed and displayed; “Play Again” starts a new round with new random targets.
    Settings persist between app launches.
    Code is idiomatic TypeScript with clear separation of concerns and tests pass.

Generate all the code now. If anything is ambiguous, choose sensible defaults and document them in the README.