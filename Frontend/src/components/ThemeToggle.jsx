import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../utils/theme';

function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
  return (
    <button type="button" onClick={toggleTheme} className={`btn btn-ghost btn-circle ${className}`} aria-label={label} title={label}>
      {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}

export default ThemeToggle;
