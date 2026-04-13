/**
 * CareerForge Pro — Resume Schema (Week 1)
 * Definitive data model for Education, Experience, Skills, Personal Info.
 * This schema is the single source of truth consumed by the form,
 * the live preview, and (in Week 2) the PDF export + ATS text layer.
 */

// ─── ID GENERATOR ───────────────────────────────────────────────────────────
export const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

// ─── DEFAULT / EMPTY RECORD FACTORIES ───────────────────────────────────────

export const createExperience = (overrides = {}) => ({
  id: uid(),
  role: '',
  company: '',
  location: '',
  startDate: '',
  endDate: '',
  current: false,
  bullets: [''],   // array of strings; one per achievement line
  ...overrides,
});

export const createEducation = (overrides = {}) => ({
  id: uid(),
  degree: '',
  field: '',
  institution: '',
  location: '',
  gpa: '',
  year: '',
  honors: '',
  ...overrides,
});

export const createCertification = (overrides = {}) => ({
  id: uid(),
  name: '',
  issuer: '',
  year: '',
  ...overrides,
});

export const createProject = (overrides = {}) => ({
  id: uid(),
  name: '',
  description: '',
  url: '',
  technologies: [],
  ...overrides,
});

// ─── FULL RESUME SCHEMA ──────────────────────────────────────────────────────

/**
 * @typedef {Object} ResumeSchema
 * @property {PersonalInfo}       personal
 * @property {string}             summary
 * @property {Experience[]}       experience
 * @property {Education[]}        education
 * @property {SkillsSchema}       skills
 * @property {Certification[]}    certifications
 * @property {Project[]}          projects
 * @property {Meta}               meta
 */

export const DEFAULT_RESUME = {
  personal: {
    name: 'Alexandra Chen',
    title: 'Senior Software Engineer',
    email: 'alex@email.com',
    phone: '+1 555-0100',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexc',
    portfolio: 'github.com/alexchen',
    website: '',
  },

  summary:
    'Results-driven Software Engineer with 5+ years building scalable Python microservices and React applications. Proven track record in Agile environments, leading cross-functional teams to deliver high-impact features on time.',

  experience: [
    createExperience({
      role: 'Software Engineer II',
      company: 'Stripe Inc.',
      location: 'San Francisco, CA',
      startDate: 'Jan 2022',
      endDate: 'Present',
      current: true,
      bullets: [
        'Led Python-based microservices architecture serving 2M+ users daily, reducing latency by 40%.',
        'Implemented Agile sprint ceremonies and mentored junior engineers, improving team velocity by 34%.',
        'Built React dashboard with real-time analytics, reducing support tickets by 28%.',
      ],
    }),
    createExperience({
      role: 'Software Engineer',
      company: 'Dropbox',
      location: 'Remote',
      startDate: 'Jun 2019',
      endDate: 'Dec 2021',
      bullets: [
        'Designed and shipped Docker-containerized services on AWS, cutting deployment time by 50%.',
        'Collaborated cross-functionally under Agile/Scrum to deliver features across 3 product lines.',
        'Optimized PostgreSQL query performance, reducing p95 latency from 800ms to 120ms.',
      ],
    }),
  ],

  education: [
    createEducation({
      degree: 'B.Sc.',
      field: 'Computer Science',
      institution: 'UC Berkeley',
      location: 'Berkeley, CA',
      gpa: '3.87',
      year: '2019',
      honors: 'Magna Cum Laude',
    }),
  ],

  skills: {
    technical: ['Python', 'React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'TypeScript', 'GraphQL', 'Redis', 'Kubernetes'],
    soft: ['Leadership', 'Agile', 'Communication', 'Problem Solving', 'Mentoring'],
    languages: ['JavaScript', 'Python', 'SQL', 'Go'],
  },

  certifications: [
    createCertification({ name: 'AWS Solutions Architect', issuer: 'Amazon', year: '2023' }),
    createCertification({ name: 'Google Cloud Professional', issuer: 'Google', year: '2022' }),
  ],

  projects: [],

  // ── Meta: used by the ATS engine and export layer (Week 2) ──────────────
  meta: {
    template: 'classic',   // 'classic' | 'modern' | 'executive' | 'creative'
    paperSize: 'letter',   // 'letter' | 'a4'
    fontSize: 'medium',    // 'small' | 'medium' | 'large'
    industry: 'technology',
    experienceLevel: 'senior',
    lastSaved: null,
  },
};
