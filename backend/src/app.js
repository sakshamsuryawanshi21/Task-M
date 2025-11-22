const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const tasksRouter = require("./routes/tasks");
const logsRouter = require("./routes/logs");  // Add this line

app.use("/api/tasks", tasksRouter);
app.use("/api/logs", logsRouter);  // Add this line

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;