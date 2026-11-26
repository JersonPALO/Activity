import React, { useContext } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { AppContext } from './AppContext';

const PRODUCTS = [
  { id: '1', name: 'Notebook', price: 45 },
  { id: '2', name: 'Ballpen', price: 15 },
  { id: '3', name: 'Backpack', price: 650 },
  { id: '4', name: 'Water Bottle', price: 250 },
  { id: '5', name: 'Headphones', price: 899 },
];

export default function ShopTab() {
  const { addToCart, saving } = useContext(AppContext);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Shop</Text>
      {saving && <Text style={styles.saving}>Saving...</Text>}

      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text>₱{item.price}</Text>
            </View>
            <Pressable
              style={[styles.button, saving && styles.buttonDisabled]}
              onPress={() => addToCart(item)}
              disabled={saving}
            >
              <Text style={styles.buttonText}>Add to Cart</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 16 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  saving: { color: 'orange', marginBottom: 8, fontSize: 16 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  name: { fontSize: 16, fontWeight: 'bold' },
  button: { backgroundColor: '#2e7d32', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 6 },
  buttonDisabled: { backgroundColor: '#9e9e9e' },
  buttonText: { color: '#fff' },
});