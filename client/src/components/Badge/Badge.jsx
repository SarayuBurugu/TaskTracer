import styles from './Badge.module.css';

const Badge = ({ label, color }) => {
  return (
    <span
      className={styles.badge}
      style={{
        backgroundColor: `${color}20`,
        color: color,
        border: `1px solid ${color}40`,
      }}
    >
      {label}
    </span>
  );
};

export default Badge;
