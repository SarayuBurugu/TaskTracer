import { useState, useCallback } from 'react';
import taskService from '../services/taskService';
import toast from 'react-hot-toast';

const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
    highPriority: 0,
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    pages: 0,
  });
  const [loading, setLoading] = useState(true);
  const [recentActivity, setRecentActivity] = useState([]);

  const addActivity = (action, taskTitle) => {
    const entry = {
      id: Date.now(),
      action,
      taskTitle,
      timestamp: new Date().toISOString(),
    };
    setRecentActivity((prev) => [entry, ...prev].slice(0, 5));
  };

  const fetchTasks = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const { data } = await taskService.getAllTasks(params);
      setTasks(data.data);
      setStats(data.stats);
      setPagination(data.pagination);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = async (taskData) => {
    try {
      const { data } = await taskService.createTask(taskData);
      toast.success('Task created successfully! 🎉');
      addActivity('Created', data.data.title);
      return data.data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to create task';
      toast.error(msg);
      throw err;
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const { data } = await taskService.updateTask(id, taskData);
      toast.success('Task updated successfully!');
      addActivity('Updated', data.data.title);
      return data.data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update task';
      toast.error(msg);
      throw err;
    }
  };

  const deleteTask = async (id) => {
    try {
      // find the task title before deleting for the activity log
      const task = tasks.find((t) => t._id === id);
      await taskService.deleteTask(id);
      toast.success('Task deleted');
      addActivity('Deleted', task?.title || 'Unknown');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete task');
      throw err;
    }
  };

  return {
    tasks,
    stats,
    pagination,
    loading,
    recentActivity,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
  };
};

export default useTasks;
