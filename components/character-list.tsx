import { View, StyleSheet } from 'react-native';
import CharacterCard from './character-card';

export type Character = {
  id: number;
  name: string;
  species: string;
};

type CharacterListProps = {
  characters: Character[];
};

export default function CharacterList({ characters }: CharacterListProps) {
  return (
    <View style={styles.container}>
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 0,
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
});

