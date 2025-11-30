import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import type { Task } from '../../store/useAppStore';

const TodoRow = React.memo(function TodoRow({
  item,
  onToggle,
}: {
  item: Task;
  onToggle: (id: string) => void;
}) {
  return (
    <TouchableOpacity
      onPress={() => onToggle(item.id)}
      style={{
        padding: 12,
        borderBottomWidth: 1,
        borderColor: '#eee',
        backgroundColor: item.done ? '#e8f5e9' : '#fff',
      }}
    >
      <Text
        style={{
          fontSize: 16,
          textDecorationLine: item.done ? 'line-through' : 'none',
          color: item.done ? '#777' : '#222',
        }}
      >
        {item.title}
      </Text>
    </TouchableOpacity>
  );
});

export default TodoRow;
