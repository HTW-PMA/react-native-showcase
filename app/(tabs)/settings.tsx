import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet } from 'react-native';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Dropdown } from 'react-native-element-dropdown';
// Importiere den useRole-Hook, um auf den Rollenzustand zuzugreifen und ihn zu aktualisieren
import { useRole } from '@/hooks/use-role';

export default function SettingsScreen() {

  console.log('Rendering SettingsScreen component!');

  // Dropdown-Optionen für die Rollenauswahl mit deutschen Bezeichnungen
  const data = [
    { label: 'Studierende', value: 'students' },
    { label: 'Angestellte', value: 'employees' },
    { label: 'Gäste', value: 'guests' },
  ];

  // Hole die aktuelle Rolle und die setRole-Funktion aus dem Rollenkontext
  // Dies ermöglicht es, die ausgewählte Rolle in der gesamten App zu teilen
  const { role, setRole } = useRole();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: 'green', dark: '#353636' }}
      headerImage={<Ionicons size={310} name="settings" style={styles.headerImage} />}>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Settings</ThemedText>
      </ThemedView>
      {/* Rollenauswahl-Dropdown - aktualisiert den globalen Rollenzustand über den Kontext */}
      <ThemedView style={styles.rowContainer}>
        <ThemedText style={styles.text}>Rolle</ThemedText>
        <Dropdown
          data={data}
          labelField="label"
          valueField="value"
          placeholder="Wähle ..."
          onChange={item => {
            // Aktualisiere den globalen Rollenzustand, wenn der Benutzer eine Rolle auswählt
            // Diese Änderung wird in anderen Bildschirmen (z.B. Timer-Bildschirm) widergespiegelt
            setRole(item.value);
          }}
          value={role}
          style={styles.dropdown}
          renderLeftIcon={() => (
            <Ionicons style={styles.icon} color="black" name={'people'} size={20} />
          )}
        />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 8
  },
  text: {
    marginRight: 10,
    fontSize: 16,
  },
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8
  },
  subtitle: {
    marginBottom: 4,
  },
  dropdown: {
    flex: 1,
    marginLeft: 8,
    marginRight: 8,
    height: 50,
    borderBottomColor: 'gray',
    borderBottomWidth: 0.5,
  },
  icon: {
    marginRight: 5,
  },
});

