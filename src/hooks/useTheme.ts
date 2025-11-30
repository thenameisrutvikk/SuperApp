import { useAppStore } from '../store/useAppStore';
import { useEffect } from 'react';

// Theme hook following assignment rules
export const useTheme = () => {
  const theme = useAppStore((s) => s.theme);
  const setTheme = useAppStore((s) => s.setTheme);

  // Optional: Sync with system theme (if needed)
  useEffect(() => {
    // Example:
    // Appearance.addChangeListener(({ colorScheme }) => {
    //   setTheme(colorScheme === 'dark' ? 'dark' : 'light');
    // });
  }, []);

  return { theme, setTheme };
};
