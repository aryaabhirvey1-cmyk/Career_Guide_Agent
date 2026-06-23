const axios = require("axios");

async function getTrendingJobs(query = "AI Engineer") {

    try {

        const response = await axios.get(
            "https://serpapi.com/search.json",
            {
                params: {
                    engine: "google_jobs",
                    q: query,
                    api_key: process.env.SERP_API_KEY
                }
            }
        );

        return response.data.jobs_results || [];

    } catch (error) {

        console.error(
            "SERP API Error:",
            error.message
        );

        return [];
    }
}

module.exports = {
    getTrendingJobs
};