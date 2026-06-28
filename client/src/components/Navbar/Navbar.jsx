import { HiClipboardList, HiLogout, HiMoon, HiSun } from 'react-icons/hi';
import { useAuth } from '../../context/AuthContext';
import styles from './Navbar.module.css';

const Navbar = ({ theme, onToggleTheme }) => {
  const { user, logout } = useAuth();

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  return (
    <nav className={styles.navbar}>
      <div className={styles.brand}>
        <HiClipboardList className={styles.logo} />
        <span className={styles.brandName}>Task<span>Tracker</span></span>
      </div>

      <div className={styles.right}>
        {user && (
          <>
            <div className={styles.hints}>
              <span className={styles.hint}>
                <span className={styles.kbd}>Ctrl K</span> Search
              </span>
              <span className={styles.hint}>
                <span className={styles.kbd}>Ctrl N</span> New task
              </span>
            </div>

            <div className={styles.divider} />

            <div className={styles.userSection}>
              <div className={styles.avatar} title={user.name}>{initials}</div>
              <span className={styles.userName}>{user.name.split(' ')[0]}</span>
            </div>

            <button className={styles.logoutBtn} onClick={logout} title="Sign out">
              <HiLogout /> Sign out
            </button>
          </>
        )}

        <button
          className={styles.themeBtn}
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <HiSun /> : <HiMoon />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
