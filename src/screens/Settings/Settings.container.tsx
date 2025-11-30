import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

export default function SettingsContainer() {
  const { theme, setTheme } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      {/* Theme Switcher */}
      <View style={styles.row}>
        <Text style={styles.label}>Dark Mode</Text>

        <Switch
          value={theme === 'dark'}
          onValueChange={(value) => setTheme(value ? 'dark' : 'light')}
        />
      </View>

      <Text style={styles.note}>
        Your theme preference is saved and will apply on app restart.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },

  label: {
    fontSize: 18,
  },

  note: {
    marginTop: 18,
    fontSize: 14,
    color: '#666',
  },
});
