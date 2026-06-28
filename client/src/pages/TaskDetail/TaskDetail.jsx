import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  HiArrowLeft,
  HiPencil,
  HiTrash,
  HiCalendar,
  HiClock,
  HiRefresh,
  HiExclamation,
  HiCheckCircle,
} from 'react-icons/hi';
import taskService from '../../services/taskService';
import TaskModal from '../../components/TaskModal/TaskModal';
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog';
import Badge from '../../components/Badge/Badge';
import Loader from '../../components/Loader/Loader';
import { PRIORITY_COLORS, STATUS_COLORS, CATEGORY_COLORS } from '../../utils/constants';
import { formatDate, isOverdue } from '../../utils/helpers';
import useTasks from '../../hooks/useTasks';
import styles from './TaskDetail.module.css';

const priorityStripe = {
  Low: 'var(--priority-low)',
  Medium: 'var(--priority-medium)',
  High: 'var(--priority-high)',
};

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [editOpen, setEditOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { updateTask, deleteTask } = useTasks();

  const fetchTask = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await taskService.getTask(id);
      setTask(data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Task not found');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTask();
  }, [id]);

  const handleUpdate = async (formData) => {
    setIsSubmitting(true);
    try {
      await updateTask(id, formData);
      setEditOpen(false);
      fetchTask(); // refresh the page data
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleSubtask = async (subtaskIndex) => {
    if (!task) return;
    const updatedSubtasks = task.subtasks.map((st, idx) =>
      idx === subtaskIndex ? { ...st, completed: !st.completed } : st
    );
    try {
      setTask((prev) => ({ ...prev, subtasks: updatedSubtasks }));
      await taskService.updateTask(task._id, { subtasks: updatedSubtasks });
    } catch {
      fetchTask(); // revert on failure
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTask(id);
      navigate('/', { replace: true });
    } catch {
      setConfirmOpen(false);
    }
  };

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className={styles.page}>
        <div className={styles.center}>
          <h2>Task not found</h2>
          <p>{error}</p>
          <button className={styles.backBtn} onClick={() => navigate('/')}>
            <HiArrowLeft /> Back to all tasks
          </button>
        </div>
      </div>
    );
  }

  const overdue = isOverdue(task.dueDate, task.status);
  const totalSubtasks = task.subtasks?.length || 0;
  const completedSubtasks = task.subtasks?.filter((s) => s.completed).length || 0;
  const subtaskPercentage = totalSubtasks > 0 ? Math.round((completedSubtasks / totalSubtasks) * 100) : 0;

  return (
    <div className={styles.page}>
      {/* Back */}
      <button className={styles.backBtn} onClick={() => navigate(-1)}>
        <HiArrowLeft /> All tasks
      </button>

      {/* Header */}
      <div className={styles.header}>
        <div className={styles.titleBlock}>
          <h1 className={`${styles.title} ${task.status === 'Completed' ? styles.completedTitle : ''}`}>
            {task.title}
          </h1>
          <div className={styles.badgeRow}>
            <Badge label={task.priority} color={PRIORITY_COLORS[task.priority]} />
            <Badge label={task.status} color={STATUS_COLORS[task.status]} />
            <Badge label={task.category || 'Work'} color={CATEGORY_COLORS[task.category || 'Work']} />
            {overdue && (
              <span className={styles.overdueTag}>
                <HiExclamation /> Overdue
              </span>
            )}
          </div>
        </div>

        <div className={styles.actions}>
          <button className={styles.editBtn} onClick={() => setEditOpen(true)}>
            <HiPencil /> Edit
          </button>
          <button className={styles.deleteBtn} onClick={() => setConfirmOpen(true)}>
            <HiTrash /> Delete
          </button>
        </div>
      </div>

      {/* Main card */}
      <div className={styles.card}>
        {/* priority colour stripe */}
        <div
          className={styles.cardStripe}
          style={{ background: priorityStripe[task.priority] }}
        />

        <div className={styles.cardBody}>
          {/* Description */}
          <div className={styles.section}>
            <p className={styles.sectionLabel}>Description</p>
            <p className={styles.description}>{task.description}</p>
          </div>

          {/* Subtasks Checklist */}
          {totalSubtasks > 0 && (
            <div className={styles.section}>
              <p className={styles.sectionLabel}>Checklist / Subtasks</p>
              
              <div className={styles.subtaskProgressWrapper}>
                <span className={styles.subtaskProgressText}>
                  {completedSubtasks} of {totalSubtasks} completed ({subtaskPercentage}%)
                </span>
                <div className={styles.detailProgressTrack}>
                  <div
                    className={styles.detailProgressBar}
                    style={{ width: `${subtaskPercentage}%` }}
                  />
                </div>
              </div>

              <ul className={styles.subtasksList}>
                {task.subtasks.map((st, idx) => (
                  <li key={st._id || idx} className={styles.subtaskItem}>
                    <label className={styles.subtaskLabel}>
                      <input
                        type="checkbox"
                        checked={st.completed}
                        onChange={() => handleToggleSubtask(idx)}
                        className={styles.subtaskCheckbox}
                      />
                      <span className={`${styles.subtaskTitle} ${st.completed ? styles.subtaskCompleted : ''}`}>
                        {st.title}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Meta grid */}
          <div className={styles.metaGrid}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>
                <HiCalendar /> Due date
              </span>
              <span className={`${styles.metaValue} ${overdue ? styles.overdue : ''}`}>
                {formatDate(task.dueDate)}
                {overdue && ' — Overdue'}
              </span>
            </div>

            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>
                <HiClock /> Created
              </span>
              <span className={styles.metaValue}>{formatDate(task.createdAt)}</span>
            </div>

            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>
                <HiRefresh /> Last updated
              </span>
              <span className={styles.metaValue}>{formatDate(task.updatedAt)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Edit modal */}
      <TaskModal
        isOpen={editOpen}
        task={task}
        onClose={() => setEditOpen(false)}
        onSubmit={handleUpdate}
        isSubmitting={isSubmitting}
      />

      {/* Delete confirm */}
      {confirmOpen && (
        <ConfirmDialog
          taskTitle={task.title}
          onConfirm={handleDelete}
          onCancel={() => setConfirmOpen(false)}
        />
      )}
    </div>
  );
};

export default TaskDetail;
