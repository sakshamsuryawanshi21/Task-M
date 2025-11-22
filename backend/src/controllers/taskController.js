const { readDb, writeDb } = require("../modals/db");
const crypto = require("crypto");

// LIST TASKS (SEARCH + PAGINATION)
exports.getTasks = async (req, res) => {
  try {
    const { q = "", page = 1, limit = 5 } = req.query;
    const db = await readDb();

    let filtered = db.tasks || [];

    if (q) {
      const query = q.toLowerCase();
      filtered = filtered.filter(
        t =>
          t.title.toLowerCase().includes(query) ||
          t.description.toLowerCase().includes(query)
      );
    }

    const start = (page - 1) * limit;
    const paginated = filtered.slice(start, start + parseInt(limit));

    res.json({
      tasks: paginated,
      total: filtered.length,
    });
  } catch (err) {
    console.error("Error getting tasks:", err);
    res.status(500).json({ error: "Failed to get tasks" });
  }
};

// CREATE TASK
exports.createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    // Validation
    if (!title || !title.trim()) {
      return res.status(400).json({ error: "Title is required" });
    }
    if (!description || !description.trim()) {
      return res.status(400).json({ error: "Description is required" });
    }
    if (title.length > 100) {
      return res.status(400).json({ error: "Title must be less than 100 characters" });
    }
    if (description.length > 500) {
      return res.status(400).json({ error: "Description must be less than 500 characters" });
    }

    const db = await readDb();

    const newTask = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      createdAt: new Date().toISOString(),
    };

    db.tasks = db.tasks || [];
    db.tasks.push(newTask);

    // LOG ACTION
    db.logs = db.logs || [];
    db.logs.push({
      timestamp: new Date().toISOString(),
      action: "Create Task",
      taskId: newTask.id,
      updatedContent: { title: newTask.title, description: newTask.description },
    });

    await writeDb(db);
    res.status(201).json(newTask);
  } catch (err) {
    console.error("Error creating task:", err);
    res.status(500).json({ error: "Failed to create task" });
  }
};

// UPDATE TASK
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    // Validation
    if (!title || !title.trim()) {
      return res.status(400).json({ error: "Title is required" });
    }
    if (!description || !description.trim()) {
      return res.status(400).json({ error: "Description is required" });
    }
    if (title.length > 100) {
      return res.status(400).json({ error: "Title must be less than 100 characters" });
    }
    if (description.length > 500) {
      return res.status(400).json({ error: "Description must be less than 500 characters" });
    }

    const db = await readDb();

    const index = db.tasks.findIndex(t => t.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Task not found" });
    }

    // Update task
    db.tasks[index].title = title.trim();
    db.tasks[index].description = description.trim();

    // LOG ACTION
    db.logs = db.logs || [];
    db.logs.push({
      timestamp: new Date().toISOString(),
      action: "Update Task",
      taskId: id,
      updatedContent: { title: title.trim(), description: description.trim() },
    });

    await writeDb(db);
    res.json(db.tasks[index]);
  } catch (err) {
    console.error("Error updating task:", err);
    res.status(500).json({ error: "Failed to update task" });
  }
};

// DELETE TASK
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const db = await readDb();
    const index = db.tasks.findIndex(t => t.id === id);

    if (index === -1) {
      return res.status(404).json({ error: "Task not found" });
    }

    const removed = db.tasks.splice(index, 1)[0];

    // LOG ACTION
    db.logs = db.logs || [];
    db.logs.push({
      timestamp: new Date().toISOString(),
      action: "Delete Task",
      taskId: id,
      updatedContent: null,
    });

    await writeDb(db);

    res.json({ message: "Task deleted successfully", removed });
  } catch (err) {
    console.error("Error deleting task:", err);
    res.status(500).json({ error: "Failed to delete task" });
  }
};