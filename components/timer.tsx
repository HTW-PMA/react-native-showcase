import React, { useState, useEffect } from 'react';
import { StyleSheet, Platform, Button, Switch, View } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

export default function Timer() {

    const [time, setTime] = useState(0);
    const [switch1Enabled, setSwitch1Enabled] = useState(false);
    const [switch2Enabled, setSwitch2Enabled] = useState(false);
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    // console.log('Rendering TimerDisplay component with time:', time);

    useEffect(() => {
        const interval = setInterval(() => {
            setTime((prevTime) => prevTime + 1);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleReset = () => {
        setTime(0);
    };

    return (
        <ThemedView style={styles.container}>
            <ThemedText style={styles.timerText}>{time}s</ThemedText>
            <Button
                title="Reset Timer"
                onPress={handleReset}
                color={Platform.select({
                    ios: colors.tint,
                    android: colors.tint,
                })}
            />
            <View style={styles.switchContainer}>
                <View style={styles.switchRow}>
                    <ThemedText style={styles.switchLabel}>Option 1</ThemedText>
                    <Switch
                        value={switch1Enabled}
                        onValueChange={setSwitch1Enabled}
                        trackColor={{
                            false: '#767577',
                            true: colors.tint,
                        }}
                        thumbColor={Platform.select({
                            ios: '#fff',
                            android: switch1Enabled ? '#fff' : '#f4f3f4',
                        })}
                    />
                </View>
                <View style={styles.switchRow}>
                    <ThemedText style={styles.switchLabel}>Option 2</ThemedText>
                    <Switch
                        value={switch2Enabled}
                        onValueChange={setSwitch2Enabled}
                        trackColor={{
                            false: '#767577',
                            true: colors.tint,
                        }}
                        thumbColor={Platform.select({
                            ios: '#fff',
                            android: switch2Enabled ? '#fff' : '#f4f3f4',
                        })}
                    />
                </View>
            </View>
            <View style={styles.shadowContainer}>
                <ThemedText style={styles.shadowLabel}>
                    {Platform.OS === 'ios' ? 'iOS Shadow' : 'Android Elevation'}
                </ThemedText>
                <View style={styles.shadowBox}>
                    <ThemedText style={styles.shadowBoxText}>
                        {Platform.OS === 'ios' 
                            ? 'iOS verwendet shadowColor, shadowOffset, shadowOpacity und shadowRadius'
                            : 'Android verwendet elevation für Schatten'}
                    </ThemedText>
                </View>
            </View>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginBottom: 20,
        paddingVertical: 20,
        paddingHorizontal: 20,
        minHeight: 80,
    },
    timerText: {
        fontSize: 48,
        fontWeight: 'bold',
        marginVertical: 20,
        textAlign: 'center',
        lineHeight: 56,
        includeFontPadding: false,
    },
    switchContainer: {
        marginTop: 20,
        width: '100%',
        gap: 16,
    },
    switchRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    switchLabel: {
        fontSize: 16,
    },
    shadowContainer: {
        marginTop: 30,
        width: '100%',
        alignItems: 'center',
    },
    shadowLabel: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 12,
    },
    shadowBox: {
        width: '90%',
        padding: 20,
        backgroundColor: '#f9f9f9',
        borderRadius: 12,
        // iOS Shadow Properties
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: {
                    width: 0,
                    height: 4,
                },
                shadowOpacity: 0.3,
                shadowRadius: 8,
            },
            android: {
                // Android Elevation
                elevation: 8,
            },
        }),
    },
    shadowBoxText: {
        fontSize: 14,
        textAlign: 'center',
        color: '#333',
    },
});

