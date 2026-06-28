import styles from './SkeletonCard.module.css';

const SkeletonCard = () => {
  return (
    <div className={styles.skeleton}>
      <div className={styles.skeletonHeader} />
      <div className={styles.skeletonBody} />
      <div className={styles.skeletonBody} />
      <div className={styles.skeletonBodyShort} />
      <div className={styles.skeletonBadges}>
        <div className={styles.skeletonBadge} />
        <div className={styles.skeletonBadge} />
      </div>
    </div>
  );
};

export default SkeletonCard;
