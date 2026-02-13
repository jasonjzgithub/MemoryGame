import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface TimerProps {
    millisRemaining: number;
}

export const Timer: React.FC<TimerProps> = ({ millisRemaining }) => {
    const seconds = Math.ceil(millisRemaining / 1000);

    return (
        <View style={styles.container}>
            <Text style={styles.label}>请记住 {seconds}秒</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginVertical: 20,
    },
    label: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#4CAF50', // Green
        textAlign: 'center',
    },
});
