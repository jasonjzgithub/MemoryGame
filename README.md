# Memory Grid Game

A production-quality React Native memory game built with Expo and TypeScript, playable on iOS and Android.

## Overview

Memory Grid is a simple yet challenging brain-training game where you must remember which cells were highlighted in a grid. The game features:

- 🎮 **Adjustable difficulty** - Grid size from 3×3 to 10×10
- ⏱️ **Customizable timer** - Change how long cells are shown
- 📊 **Session statistics** - Track your accuracy over time
- 📱 **Haptic feedback** - Feel each tap (toggle on/off)
- 🔊 **Sound effects** - Optional audio feedback
- ♿ **Accessibility** - Full screen reader support
- 💾 **Persistent settings** - Your preferences are saved

## How to Play

1. Tap **Start Game**
2. **Phase 1 (Show)**: Watch carefully as 3 cells highlight for a few seconds
3. **Phase 2 (Hide)**: Brief pause while highlights disappear
4. **Phase 3 (Guess)**: Tap the 3 cells you remember
5. See your score and play again!

## Setup & Installation

### Prerequisites

- Node.js (v18 or later)
- npm or yarn
- iOS device with Expo Go app (from App Store)
- OR Android device with Expo Go app (from Play Store)

### Installation

```bash
# Navigate to project directory
cd MemoryGame

# Install dependencies
npm install

# Start the development server
npm start
```

### Running the App

#### Option 1: Expo Go (Recommended)

1. Run `npm start`
2. Scan the QR code with:
   - **iOS**: Camera app
   - **Android**: Expo Go app
3. The app will load on your device!

#### Option 2: iOS Simulator (Mac only)

```bash
npm run ios
```

#### Option 3: Android Emulator

```bash
npm run android
```

## Settings

Access settings via the ⚙️ icon in the top-right corner:

- **Rows** (3-10): Number of rows in the grid
- **Columns** (3-10): Number of columns in the grid
- **Show Time** (1-15 seconds): How long cells are highlighted
- **Haptics**: Toggle vibration feedback on cell taps
- **Sounds**: Toggle sound effects (currently disabled by default)

Settings are automatically saved and persist between app launches.

## Testing

Run the unit test suite:

```bash
npm test
```

Tests cover:
- ✅ Random cell selection (3 unique cells within bounds)
- ✅ Phase progression (show → hide → guess → result)
- ✅ Score calculation (0-3 correct matches)
- ✅ Settings updates and persistence

## Project Structure

```
MemoryGame/
├── App.tsx                 # Main app component
├── src/
│   ├── types.ts           # TypeScript type definitions
│   ├── gameReducer.ts     # State management with useReducer
│   ├── utils/
│   │   ├── utils.ts       # Helper functions
│   │   └── __tests__/
│   │       └── utils.test.ts
│   ├── components/
│   │   ├── Grid.tsx       # Grid container
│   │   ├── Cell.tsx       # Individual cell with animations
│   │   ├── Timer.tsx      # Countdown display
│   │   ├── ScoreDisplay.tsx  # Results and stats
│   │   └── Settings.tsx   # Settings modal
│   └── __tests__/
│       └── gameReducer.test.ts
├── package.json
├── app.json              # Expo configuration
└── README.md
```

## Technologies Used

- **Expo SDK ~51.0.0** - React Native framework
- **React Native 0.74.0** - Mobile UI framework
- **TypeScript 5.1.3** - Type safety
- **expo-haptics** - Tactile feedback
- **expo-av** - Audio support
- **@react-native-async-storage/async-storage** - Local storage
- **Jest + React Native Testing Library** - Testing

## Architecture

### State Management

Uses React's `useReducer` hook for predictable state updates. All game logic is centralized in `gameReducer.ts` with actions:

- `START_GAME` - Initialize new round
- `TICK` - Update countdown timer
- `PHASE_TRANSITION` - Move between phases
- `TOGGLE_GUESS` - Select/deselect cells
- `SHOW_RESULT` - Calculate and display score
- `UPDATE_SETTINGS` - Modify game settings

### Component Architecture

- **Presentational**: `Cell`, `Timer`, `ScoreDisplay` (pure, receive props)
- **Container**: `Grid`, `Settings` (manage local state)
- **App**: Orchestrates everything, manages global state

### Responsive Layout

Grid cells dynamically calculate their size based on:
- Screen dimensions
- Number of rows/columns
- Spacing/padding for optimal appearance

## Accessibility

Every interactive element includes:
- `accessibilityLabel` - Descriptive text for screen readers
- `accessibilityRole` - Semantic role (button, etc.)
- Sufficient color contrast for visibility
- Support for iOS VoiceOver and Android TalkBack

## Sharing with Friends

### Via Expo Go (Easiest)

1. Run `npx expo publish` to publish your app
2. Expo generates a shareable link/QR code
3. Friends install Expo Go on their device
4. They scan the QR code to play!

### Build Standalone Apps

Use Expo Application Services (EAS):

```bash
# Install EAS CLI
npm install -g eas-cli

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios
```

## Known Limitations

- Sounds are disabled by default (toggle available in settings)
- Maximum grid size is 10×10 for optimal performance
- Requires Expo Go app or building standalone apps

## Future Enhancements

Potential features for future versions:
- Difficulty levels (more than 3 cells to remember)
- Leaderboards and achievements
- Theme customization (dark mode)
- Sound effect library
- Multiplayer mode

## License

MIT

## Support

For issues or questions, please check:
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)

---

**Enjoy the game and challenge your memory!** 🧠✨
