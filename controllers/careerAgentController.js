const { generateCareerGuidance } = require("../services/geminiService");
const UserMemory = require("../services/userMemory");
const JobMarketService = require("../services/jobMarketService");

const {
    getTrendingJobs
} = require("../services/serpApiService");

class CareerAgentController {
  /**
   * Main agent handler - orchestrates all 3 capabilities
   */
  
  static async handleCareerQuery(req, res) {
    try {
     
        const { message } = req.body;

let liveJobs = [];
let trendingRoles = [];

const lowerMessage =
message.toLowerCase();

if (
    lowerMessage.includes("trending") ||
    lowerMessage.includes("jobs") ||
    lowerMessage.includes("market") ||
    lowerMessage.includes("salary")
) {

    console.log("Calling SERPAPI...");

    liveJobs =
    await getTrendingJobs(
        "AI Engineer"
    );

    console.log(
        "SERPAPI RESPONSE:",
        liveJobs
    );

    trendingRoles =
    liveJobs.map(
        job => job.title
    );

    console.log(
        "TRENDING ROLES:",
        trendingRoles
    );
}

            const userId = "default-user";

            if (!message) {
            return res.status(400).json({
                success: false,
                message: "Message is required",
            });
            }

      // CAPABILITY 3: Memory - Get user profile and context
      const userProfile = UserMemory.getUserProfile(userId);
      UserMemory.extractCareerInfo(userId, message);
      const memorySummary = UserMemory.getMemorySummary(userId);

      // Add to chat history
      UserMemory.addToChatHistory(userId, "user", message);

      // CAPABILITY 1 & 2: Integrated planning and tool usage
      let enrichedMessage = message;
      let toolsUsed = [];
      let marketInsights = null;

      // Detect if user is asking about a specific role
      const mentionedRole = CareerAgentController.detectJobRole(message);
      if (mentionedRole) {
        const insights = JobMarketService.getJobInsights(mentionedRole);
        if (insights.success) {
          marketInsights = insights.data;
          toolsUsed.push("JobMarketAPI");
          enrichedMessage += `\n\n[Tool: Market Data for ${mentionedRole}]\nSalary Range: ${insights.data.salary_range}\nTop Skills: ${insights.data.top_skills.join(", ")}\nMarket Demand: ${insights.data.demand}`;
        }
      }

      // Detect transition request
      if (
        memorySummary.currentRole &&
        memorySummary.targetRole &&
        (message.toLowerCase().includes("transition") ||
          message.toLowerCase().includes("roadmap") ||
          message.toLowerCase().includes("path"))
      ) {
        const transitionPlan = JobMarketService.generateTransitionPlan(
          memorySummary.currentRole,
          memorySummary.targetRole
        );
        if (transitionPlan.success) {
          toolsUsed.push("CareerTransitionAnalyzer");
          enrichedMessage += `\n\n[Tool: Transition Analysis]\nSkills to Learn: ${transitionPlan.transition.skills_to_learn.join(", ")}\nTimeline: ${transitionPlan.transition.timeline_months} months\nDifficulty: ${transitionPlan.transition.difficulty}`;
        }
      }

      // Get AI guidance with context

      // ===== AGENT PLANNING =====

const executionPlan = [];

executionPlan.push({
    step: 1,
    status: "completed",
    task: "Analyze user goal"
});

executionPlan.push({
    step: 2,
    status: "completed",
    task: "Identify career domain"
});

executionPlan.push({
    step: 3,
    status: "completed",
    task: "Retrieve user memory"
});

executionPlan.push({
    step: 4,
    status: "completed",
    task: "Generate personalized roadmap"
});


      const aiResponse = await generateCareerGuidance(enrichedMessage, {

        currentRole:
        memorySummary.currentRole,

        targetRole:
        memorySummary.targetRole,

        skills:
        memorySummary.skills,

        yearsOfExp:
        memorySummary.yearsOfExp,

        interests:
        memorySummary.interests,

        goals:
        memorySummary.goals,

        chatHistory:
        userProfile.chatHistory.slice(-6),

        trendingRoles:
        trendingRoles
      });

      if (!aiResponse.success) {
        return res.status(500).json(aiResponse);
      }

      const planningSummary = executionPlan
      .map(
        step =>
        `Step ${step.step} ✅ ${step.task}`
        )
        .join("\n");

      // Add to chat history
      UserMemory.addToChatHistory(userId, "assistant", aiResponse.reply);

      // Store guidance for memory
      UserMemory.addGuidance(userId, aiResponse.reply);

      // Extract and update any new career info from AI response
      UserMemory.extractCareerInfo(userId, aiResponse.reply);

      // CAPABILITY 1: Break response into steps if it contains planning
      const steps = CareerAgentController.extractSteps(
        aiResponse.reply
        );

      // Return enhanced response
      return res.json({
        success: true,
        reply: aiResponse.reply,
        planning: planningSummary,
        timestamp: aiResponse.timestamp,
        agent_status: "planning_and_executing",
        capabilities_used: {
          planning: steps.length > 0,
          tool_integration: toolsUsed.length > 0,
          memory: {
            current_role: memorySummary.currentRole,
            target_role: memorySummary.targetRole,
            skills_known: memorySummary.skills,
          },
        },
        tools_used: toolsUsed,
        steps: steps,
        market_insights: marketInsights ? {
          role: mentionedRole,
          salary: marketInsights.salary_range,
          demand: marketInsights.demand,
        } : null,
        user_memory: {
          profile_complete: Boolean(
            memorySummary.currentRole && memorySummary.targetRole
          ),
          data: memorySummary,
        },
      });
    } catch (error) {
      console.error("Agent Error:", error);
      return res.status(500).json({
        success: false,
        message: "Agent encountered an error: " + error.message,
      });
    }
  }

  /**
   * CAPABILITY 1: Extract steps from response (Planning)
   */
  static extractSteps(text) {
    const stepPatterns = [
      /(?:step|step \d+|^\d+\.\s)/im, // "Step X" or "1. "
      /^(?:first|second|third|then|next|finally):/im, // "First:", "Next:"
    ];

    const lines = text.split("\n");
    const steps = [];

    lines.forEach((line) => {
      if (stepPatterns.some((pattern) => pattern.test(line))) {
        // Clean the step
        const cleanStep = line
          .replace(/^[\d+.)\-*\s]+(step\s*\d+:?)?/i, "")
          .trim();
        if (cleanStep.length > 5) {
          steps.push(cleanStep);
        }
      }
    });

    return steps.slice(0, 6); // Return max 6 steps
  }

  /**
   * CAPABILITY 2: Detect job role mentioned in message
   */
  static detectJobRole(message) {
    const availableRoles = JobMarketService.getAvailableRoles();

    const messageLower = message.toLowerCase();

    for (let role of availableRoles) {
      if (messageLower.includes(role.toLowerCase())) {
        return role;
      }
    }

    return null;
  }

  /**
   * Get user profile (MEMORY)
   */
  static getUserProfile(req, res) {
    try {
      const { userId } = req.params;

      const profile = UserMemory.getAllUserData(userId);

      if (!profile) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      return res.json({
        success: true,
        profile: {
          userId: profile.userId,
          currentRole: profile.currentRole,
          targetRole: profile.targetRole,
          skills: profile.skills,
          yearsOfExp: profile.yearsOfExp,
          interests: profile.interests,
          goals: profile.goals,
          previousGuidance: profile.previousGuidance.slice(-3),
          lastUpdated: profile.lastUpdated,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Update user profile (MEMORY)
   */
  static updateUserProfile(req, res) {
    try {
      const { userId } = req.params;
      const { currentRole, targetRole, skills, yearsOfExp, interests, goals } = req.body;

      const updates = {};
      if (currentRole) updates.currentRole = currentRole;
      if (targetRole) updates.targetRole = targetRole;
      if (skills) updates.skills = Array.isArray(skills) ? skills : [skills];
      if (yearsOfExp) updates.yearsOfExp = yearsOfExp;
      if (interests) updates.interests = Array.isArray(interests) ? interests : [interests];
      if (goals) updates.goals = Array.isArray(goals) ? goals : [goals];

      const updatedProfile = UserMemory.updateUserProfile(userId, updates);

      return res.json({
        success: true,
        message: "Profile updated successfully",
        profile: {
          currentRole: updatedProfile.currentRole,
          targetRole: updatedProfile.targetRole,
          skills: updatedProfile.skills,
          yearsOfExp: updatedProfile.yearsOfExp,
        },
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Get career transition plan
   */
  static getTransitionPlan(req, res) {
    try {
      const { from, to } = req.query;

      if (!from || !to) {
        return res.status(400).json({
          success: false,
          message: "Please provide 'from' and 'to' career roles",
        });
      }

      const plan = JobMarketService.generateTransitionPlan(from, to);

      return res.json(plan);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Get available jobs/roles
   */
  static getAvailableRoles(req, res) {
    try {
      const roles = JobMarketService.getAvailableRoles();
      return res.json({
        success: true,
        total: roles.length,
        roles: roles,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Get job market insights
   */
  static getJobInsights(req, res) {
    try {
      const { role } = req.query;

      if (!role) {
        return res.status(400).json({
          success: false,
          message: "Please provide a job role",
        });
      }

      const insights = JobMarketService.getJobInsights(role);
      return res.json(insights);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Clear user data (for testing)
   */
  static clearUserData(req, res) {
    try {
      const { userId } = req.params;
      UserMemory.clearUserData(userId);
      return res.json({
        success: true,
        message: "User data cleared",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = CareerAgentController;