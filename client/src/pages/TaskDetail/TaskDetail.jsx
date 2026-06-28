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
} from 'react-icons/hi';
import taskService from '../../services/taskService';
import TaskModal from '../../components/TaskModal/TaskModal';
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog';
import Badge from '../../components/Badge/Badge';
import Loader from '../../components/Loader/Loader';
import { PRIORITY_COLORS, STATUS_COLORS } from '../../utils/constants';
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
