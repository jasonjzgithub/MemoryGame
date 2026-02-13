import React from 'react';
import { Modal, View, Text, StyleSheet, Pressable } from 'react-native';

interface TrophyModalProps {
    visible: boolean;
    score: number;
    onDismiss: () => void;
}

export const TrophyModal: React.FC<TrophyModalProps> = ({ visible, score, onDismiss }) => {
    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="fade"
            onRequestClose={onDismiss}
        >
            <View style={styles.overlay}>
                <View style={styles.content}>
                    <Text style={styles.icon}>🏆</Text>
                    <Text style={styles.title}>太棒了！</Text>
                    <Text style={styles.subtitle}>净胜 {score} 局！</Text>
                    <Pressable style={styles.button} onPress={onDismiss}>
                        <Text style={styles.buttonText}>继续挑战</Text>
                    </Pressable>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        backgroundColor: '#fff',
        padding: 40,
        borderRadius: 20,
        alignItems: 'center',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    icon: {
        fontSize: 80,
        marginBottom: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 20,
        color: '#666',
        marginBottom: 30,
    },
    button: {
        backgroundColor: '#FFC107', // Gold color for trophy
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 30,
    },
    buttonText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
});
