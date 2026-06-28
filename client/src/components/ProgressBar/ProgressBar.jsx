import styles from './ProgressBar.module.css';

const ProgressBar = ({ stats }) => {
  const percent =
    stats.total === 0
      ? 0
      : Math.round((stats.completed / stats.total) * 100);

  return (
    <div className={styles.progressWrapper}>
      <div className={styles.progressLabel}>
        <span className={styles.progressText}>Overall Progress</span>
        <span className={styles.progressPercent}>{percent}% Complete</span>
      </div>
      <div className={styles.progressTrack}>
        <div
          className={styles.progressFill}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
