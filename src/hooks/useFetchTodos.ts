import { useCallback, useState, useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import type { Task } from '../store/useAppStore';

export const useFetchTodos = () => {
  const tasks = useAppStore((s) => s.tasks);
  const addTask = useAppStore((s) => s.addTask);
  const [loading, setLoading] = useState(false);

  // Seed initial tasks when app first runs
  useEffect(() => {
    if (tasks.length === 0) {
      const seedTasks: Task[] = [
        {
          id: 't1',
          title: 'Welcome! Tap to mark as done',
          done: false,
        },
        {
          id: 't2',
          title: 'Try nested checklists',
          done: false,
          children: [
            { id: 't2-1', title: 'Milk', done: false },
            { id: 't2-2', title: 'Eggs', done: true },
          ],
        },
      ];
      seedTasks.forEach((task) => addTask(task));
    }
  }, []);

  // Load more tasks (Infinite scroll)
  const fetchMore = useCallback(async () => {
    setLoading(true);

    // simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    const newItems: Task[] = Array.from({ length: 10 }).map((_, i) => ({
      id: `${Date.now()}-${Math.random()}`,
      title: `Task ${tasks.length + i + 1}`,
      done: false,
    }));

    newItems.forEach((t) => addTask(t));

    setLoading(false);
  }, [tasks.length, addTask]);

  return { tasks, fetchMore, loading };
};
