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
            headerImage={<Ionicons size={310} name="people" style={styles.headerImage}/>}>
            <ThemedView style={styles.titleContainer}>
                <ThemedText type="title">Rick & Morty</ThemedText>
            </ThemedView>
            <ThemedView style={styles.counterContainer}>
                <ThemedText style={styles.pageText}>Page: {count}</ThemedText>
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        marginBottom: 8,
        paddingVertical: 12,
        paddingHorizontal: 20,
    },
    pageText: {
        fontSize: 16,
        fontWeight: '600',
    },
});
