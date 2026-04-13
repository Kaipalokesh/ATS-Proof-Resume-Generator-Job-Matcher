const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Resume = require('../models/Resume');

// GET /api/dashboard — aggregated dashboard stats
router.get('/', protect, async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user._id, isDeleted: false })
      .select('title personal.name personal.title ats.score meta createdAt updatedAt')
      .sort({ updatedAt: -1 });

    const totalResumes = resumes.length;
    const avgScore = totalResumes
      ? Math.round(resumes.reduce((sum, r) => sum + (r.ats?.score || 0), 0) / totalResumes)
      : 0;
    const bestScore = totalResumes
      ? Math.max(...resumes.map(r => r.ats?.score || 0))
      : 0;

    res.json({
      stats: { totalResumes, avgScore, bestScore, plan: req.user.plan },
      resumes,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
