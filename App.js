import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';
import { loadTodos, saveTodos } from './StorageService';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  // READ: load saved todos once when the app mounts
  useEffect(() => {
    const init = async () => {
      const saved = await loadTodos();
      setTodos(saved);
      setLoading(false);
    };
    init();
  }, []);

  // Keeps state and storage in sync
  const updateTodos = async (newTodos) => {
    setTodos(newTodos);
    await saveTodos(newTodos);
  };

  // CREATE or UPDATE, depending on whether we are editing
  const handleSubmit = async () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    if (editingId) {
      // UPDATE
      const newTodos = todos.map((item) =>
        item.id === editingId ? { ...item, title: trimmed } : item
      );
      await updateTodos(newTodos);
      setEditingId(null);
    } else {
      // CREATE
      const newTodo = { id: Date.now().toString(), title: trimmed };
      await updateTodos([...todos, newTodo]);
    }
    setText('');
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setText(item.title);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setText('');
  };

  // DELETE
  const handleDelete = async (id) => {
    if (editingId === id) cancelEdit();
    await updateTodos(todos.filter((item) => item.id !== id));
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My To-Do List</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter a task"
          value={text}
          onChangeText={setText}
        />
        <Pressable style={styles.addButton} onPress={handleSubmit}>
          <Text style={styles.buttonText}>{editingId ? 'Update' : 'Add'}</Text>
        </Pressable>
      </View>

      {editingId && (
        <Pressable onPress={cancelEdit}>
          <Text style={styles.cancel}>Cancel editing</Text>
        </Pressable>
      )}

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>No tasks yet.</Text>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.title}>{item.title}</Text>
            <View style={styles.actions}>
              <Pressable onPress={() => startEdit(item)}>
                <Text style={styles.edit}>Edit</Text>
              </Pressable>
              <Pressable onPress={() => handleDelete(item.id)}>
                <Text style={styles.delete}>Delete</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  message: { fontSize: 18 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  inputRow: { flexDirection: 'row', marginBottom: 8 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginRight: 8,
  },
  addButton: {
    backgroundColor: '#2e7d32',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 6,
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  cancel: { color: '#666', marginBottom: 8 },
  empty: { marginTop: 20, color: '#666', fontSize: 16 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  title: { flex: 1, fontSize: 16, marginRight: 8 },
  actions: { flexDirection: 'row' },
  edit: { color: '#1565c0', marginRight: 14 },
  delete: { color: '#c62828' },
});