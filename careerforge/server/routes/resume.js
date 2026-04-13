const express = require('express');
const router = express.Router();
const multer = require('multer');
const pdfParse = require('pdf-parse');
const Resume = require('../models/Resume');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

// GET /api/resume — get all resumes for user
router.get('/', protect, async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user._id, isDeleted: false })
      .select('title personal.name personal.title ats.score meta.template createdAt updatedAt')
      .sort({ updatedAt: -1 });
    res.json({ resumes });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/resume — create new resume
router.post('/', protect, async (req, res) => {
  try {
    if (!req.user.canCreateResume()) {
      return res.status(403).json({
        error: 'Free plan allows 1 resume. Upgrade to Pro for unlimited resumes.',
        upgrade: true,
      });
    }

    const resume = await Resume.create({ ...req.body, user: req.user._id });
    await User.findByIdAndUpdate(req.user._id, { $inc: { resumeCount: 1 } });

    res.status(201).json({ resume });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/resume/:id — get single resume
router.get('/:id', protect, async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.user._id, isDeleted: false });
    if (!resume) return res.status(404).json({ error: 'Resume not found.' });
    res.json({ resume });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/resume/:id — update resume
router.put('/:id', protect, async (req, res) => {
  try {
    const resume = await Resume.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { ...req.body, $inc: { version: 1 } },
      { new: true, runValidators: true }
    );
    if (!resume) return res.status(404).json({ error: 'Resume not found.' });
    res.json({ resume });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/resume/:id — soft delete
router.delete('/:id', protect, async (req, res) => {
  try {
    await Resume.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { isDeleted: true }
    );
    res.json({ message: 'Resume deleted.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/resume/upload — parse uploaded PDF resume
router.post('/upload/parse', protect, upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded.' });

    const data = await pdfParse(req.file.buffer);
    const text = data.text;

    // Return raw text for AI to parse (Week 2 AI layer processes this)
    res.json({ text, pages: data.numpages });
  } catch (err) {
    res.status(500).json({ error: 'Failed to parse PDF: ' + err.message });
  }
});

module.exports = router;
