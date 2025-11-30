import React, { useCallback } from 'react';
import TasksPresentational from './Tasks.presentational';
import { useFetchTodos } from '../../hooks/useFetchTodos';
import { useAppStore } from '../../store/useAppStore';

export default function TasksContainer() {
  const { tasks, fetchMore, loading } = useFetchTodos();
  const toggleTask = useAppStore((s) => s.toggleTask);
  const addTask = useAppStore((s) => s.addTask);

  const onToggle = useCallback(
    (id: string) => {
      toggleTask(id);
    },
    [toggleTask]
  );

  const onCreate = useCallback(
    (title: string) => {
      if (!title.trim()) return;

      addTask({
        id: `${Date.now()}-${Math.random()}`,
        title: title.trim(),
        done: false,
      });
    },
    [addTask]
  );

  return (
    <TasksPresentational
      tasks={tasks}
      loadMore={fetchMore}
      loading={loading}
      onToggle={onToggle}
      onCreate={onCreate}
    />
  );
}
