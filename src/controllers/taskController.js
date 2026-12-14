const Task = require('../models/Task');

const ALLOWED_FIELDS = ['title', 'description', 'isCompleted', 'dueDate'];

// Keep only the fields we allow, ignore everything else
const pickAllowed = (body = {}) =>
  Object.fromEntries(
    Object.entries(body).filter(([key]) => ALLOWED_FIELDS.includes(key))
  );

// CREATE: POST /api/tasks
exports.createTask = async (req, res, next) => {
  try {
    const task = await Task.create(pickAllowed(req.body));
    res.status(201).json(task);
  } catch (err) {
    next(err); // ValidationError becomes 400 in errorHandler
  }
};

// READ ALL: GET /api/tasks?completed=true
exports.getTasks = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.completed !== undefined) {
      if (!['true', 'false'].includes(req.query.completed)) {
        return res
          .status(400)
          .json({ error: 'Query parameter "completed" must be true or false' });
      }
      filter.isCompleted = req.query.completed === 'true';
    }
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (err) {
    next(err);
  }
};

// READ ONE: GET /api/tasks/:id
exports.getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
};

// UPDATE: PUT (title required) and PATCH (partial)
const buildUpdateHandler = (requireTitle) => async (req, res, next) => {
  try {
    const data = pickAllowed(req.body);

    if (Object.keys(data).length === 0) {
      return res.status(400).json({ error: 'No valid fields provided to update' });
    }
    if (requireTitle && data.title === undefined) {
      return res.status(400).json({ error: 'Title is required for PUT requests' });
    }
    if (
      data.title !== undefined &&
      (typeof data.title !== 'string' || data.title.trim() === '')
    ) {
      return res.status(400).json({ error: 'Title must be a non-empty string' });
    }

    const updated = await Task.findByIdAndUpdate(req.params.id, data, {
      returnDocument: 'after',
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
};

exports.putTask = buildUpdateHandler(true);
exports.patchTask = buildUpdateHandler(false);

// DELETE: DELETE /api/tasks/:id
exports.deleteTask = async (req, res, next) => {
  try {
    const deleted = await Task.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (err) {
    next(err);
  }
};
