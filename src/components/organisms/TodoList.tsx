import React from 'react';
import { View, Text } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import TodoRow from '../molecules/TodoRow';
import type { Task } from '../../store/useAppStore';

type Props = {
  data: Task[];
  onToggle: (id: string) => void;
  onEndReached?: () => void;
};

export default function TodoList({ data, onToggle, onEndReached }: Props) {
  return (
    <View style={{ flex: 1 }}>
      <FlashList
        data={data}
        estimatedItemSize={60}
        renderItem={({ item }) => (
          <TodoRow item={item} onToggle={onToggle} />
        )}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={() => (
          <View style={{ padding: 20 }}>
            <Text style={{ textAlign: 'center', opacity: 0.6 }}>
              No tasks found.
            </Text>
          </View>
        )}
      />
    </View>
  );
}
