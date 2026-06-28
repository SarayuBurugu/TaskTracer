import TaskCard from '../TaskCard/TaskCard';
import SkeletonCard from '../SkeletonCard/SkeletonCard';
import styles from './TaskGrid.module.css';

const TaskGrid = ({ tasks, loading, onEdit, onDelete }) => {
  if (loading) {
    // show 6 skeleton placeholders while fetching
    return (
      <div className={styles.grid}>
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TaskGrid;
