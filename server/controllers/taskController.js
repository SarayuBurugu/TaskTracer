const mongoose = require('mongoose');
const Task = require('../models/Task');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

// @desc    Get all tasks with search, filter, sort, pagination (scoped to user)
// @route   GET /api/tasks
const getAllTasks = asyncHandler(async (req, res) => {
  const { search, priority, status, category, sort, page = 1, limit = 12 } = req.query;

  // Always scope tasks to the logged-in user
  const query = { user: req.user._id };

  // search by title (case-insensitive)
  if (search) {
    query.title = { $regex: search, $options: 'i' };
  }

  // filter by priority
  if (priority && priority !== 'All') {
    query.priority = priority;
  }

  // filter by status
  if (status && status !== 'All') {
    query.status = status;
  }

  // filter by category
  if (category && category !== 'All') {
    query.category = category;
  }

  // figure out sort order
  let sortOption = { createdAt: -1 }; // default: newest first
  if (sort === 'oldest') sortOption = { createdAt: 1 };
  if (sort === 'dueDate') sortOption = { dueDate: 1 };
  if (sort === 'priority') {
    sortOption = { priority: -1, createdAt: -1 };
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const [tasks, total] = await Promise.all([
    Task.find(query).sort(sortOption).skip(skip).limit(parseInt(limit)),
    Task.countDocuments(query),
  ]);

  // grab stats for the dashboard scoped to the current user
  const stats = await Task.aggregate([
    { $match: { user: req.user._id } },
    {
      $group: {
        _id: null,
        total: { $sum: 1 },
        pending: {
          $sum: { $cond: [{ $eq: ['$status', 'Pending'] }, 1, 0] },
        },
        inProgress: {
          $sum: { $cond: [{ $eq: ['$status', 'In Progress'] }, 1, 0] },
        },
        completed: {
          $sum: { $cond: [{ $eq: ['$status', 'Completed'] }, 1, 0] },
        },
        highPriority: {
          $sum: { $cond: [{ $eq: ['$priority', 'High'] }, 1, 0] },
        },
      },
    },
  ]);

  const dashboardStats = stats[0] || {
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
    highPriority: 0,
  };

  res.status(200).json({
    success: true,
    data: tasks,
    stats: dashboardStats,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      pages: Math.ceil(total / parseInt(limit)),
    },
  });
});

// @desc    Get single task
// @route   GET /api/tasks/:id
const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });

  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  res.status(200).json({ success: true, data: task });
});

// @desc    Create task
// @route   POST /api/tasks
const createTask = asyncHandler(async (req, res) => {
  // Associate new task with logged in user
  const taskData = { ...req.body, user: req.user._id };
  const task = await Task.create(taskData);
  res.status(201).json({ success: true, data: task });
});

// @desc    Update task
// @route   PUT /api/tasks/:id
const updateTask = asyncHandler(async (req, res) => {
  let task = await Task.findOne({ _id: req.params.id, user: req.user._id });

  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(200).json({ success: true, data: task });
});

// @desc    Delete task
// @route   DELETE /api/tasks/:id
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });

  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });

  res.status(200).json({ success: true, data: {}, message: 'Task deleted' });
});

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
