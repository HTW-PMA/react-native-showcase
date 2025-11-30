import { StyleSheet, useColorScheme, Pressable, Alert } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';

type ThemedButtonProps = {
    title: string;
    onPress?: () => void;
};

export default function ThemedButton({ title, onPress }: ThemedButtonProps) {
    const theme = useColorScheme() ?? 'light';
    const colors = Colors[theme];

    return (
        <Pressable
            style={({ pressed }) => [
                styles.button,
                {
                    backgroundColor: colors.tint,
                    opacity: pressed ? 0.8 : 1,
                },
            ]}
            onPress={onPress ?? (() => Alert.alert('This is an alert!'))}>
            <ThemedText
                style={[
                    styles.buttonText,
                    {
                        color: theme === 'light' ? '#fff' : colors.background,
                    },
                ]}>
                {title}
            </ThemedText>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 120,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '600',
    },
});

