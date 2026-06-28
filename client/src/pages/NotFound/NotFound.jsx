import { Link } from 'react-router-dom';
import { HiHome } from 'react-icons/hi';
import styles from './NotFound.module.css';

const NotFound = () => {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <div className={styles.code}>404</div>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.subtitle}>
          The page you're looking for doesn't exist or was moved.
          Happens to the best of us.
        </p>
        <Link to="/" className={styles.homeBtn}>
          <HiHome /> Back to home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
