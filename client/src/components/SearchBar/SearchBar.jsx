import { forwardRef } from 'react';
import { HiSearch } from 'react-icons/hi';
import styles from './SearchBar.module.css';

const SearchBar = forwardRef(({ value, onChange }, ref) => {
  return (
    <div className={styles.searchWrapper}>
      <HiSearch className={styles.searchIcon} />
      <input
        ref={ref}
        type="text"
        className={styles.searchInput}
        placeholder="Search tasks..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        id="search-input"
      />
    </div>
  );
});

SearchBar.displayName = 'SearchBar';

export default SearchBar;
