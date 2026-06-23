# 🚀 CareerGuide AI Agent

An AI-powered Career Guidance Agent built using **Node.js**, **Express.js**, **Google Gemini AI**, **SERP API**, **HTML**, **CSS**, and **JavaScript**.

CareerGuide AI Agent goes beyond a traditional chatbot by incorporating:

* 🧠 Multi-Step Planning & Execution
* 🔧 External Tool/API Integration
* 💾 Context Memory & Personalized Decision Making

The system helps students and professionals discover career paths, generate learning roadmaps, analyze job market trends, track career goals, and receive personalized recommendations based on previous interactions.

---

# 🎯 GENAI Internship Milestone 3 Capabilities

## Capability 1: Multi-Step Task Planning & Execution

### Definition

The agent breaks down complex career-related requests into logical sequential steps and executes them systematically.

### Implementation

When a user submits a query, the system:

1. Parses the user's request
2. Identifies the career objective
3. Retrieves user context and memory
4. Generates an execution plan
5. Creates personalized recommendations
6. Returns final guidance

### Example Agent Workflow

```text
User Query
    ↓
Analyze Request
    ↓
Identify Career Goal
    ↓
Retrieve User Memory
    ↓
Generate Career Roadmap
    ↓
Validate Response
    ↓
Return Final Guidance
```

### Planning UI

The application displays:

```text
🧠 Multi-Step Task Planning & Execution

✅ Step 1: Parse User Request
✅ Step 2: Identify Career Goal
✅ Step 3: Retrieve User Context & Memory
✅ Step 4: Generate Career Roadmap
✅ Step 5: Validate & Return Response

🎯 Status: Completed Successfully
```

### Requirements Satisfied

✅ Task Decomposition

✅ Step Execution

✅ Progress Tracking

✅ Completion Status

✅ Error Handling

---

# Capability 2: Tool/API Integration

## Definition

The agent integrates external APIs to retrieve real-time information and use that data while generating recommendations.

---

## SERP API Integration

CareerGuide AI Agent uses SERP API to access Google Jobs search results.

### Why SERP API?

Traditional LLMs rely on training data.

SERP API provides:

* Real-time job market trends
* Current hiring demand
* Popular job roles
* Industry insights

### Workflow

```text
User Query
      ↓
Career Agent
      ↓
Detect Job Market Request
      ↓
SERP API
      ↓
Google Jobs Results
      ↓
Extract Trending Roles
      ↓
Gemini Analysis
      ↓
Career Recommendations
```

### Example

User:

```text
What are the trending AI jobs in 2026?
```

Agent:

```text
🔧 Tools Used

✅ SERP API
✅ Gemini AI

Trending Roles

1. AI Engineer
2. Machine Learning Engineer
3. Generative AI Engineer

Skills Required

- Python
- LangChain
- RAG
- Vector Databases
- LLMOps
```

---

## API Authentication

Environment Variables:

```env
SERP_API_KEY=YOUR_SERP_API_KEY
```

---

## API Response Processing

Raw API Response:

```json
{
  "title": "AI Engineer",
  "company_name": "Google"
}
```

Processed Response:

```text
AI Engineer
Machine Learning Engineer
Generative AI Engineer
```

The agent extracts useful career insights before sending data to Gemini.

---

## Fallback Handling

If SERP API becomes unavailable:

```text
SERP API Failed
        ↓
Fallback Activated
        ↓
Gemini Uses Historical Knowledge
        ↓
Response Returned
```

The application continues functioning without crashing.

### Requirements Satisfied

✅ External API Integration

✅ Authentication Handling

✅ Response Processing

✅ Fallback Mechanism

---

# Capability 3: Context Memory & Decision Making

## Definition

The agent remembers user preferences, goals, skills, and previous interactions to provide personalized guidance.

---

## Memory System

CareerGuide AI Agent stores:

### User Goals

Example:

```text
Become an AI Engineer
```

### User Skills

Example:

```text
Python
SQL
Power BI
```

### Current Role

Example:

```text
Student
```

### Target Role

Example:

```text
AI Engineer
```

### Previous Guidance

The agent remembers previous recommendations and builds upon them.

---

## Memory Workflow

```text
User Message
      ↓
Extract Career Information
      ↓
Store in Memory
      ↓
Update User Profile
      ↓
Use Context in Future Conversations
```

---

## Personalized Recommendations

Example:

### First Message

```text
I am learning Python.
```

Stored:

```text
Skill = Python
```

---

### Second Message

```text
What should I learn next?
```

Agent Response:

```text
Since you already know Python,
the next recommended skills are:

- SQL
- Machine Learning
- LangChain
- RAG
```

The recommendation is based on stored memory.

---

## Autonomous Decision Making

The agent automatically:

* Detects user career goals
* Identifies missing skills
* Suggests transition plans
* Recommends certifications
* Generates learning roadmaps

without requiring the user to repeatedly provide context.

### Requirements Satisfied

✅ User Preferences Stored

✅ User Goals Stored

✅ Context Retrieval

✅ Personalized Responses

✅ Session Memory

✅ Decision Making

---

# 🛠 Tech Stack

## Frontend

* HTML5
* CSS3
* JavaScript (ES6)

## Backend

* Node.js
* Express.js

## AI

* Google Gemini 2.5 Flash
* @google/genai SDK

## External APIs

* SERP API (Google Jobs)

## Development Tools

* VS Code
* Git
* GitHub
* Postman

---

# 📂 Updated Project Structure

```text
CareerGuide_AI/

├── controllers/
│   └── careerAgentController.js
│
├── routes/
│   └── chatRoutes.js
│
├── services/
│   ├── geminiService.js
│   ├── userMemory.js
│   ├── jobMarketService.js
│   └── serpApiService.js
│
├── public/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       └── app.js
│
├── .env
├── package.json
├── server.js
└── README.md
```

---

# 🔐 Environment Variables

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY

SERP_API_KEY=YOUR_SERP_API_KEY

PORT=3000
```

---

# 🏆 Internship Milestone Coverage

| Capability                      | Status        |
| ------------------------------- | ------------- |
| Multi-Step Planning & Execution | ✅ Implemented |
| External Tool/API Integration   | ✅ Implemented |
| Context Memory                  | ✅ Implemented |
| Personalized Recommendations    | ✅ Implemented |
| Real-Time Job Market Analysis   | ✅ Implemented |
| Error Handling                  | ✅ Implemented |
| Progress Tracking               | ✅ Implemented |

---

# 👨‍💻 Author

Arya Abhirvey

Built as a Full Stack Generative AI Agent Project using Express.js, Google Gemini AI, SERP API, and Agentic AI Design Principles.
