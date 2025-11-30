import create from 'zustand';
import { persist } from 'zustand/middleware';

// Task type for todos + nested checklists
export type Task = {
  id: string;
  title: string;
  done: boolean;
  children?: Task[];
};

type State = {
  tasks: Task[];
  addTask: (task: Task) => void;
  toggleTask: (id: string) => void;

  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
};

export const useAppStore = create<State>()(
  persist(
    (set, get) => ({
      // ----- TASK MANAGEMENT -----
      tasks: [],

      addTask: (task) => {
        set({ tasks: [...get().tasks, task] });
      },

      toggleTask: (id) => {
        const toggleRecursive = (items: Task[]): Task[] => {
          return items.map((t) => {
            if (t.id === id) {
              return { ...t, done: !t.done };
            }
            if (t.children) {
              return { ...t, children: toggleRecursive(t.children) };
            }
            return t;
          });
        };

        set({ tasks: toggleRecursive(get().tasks) });
      },

      // ----- THEME -----
      theme: 'light',

      setTheme: (theme) => {
        set({ theme });
      },
    }),
    {
      name: 'superapp-storage', // key in AsyncStorage
    }
  )
);
