import { HiMoon, HiSun } from 'react-icons/hi';
import styles from './ThemeToggle.module.css';

const ThemeToggle = ({ theme, onToggle }) => {
  return (
    <button
      className={styles.toggleBtn}
      onClick={onToggle}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? <HiSun /> : <HiMoon />}
    </button>
  );
};

export default ThemeToggle;
