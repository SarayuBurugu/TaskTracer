import { useEffect } from 'react';
import { HiExclamationCircle } from 'react-icons/hi';
import styles from './ConfirmDialog.module.css';

const ConfirmDialog = ({ taskTitle, onConfirm, onCancel }) => {
  // close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onCancel]);

  return (
    <div className={styles.overlay} onClick={onCancel}>
      <div className={styles.dialog} onClick={(e) => e.stopPropagation()}>
        <div className={styles.iconWrapper}>
          <HiExclamationCircle />
        </div>
        <h2 className={styles.title}>Delete Task?</h2>
        <p className={styles.message}>
          Are you sure you want to delete{' '}
          <strong>"{taskTitle}"</strong>? This action cannot be undone.
        </p>
        <div className={styles.actions}>
          <button className={styles.cancelBtn} onClick={onCancel}>
            Cancel
          </button>
          <button className={styles.confirmBtn} onClick={onConfirm}>
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
