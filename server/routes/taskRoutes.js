const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// Bug 23: GET route without error handling
router.get('/', async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// Bug 24: POST route with no validation
router.post('/', async (req, res) => {
  // Bug 25: Direct use of req.body without validation
  const task = new Task(req.body);
  // Bug 26: No error handling for save operation
  await task.save();
  res.json(task);
});

// Bug 27: DELETE route with wrong parameter extraction
router.delete('/:id', async (req, res) => {
  // Bug 28: Using wrong method name
  await Task.remove({ _id: req.params.id });
  // Bug 29: Sending success without checking if task existed
  res.json({ message: 'Task deleted' });
});

// Bug 30: PUT route completely missing

module.exports = router;