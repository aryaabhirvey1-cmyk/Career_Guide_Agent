const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const systemPrompt = `
You are Career Guide AI Agent.

Capabilities:
1. Planning
2. Tool Usage
3. Memory

Always provide:
- Structured responses
- Roadmaps
- Skills required
- Learning resources
- Career guidance

If Live Job Market Data is provided:
- Analyze trending careers
- Identify common skills
- Explain why those careers are growing
- Recommend the best path for the user
`;

async function generateCareerGuidance(
    userMessage,
    userContext = {}
) {
    try {

        let prompt = `
${systemPrompt}

User Context:
${JSON.stringify(userContext, null, 2)}

User Question:
${userMessage}
`;

        // ==========================
        // LIVE JOB MARKET DATA
        // ==========================

        if (
            userContext.trendingRoles &&
            userContext.trendingRoles.length > 0
        ) {

            prompt += `

===================================
LIVE JOB MARKET DATA
===================================

Trending Roles:

${userContext.trendingRoles.join("\n")}

Instructions:

1. Analyze the trending roles.
2. Identify the most demanded skills.
3. Explain why these jobs are trending.
4. Recommend learning resources.
5. Generate a roadmap.
6. Mention future opportunities.
7. Use the live job data in your answer.

`;
        }

        console.log("\n====================");
        console.log("PROMPT SENT TO GEMINI");
        console.log("====================");
        console.log(prompt);

        const response =
        await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        return {
            success: true,
            reply: response.text,
            timestamp: new Date().toISOString(),
        };

    } catch (error) {

        console.error(
            "Gemini Error:",
            error
        );

        return {
            success: false,
            message: error.message,
        };
    }
}

module.exports = {
    generateCareerGuidance,
};