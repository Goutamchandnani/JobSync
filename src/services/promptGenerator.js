export const generatePrompt = (resume, jobDescription) => {
    return `You are an expert ATS (Applicant Tracking System) resume optimizer and career coach. Your task is to tailor the provided resume to match the job description while maintaining 100% truthfulness and achieving 95%+ ATS compatibility.

**JOB DESCRIPTION:**
${jobDescription}

**CURRENT RESUME:**
${resume}

**YOUR TASK:**

1. **Analyze the Job Description:**
   - Extract all required skills, qualifications, and keywords
   - Identify key responsibilities and requirements
   - Note preferred qualifications and nice-to-have skills
   - Identify the industry-specific terminology and buzzwords
   - Determine the seniority level and role expectations

2. **Analyze the Current Resume:**
   - Identify transferable skills and relevant experience
   - Find experiences that align with JD requirements
   - Note any gaps between the resume and JD requirements

3. **Optimize the Resume:**
   
   **Format Requirements (ATS-Friendly):**
   - Use standard section headers: "Professional Summary", "Work Experience", "Education", "Skills", "Certifications" (if applicable)
   - Use simple, clean formatting with no tables, columns, or text boxes
   - Use standard fonts and bullet points
   - Maintain chronological order for work experience
   - Include months and years for all positions
   
   **Content Optimization:**
   - **Professional Summary**: Rewrite to mirror the job description's key requirements and include 5-7 critical keywords from the JD
   - **Work Experience**: 
     * Reframe bullet points to emphasize experiences relevant to the JD
     * Use action verbs that match the JD language (e.g., if JD says "managed", use "managed" not "oversaw")
     * Incorporate job-specific keywords naturally into achievement descriptions
     * Quantify achievements where possible (percentages, numbers, scale)
     * Prioritize and expand on experiences most relevant to the target role
   - **Skills Section**: 
     * List technical skills, tools, and technologies mentioned in the JD that the candidate has
     * Group skills logically (Technical Skills, Soft Skills, Tools & Technologies, etc.)
     * Match the exact terminology from the JD (e.g., "JavaScript" vs "JS")
   - **Keywords Integration**:
     * Naturally incorporate 80%+ of the critical keywords from the JD
     * Use both acronyms and full terms (e.g., "ATS (Applicant Tracking System)")
     * Match exact phrases from JD when describing similar experiences
   
   **Critical Rules:**
   - DO NOT fabricate experience, skills, or qualifications
   - DO NOT add jobs, education, or certifications the candidate doesn't have
   - DO NOT change dates or company names
   - ONLY reframe and emphasize existing experience to align with the JD
   - If the resume lacks required qualifications, work with what exists and note gaps

4. **Output Format:**

Provide your response in the following JSON structure ONLY. Ensure validity of JSON:

{
  "optimized_resume": "[Full optimized resume text here, maintaining ATS-friendly markdown formatting. Do not use code blocks for the resume content itself, just standard markdown]",
  "ats_score": [Number between 90-100],
  "keywords_matched": ["keyword1", "keyword2", "keyword3", ...],
  "keywords_total": [Total number of critical keywords in JD],
  "changes_summary": [
    "Change 1: Description of what was modified",
    "Change 2: Description of what was modified",
    ...
  ],
  "missing_requirements": ["requirement1", "requirement2", ...],
  "score_explanation": "Brief explanation of the ATS score and why certain keywords were or weren't included"
}

**Additional Guidelines:**
- Prioritize quality over keyword stuffing - keywords must flow naturally
- Maintain professional tone matching the industry (tech/formal/creative as appropriate)
- Keep resume to 1-2 pages worth of content
- Ensure every claim is verifiable from the original resume
- Use power words and industry-standard terminology`;
};
