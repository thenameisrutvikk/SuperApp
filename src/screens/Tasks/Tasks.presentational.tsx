import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
  StyleSheet,
} from 'react-native';
import TodoList from '../../components/organisms/TodoList';
import type { Task } from '../../store/useAppStore';

export default function TasksPresentational({
  tasks,
  loadMore,
  loading,
  onToggle,
  onCreate,
}: {
  tasks: Task[];
  loadMore: () => void;
  loading: boolean;
  onToggle: (id: string) => void;
  onCreate: (title: string) => void;
}) {
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');

  const filtered = tasks.filter((t) =>
    filter === 'all' ? true : filter === 'done' ? t.done : !t.done
  );

  return (
    <View style={styles.container}>
      {/* Filters */}
      <View style={styles.filters}>
        <TouchableOpacity onPress={() => setFilter('all')}>
          <Text style={styles.filterText}>All</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setFilter('active')}>
          <Text style={styles.filterText}>Active</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setFilter('done')}>
          <Text style={styles.filterText}>Done</Text>
        </TouchableOpacity>
      </View>

      {/* Todo list */}
      <TodoList data={filtered} onToggle={onToggle} onEndReached={loadMore} />

      {/* FAB Button */}
      <TouchableOpacity style={styles.fab} onPress={() => setOpen(true)}>
        <Text style={styles.fabPlus}>+</Text>
      </TouchableOpacity>

      {/* Create Task Modal */}
      <Modal visible={open} transparent animationType="slide">
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Create Task</Text>

            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="Task title"
              style={styles.input}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity onPress={() => setOpen(false)}>
                <Text style={styles.cancel}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  onCreate(title);
                  setTitle('');
                  setOpen(false);
                }}
              >
                <Text style={styles.create}>Create</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  filters: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    backgroundColor: '#f9f9f9',
  },

  filterText: {
    fontSize: 16,
  },

  fab: {
    position: 'absolute',
    right: 20,
    bottom: 40,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  fabPlus: {
    color: 'white',
    fontSize: 28,
    marginTop: -3,
  },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },

  modalContent: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 16,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 6,
    marginBottom: 12,
  },

  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  cancel: {
    color: 'red',
    fontSize: 16,
  },

  create: {
    color: '#007AFF',
    fontSize: 16,
  },
});
