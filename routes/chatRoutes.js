const express = require("express");
const CareerAgentController = require("../controllers/careerAgentController");

const router = express.Router();

// ===== MAIN AGENT ENDPOINT =====
// POST /api/chat - Send message and get guidance
// Request: { message, userId }
router.post("/", CareerAgentController.handleCareerQuery);

// ===== USER MEMORY ENDPOINTS =====
// GET /api/chat/profile/:userId - Get user profile
router.get("/profile/:userId", CareerAgentController.getUserProfile);

// PUT /api/chat/profile/:userId - Update user profile
router.put("/profile/:userId", CareerAgentController.updateUserProfile);

// DELETE /api/chat/profile/:userId - Clear user data
router.delete("/profile/:userId", CareerAgentController.clearUserData);

// ===== JOB MARKET INSIGHTS =====
// GET /api/chat/job-insights?role=ProductManager - Get market data for a role
router.get("/job-insights", CareerAgentController.getJobInsights);

// GET /api/chat/transition-plan?from=Developer&to=ProductManager - Get transition plan
router.get("/transition-plan", CareerAgentController.getTransitionPlan);

// GET /api/chat/available-roles - Get all available roles in database
router.get("/available-roles", CareerAgentController.getAvailableRoles);

module.exports = router;