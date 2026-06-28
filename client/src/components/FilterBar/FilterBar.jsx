import { PRIORITIES, STATUSES, CATEGORIES, SORT_OPTIONS } from '../../utils/constants';
import styles from './FilterBar.module.css';

const FilterBar = ({ filters, onFilterChange }) => {
  const handleChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  return (
    <div className={styles.filterBar}>
      <select
        className={styles.select}
        value={filters.priority}
        onChange={(e) => handleChange('priority', e.target.value)}
        aria-label="Filter by priority"
      >
        <option value="All">All Priorities</option>
        {PRIORITIES.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>

      <select
        className={styles.select}
        value={filters.status}
        onChange={(e) => handleChange('status', e.target.value)}
        aria-label="Filter by status"
      >
        <option value="All">All Statuses</option>
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <select
        className={styles.select}
        value={filters.category || 'All'}
        onChange={(e) => handleChange('category', e.target.value)}
        aria-label="Filter by category"
      >
        <option value="All">All Categories</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <select
        className={styles.select}
        value={filters.sort}
        onChange={(e) => handleChange('sort', e.target.value)}
        aria-label="Sort tasks"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterBar;
