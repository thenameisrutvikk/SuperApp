import React, { useCallback } from 'react';
import ChecklistsPresentational from './Checklists.presentational';
import { useAppStore } from '../../store/useAppStore';
import type { Task } from '../../store/useAppStore';

export default function ChecklistsContainer() {
  const tasks = useAppStore((s) => s.tasks);

  // Calculates progress from nested checklist structure
  const calculateProgress = useCallback(() => {
    let total = 0;
    let completed = 0;

    const traverse = (items: Task[]) => {
      items.forEach((item) => {
        total++;
        if (item.done) completed++;
        if (item.children && item.children.length > 0) {
          traverse(item.children);
        }
      });
    };

    traverse(tasks);

    return total === 0 ? 0 : Math.round((completed / total) * 100);
  }, [tasks]);

  const progress = calculateProgress();

  return <ChecklistsPresentational tasks={tasks} progress={progress} />;
}
