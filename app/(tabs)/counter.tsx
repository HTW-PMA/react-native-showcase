import Ionicons from '@expo/vector-icons/Ionicons';
import {StyleSheet} from 'react-native';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import {ThemedText} from '@/components/themed-text';
import {ThemedView} from '@/components/themed-view';
import ThemedButton from '@/components/themed-button';
import {useState} from 'react';
import DataFetcher from "@/components/data-fetcher";

export default function TabTwoScreen() {

    console.log('Rendering ExploreScreen component!');

    const [count, setCount] = useState(0);
    return (
        <ParallaxScrollView
            headerBackgroundColor={{light: '#D0D0D0', dark: '#353636'}}
            headerImage={<Ionicons size={310} name="calculator" style={styles.headerImage}/>}>
            <ThemedView style={styles.titleContainer}>
                <ThemedText type="title">Counter</ThemedText>
            </ThemedView>
            <ThemedView style={styles.counterContainer}>
                <ThemedText style={styles.counterText}>Page: {count}</ThemedText>
                <ThemedButton
                    title="Press for next page!"
                    onPress={() => setCount(count + 1)}
                />
            </ThemedView>
            <DataFetcher
                page={count}
            />
        </ParallaxScrollView>
    );
}

const styles = StyleSheet.create({
    headerImage: {
        color: '#808080',
        bottom: -90,
        left: -35,
        position: 'absolute',
    },
    titleContainer: {
        flexDirection: 'row',
        gap: 8,
    },
    image: {
        alignSelf: 'center',
        width: 100,
        height: 100,
        marginVertical: 16,
    },
    counterContainer: {
        alignItems: 'center',
        marginBottom: 20,
        paddingVertical: 20,
        paddingHorizontal: 20,
        minHeight: 80,
    },
    counterText: {
        fontSize: 48,
        fontWeight: 'bold',
        textAlign: 'center',
        lineHeight: 56,
        includeFontPadding: false,
        marginVertical: 20,
    },
});
