import { getRelativeTime } from '../../utils/helpers';
import styles from './RecentActivity.module.css';

const RecentActivity = ({ activities }) => {
  return (
    <div className={styles.activity}>
      <h3 className={styles.activityTitle}>Recent Activity</h3>

      {activities.length === 0 ? (
        <p className={styles.empty}>No activity yet — start by creating a task!</p>
      ) : (
        <ul className={styles.list}>
          {activities.map((item) => (
            <li key={item.id} className={styles.item}>
              <span className={styles.dot} />
              <span>{item.action}</span>
              <span className={styles.taskName} title={item.taskTitle}>
                "{item.taskTitle}"
              </span>
              <span className={styles.time}>{getRelativeTime(item.timestamp)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RecentActivity;
