const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');
const authRoutes = require('./routes/authRoutes');
const protect = require('./middleware/protect');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// public routes
app.use('/api/auth', authRoutes);

// protected routes — all task endpoints require a valid JWT
app.use('/api/tasks', protect, taskRoutes);

// health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 404 for unmatched routes
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// error handler (must be last)
app.use(errorHandler);

module.exports = app;
