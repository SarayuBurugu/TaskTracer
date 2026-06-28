import { useNavigate } from 'react-router-dom';
import {
  HiCollection,
  HiClock,
  HiRefresh,
  HiCheckCircle,
  HiExclamation,
} from 'react-icons/hi';
import styles from './Dashboard.module.css';

const Dashboard = ({ stats }) => {
  const navigate = useNavigate();

  const cards = [
    {
      label: 'Total Tasks',
      value: stats.total,
      icon: <HiCollection />,
      className: styles.total,
      // clicking "total" clears filters → go to home
      onClick: () => navigate('/'),
    },
    {
      label: 'Pending',
      value: stats.pending,
      icon: <HiClock />,
      className: styles.pending,
      onClick: () => navigate('/?status=Pending'),
    },
    {
      label: 'In Progress',
      value: stats.inProgress,
      icon: <HiRefresh />,
      className: styles.inProgress,
      onClick: () => navigate('/?status=In+Progress'),
    },
    {
      label: 'Completed',
      value: stats.completed,
      icon: <HiCheckCircle />,
      className: styles.completed,
      onClick: () => navigate('/?status=Completed'),
    },
    {
      label: 'High Priority',
      value: stats.highPriority,
      icon: <HiExclamation />,
      className: styles.highPriority,
      onClick: () => navigate('/?priority=High'),
    },
  ];

  return (
    <div className={styles.dashboard}>
      {cards.map((card) => (
        <button
          key={card.label}
          className={`${styles.card} ${card.className}`}
          onClick={card.onClick}
          title={`Filter by ${card.label}`}
        >
          <div className={styles.cardTop}>
            <div className={styles.iconBox}>{card.icon}</div>
            <span className={styles.trendBadge}>{card.value}</span>
          </div>
          <div className={styles.value}>{card.value}</div>
          <div className={styles.label}>{card.label}</div>
        </button>
      ))}
    </div>
  );
};

export default Dashboard;
