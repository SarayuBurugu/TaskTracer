import { useState, useEffect, useRef } from 'react';
import { PRIORITIES, STATUSES } from '../../utils/constants';
import { getTodayString } from '../../utils/helpers';
import styles from './TaskForm.module.css';

const emptyForm = {
  title: '',
  description: '',
  priority: 'Medium',
  status: 'Pending',
  dueDate: '',
};

const TaskForm = ({ initialData, onSubmit, onCancel, isSubmitting }) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const titleRef = useRef(null);

  // pre-fill form when editing
  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || '',
        description: initialData.description || '',
        priority: initialData.priority || 'Medium',
        status: initialData.status || 'Pending',
        dueDate: initialData.dueDate
          ? initialData.dueDate.split('T')[0]
          : '',
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialData]);

  // auto-focus title field
  useEffect(() => {
    setTimeout(() => titleRef.current?.focus(), 50);
  }, []);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (form.description.trim().length < 10)
      errs.description = 'Description must be at least 10 characters';
    if (!form.dueDate) {
      errs.dueDate = 'Due date is required';
    } else if (form.dueDate < getTodayString()) {
      errs.dueDate = 'Due date cannot be in the past';
    }
    return errs;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    // clear error on change
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSubmit(form);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {/* Title */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="task-title">
          Title *
        </label>
        <input
          ref={titleRef}
          id="task-title"
          type="text"
          className={`${styles.input} ${errors.title ? styles.error : ''}`}
          placeholder="e.g. Design the landing page"
          value={form.title}
          onChange={(e) => handleChange('title', e.target.value)}
          maxLength={100}
        />
        {errors.title && (
          <span className={styles.errorMsg}>{errors.title}</span>
        )}
      </div>

      {/* Description */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="task-description">
          Description *
        </label>
        <textarea
          id="task-description"
          className={`${styles.textarea} ${errors.description ? styles.error : ''}`}
          placeholder="Describe the task in at least 10 characters..."
          value={form.description}
          onChange={(e) => handleChange('description', e.target.value)}
        />
        {errors.description && (
          <span className={styles.errorMsg}>{errors.description}</span>
        )}
      </div>

      {/* Priority + Status row */}
      <div className={styles.fieldGroup}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="task-priority">
            Priority
          </label>
          <select
            id="task-priority"
            className={styles.select}
            value={form.priority}
            onChange={(e) => handleChange('priority', e.target.value)}
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="task-status">
            Status
          </label>
          <select
            id="task-status"
            className={styles.select}
            value={form.status}
            onChange={(e) => handleChange('status', e.target.value)}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Due Date */}
      <div className={styles.field}>
        <label className={styles.label} htmlFor="task-due">
          Due Date *
        </label>
        <input
          id="task-due"
          type="date"
          className={`${styles.input} ${errors.dueDate ? styles.error : ''}`}
          value={form.dueDate}
          min={getTodayString()}
          onChange={(e) => handleChange('dueDate', e.target.value)}
        />
        {errors.dueDate && (
          <span className={styles.errorMsg}>{errors.dueDate}</span>
        )}
      </div>

      {/* Actions */}
      <div className={styles.actions}>
        <button type="button" className={styles.cancelBtn} onClick={onCancel}>
          Cancel
        </button>
        <button
          type="submit"
          className={styles.submitBtn}
          disabled={isSubmitting}
        >
          {isSubmitting
            ? 'Saving...'
            : initialData
            ? 'Update Task'
            : 'Create Task'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
