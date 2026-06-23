require("dotenv").config();

console.log(
  "API Key Loaded:",
  process.env.GEMINI_API_KEY
    ? process.env.GEMINI_API_KEY.substring(0, 10) + "..."
    : "NOT FOUND"
);



const express = require("express");
const path = require("path");

const chatRoutes = require("./routes/chatRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve Frontend
app.use(express.static(path.join(__dirname, "public")));

// ===== API ROUTES =====
// Main agent endpoint
app.use("/api/chat", chatRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    agent: "Career Guide AI Agent",
    capabilities: ["planning", "tool_integration", "memory"],
    version: "1.0.0"
  });
});

// Home Route - Serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Fallback for 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found"
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Server Error:", err);
  res.status(500).json({
    success: false,
    message: "Server error: " + err.message
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`
  ✨ Career Guide AI Agent Server ✨
  Running on: http://localhost:${PORT}
  
  Capabilities:
  ✅ Multi-Step Planning
  ✅ Job Market API Integration
  ✅ User Memory & Context
  
  API Endpoints:
  POST /api/chat - Send message
  GET /api/chat/profile/:userId - Get user profile
  PUT /api/chat/profile/:userId - Update profile
  GET /api/chat/job-insights?role=Role - Get market data
  GET /api/chat/available-roles - List all roles
  GET /api/health - Server health check
  `);
});