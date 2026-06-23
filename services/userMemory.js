// In-memory user profiles (can be upgraded to database later)
const userProfiles = {};

class UserMemory {
  /**
   * Create or get user profile
   */
  static getUserProfile(userId) {
    if (!userProfiles[userId]) {
      userProfiles[userId] = {
        userId,
        createdAt: new Date().toISOString(),
        currentRole: null,
        targetRole: null,
        skills: [],
        yearsOfExp: null,
        interests: [],
        goals: [],
        previousGuidance: [],
        chatHistory: [],
        preferences: {},
        lastUpdated: new Date().toISOString(),
      };
    }
    return userProfiles[userId];
  }

  /**
   * Update user profile with new information
   */
  static updateUserProfile(userId, updates) {
    const profile = this.getUserProfile(userId);
    
    Object.assign(profile, updates, {
      lastUpdated: new Date().toISOString(),
    });

    return profile;
  }

  /**
   * Store guidance given to user (for memory)
   */
  static addGuidance(userId, guidance) {
    const profile = this.getUserProfile(userId);
    
    profile.previousGuidance.push({
      timestamp: new Date().toISOString(),
      guidance,
      type: guidance.includes("roadmap") ? "roadmap" : "general",
    });

    // Keep only last 10 guidance items
    if (profile.previousGuidance.length > 10) {
      profile.previousGuidance = profile.previousGuidance.slice(-10);
    }

    return profile;
  }

  /**
   * Add to chat history
   */
  static addToChatHistory(userId, role, content) {
    const profile = this.getUserProfile(userId);
    
    profile.chatHistory.push({
      role, // "user" or "assistant"
      content,
      timestamp: new Date().toISOString(),
    });

    // Keep last 20 messages
    if (profile.chatHistory.length > 20) {
      profile.chatHistory = profile.chatHistory.slice(-20);
    }

    return profile;
  }

  /**
   * Extract career planning from conversation
   */
  static extractCareerInfo(userId, message) {
    const profile = this.getUserProfile(userId);
    const messageLower = message.toLowerCase();

    // Simple pattern matching to extract information
    if (messageLower.includes("currently") || messageLower.includes("working as")) {
      const roleMatch = message.match(/(?:currently|working as|i'm a|i am a)\s+([a-z\s]+?)(?:\s+and|\s+want|\.|$)/i);
      if (roleMatch) {
        profile.currentRole = roleMatch[1].trim();
      }
    }

    if (messageLower.includes("want to") || messageLower.includes("goal") || messageLower.includes("aspire")) {
      const targetMatch = message.match(/(?:want to|goal|aspire to be|become)\s+(?:a|an)?\s+([a-z\s]+?)(?:\s+in|\.|$)/i);
      if (targetMatch) {
        profile.targetRole = targetMatch[1].trim();
      }
    }

    if (messageLower.includes("skill")) {
      const skillMatch = message.match(/skills?\s*:?\s*([a-z\s,]+?)(?:\.|$)/i);
      if (skillMatch) {
        profile.skills = skillMatch[1].split(",").map(s => s.trim());
      }
    }

    if (messageLower.includes("experience") || messageLower.includes("years")) {
      const expMatch = message.match(/(\d+)\s*(?:year|yr)/i);
      if (expMatch) {
        profile.yearsOfExp = parseInt(expMatch[1]);
      }
    }

    profile.lastUpdated = new Date().toISOString();
    return profile;
  }

  /**
   * Get memory summary for context injection
   */
  static getMemorySummary(userId) {
    const profile = this.getUserProfile(userId);

    return {
      currentRole: profile.currentRole,
      targetRole: profile.targetRole,
      skills: profile.skills,
      yearsOfExp: profile.yearsOfExp,
      interests: profile.interests,
      goals: profile.goals,
      recentGuidance: profile.previousGuidance.slice(-3),
    };
  }

  /**
   * Get all user data
   */
  static getAllUserData(userId) {
    return userProfiles[userId] || null;
  }

  /**
   * Clear user data (for testing)
   */
  static clearUserData(userId) {
    delete userProfiles[userId];
  }

  /**
   * Get all users (for admin)
   */
  static getAllUsers() {
    return Object.keys(userProfiles);
  }
}

module.exports = UserMemory;