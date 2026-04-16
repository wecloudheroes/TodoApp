const express = require('express');
const { body, validationResult } = require('express-validator');
const Task = require('../models/Task');
const authenticate = require('../middleware/auth');

const router = express.Router();

// All task routes require authentication
router.use(authenticate);

// GET /api/tasks — retrieve all tasks for logged-in user
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/tasks — create a new task
router.post(
  '/',
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('priority').optional().isIn(['low', 'medium', 'high']).withMessage('Invalid priority'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const { title, description, dueDate, priority } = req.body;
      const task = await Task.create({ title, description, dueDate, priority, user: req.userId });
      res.status(201).json(task);
    } catch {
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// PUT /api/tasks/:id — update a task
router.put(
  '/:id',
  [
    body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
    body('priority').optional().isIn(['low', 'medium', 'high']).withMessage('Invalid priority'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const task = await Task.findOne({ _id: req.params.id, user: req.userId });
      if (!task) return res.status(404).json({ message: 'Task not found' });

      const { title, description, dueDate, priority, completed } = req.body;
      if (title !== undefined) task.title = title;
      if (description !== undefined) task.description = description;
      if (dueDate !== undefined) task.dueDate = dueDate;
      if (priority !== undefined) task.priority = priority;
      if (completed !== undefined) task.completed = completed;

      await task.save();
      res.json(task);
    } catch {
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// DELETE /api/tasks/:id — delete a task
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
