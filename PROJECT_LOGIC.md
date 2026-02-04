# JobSync ATS Resume Optimizer - Project Logic & Architecture

## 1. Overview
The **JobSync ATS Resume Optimizer** is a **single-page React application** designed to help users tailor their resumes to specific job descriptions using AI. It focuses on maximizing Applicant Tracking System (ATS) compatibility while ensuring **complete data privacy** by processing everything client-side.

---

## 2. Architecture Diagram
```mermaid
graph TD
    User[User] -->|Inputs Data| InputSection[Input Section Component]
    InputSection -->|Updates State| AppState[React State (App.jsx)]
    
    subgraph "Client-Side Application (Browser)"
        AppState -->|Trigger Optimize| AIService[AI Service (aiService.js)]
        AIService -->|1. Generate Prompt| PromptGen[Prompt Generator]
        AIService -->|2. Call API| ExternalAPI[External AI Providers]
        ExternalAPI -->|3. Return Response| AIService
        AIService -->|4. Parse JSON| AppState
        AppState -->|Render Result| OutputSection[Output Section Component]
    end

    subgraph "External Services"
        ExternalAPI -.->|HTTPS Request| Google[Google Gemini API]
        ExternalAPI -.->|HTTPS Request| OpenAI[OpenAI API]
        ExternalAPI -.->|HTTPS Request| Anthropic[Anthropic API]
    end
```

---

## 3. How It Works (Step-by-Step)

### Step 1: User Input
- The application starts in `App.jsx`.
- Users enter their **Resume** text, **Job Description**, and **API Key** in the `InputSection.jsx` component.
- **Privacy Assurance**: These inputs are stored only in the browser's temporary memory (React State). We use `useState` hooks. No data is ever saved to a database, local storage, or cookies.

### Step 2: Prompt Engineering
- When the "Optimize Resume" button is clicked, the `optimizeResume` function in `aiService.js` is triggered.
- It calls `generatePrompt(resume, jobDescription)` from `promptGenerator.js`.
- This function constructs a large, detailed text prompt that instructs the AI to:
    - Act as an expert ATS career coach.
    - Analyze the job description for keywords.
    - Rewrite the resume summary and bullet points to match the job.
    - Return the result in a strict **JSON format** (so the code can read it).

### Step 3: AI Service & API Call
- The `aiService.js` selects the correct provider function based on user choice (e.g., `callGoogleGemini`).
- **Direct Connection**: The code uses the native `fetch` API to send a secure HTTPS POST request directly from the user's browser to the AI provider (e.g., `https://generativelanguage.googleapis.com/...`).
- **Retry Logic**: If the Google Gemini API is busy (Rate Limit 429), the system automatically retries with exponential backoff.
- **Smart Fallback**: If the primary model (`gemini-2.5-flash`) fails or is rate-limited, it automatically falls back to `gemini-1.5-flash` to ensure reliability.

### Step 4: Processing the Result
- The AI responds with text containing the optimized resume and metadata (ATS score, missing keywords).
- The `parseResponse` utility cleans this text and converts it into a JavaScript object.
- This object is passed back to `App.jsx` and stored in the `result` state.

### Step 5: Displaying Output
- The `OutputSection.jsx` receives the `result` data.
- It renders:
    - A visual circular progress bar for the **ATS Score**.
    - A markdown view of the **Optimized Resume** (using `react-markdown`).
    - A list of **Matched** vs. **Missing Keywords**.
- Users can then copy the text or download it as a `.md` file.

---

## 4. Key Security Features
1.  **Zero Persistence**: Refreshing the page wipes all data. Nothing is saved to disk.
2.  **Client-Side Only**: There is no "middleman" server. Your API key goes directly to Google/OpenAI.
3.  **Masked Input**: The API key field is masked (password type) to prevent shoulder surfing.

## 5. Technology Stack
-   **Frontend**: React (Vite)
-   **Styling**: Tailwind CSS
-   **Icons**: Lucide React
-   **Animation**: Framer Motion
-   **Markdown**: React Markdown
