import React, { useReducer, useEffect, useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    Pressable,
    SafeAreaView,
    ScrollView,
    StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { gameReducer, initialState } from './src/gameReducer';
import { Grid } from './src/components/Grid';
import { Timer } from './src/components/Timer';
import { ScoreDisplay } from './src/components/ScoreDisplay';
import { Settings } from './src/components/Settings';
import { TrophyModal } from './src/components/TrophyModal';
import { Settings as SettingsType, DEFAULT_SETTINGS } from './src/types';

const SETTINGS_STORAGE_KEY = '@memory_grid_settings';
const STATS_STORAGE_KEY = '@memory_grid_stats';

export default function App() {
    const [state, dispatch] = useReducer(gameReducer, initialState);
    const [settingsVisible, setSettingsVisible] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // Load saved settings and stats on mount
    useEffect(() => {
        const loadData = async () => {
            await Promise.all([loadSettings(), loadStats()]);
            setIsLoading(false);
        };
        loadData();
    }, []);

    // Save settings when they change
    useEffect(() => {
        if (!isLoading) {
            saveSettings(state.settings);
        }
    }, [state.settings, isLoading]);

    // Save stats when they change
    useEffect(() => {
        if (!isLoading) {
            saveStats(state.stats);
        }
    }, [state.stats, isLoading]);

    // Timer tick for Phase 1
    useEffect(() => {
        if (state.phase === 'show' && state.showMillisRemaining > 0) {
            const interval = setInterval(() => {
                dispatch({ type: 'TICK' });
            }, 100);
            return () => clearInterval(interval);
        }
    }, [state.phase, state.showMillisRemaining]);

    // Auto-transition from hide to guess phase
    useEffect(() => {
        if (state.phase === 'hide') {
            const timeout = setTimeout(() => {
                dispatch({ type: 'PHASE_TRANSITION', phase: 'guess' });
            }, 500);
            return () => clearTimeout(timeout);
        }
    }, [state.phase]);

    // Auto-show result when all guesses are made
    useEffect(() => {
        if (state.phase === 'guess' && state.guesses.size === state.settings.targetCount) {
            const timeout = setTimeout(() => {
                dispatch({ type: 'SHOW_RESULT' });
            }, 300);
            return () => clearTimeout(timeout);
        }
    }, [state.phase, state.guesses.size, state.settings.targetCount]);

    const loadSettings = async () => {
        try {
            const saved = await AsyncStorage.getItem(SETTINGS_STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                // Merge with defaults to ensure new fields (like targetCount) are present
                const settings: SettingsType = {
                    ...DEFAULT_SETTINGS,
                    ...parsed,
                };
                dispatch({ type: 'UPDATE_SETTINGS', settings });
            }
        } catch (error) {
            console.error('Failed to load settings:', error);
        }
    };

    const loadStats = async () => {
        try {
            const saved = await AsyncStorage.getItem(STATS_STORAGE_KEY);
            if (saved) {
                const stats = JSON.parse(saved);
                dispatch({ type: 'SET_STATS', stats });
            }
        } catch (error) {
            console.error('Failed to load stats:', error);
        }
    };

    const saveSettings = async (settings: SettingsType) => {
        try {
            await AsyncStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
        } catch (error) {
            console.error('Failed to save settings:', error);
        }
    };

    const saveStats = async (stats: any) => {
        try {
            await AsyncStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
        } catch (error) {
            console.error('Failed to save stats:', error);
        }
    };

    const handleStartGame = () => {
        dispatch({ type: 'START_GAME' });
    };

    const handleCellPress = (index: number) => {
        dispatch({ type: 'TOGGLE_GUESS', index });
    };

    const handleSaveSettings = (settings: SettingsType) => {
        dispatch({ type: 'UPDATE_SETTINGS', settings });
        // Automatically start a new game to reflect new grid size
        setTimeout(() => {
            dispatch({ type: 'START_GAME' });
        }, 100);
    };

    if (isLoading) {
        return (
            <SafeAreaView style={styles.container}>
                <Text>加载中...</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <Text style={styles.title}>长青记忆</Text>
                        <View style={styles.statsContainer}>
                            <Text style={[styles.statsText, styles.winText]}>赢: {state.stats.wins || 0}</Text>
                            <Text style={styles.statsDivider}> | </Text>
                            <Text style={[styles.statsText, styles.lossText]}>输: {state.stats.losses || 0}</Text>
                        </View>
                    </View>
                    <Pressable
                        style={styles.settingsButton}
                        onPress={() => setSettingsVisible(true)}
                        accessibilityLabel="Settings"
                        accessibilityRole="button"
                    >
                        <Text style={styles.settingsButtonText}>⚙️</Text>
                    </Pressable>
                </View>

                {/* Status Area - Fixed height for stability */}
                <View style={styles.statusArea}>
                    {state.phase === 'show' && (
                        <Timer millisRemaining={state.showMillisRemaining} />
                    )}
                    {state.phase === 'guess' && (
                        <View style={styles.phaseTitleContainer}>
                            <Text style={styles.phaseTitle}>请选择方块</Text>
                        </View>
                    )}
                    <ScoreDisplay
                        roundScore={state.roundScore}
                        stats={state.stats}
                        phase={state.phase}
                    />
                </View>

                <Grid
                    rows={state.rows}
                    cols={state.cols}
                    targets={state.targets}
                    guesses={state.guesses}
                    phase={state.phase}
                    onCellPress={handleCellPress}
                    hapticsEnabled={state.settings.haptics}
                />

                {(state.phase === 'result' || state.phase === 'show' || state.phase === 'hide' || state.phase === 'guess') && state.phase !== 'result' && state.targets.size === 0 && (
                    <Pressable
                        style={styles.startButton}
                        onPress={handleStartGame}
                        accessibilityLabel="Start game"
                        accessibilityRole="button"
                    >
                        <Text style={styles.startButtonText}>开始游戏</Text>
                    </Pressable>
                )}

                {state.phase === 'result' && (
                    <Pressable
                        style={styles.startButton}
                        onPress={handleStartGame}
                        accessibilityLabel="Play again"
                        accessibilityRole="button"
                    >
                        <Text style={styles.startButtonText}>再玩一次</Text>
                    </Pressable>
                )}
            </ScrollView>

            <Settings
                visible={settingsVisible}
                settings={state.settings}
                onClose={() => setSettingsVisible(false)}
                onSave={handleSaveSettings}
            />

            <TrophyModal
                visible={!!state.showTrophy}
                score={(state.stats.wins || 0) - (state.stats.losses || 0)}
                onDismiss={() => dispatch({ type: 'DISMISS_TROPHY' })}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    scrollContent: {
        flexGrow: 1,
        padding: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#333',
    },
    headerLeft: {
        flexDirection: 'column',
        gap: 4,
    },
    statsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statsText: {
        fontSize: 14,
        fontWeight: '600',
    },
    winText: {
        color: '#4CAF50', // Green
    },
    lossText: {
        color: '#888', // Grey
    },
    statsDivider: {
        fontSize: 14,
        color: '#ccc',
        marginHorizontal: 8,
    },
    settingsButton: {
        padding: 8,
    },
    settingsButtonText: {
        fontSize: 28,
    },
    statusArea: {
        height: 130, // Enough space for Timer OR Score
        justifyContent: 'center',
        alignItems: 'center',
    },
    phaseTitleContainer: {
        alignItems: 'center',
        paddingVertical: 20,
    },
    phaseTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#4CAF50', // Green for action
    },
    startButton: {
        backgroundColor: '#2196F3',
        padding: 20,
        borderRadius: 16,
        marginTop: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
        minWidth: 250,
    },
    startButtonText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
    },
});
