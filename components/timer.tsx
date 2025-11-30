import React, { useState, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import ThemedButton from '@/components/themed-button';

export default function Timer() {

    const [time, setTime] = useState(0);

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
            <ThemedButton title="Reset Timer" onPress={handleReset} />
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
});

