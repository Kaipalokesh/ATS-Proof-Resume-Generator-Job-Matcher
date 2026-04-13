/**
 * CareerForge Pro — AI Service (LangChain.js Orchestrator)
 * Week 2: All AI logic lives here — JD analysis, rewrites, scoring
 */
const { ChatOpenAI } = require('@langchain/openai');
const { LLMChain } = require('langchain/chains');
const {
  JD_ANALYSIS_PROMPT,
  BULLET_REWRITE_PROMPT,
  SUMMARY_REWRITE_PROMPT,
  RESUME_OPTIMIZE_PROMPT,
  COVER_LETTER_PROMPT,
  RESUME_PARSER_PROMPT,
} = require('../prompts/resumePrompts');

// ── LLM Instance ──────────────────────────────────────────────────────────────
function getLLM(streaming = false, callbacks = []) {
  return new ChatOpenAI({
    modelName: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
    temperature: 0.7,
    streaming,
    callbacks,
    openAIApiKey: process.env.OPENAI_API_KEY,
  });
}

// ── Helper: safe JSON parse from LLM response ─────────────────────────────────
function safeParseJSON(text) {
  try {
    const clean = text.replace(/```json|```/g, '').trim();
    return JSON.parse(clean);
  } catch {
    throw new Error('AI returned invalid JSON. Please try again.');
  }
}

// ── 1. Analyze JD — extract keywords ─────────────────────────────────────────
async function analyzeJD(jdText) {
  const chain = new LLMChain({ llm: getLLM(), prompt: JD_ANALYSIS_PROMPT });
  const result = await chain.call({ jdText });
  return safeParseJSON(result.text);
}

// ── 2. Rewrite single bullet point (streaming) ───────────────────────────────
async function rewriteBulletStream(bullet, keyword, roleContext, onToken, onEnd) {
  const llm = getLLM(true, [{
    handleLLMNewToken(token) { onToken(token); },
    handleLLMEnd()           { onEnd(); },
  }]);

  const chain = new LLMChain({ llm, prompt: BULLET_REWRITE_PROMPT });
  await chain.call({ bullet, keyword, roleContext });
}

// ── 3. Rewrite summary ────────────────────────────────────────────────────────
async function rewriteSummary({ summary, keywords, experienceLevel, targetRole, skills }) {
  const chain = new LLMChain({ llm: getLLM(), prompt: SUMMARY_REWRITE_PROMPT });
  const result = await chain.call({
    summary,
    keywords: keywords.join(', '),
    experienceLevel,
    targetRole,
    skills: skills.join(', '),
  });
  return result.text.trim();
}

// ── 4. Full resume optimize + ATS scoring ────────────────────────────────────
async function optimizeResume(resumeData, jdText, keywords) {
  const chain = new LLMChain({ llm: getLLM(), prompt: RESUME_OPTIMIZE_PROMPT });
  const result = await chain.call({
    resumeJson: JSON.stringify(resumeData, null, 2),
    jdText,
    keywords: keywords.join(', '),
  });
  return safeParseJSON(result.text);
}

// ── 5. Generate cover letter (streaming) ─────────────────────────────────────
async function generateCoverLetterStream({ name, targetRole, company, achievements, keywords, summary }, onToken, onEnd) {
  const llm = getLLM(true, [{
    handleLLMNewToken(token) { onToken(token); },
    handleLLMEnd()           { onEnd(); },
  }]);

  const chain = new LLMChain({ llm, prompt: COVER_LETTER_PROMPT });
  await chain.call({
    name, targetRole, company,
    achievements: achievements.join('\n'),
    keywords: keywords.join(', '),
    summary,
  });
}

// ── 6. Parse uploaded resume PDF text ────────────────────────────────────────
async function parseResumePDF(resumeText) {
  const chain = new LLMChain({ llm: getLLM(), prompt: RESUME_PARSER_PROMPT });
  const result = await chain.call({ resumeText });
  return safeParseJSON(result.text);
}

module.exports = {
  analyzeJD,
  rewriteBulletStream,
  rewriteSummary,
  optimizeResume,
  generateCoverLetterStream,
  parseResumePDF,
};
