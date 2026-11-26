import React, { useContext } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { AppContext } from './AppContext';

export default function CartTab() {
  const { cart, saving, removeFromCart, clearCart } = useContext(AppContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Cart</Text>
      {saving && <Text style={styles.saving}>Saving...</Text>}

      {cart.length === 0 ? (
        <Text style={styles.empty}>Your cart is empty.</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.row}>
                <View>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text>
                    ₱{item.price} x {item.qty}
                  </Text>
                </View>
                <Pressable onPress={() => removeFromCart(item.id)}>
                  <Text style={styles.remove}>Remove</Text>
                </Pressable>
              </View>
            )}
          />
          <Text style={styles.total}>Total: ₱{total}</Text>
          <Pressable style={styles.clearButton} onPress={clearCart}>
            <Text style={styles.clearText}>Clear Cart</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 16 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  saving: { color: 'orange', marginBottom: 8, fontSize: 16 },
  empty: { fontSize: 16, color: '#666' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  name: { fontSize: 16, fontWeight: 'bold' },
  remove: { color: '#c62828' },
  total: { fontSize: 18, fontWeight: 'bold', marginVertical: 12 },
  clearButton: { backgroundColor: '#c62828', padding: 10, borderRadius: 6, alignItems: 'center', marginBottom: 20 },
  clearText: { color: '#fff' },
});