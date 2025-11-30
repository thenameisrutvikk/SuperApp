import AsyncStorage from '@react-native-async-storage/async-storage';

// Save any JSON-serializable value
export const setItem = async (key: string, value: any) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn('Error saving data →', err);
  }
};

// Get any JSON-serializable value
export const getItem = async (key: string) => {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    console.warn('Error retrieving data →', err);
    return null;
  }
};

// Remove key from storage
export const removeItem = async (key: string) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (err) {
    console.warn('Error removing data →', err);
  }
};
