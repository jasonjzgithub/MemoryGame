import React, { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, Animated } from 'react-native';
import * as Haptics from 'expo-haptics';

interface CellProps {
    row: number;
    col: number;
    size: number;
    isTarget: boolean;
    isGuessed: boolean;
    phase: 'show' | 'hide' | 'guess' | 'result';
    onPress: () => void;
    hapticsEnabled: boolean;
}

export const Cell: React.FC<CellProps> = ({
    row,
    col,
    size,
    isTarget,
    isGuessed,
    phase,
    onPress,
    hapticsEnabled,
}) => {
    const highlightAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (phase === 'show' && isTarget) {
            // Fade in highlight
            Animated.timing(highlightAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: false,
            }).start();
        } else if (phase === 'hide' || phase === 'guess') {
            // Fade out highlight
            Animated.timing(highlightAnim, {
                toValue: 0,
                duration: 200,
                useNativeDriver: false,
            }).start();
        }
    }, [phase, isTarget]);

    const handlePress = () => {
        if (phase === 'guess') {
            if (hapticsEnabled) {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            }
            onPress();
        }
    };

    // Determine cell background color and border
    let backgroundColor = '#f0f0f0';
    let borderColor = '#ddd';
    let borderWidth = 2;

    if (phase === 'show' && isTarget) {
        backgroundColor = highlightAnim.interpolate({
            inputRange: [0, 1],
            outputRange: ['#f0f0f0', '#4CAF50'],
        }) as any;
    } else if (phase === 'guess' && isGuessed) {
        backgroundColor = '#2196F3';
    } else if (phase === 'result') {
        if (isTarget) {
            borderColor = '#2196F3'; // Blue border for ALL targets
            borderWidth = 4; // Make it thicker to be more visible
        }

        if (isGuessed && isTarget) {
            backgroundColor = '#4CAF50'; // Correct - green
        } else if (isGuessed && !isTarget) {
            backgroundColor = '#F44336'; // Wrong - red
        }
        // Missed targets will have default background but blue border
    }

    return (
        <Pressable
            onPress={handlePress}
            accessibilityLabel={`Cell r${row} c${col}`}
            accessibilityRole="button"
            disabled={phase !== 'guess'}
        >
            <Animated.View
                style={[
                    styles.cell,
                    {
                        width: size,
                        height: size,
                        backgroundColor,
                        borderColor,
                        borderWidth,
                    },
                ]}
            />
        </Pressable>
    );
};

const styles = StyleSheet.create({
    cell: {
        borderRadius: 8,
        // borderWidth set dynamically
    },
});
