import { Text, View, StyleSheet } from 'react-native';
import { type Character } from './character-list';

type CharacterProps = {
  character: Character;
};

export default function CharacterCard({ character }: CharacterProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{character.name}</Text>
      <Text style={styles.body}>Species: {character.species}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  body: {
    fontSize: 14,
    color: '#666',
  },
});

