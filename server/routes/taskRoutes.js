const express = require('express');
const router = express.Router();
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const validateTask = require('../middleware/validateTask');

router.route('/').get(getAllTasks).post(validateTask, createTask);

router.route('/:id').get(getTaskById).put(updateTask).delete(deleteTask);

module.exports = router;
