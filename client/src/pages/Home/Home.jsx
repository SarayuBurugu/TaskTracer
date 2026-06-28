import { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HiPlus } from 'react-icons/hi';

import useTasks from '../../hooks/useTasks';
import Dashboard from '../../components/Dashboard/Dashboard';
import SearchBar from '../../components/SearchBar/SearchBar';
import FilterBar from '../../components/FilterBar/FilterBar';
import TaskGrid from '../../components/TaskGrid/TaskGrid';
import TaskModal from '../../components/TaskModal/TaskModal';
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog';
import EmptyState from '../../components/EmptyState/EmptyState';
import ProgressBar from '../../components/ProgressBar/ProgressBar';
import RecentActivity from '../../components/RecentActivity/RecentActivity';
import styles from './Home.module.css';

const Home = () => {
  const {
    tasks,
    stats,
    pagination,
    loading,
    recentActivity,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
  } = useTasks();

  // read query params from URL (set when clicking dashboard stat cards)
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    priority: searchParams.get('priority') || 'All',
    status: searchParams.get('status') || 'All',
    sort: 'newest',
  });
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmTask, setConfirmTask] = useState(null);

  const searchRef = useRef(null);

  // sync URL query params → filters when navigating here from Dashboard cards
  useEffect(() => {
    const priority = searchParams.get('priority') || 'All';
    const status = searchParams.get('status') || 'All';
    setFilters((prev) => ({ ...prev, priority, status }));
    setPage(1);
  }, [searchParams]);

  // debounced fetch
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTasks({
        search: searchTerm,
        priority: filters.priority,
        status: filters.status,
        sort: filters.sort,
        page,
      });
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm, filters, page, fetchTasks]);

  // keyboard shortcuts
  useEffect(() => {
    const handleKey = (e) => {
      if (e.ctrlKey && e.key === 'n') { e.preventDefault(); openCreateModal(); }
      if (e.ctrlKey && e.key === 'k') { e.preventDefault(); searchRef.current?.focus(); }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  const openCreateModal = () => { setEditingTask(null); setModalOpen(true); };
  const openEditModal = (task) => { setEditingTask(task); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditingTask(null); };

  const refetch = () =>
    fetchTasks({
      search: searchTerm,
      priority: filters.priority,
      status: filters.status,
      sort: filters.sort,
      page,
    });

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      if (editingTask) await updateTask(editingTask._id, formData);
      else await createTask(formData);
      closeModal();
      refetch();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteTask(confirmTask._id);
      setConfirmTask(null);
      refetch();
    } catch {
      setConfirmTask(null);
    }
  };

  const handleFilterChange = useCallback((newFilters) => {
    setFilters(newFilters);
    setPage(1);
    // clear URL query params when manually changing filters
    setSearchParams({});
  }, [setSearchParams]);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setPage(1);
  };

  return (
    <main className={styles.page}>
      <Dashboard stats={stats} />
      <ProgressBar stats={stats} />

      {recentActivity.length > 0 && <RecentActivity activities={recentActivity} />}

      <div className={styles.topBar}>
        <div className={styles.controlsRow}>
          <SearchBar ref={searchRef} value={searchTerm} onChange={handleSearchChange} />
          <FilterBar filters={filters} onFilterChange={handleFilterChange} />
        </div>
        <button className={styles.createBtn} onClick={openCreateModal} id="create-task-btn">
          <HiPlus /> New Task
        </button>
      </div>

      {!loading && (
        <p className={styles.resultCount}>
          {pagination.total} task{pagination.total !== 1 ? 's' : ''}
          {(filters.priority !== 'All' || filters.status !== 'All') && ' matching current filters'}
        </p>
      )}

      {!loading && tasks.length === 0 ? (
        <EmptyState onCreateClick={openCreateModal} />
      ) : (
        <TaskGrid
          tasks={tasks}
          loading={loading}
          onEdit={openEditModal}
          onDelete={(task) => setConfirmTask(task)}
        />
      )}

      {pagination.pages > 1 && (
        <div className={styles.pagination}>
          <button
            className={styles.pageBtn}
            onClick={() => setPage((p) => p - 1)}
            disabled={page === 1}
          >
            ← Prev
          </button>
          <span className={styles.pageInfo}>Page {page} of {pagination.pages}</span>
          <button
            className={styles.pageBtn}
            onClick={() => setPage((p) => p + 1)}
            disabled={page === pagination.pages}
          >
            Next →
          </button>
        </div>
      )}

      <TaskModal
        isOpen={modalOpen}
        task={editingTask}
        onClose={closeModal}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
      />

      {confirmTask && (
        <ConfirmDialog
          taskTitle={confirmTask.title}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setConfirmTask(null)}
        />
      )}
    </main>
  );
};

export default Home;
