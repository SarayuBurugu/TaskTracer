export const PRIORITIES = ['Low', 'Medium', 'High'];
export const STATUSES = ['Pending', 'In Progress', 'Completed'];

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

// keyboard shortcut config
export const SHORTCUTS = {
  NEW_TASK: { key: 'n', ctrl: true, label: 'Ctrl+N' },
  SEARCH: { key: 'k', ctrl: true, label: 'Ctrl+K' },
  CLOSE: { key: 'Escape', ctrl: false, label: 'Esc' },
};
