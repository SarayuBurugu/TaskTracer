const Task = require('../models/Task');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

// @desc    Get all tasks with search, filter, sort, pagination
// @route   GET /api/tasks
const getAllTasks = asyncHandler(async (req, res) => {
  const { search, priority, status, sort, page = 1, limit = 12 } = req.query;

  const query = {};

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

  // figure out sort order
  let sortOption = { createdAt: -1 }; // default: newest first
  if (sort === 'oldest') sortOption = { createdAt: 1 };
  if (sort === 'dueDate') sortOption = { dueDate: 1 };
  if (sort === 'priority') {
    // custom sort: High > Medium > Low
    sortOption = { priority: -1, createdAt: -1 };
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const [tasks, total] = await Promise.all([
    Task.find(query).sort(sortOption).skip(skip).limit(parseInt(limit)),
    Task.countDocuments(query),
  ]);

  // grab stats for the dashboard (always based on all tasks, not filtered)
  const stats = await Task.aggregate([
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
  const task = await Task.findById(req.params.id);

  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  res.status(200).json({ success: true, data: task });
});

// @desc    Create task
// @route   POST /api/tasks
const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create(req.body);
  res.status(201).json({ success: true, data: task });
});

// @desc    Update task
// @route   PUT /api/tasks/:id
const updateTask = asyncHandler(async (req, res) => {
  let task = await Task.findById(req.params.id);

  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({ success: true, data: task });
});

// @desc    Delete task
// @route   DELETE /api/tasks/:id
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    throw new ApiError(404, 'Task not found');
  }

  await Task.findByIdAndDelete(req.params.id);

  res.status(200).json({ success: true, data: {}, message: 'Task deleted' });
});

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
