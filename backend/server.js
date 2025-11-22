const express = require("express");
const cors = require("cors");

const tasksRoute = require("./src/routes/tasks");
const logsRoute = require("./src/routes/logs");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/tasks", tasksRoute);
app.use("/api/logs", logsRoute);

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});