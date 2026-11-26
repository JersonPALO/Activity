import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'todos';

// READ: get the saved list from storage (returns [] if nothing is saved yet)
export async function loadTodos() {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    // Storage only holds strings, so parse the JSON back into an array
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.log('Failed to load todos:', error);
    return [];
  }
}

// CREATE / UPDATE / DELETE all end here: save the whole array to storage
export async function saveTodos(todos) {
  try {
    // Storage only holds strings, so stringify the array first
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.log('Failed to save todos:', error);
  }
}