import { useEffect } from 'react';
import { HiX } from 'react-icons/hi';
import TaskForm from '../TaskForm/TaskForm';
import styles from './TaskModal.module.css';

const TaskModal = ({ task, isOpen, onClose, onSubmit, isSubmitting }) => {
  // close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isEditing = Boolean(task);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>
            {isEditing ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close modal"
          >
            <HiX />
          </button>
        </div>

        <TaskForm
          initialData={task}
          onSubmit={onSubmit}
          onCancel={onClose}
          isSubmitting={isSubmitting}
        />
      </div>
    </div>
  );
};

export default TaskModal;
