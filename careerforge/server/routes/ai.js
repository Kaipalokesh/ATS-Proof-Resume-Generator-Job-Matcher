/**
 * CareerForge Pro — AI Routes
 * Uses Server-Sent Events (SSE) for streaming AI responses to the React client
 */
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Resume = require('../models/Resume');
const aiService = require('../services/aiService');

// ── SSE helper ────────────────────────────────────────────────────────────────
function setupSSE(res) {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders();
}

function sendSSE(res, event, data) {
  res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

// ── POST /api/ai/analyze-jd ──────────────────────────────────────────────────
router.post('/analyze-jd', protect, async (req, res) => {
  try {
    const { jdText, resumeId } = req.body;
    if (!jdText) return res.status(400).json({ error: 'JD text is required.' });

    const analysis = await aiService.analyzeJD(jdText);

    // Save to resume if provided
    if (resumeId) {
      await Resume.findOneAndUpdate(
        { _id: resumeId, user: req.user._id },
        {
          'ats.jdText': jdText,
          'ats.keywords': analysis,
          'ats.lastAnalyzedAt': new Date(),
        }
      );
    }

    res.json({ analysis });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /api/ai/rewrite-bullet (SSE streaming) ───────────────────────────────
router.post('/rewrite-bullet/stream', protect, async (req, res) => {
  const { bullet, keyword, roleContext } = req.body;
  if (!bullet || !keyword) {
    return res.status(400).json({ error: 'bullet and keyword are required.' });
  }

  setupSSE(res);
  sendSSE(res, 'start', { message: 'Rewriting bullet...' });

  try {
    await aiService.rewriteBulletStream(
      bullet, keyword, roleContext || '',
      (token) => sendSSE(res, 'token', { token }),
      ()      => { sendSSE(res, 'done', { message: 'Complete' }); res.end(); }
    );
  } catch (err) {
    sendSSE(res, 'error', { error: err.message });
    res.end();
  }
});

// ── POST /api/ai/rewrite-summary ─────────────────────────────────────────────
router.post('/rewrite-summary', protect, async (req, res) => {
  try {
    const { resumeId, keywords, experienceLevel, targetRole } = req.body;

    const resume = await Resume.findOne({ _id: resumeId, user: req.user._id });
    if (!resume) return res.status(404).json({ error: 'Resume not found.' });

    const newSummary = await aiService.rewriteSummary({
      summary: resume.summary,
      keywords,
      experienceLevel: experienceLevel || resume.meta.experienceLevel,
      targetRole: targetRole || resume.personal.title,
      skills: resume.skills.technical,
    });

    // Save updated summary
    resume.summary = newSummary;
    await resume.save();

    res.json({ summary: newSummary });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── POST /api/ai/optimize ────────────────────────────────────────────────────
router.post('/optimize', protect, async (req, res) => {
  try {
    const { resumeId } = req.body;
    const resume = await Resume.findOne({ _id: resumeId, user: req.user._id });
    if (!resume) return res.status(404).json({ error: 'Resume not found.' });

    const keywords = [
      ...(resume.ats.keywords.high || []),
      ...(resume.ats.keywords.med  || []),
    ];

    const report = await aiService.optimizeResume(resume.toObject(), resume.ats.jdText, keywords);

    // Update ATS score
    resume.ats.score = report.atsScore;
    await resume.save();

    res.json({ report });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── POST /api/ai/cover-letter/stream (SSE, Pro only) ─────────────────────────
router.post('/cover-letter/stream', protect, async (req, res) => {
  if (req.user.plan !== 'pro') {
    return res.status(403).json({ error: 'Cover letter generation requires Pro plan.', upgrade: true });
  }

  const { resumeId, company } = req.body;
  setupSSE(res);

  try {
    const resume = await Resume.findOne({ _id: resumeId, user: req.user._id });
    if (!resume) {
      sendSSE(res, 'error', { error: 'Resume not found.' });
      return res.end();
    }

    const achievements = resume.experience.flatMap(e => e.bullets).slice(0, 5);
    const keywords = [...(resume.ats.keywords.high || []), ...(resume.ats.keywords.med || [])];

    sendSSE(res, 'start', { message: 'Generating cover letter...' });

    await aiService.generateCoverLetterStream(
      {
        name: resume.personal.name,
        targetRole: resume.personal.title,
        company: company || 'the company',
        achievements,
        keywords,
        summary: resume.summary,
      },
      (token) => sendSSE(res, 'token', { token }),
      async () => {
        sendSSE(res, 'done', { message: 'Cover letter complete.' });
        res.end();
      }
    );
  } catch (err) {
    sendSSE(res, 'error', { error: err.message });
    res.end();
  }
});

// ── POST /api/ai/parse-resume ────────────────────────────────────────────────
router.post('/parse-resume', protect, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Resume text required.' });

    const parsed = await aiService.parseResumePDF(text);
    res.json({ parsed });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
