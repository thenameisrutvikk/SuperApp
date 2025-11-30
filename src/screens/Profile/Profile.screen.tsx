import React, { useMemo } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useAppStore } from '../../store/useAppStore';

export default function ProfileScreen() {
  const tasks = useAppStore((s) => s.tasks);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.done).length;

  const efficiency = useMemo(() => {
    if (total === 0) return 0;
    return Math.round((completed / total) * 100);
  }, [total, completed]);

  return (
    <View style={styles.container}>
      {/* Avatar */}
      <Image
        source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
        style={styles.avatar}
      />

      {/* User Info */}
      <Text style={styles.name}>John Doe</Text>
      <Text style={styles.email}>johndoe@example.com</Text>

      {/* Stats */}
      <View style={styles.statsBox}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{total}</Text>
          <Text style={styles.statLabel}>Total Tasks</Text>
        </View>

        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{completed}</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>

        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{efficiency}%</Text>
          <Text style={styles.statLabel}>Efficiency</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 24,
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 16,
  },

  name: {
    fontSize: 22,
    fontWeight: '700',
  },

  email: {
    marginTop: 4,
    fontSize: 15,
    color: '#555',
  },

  statsBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    marginTop: 30,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingVertical: 20,
  },

  statItem: {
    flex: 1,
    alignItems: 'center',
  },

  statNumber: {
    fontSize: 22,
    fontWeight: '700',
  },

  statLabel: {
    fontSize: 14,
    marginTop: 4,
    color: '#777',
  },
});
