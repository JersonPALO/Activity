import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function App() {
  // State 1: the data fetched from the API
  const [pokemon, setPokemon] = useState([]);
  // State 2: loading indicator
  const [loading, setLoading] = useState(true);
  // Extra state: error message (if the request fails)
  const [error, setError] = useState(null);

  // Runs once, when the component mounts (empty dependency array)
  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const json = await response.json();
        setPokemon(json.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>Loading...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Pokémon List</Text>
      <FlatList
        data={pokemon}
        keyExtractor={(item) => item.name}
        renderItem={({ item, index }) => (
          <View style={styles.item}>
            <Text style={styles.name}>
              {index + 1}. {item.name}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 16, paddingBottom: 60 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  message: { fontSize: 18 },
  item: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  name: { fontSize: 16, textTransform: 'capitalize' },
});