import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { Task } from '../../store/useAppStore';
import { FlashList } from '@shopify/flash-list';

// Renders individual checklist items (with nested children)
const ChecklistItem = memo(function ChecklistItem({ item }: { item: Task }) {
  return (
    <View style={styles.itemContainer}>
      <Text style={styles.parentTitle}>
        {item.done ? '✔ ' : '• '} {item.title}
      </Text>

      {/* Render children (nested list) */}
      {item.children && item.children.length > 0 && (
        <View style={styles.childrenContainer}>
          {item.children.map((child) => (
            <Text
              key={child.id}
              style={[styles.childText, { opacity: child.done ? 0.4 : 1 }]}
            >
              {child.done ? '✔ ' : '• '} {child.title}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
});

export default function ChecklistsPresentational({
  tasks,
  progress,
}: {
  tasks: Task[];
  progress: number;
}) {
  return (
    <View style={styles.container}>
      {/* Progress Header */}
      <Text style={styles.progressTitle}>Checklist Progress: {progress}%</Text>

      {/* Progress Bar */}
      <View style={styles.progressBarBackground}>
        <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
      </View>

      {/* Checklist List */}
      <FlashList
        data={tasks}
        estimatedItemSize={80}
        renderItem={({ item }) => <ChecklistItem item={item} />}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={() => (
          <Text style={styles.emptyText}>No checklist items available.</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },

  progressTitle: {
    fontSize: 18,
    fontWeight: '700',
  },

  progressBarBackground: {
    height: 10,
    backgroundColor: '#ccc',
    marginVertical: 12,
    borderRadius: 5,
    overflow: 'hidden',
  },

  progressBarFill: {
    height: '100%',
    backgroundColor: 'green',
  },

  itemContainer: {
    padding: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 6,
    marginVertical: 6,
  },

  parentTitle: {
    fontSize: 16,
    fontWeight: '600',
  },

  childrenContainer: {
    marginLeft: 16,
    marginTop: 6,
  },

  childText: {
    fontSize: 14,
    paddingVertical: 3,
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    opacity: 0.6,
    fontSize: 16,
  },
});
