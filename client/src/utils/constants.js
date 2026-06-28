export const PRIORITIES = ['Low', 'Medium', 'High'];
export const STATUSES = ['Pending', 'In Progress', 'Completed'];
export const CATEGORIES = ['Work', 'Personal', 'Shopping', 'Health', 'Finance', 'Other'];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'dueDate', label: 'Due Date' },
  { value: 'priority', label: 'Priority' },
];

export const PRIORITY_COLORS = {
  Low: 'var(--priority-low)',
  Medium: 'var(--priority-medium)',
  High: 'var(--priority-high)',
};

export const STATUS_COLORS = {
  Pending: 'var(--status-pending)',
  'In Progress': 'var(--status-progress)',
  Completed: 'var(--status-completed)',
};

export const CATEGORY_COLORS = {
  Work: '#3b82f6',
  Personal: '#8b5cf6',
  Shopping: '#ec4899',
  Health: '#10b981',
  Finance: '#f59e0b',
  Other: '#6b7280',
};

export const SHORTCUTS = {
  CLOSE: { key: 'Escape', ctrl: false, label: 'Esc' },
};
