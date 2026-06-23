/**
 * Job Market Data Service
 * Provides real job market insights and career data
 * Uses mock data as fallback (can be replaced with real APIs)
 */

const jobMarketData = {
  "Product Manager": {
    salary_range: "$120K - $180K",
    demand: "Very High",
    top_skills: [
      "Product Strategy",
      "User Research",
      "Data Analytics",
      "SQL/Analytics",
      "Communication",
      "Project Management",
      "A/B Testing"
    ],
    learning_path: [
      "Master product fundamentals (2-3 weeks)",
      "Learn analytics and SQL (4 weeks)",
      "Build case studies (4 weeks)",
      "Network with PMs (ongoing)",
      "Interview preparation (2 weeks)"
    ],
    timeline_months: 6,
    prerequisites: ["Analytical thinking", "Communication skills", "Basic tech knowledge"],
    companies_hiring: ["Google", "Meta", "Amazon", "Microsoft", "Apple", "Startups"],
    certifications: ["Reforge: Product Strategy", "Coursera: Product Management"]
  },
  
  "Data Scientist": {
    salary_range: "$130K - $200K",
    demand: "Very High",
    top_skills: [
      "Python",
      "Machine Learning",
      "Statistics",
      "SQL",
      "Data Visualization",
      "TensorFlow/PyTorch",
      "A/B Testing"
    ],
    learning_path: [
      "Python fundamentals (3 weeks)",
      "Statistics & Probability (4 weeks)",
      "SQL for data analysis (2 weeks)",
      "Machine Learning algorithms (6 weeks)",
      "Practice projects on Kaggle (8 weeks)",
      "Portfolio building (4 weeks)"
    ],
    timeline_months: 6,
    prerequisites: ["Math/Statistics background", "Programming basics", "Problem-solving"],
    companies_hiring: ["Google", "Meta", "Netflix", "Uber", "LinkedIn", "Microsoft"],
    certifications: ["Andrew Ng ML Course", "Coursera Data Science Specialization"]
  },

  "AI Engineer": {
    salary_range: "$140K - $250K",
    demand: "Very High",
    top_skills: [
      "Python",
      "Deep Learning",
      "TensorFlow",
      "PyTorch",
      "NLP",
      "Computer Vision",
      "System Design"
    ],
    learning_path: [
      "Advanced Python (3 weeks)",
      "Linear Algebra & Calculus (4 weeks)",
      "Deep Learning fundamentals (6 weeks)",
      "NLP/Computer Vision specialization (8 weeks)",
      "Research papers reading (ongoing)",
      "Build AI projects (8 weeks)"
    ],
    timeline_months: 8,
    prerequisites: ["Strong math", "Programming experience", "ML basics"],
    companies_hiring: ["OpenAI", "DeepMind", "Google", "Meta", "Microsoft Research"],
    certifications: ["Stanford CS231N", "Stanford CS224N", "FastAI Deep Learning"]
  },

  "Full Stack Developer": {
    salary_range: "$100K - $160K",
    demand: "High",
    top_skills: [
      "JavaScript/TypeScript",
      "React",
      "Node.js",
      "Databases (SQL/NoSQL)",
      "REST APIs",
      "DevOps basics",
      "System Design"
    ],
    learning_path: [
      "HTML/CSS/JavaScript (4 weeks)",
      "React fundamentals (4 weeks)",
      "Backend with Node.js (4 weeks)",
      "Database design (3 weeks)",
      "Build projects (8 weeks)",
      "System design (2 weeks)"
    ],
    timeline_months: 6,
    prerequisites: ["Problem-solving", "Patience", "Attention to detail"],
    companies_hiring: ["Any tech company", "Startups", "Freelance opportunities"],
    certifications: ["The Complete JavaScript Course", "MERN Stack Bootcamp"]
  },

  "DevOps Engineer": {
    salary_range: "$120K - $180K",
    demand: "Very High",
    top_skills: [
      "Docker",
      "Kubernetes",
      "CI/CD",
      "AWS/GCP",
      "Linux",
      "Infrastructure as Code",
      "Terraform"
    ],
    learning_path: [
      "Linux fundamentals (3 weeks)",
      "Docker & containerization (3 weeks)",
      "Kubernetes orchestration (4 weeks)",
      "Cloud platforms AWS/GCP (4 weeks)",
      "CI/CD pipelines (3 weeks)",
      "Infrastructure as Code (3 weeks)"
    ],
    timeline_months: 5,
    prerequisites: ["System administration basics", "Networking knowledge"],
    companies_hiring: ["Google Cloud", "AWS", "Microsoft Azure", "Netflix", "Uber"],
    certifications: ["Docker Certified Associate", "Kubernetes CKAD", "AWS Solutions Architect"]
  },

  "Business Analyst": {
    salary_range: "$80K - $130K",
    demand: "High",
    top_skills: [
      "Requirements gathering",
      "SQL",
      "Excel",
      "Data visualization",
      "Process mapping",
      "Stakeholder management",
      "Communication"
    ],
    learning_path: [
      "Business fundamentals (2 weeks)",
      "SQL & data analysis (4 weeks)",
      "Tools: Tableau/Power BI (3 weeks)",
      "Case studies & projects (6 weeks)",
      "Soft skills development (ongoing)"
    ],
    timeline_months: 4,
    prerequisites: ["Analytical mind", "Communication skills", "Business interest"],
    companies_hiring: ["Consulting firms", "Tech companies", "Finance", "Healthcare"],
    certifications: ["ECBA", "IIBA BA", "Microsoft Certified: Data Analyst"]
  }
};

class JobMarketService {
  /**
   * Get job insights for a specific role
   */
  static getJobInsights(jobRole) {
    const role = this.findClosestRole(jobRole);
    if (!role) {
      return {
        success: false,
        message: `Sorry, I don't have specific data for "${jobRole}". Try one of these roles: ${Object.keys(jobMarketData).join(", ")}`,
      };
    }

    return {
      success: true,
      role: role,
      data: jobMarketData[role],
    };
  }

  /**
   * Find closest matching role (fuzzy matching)
   */
  static findClosestRole(input) {
    const inputLower = input.toLowerCase();
    
    // Direct match
    for (let role in jobMarketData) {
      if (role.toLowerCase() === inputLower) {
        return role;
      }
    }

    // Partial match
    for (let role in jobMarketData) {
      if (role.toLowerCase().includes(inputLower) || inputLower.includes(role.toLowerCase())) {
        return role;
      }
    }

    return null;
  }

  /**
   * Generate career transition plan
   */
  static generateTransitionPlan(currentRole, targetRole) {
    const currentData = jobMarketData[currentRole];
    const targetData = jobMarketData[targetRole];

    if (!currentData || !targetData) {
      return {
        success: false,
        message: "Role not found in database",
      };
    }

    // Find common skills
    const commonSkills = currentData.top_skills.filter(skill =>
      targetData.top_skills.includes(skill)
    );

    // Find skills to learn
    const skillsToLearn = targetData.top_skills.filter(skill =>
      !currentData.top_skills.includes(skill)
    );

    return {
      success: true,
      transition: {
        from: currentRole,
        to: targetRole,
        timeline_months: targetData.timeline_months,
        common_skills: commonSkills,
        skills_to_learn: skillsToLearn,
        learning_path: targetData.learning_path,
        salary_progression: {
          current_range: currentData.salary_range,
          target_range: targetData.salary_range,
        },
        difficulty: skillsToLearn.length > 5 ? "Challenging" : "Moderate",
      },
    };
  }

  /**
   * Get skill recommendations based on target role
   */
  static getSkillRecommendations(targetRole, currentSkills = []) {
    const targetData = jobMarketData[targetRole];
    
    if (!targetData) {
      return {
        success: false,
        message: `Role "${targetRole}" not found`,
      };
    }

    const recommendedSkills = targetData.top_skills.filter(
      skill => !currentSkills.includes(skill)
    );

    return {
      success: true,
      role: targetRole,
      current_skills: currentSkills,
      recommended_skills: recommendedSkills,
      learning_path: targetData.learning_path,
      certifications: targetData.certifications,
    };
  }

  /**
   * Get available roles
   */
  static getAvailableRoles() {
    return Object.keys(jobMarketData);
  }

  /**
   * Get salary comparison
   */
  static getSalaryComparison(roles) {
    const comparison = {};
    
    roles.forEach(role => {
      const data = jobMarketData[role];
      if (data) {
        comparison[role] = data.salary_range;
      }
    });

    return {
      success: Object.keys(comparison).length > 0,
      comparison,
    };
  }

  /**
   * Get market demand info
   */
  static getMarketDemand(role) {
    const data = jobMarketData[role];
    
    if (!data) {
      return {
        success: false,
        message: `Role not found: ${role}`,
      };
    }

    return {
      success: true,
      role: role,
      demand: data.demand,
      companies_hiring: data.companies_hiring,
      average_salary: data.salary_range,
    };
  }
}

module.exports = JobMarketService;