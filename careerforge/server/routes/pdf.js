const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Resume = require('../models/Resume');
const { generatePDF } = require('../services/pdfService');

// POST /api/pdf/generate
router.post('/generate', protect, async (req, res) => {
  try {
    const { resumeId, html } = req.body;
    if (!html) return res.status(400).json({ error: 'HTML content required.' });

    const resume = await Resume.findOne({ _id: resumeId, user: req.user._id });
    if (!resume) return res.status(404).json({ error: 'Resume not found.' });

    const pdfBuffer = await generatePDF(html, {
      paperSize: resume.meta.paperSize,
    });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="resume-${resumeId}.pdf"`);
    res.send(pdfBuffer);
  } catch (err) {
    res.status(500).json({ error: 'PDF generation failed: ' + err.message });
  }
});

module.exports = router;
