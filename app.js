const express = require('express');
const taskRoutes = require('./src/routes/taskRoutes');
const notFound = require('./src/middleware/notFound');
const errorHandler = require('./src/middleware/errorHandler');

const app = express();

// Parse JSON bodies safely (10kb limit)
app.use(express.json({ limit: '10kb' }));

app.get('/', (req, res) => {
  res.status(200).json({ message: 'To-Do REST API is running' });
});

app.use('/api/tasks', taskRoutes);

// Only for demonstrating the global error handler
if (process.env.NODE_ENV !== 'production') {
  app.get('/api/test-error', (req, res, next) => {
    next(new Error('Simulated server crash'));
  });
}

// These two must stay at the very end
app.use(notFound);
app.use(errorHandler);

module.exports = app;
