import { HiInboxIn, HiPlus } from 'react-icons/hi';
import styles from './EmptyState.module.css';

const EmptyState = ({ onCreateClick }) => {
  return (
    <div className={styles.emptyState}>
      <HiInboxIn className={styles.illustration} />
      <h2 className={styles.title}>No tasks yet</h2>
      <p className={styles.subtitle}>
        Create your first task to get started!
      </p>
      <button className={styles.createBtn} onClick={onCreateClick}>
        <HiPlus /> Create Task
      </button>
    </div>
  );
};

export default EmptyState;
