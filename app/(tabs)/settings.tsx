import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet } from 'react-native';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Dropdown } from 'react-native-element-dropdown';
import { useState } from 'react';

export default function SettingsScreen() {

  console.log('Rendering SettingsScreen component!');

  const data = [
    { label: 'Studierende', value: 'students' },
    { label: 'Angestellte', value: 'employees' },
    { label: 'Gäste', value: 'guests' },
  ];

  let currentRole = ""; // Einfache Variable (kein State Management)
  const [role, setRole] = useState(""); // State Management I
  const [additionalRole, setAdditionalRole] = useState(""); // State Management II

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: 'green', dark: '#353636' }}
      headerImage={<Ionicons size={310} name="settings" style={styles.headerImage} />}>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Settings</ThemedText>
      </ThemedView>
      <ThemedText type="subtitle" style={styles.subtitle}>
        Ohne State Management
      </ThemedText>
      <ThemedView style={styles.rowContainer}>
        <ThemedText style={styles.text}>Rolle</ThemedText>
        <Dropdown
          data={data}
          labelField="label"
          valueField="value"
          placeholder="Wähle ..."
          onChange={item => {
            currentRole = item.value;
          }}
          value={
            currentRole
          }
          style={styles.dropdown}
          renderLeftIcon={() => (
            <Ionicons style={styles.icon} color="black" name={'people'} size={20} />
          )}
        />
      </ThemedView>
      <ThemedText type="subtitle" style={styles.subtitle}>
        Mit State Management
      </ThemedText>
      <ThemedView style={styles.rowContainer}>
        <ThemedText style={styles.text}>Rolle</ThemedText>
        <Dropdown
          data={data}
          labelField="label"
          valueField="value"
          placeholder="Wähle ..."
          onChange={item => {
            setRole(item.value);
          }}
          value={
            role
          }
          style={styles.dropdown}
          renderLeftIcon={() => (
            <Ionicons style={styles.icon} color="black" name={'people'} size={20} />
          )}
        />
      </ThemedView>
      <ThemedText type="subtitle" style={styles.subtitle}>
        Auch mit State Management
      </ThemedText>
      <ThemedView style={styles.rowContainer}>
        <ThemedText style={styles.text}>Zusatzrolle</ThemedText>
        <Dropdown
          data={data}
          labelField="label"
          valueField="value"
          placeholder="Wähle ..."
          onChange={item => {
            setAdditionalRole(item.value);
          }}
          value={
            additionalRole
          }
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

