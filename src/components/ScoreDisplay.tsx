import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SessionStats } from '../types';

interface ScoreDisplayProps {
    roundScore: { correct: number; total: number };
    stats: SessionStats;
    phase: 'show' | 'hide' | 'guess' | 'result';
}

export const ScoreDisplay: React.FC<ScoreDisplayProps> = ({
    roundScore,
    phase,
}) => {
    // Only show during result phase
    if (phase !== 'result') {
        return null;
    }

    const { correct, total } = roundScore;
    const isWin = correct === total;

    return (
        <View style={styles.container}>
            <Text style={styles.resultText}>
                {isWin ? '✅ 胜利！' : '❌ 失败'}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 20,
        minHeight: 100,
    },
    resultText: {
        fontSize: 56,
        fontWeight: 'bold',
        textAlign: 'center',
    },
});
