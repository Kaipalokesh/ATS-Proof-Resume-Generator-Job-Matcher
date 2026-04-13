const mongoose = require('mongoose');

// ── Sub-schemas ───────────────────────────────────────────────────────────────
const experienceSchema = new mongoose.Schema({
  role:      { type: String, default: '' },
  company:   { type: String, default: '' },
  location:  { type: String, default: '' },
  startDate: { type: String, default: '' },
  endDate:   { type: String, default: '' },
  current:   { type: Boolean, default: false },
  bullets:   [{ type: String }],
}, { _id: true });

const educationSchema = new mongoose.Schema({
  degree:      { type: String, default: '' },
  field:       { type: String, default: '' },
  institution: { type: String, default: '' },
  location:    { type: String, default: '' },
  gpa:         { type: String, default: '' },
  year:        { type: String, default: '' },
  honors:      { type: String, default: '' },
}, { _id: true });

const certificationSchema = new mongoose.Schema({
  name:   { type: String, default: '' },
  issuer: { type: String, default: '' },
  year:   { type: String, default: '' },
}, { _id: true });

const projectSchema = new mongoose.Schema({
  name:         { type: String, default: '' },
  description:  { type: String, default: '' },
  url:          { type: String, default: '' },
  technologies: [{ type: String }],
}, { _id: true });

// ── ATS Analysis sub-schema ───────────────────────────────────────────────────
const atsSchema = new mongoose.Schema({
  score:           { type: Number, default: 0 },
  jdText:          { type: String, default: '' },
  keywords: {
    high: [String],
    med:  [String],
    low:  [String],
  },
  matchedKeywords: [String],
  breakdown: {
    keywordMatch: { type: Number, default: 0 },
    formatScore:  { type: Number, default: 0 },
    readability:  { type: Number, default: 0 },
  },
  lastAnalyzedAt: Date,
}, { _id: false });

// ── Main Resume Schema ────────────────────────────────────────────────────────
const resumeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  title: {
    type: String,
    default: 'My Resume',
  },

  // Personal Info
  personal: {
    name:      { type: String, default: '' },
    title:     { type: String, default: '' },
    email:     { type: String, default: '' },
    phone:     { type: String, default: '' },
    location:  { type: String, default: '' },
    linkedin:  { type: String, default: '' },
    portfolio: { type: String, default: '' },
    website:   { type: String, default: '' },
  },

  summary:        { type: String, default: '' },
  experience:     [experienceSchema],
  education:      [educationSchema],
  certifications: [certificationSchema],
  projects:       [projectSchema],

  skills: {
    technical: [String],
    soft:      [String],
    languages: [String],
  },

  // ATS Analysis data
  ats: { type: atsSchema, default: () => ({}) },

  // Template / export meta
  meta: {
    template:        { type: String, default: 'classic', enum: ['classic', 'modern', 'executive', 'creative'] },
    paperSize:       { type: String, default: 'letter',  enum: ['letter', 'a4'] },
    fontSize:        { type: String, default: 'medium',  enum: ['small', 'medium', 'large'] },
    industry:        { type: String, default: 'technology' },
    experienceLevel: { type: String, default: 'mid' },
  },

  // Cover letter (Week 4)
  coverLetter: { type: String, default: '' },

  // Soft-delete / versioning
  isDeleted:  { type: Boolean, default: false },
  version:    { type: Number,  default: 1 },
  pdfUrl:     { type: String },

}, { timestamps: true });

// ── Text index for search ─────────────────────────────────────────────────────
resumeSchema.index({
  'personal.name': 'text',
  title: 'text',
  'personal.title': 'text',
});

module.exports = mongoose.model('Resume', resumeSchema);
