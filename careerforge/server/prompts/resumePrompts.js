/**
 * CareerForge Pro — Prompt Engineering Templates
 * Week 2: LangChain.js prompt templates for all AI tasks
 */

const { PromptTemplate } = require('langchain/prompts');

// ── JD Keyword Extraction ─────────────────────────────────────────────────────
const JD_ANALYSIS_PROMPT = PromptTemplate.fromTemplate(`
You are an expert ATS (Applicant Tracking System) analyst and recruiter with 15 years of experience.

Analyze the following Job Description and extract keywords into three tiers.

JOB DESCRIPTION:
{jdText}

Return ONLY a valid JSON object (no markdown, no explanation) with this exact structure:
{{
  "high": ["keyword1", "keyword2"],
  "med":  ["keyword3", "keyword4"],
  "low":  ["keyword5", "keyword6"],
  "jobTitle": "extracted job title",
  "company": "extracted company name if present",
  "yearsRequired": "number or range",
  "summary": "2-sentence summary of what they want"
}}

Rules:
- "high": 4-7 skills/tools explicitly marked as REQUIRED or appearing 2+ times
- "med": 3-6 important skills mentioned once, or implied by the role
- "low": 2-4 nice-to-have or soft skills
- Use proper casing (Python, not python; React.js, not reactjs)
- Include both technical and soft skills
`);

// ── Bullet Point Rewriter ─────────────────────────────────────────────────────
const BULLET_REWRITE_PROMPT = PromptTemplate.fromTemplate(`
You are an elite resume writer and career coach. Rewrite the following resume bullet point to:
1. Sound authoritative and results-driven using strong action verbs
2. Naturally incorporate the keyword "{keyword}" if not already present
3. Include a quantifiable metric if possible (%, $, users, time saved)
4. Keep it under 20 words
5. Start with a past-tense action verb

ORIGINAL BULLET:
{bullet}

TARGET KEYWORD: {keyword}
ROLE CONTEXT: {roleContext}

Return ONLY the rewritten bullet point. No explanation, no quotes, no numbering.
`);

// ── Full Summary Rewriter ─────────────────────────────────────────────────────
const SUMMARY_REWRITE_PROMPT = PromptTemplate.fromTemplate(`
You are an expert resume writer. Rewrite the following professional summary to:
1. Naturally include these critical keywords: {keywords}
2. Match the seniority level: {experienceLevel}
3. Target the role: {targetRole}
4. Sound confident and compelling (not generic)
5. Be 2-4 sentences (60-90 words)

ORIGINAL SUMMARY:
{summary}

CANDIDATE'S KEY SKILLS: {skills}

Return ONLY the rewritten summary. No explanation, no quotes.
`);

// ── Full Resume Optimization ──────────────────────────────────────────────────
const RESUME_OPTIMIZE_PROMPT = PromptTemplate.fromTemplate(`
You are a senior ATS optimization expert and resume coach.

Analyze this resume against the job description and return a comprehensive optimization report.

RESUME DATA (JSON):
{resumeJson}

JOB DESCRIPTION:
{jdText}

CRITICAL KEYWORDS TO TARGET: {keywords}

Return ONLY valid JSON:
{{
  "atsScore": <number 0-100>,
  "missingKeywords": ["keyword1", "keyword2"],
  "suggestions": [
    {{
      "section": "experience|summary|skills",
      "type": "add_keyword|rewrite|restructure",
      "original": "original text",
      "improved": "improved version",
      "reason": "why this helps"
    }}
  ],
  "strengths": ["what the resume does well"],
  "quickWins": ["3 fast changes to boost ATS score"]
}}
`);

// ── Cover Letter Generator (Week 4) ──────────────────────────────────────────
const COVER_LETTER_PROMPT = PromptTemplate.fromTemplate(`
You are a professional cover letter writer. Write a compelling cover letter for this candidate.

CANDIDATE NAME: {name}
TARGET ROLE: {targetRole}
TARGET COMPANY: {company}
KEY ACHIEVEMENTS: {achievements}
CRITICAL JD KEYWORDS: {keywords}
CANDIDATE'S SUMMARY: {summary}

Write a 3-paragraph cover letter that:
1. Opening: Hook + mention the role + why this company specifically
2. Middle: 2-3 specific achievements with metrics that match JD keywords
3. Closing: Confident call to action

Tone: Professional but personable. NOT generic.
Length: 250-320 words.

Return ONLY the cover letter text. No subject line, no headers.
`);

// ── Resume Parser (from uploaded PDF text) ───────────────────────────────────
const RESUME_PARSER_PROMPT = PromptTemplate.fromTemplate(`
You are a resume parsing expert. Extract structured data from this raw resume text.

RAW TEXT:
{resumeText}

Return ONLY valid JSON matching this exact schema:
{{
  "personal": {{
    "name": "", "title": "", "email": "", "phone": "",
    "location": "", "linkedin": "", "portfolio": ""
  }},
  "summary": "",
  "experience": [
    {{
      "role": "", "company": "", "location": "",
      "startDate": "", "endDate": "", "current": false,
      "bullets": ["bullet1", "bullet2"]
    }}
  ],
  "education": [
    {{
      "degree": "", "field": "", "institution": "",
      "location": "", "gpa": "", "year": "", "honors": ""
    }}
  ],
  "skills": {{
    "technical": [], "soft": [], "languages": []
  }},
  "certifications": [
    {{ "name": "", "issuer": "", "year": "" }}
  ]
}}
`);

module.exports = {
  JD_ANALYSIS_PROMPT,
  BULLET_REWRITE_PROMPT,
  SUMMARY_REWRITE_PROMPT,
  RESUME_OPTIMIZE_PROMPT,
  COVER_LETTER_PROMPT,
  RESUME_PARSER_PROMPT,
};
