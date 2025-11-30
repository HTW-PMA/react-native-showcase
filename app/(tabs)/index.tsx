import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet } from 'react-native';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import Timer from '@/components/timer';
// Importiere den useRole-Hook, um auf den Rollenzustand aus dem Kontext zuzugreifen
import { useRole } from '@/hooks/use-role';

/**
 * Zuordnung von Rollenwerten zu ihren deutschen Anzeigebezeichnungen.
 * Wird verwendet, um die ausgewählte Rolle in einem benutzerfreundlichen Format anzuzeigen.
 */
const roleLabels: Record<string, string> = {
  students: 'Student:in',
  employees: 'Angestellte:r',
  guests: 'Gast',
};

export default function HomeScreen() {

  console.log('Rendering HomeScreen component!');

  // Hole die aktuelle Rolle aus dem Rollenkontext
  // Diese Rolle wird im Einstellungsbildschirm gesetzt und global geteilt
  const { role } = useRole();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={<Ionicons size={310} name="timer" style={styles.headerImage} />}>
      <ThemedView style={styles.titleContainer}>
          {/* Zeige die ausgewählte Rolle an, wenn eine in den Einstellungen gewählt wurde */}
        <ThemedText type="title">Hallo {roleLabels[role]}</ThemedText>
      </ThemedView>
      <ThemedView style={styles.container}>
      <Timer />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  roleContainer: {
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  roleText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
