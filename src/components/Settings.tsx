import React, { useState } from 'react';
import {
    View,
    Text,
    Modal,
    StyleSheet,
    Pressable,
    Switch,
} from 'react-native';
import { Settings as SettingsType } from '../types';

interface SettingsProps {
    visible: boolean;
    settings: SettingsType;
    onClose: () => void;
    onSave: (settings: SettingsType) => void;
}

export const Settings: React.FC<SettingsProps> = ({
    visible,
    settings,
    onClose,
    onSave,
}) => {
    const [localSettings, setLocalSettings] = useState(settings);

    // Sync local state with props when modal opens or settings change
    React.useEffect(() => {
        setLocalSettings(settings);
    }, [settings, visible]);

    const handleSave = () => {
        onSave(localSettings);
        onClose();
    };

    const adjustValue = (
        key: 'rows' | 'cols' | 'showSeconds' | 'targetCount',
        delta: number
    ) => {
        const newValue = localSettings[key] + delta;
        let min = 3;
        let max = 10;

        if (key === 'showSeconds') {
            min = 1;
            max = 15;
        } else if (key === 'targetCount') {
            min = 1;
            max = 5;
        }

        if (newValue >= min && newValue <= max) {
            setLocalSettings({ ...localSettings, [key]: newValue });
        }
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.container}>
                    <Text style={styles.title}>设置</Text>

                    {/* Rows */}
                    <View style={styles.setting}>
                        <Text style={styles.label}>行数 (3-10)</Text>
                        <View style={styles.stepper}>
                            <Pressable
                                style={styles.stepperButton}
                                onPress={() => adjustValue('rows', -1)}
                            >
                                <Text style={styles.stepperText}>−</Text>
                            </Pressable>
                            <Text style={styles.value}>{localSettings.rows}</Text>
                            <Pressable
                                style={styles.stepperButton}
                                onPress={() => adjustValue('rows', 1)}
                            >
                                <Text style={styles.stepperText}>+</Text>
                            </Pressable>
                        </View>
                    </View>

                    {/* Columns */}
                    <View style={styles.setting}>
                        <Text style={styles.label}>列数 (3-10)</Text>
                        <View style={styles.stepper}>
                            <Pressable
                                style={styles.stepperButton}
                                onPress={() => adjustValue('cols', -1)}
                            >
                                <Text style={styles.stepperText}>−</Text>
                            </Pressable>
                            <Text style={styles.value}>{localSettings.cols}</Text>
                            <Pressable
                                style={styles.stepperButton}
                                onPress={() => adjustValue('cols', 1)}
                            >
                                <Text style={styles.stepperText}>+</Text>
                            </Pressable>
                        </View>
                    </View>

                    {/* Target Count */}
                    <View style={styles.setting}>
                        <Text style={styles.label}>目标数量 (1-5)</Text>
                        <View style={styles.stepper}>
                            <Pressable
                                style={styles.stepperButton}
                                onPress={() => adjustValue('targetCount', -1)}
                            >
                                <Text style={styles.stepperText}>−</Text>
                            </Pressable>
                            <Text style={styles.value}>{localSettings.targetCount}</Text>
                            <Pressable
                                style={styles.stepperButton}
                                onPress={() => adjustValue('targetCount', 1)}
                            >
                                <Text style={styles.stepperText}>+</Text>
                            </Pressable>
                        </View>
                    </View>

                    {/* Show Time */}
                    <View style={styles.setting}>
                        <Text style={styles.label}>展示时间 (秒)</Text>
                        <View style={styles.stepper}>
                            <Pressable
                                style={styles.stepperButton}
                                onPress={() => adjustValue('showSeconds', -1)}
                            >
                                <Text style={styles.stepperText}>−</Text>
                            </Pressable>
                            <Text style={styles.value}>{localSettings.showSeconds}</Text>
                            <Pressable
                                style={styles.stepperButton}
                                onPress={() => adjustValue('showSeconds', 1)}
                            >
                                <Text style={styles.stepperText}>+</Text>
                            </Pressable>
                        </View>
                    </View>

                    {/* Haptics */}
                    <View style={styles.setting}>
                        <Text style={styles.label}>触觉反馈</Text>
                        <Switch
                            value={localSettings.haptics}
                            onValueChange={(value) =>
                                setLocalSettings({ ...localSettings, haptics: value })
                            }
                        />
                    </View>

                    {/* Sounds */}
                    <View style={styles.setting}>
                        <Text style={styles.label}>声音效应</Text>
                        <Switch
                            value={localSettings.sounds}
                            onValueChange={(value) =>
                                setLocalSettings({ ...localSettings, sounds: value })
                            }
                        />
                    </View>

                    {/* Buttons */}
                    <View style={styles.buttons}>
                        <Pressable style={styles.cancelButton} onPress={onClose}>
                            <Text style={styles.cancelButtonText}>取消</Text>
                        </Pressable>
                        <Pressable style={styles.saveButton} onPress={handleSave}>
                            <Text style={styles.saveButtonText}>保存</Text>
                        </Pressable>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 24,
        width: '85%',
        maxWidth: 400,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    setting: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    label: {
        fontSize: 16,
        color: '#333',
    },
    stepper: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    stepperButton: {
        width: 40,
        height: 40,
        backgroundColor: '#2196F3',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    stepperText: {
        fontSize: 24,
        color: '#fff',
        fontWeight: 'bold',
    },
    value: {
        fontSize: 18,
        fontWeight: 'bold',
        minWidth: 30,
        textAlign: 'center',
    },
    buttons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 24,
        gap: 12,
    },
    cancelButton: {
        flex: 1,
        padding: 16,
        borderRadius: 8,
        backgroundColor: '#f0f0f0',
        alignItems: 'center',
    },
    cancelButtonText: {
        fontSize: 16,
        color: '#666',
        fontWeight: 'bold',
    },
    saveButton: {
        flex: 1,
        padding: 16,
        borderRadius: 8,
        backgroundColor: '#4CAF50',
        alignItems: 'center',
    },
    saveButtonText: {
        fontSize: 16,
        color: '#fff',
        fontWeight: 'bold',
    },
});
