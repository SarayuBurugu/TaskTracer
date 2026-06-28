import { Link } from 'react-router-dom';
import { HiPencil, HiTrash, HiCalendar, HiClock, HiCheckCircle } from 'react-icons/hi';
import Badge from '../Badge/Badge';
import { PRIORITY_COLORS, STATUS_COLORS, CATEGORY_COLORS } from '../../utils/constants';
import { formatDate, isOverdue, truncateText } from '../../utils/helpers';
import styles from './TaskCard.module.css';

const priorityClassMap = {
  Low: styles.priorityLow,
  Medium: styles.priorityMedium,
  High: styles.priorityHigh,
};

const TaskCard = ({ task, onEdit, onDelete }) => {
  const overdue = isOverdue(task.dueDate, task.status);
  const isCompleted = task.status === 'Completed';

  const totalSubtasks = task.subtasks?.length || 0;
  const completedSubtasks = task.subtasks?.filter((s) => s.completed).length || 0;
  const subtaskPercentage = totalSubtasks > 0 ? Math.round((completedSubtasks / totalSubtasks) * 100) : 0;

  const handleEdit = (e) => {
    e.preventDefault(); // don't navigate
    e.stopPropagation();
    onEdit(task);
  };

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onDelete(task);
  };

  return (
    <Link
      to={`/task/${task._id}`}
      className={[
        styles.card,
        priorityClassMap[task.priority],
        isCompleted ? styles.completed : '',
        overdue ? styles.overdue : '',
      ].filter(Boolean).join(' ')}
      aria-label={`View task: ${task.title}`}
    >
      {/* "View →" chip shown on hover via CSS */}
      <span className={styles.viewChip}>View →</span>

      <div className={styles.cardInner}>
        <h3 className={`${styles.title} ${isCompleted ? styles.completedTitle : ''}`}>
          {task.title}
        </h3>

        <p className={styles.description}>
          {truncateText(task.description, 100)}
        </p>

        <div className={styles.badges}>
          <Badge label={task.priority} color={PRIORITY_COLORS[task.priority]} />
          <Badge label={task.status} color={STATUS_COLORS[task.status]} />
          <Badge label={task.category || 'Work'} color={CATEGORY_COLORS[task.category || 'Work']} />
        </div>

        {/* Subtask checklist summary */}
        {totalSubtasks > 0 && (
          <div className={styles.subtaskSummary}>
            <div className={styles.subtaskText}>
              <HiCheckCircle className={styles.subtaskIcon} />
              <span>
                {completedSubtasks} of {totalSubtasks} subtasks ({subtaskPercentage}%)
              </span>
            </div>
            <div className={styles.miniProgressTrack}>
              <div
                className={styles.miniProgressBar}
                style={{ width: `${subtaskPercentage}%` }}
              />
            </div>
          </div>
        )}

        <div className={styles.meta}>
          <div className={styles.metaRow}>
            <HiCalendar className={styles.metaIcon} />
            <span className={overdue ? styles.overdueText : ''}>
              Due {formatDate(task.dueDate)}{overdue ? ' · Overdue' : ''}
            </span>
          </div>
          <div className={styles.metaRow}>
            <HiClock className={styles.metaIcon} />
            <span>Added {formatDate(task.createdAt)}</span>
          </div>
        </div>
      </div>

      {/* Buttons — use stopPropagation so they don't trigger the Link */}
      <div className={styles.cardActions}>
        <button
          className={styles.editBtn}
          onClick={handleEdit}
          id={`edit-task-${task._id}`}
          aria-label={`Edit ${task.title}`}
        >
          <HiPencil /> Edit
        </button>
        <button
          className={styles.deleteBtn}
          onClick={handleDelete}
          id={`delete-task-${task._id}`}
          aria-label={`Delete ${task.title}`}
        >
          <HiTrash /> Delete
        </button>
      </div>
    </Link>
  );
};

export default TaskCard;
