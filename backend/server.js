const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data store (replace with database later)
let tasks = [
  {
    id: 1,
    title: "Learn React",
    description: "Master React fundamentals",
    status: "completed",
    priority: "high",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Build Node.js API",
    description: "Create RESTful API with Express",
    status: "in-progress",
    priority: "high",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: "Deploy Application",
    description: "Deploy to production server",
    status: "pending",
    priority: "medium",
    createdAt: new Date().toISOString(),
  },
];

let nextId = 4;

// Routes

// Get all tasks
app.get("/api/tasks", (req, res) => {
  const { status, priority, search } = req.query;

  let filteredTasks = [...tasks];

  if (status) {
    filteredTasks = filteredTasks.filter((task) => task.status === status);
  }

  if (priority) {
    filteredTasks = filteredTasks.filter((task) => task.priority === priority);
  }

  if (search) {
    filteredTasks = filteredTasks.filter(
      (task) =>
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json(filteredTasks);
});

// Get single task
app.get("/api/tasks/:id", (req, res) => {
  const task = tasks.find((t) => t.id === parseInt(req.params.id));

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
});

// Create task
app.post("/api/tasks", (req, res) => {
  const { title, description, priority = "medium" } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const newTask = {
    id: nextId++,
    title,
    description: description || "",
    status: "pending",
    priority,
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Update task
app.put("/api/tasks/:id", (req, res) => {
  const taskIndex = tasks.findIndex((t) => t.id === parseInt(req.params.id));

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  const { title, description, status, priority } = req.body;

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    ...(title && { title }),
    ...(description !== undefined && { description }),
    ...(status && { status }),
    ...(priority && { priority }),
    updatedAt: new Date().toISOString(),
  };

  res.json(tasks[taskIndex]);
});

// Delete task
app.delete("/api/tasks/:id", (req, res) => {
  const taskIndex = tasks.findIndex((t) => t.id === parseInt(req.params.id));

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  tasks.splice(taskIndex, 1);
  res.json({ message: "Task deleted successfully" });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 API available at http://localhost:${PORT}/api/tasks`);
});
