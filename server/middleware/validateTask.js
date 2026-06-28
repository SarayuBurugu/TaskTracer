const ApiError = require('../utils/ApiError');

const validateTask = (req, res, next) => {
  const { title, description, dueDate } = req.body;
  const errors = [];

  if (!title || title.trim().length === 0) {
    errors.push('Title is required');
  }

  if (!description || description.trim().length < 10) {
    errors.push('Description must be at least 10 characters');
  }

  if (!dueDate) {
    errors.push('Due date is required');
  } else {
    const due = new Date(dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (due < today) {
      errors.push('Due date cannot be in the past');
    }
  }

  if (errors.length > 0) {
    throw new ApiError(400, errors.join(', '));
  }

  next();
};

module.exports = validateTask;
