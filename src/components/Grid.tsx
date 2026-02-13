import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Cell } from './Cell';
import { GamePhase } from '../types';

interface GridProps {
    rows: number;
    cols: number;
    targets: Set<number>;
    guesses: Set<number>;
    phase: GamePhase;
    onCellPress: (index: number) => void;
    hapticsEnabled: boolean;
}

export const Grid: React.FC<GridProps> = ({
    rows,
    cols,
    targets,
    guesses,
    phase,
    onCellPress,
    hapticsEnabled,
}) => {
    const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

    // Reserve more space for UI elements: header (~80px), timer (~80px), 
    // score/buttons (~200px), status bar and safe areas (~60px)
    const reservedHeight = 420;
    const availableHeight = screenHeight - reservedHeight;
    const availableWidth = screenWidth - 40; // 20px padding on each side

    const gap = 8;
    // Calculate cell size based on available space
    const maxCellWidth = (availableWidth - gap * (cols - 1)) / cols;
    const maxCellHeight = (availableHeight - gap * (rows - 1)) / rows;
    const cellSize = Math.min(maxCellWidth, maxCellHeight, 70); // Reduced max to 70px per cell

    const renderGrid = () => {
        const grid = [];
        for (let r = 0; r < rows; r++) {
            const row = [];
            for (let c = 0; c < cols; c++) {
                const index = r * cols + c;
                row.push(
                    <Cell
                        key={index}
                        row={r}
                        col={c}
                        size={cellSize}
                        isTarget={targets.has(index)}
                        isGuessed={guesses.has(index)}
                        phase={phase}
                        onPress={() => onCellPress(index)}
                        hapticsEnabled={hapticsEnabled}
                    />
                );
            }
            grid.push(
                <View key={`row-${r}`} style={[styles.row, { gap }]}>
                    {row}
                </View>
            );
        }
        return grid;
    };

    return (
        <View style={[styles.container, { gap }]} accessibilityLabel="记忆网格">
            {renderGrid()}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    row: {
        flexDirection: 'row',
    },
});
