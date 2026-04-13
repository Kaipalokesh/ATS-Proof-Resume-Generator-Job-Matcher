/**
 * CareerForge Pro — ResumeContext
 * Global state management (Redux-like) using React Context + useReducer.
 * Manages resume data, ATS state, UI state, and JD analysis results.
 */
import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { DEFAULT_RESUME, createExperience, createEducation, createCertification, uid } from '../data/resumeSchema';

// ─── INITIAL STATE ───────────────────────────────────────────────────────────
const initialState = {
  resume: DEFAULT_RESUME,

  // UI State
  ui: {
    activeSection: 'personal',   // current form tab
    activeSidePanel: 'form',     // 'form' | 'jd' | 'tpl' | 'cfg'
    activePreviewTab: 'preview', // 'preview' | 'schema' | 'atstext'
    zoom: 0.9,
    isDirty: false,
  },

  // ATS / JD Analysis State
  ats: {
    score: 64,
    jdText: `We are looking for a Senior Python Engineer with 5+ years building distributed microservices. Must have strong experience with Docker, Kubernetes, AWS, and Agile methodologies. React knowledge is a plus. Strong leadership and communication skills required. Experience with PostgreSQL and Redis is essential.`,
    keywords: {
      high: ['Python', 'Kubernetes', 'Docker', 'Agile', 'AWS'],
      med:  ['Microservices', 'PostgreSQL', 'Redis', 'Leadership'],
      low:  ['React', 'Communication', 'TypeScript'],
    },
    matchedKeywords: ['Python', 'React', 'Agile', 'AWS', 'Leadership', 'PostgreSQL', 'Docker'],
    breakdown: {
      keywordMatch: 72,
      formatScore: 80,
      readability: 91,
    },
  },
};

// ─── ACTION TYPES ─────────────────────────────────────────────────────────────
export const ACTIONS = {
  // Personal
  UPDATE_PERSONAL: 'UPDATE_PERSONAL',
  UPDATE_SUMMARY:  'UPDATE_SUMMARY',

  // Experience
  ADD_EXPERIENCE:    'ADD_EXPERIENCE',
  UPDATE_EXPERIENCE: 'UPDATE_EXPERIENCE',
  REMOVE_EXPERIENCE: 'REMOVE_EXPERIENCE',

  // Education
  ADD_EDUCATION:    'ADD_EDUCATION',
  UPDATE_EDUCATION: 'UPDATE_EDUCATION',
  REMOVE_EDUCATION: 'REMOVE_EDUCATION',

  // Skills
  UPDATE_SKILLS: 'UPDATE_SKILLS',

  // Certifications
  ADD_CERTIFICATION:    'ADD_CERTIFICATION',
  UPDATE_CERTIFICATION: 'UPDATE_CERTIFICATION',
  REMOVE_CERTIFICATION: 'REMOVE_CERTIFICATION',

  // Meta
  UPDATE_META: 'UPDATE_META',

  // UI
  SET_ACTIVE_SECTION:    'SET_ACTIVE_SECTION',
  SET_SIDE_PANEL:        'SET_SIDE_PANEL',
  SET_PREVIEW_TAB:       'SET_PREVIEW_TAB',
  SET_ZOOM:              'SET_ZOOM',

  // ATS
  UPDATE_JD_TEXT:      'UPDATE_JD_TEXT',
  SET_ATS_RESULTS:     'SET_ATS_RESULTS',
  INJECT_KEYWORDS:     'INJECT_KEYWORDS',
  AI_REWRITE_SUMMARY:  'AI_REWRITE_SUMMARY',
};

// ─── REDUCER ─────────────────────────────────────────────────────────────────
function resumeReducer(state, action) {
  switch (action.type) {

    // ── Personal ──────────────────────────────────────────────────────────
    case ACTIONS.UPDATE_PERSONAL:
      return {
        ...state,
        resume: { ...state.resume, personal: { ...state.resume.personal, ...action.payload } },
        ui: { ...state.ui, isDirty: true },
      };

    case ACTIONS.UPDATE_SUMMARY:
      return {
        ...state,
        resume: { ...state.resume, summary: action.payload },
        ui: { ...state.ui, isDirty: true },
      };

    // ── Experience ────────────────────────────────────────────────────────
    case ACTIONS.ADD_EXPERIENCE:
      return {
        ...state,
        resume: { ...state.resume, experience: [...state.resume.experience, createExperience()] },
        ui: { ...state.ui, isDirty: true },
      };

    case ACTIONS.UPDATE_EXPERIENCE:
      return {
        ...state,
        resume: {
          ...state.resume,
          experience: state.resume.experience.map(exp =>
            exp.id === action.payload.id ? { ...exp, ...action.payload.data } : exp
          ),
        },
        ui: { ...state.ui, isDirty: true },
      };

    case ACTIONS.REMOVE_EXPERIENCE:
      return {
        ...state,
        resume: {
          ...state.resume,
          experience: state.resume.experience.filter(exp => exp.id !== action.payload),
        },
        ui: { ...state.ui, isDirty: true },
      };

    // ── Education ─────────────────────────────────────────────────────────
    case ACTIONS.ADD_EDUCATION:
      return {
        ...state,
        resume: { ...state.resume, education: [...state.resume.education, createEducation()] },
        ui: { ...state.ui, isDirty: true },
      };

    case ACTIONS.UPDATE_EDUCATION:
      return {
        ...state,
        resume: {
          ...state.resume,
          education: state.resume.education.map(edu =>
            edu.id === action.payload.id ? { ...edu, ...action.payload.data } : edu
          ),
        },
        ui: { ...state.ui, isDirty: true },
      };

    case ACTIONS.REMOVE_EDUCATION:
      return {
        ...state,
        resume: {
          ...state.resume,
          education: state.resume.education.filter(edu => edu.id !== action.payload),
        },
        ui: { ...state.ui, isDirty: true },
      };

    // ── Skills ────────────────────────────────────────────────────────────
    case ACTIONS.UPDATE_SKILLS:
      return {
        ...state,
        resume: { ...state.resume, skills: { ...state.resume.skills, ...action.payload } },
        ui: { ...state.ui, isDirty: true },
      };

    // ── Certifications ────────────────────────────────────────────────────
    case ACTIONS.ADD_CERTIFICATION:
      return {
        ...state,
        resume: { ...state.resume, certifications: [...state.resume.certifications, createCertification()] },
      };

    case ACTIONS.UPDATE_CERTIFICATION:
      return {
        ...state,
        resume: {
          ...state.resume,
          certifications: state.resume.certifications.map(c =>
            c.id === action.payload.id ? { ...c, ...action.payload.data } : c
          ),
        },
      };

    case ACTIONS.REMOVE_CERTIFICATION:
      return {
        ...state,
        resume: {
          ...state.resume,
          certifications: state.resume.certifications.filter(c => c.id !== action.payload),
        },
      };

    // ── Meta ──────────────────────────────────────────────────────────────
    case ACTIONS.UPDATE_META:
      return {
        ...state,
        resume: { ...state.resume, meta: { ...state.resume.meta, ...action.payload } },
      };

    // ── UI ────────────────────────────────────────────────────────────────
    case ACTIONS.SET_ACTIVE_SECTION:
      return { ...state, ui: { ...state.ui, activeSection: action.payload } };

    case ACTIONS.SET_SIDE_PANEL:
      return { ...state, ui: { ...state.ui, activeSidePanel: action.payload } };

    case ACTIONS.SET_PREVIEW_TAB:
      return { ...state, ui: { ...state.ui, activePreviewTab: action.payload } };

    case ACTIONS.SET_ZOOM:
      return { ...state, ui: { ...state.ui, zoom: action.payload } };

    // ── ATS ───────────────────────────────────────────────────────────────
    case ACTIONS.UPDATE_JD_TEXT:
      return { ...state, ats: { ...state.ats, jdText: action.payload } };

    case ACTIONS.SET_ATS_RESULTS:
      return { ...state, ats: { ...state.ats, ...action.payload } };

    case ACTIONS.INJECT_KEYWORDS: {
      // Append missing critical keywords as bullet points to first experience
      const { missing } = action.payload;
      const updatedExp = state.resume.experience.map((exp, i) => {
        if (i !== 0) return exp;
        const newBullets = [
          ...exp.bullets,
          ...missing.map(kw => `Leveraged ${kw} to improve team performance and delivery speed.`),
        ];
        return { ...exp, bullets: newBullets };
      });
      return {
        ...state,
        resume: { ...state.resume, experience: updatedExp },
        ats: {
          ...state.ats,
          matchedKeywords: [...state.ats.matchedKeywords, ...missing],
          score: Math.min(98, state.ats.score + missing.length * 5),
        },
        ui: { ...state.ui, isDirty: true },
      };
    }

    case ACTIONS.AI_REWRITE_SUMMARY: {
      const kws = state.ats.keywords.high.join(', ');
      return {
        ...state,
        resume: {
          ...state.resume,
          summary: `Results-driven Software Engineer with 5+ years of expertise in ${kws}, and scalable microservices architecture. Proven Agile practitioner and technical leader delivering high-impact, production-grade solutions across distributed teams.`,
        },
        ats: { ...state.ats, score: Math.min(98, state.ats.score + 8) },
        ui: { ...state.ui, isDirty: true },
      };
    }

    default:
      return state;
  }
}

// ─── CONTEXT ─────────────────────────────────────────────────────────────────
const ResumeContext = createContext(null);

export function ResumeProvider({ children }) {
  const [state, dispatch] = useReducer(resumeReducer, initialState);

  // ── Convenience action creators ──────────────────────────────────────────
  const actions = {
    updatePersonal: useCallback(data => dispatch({ type: ACTIONS.UPDATE_PERSONAL, payload: data }), []),
    updateSummary:  useCallback(text => dispatch({ type: ACTIONS.UPDATE_SUMMARY, payload: text }), []),

    addExperience:    useCallback(() => dispatch({ type: ACTIONS.ADD_EXPERIENCE }), []),
    updateExperience: useCallback((id, data) => dispatch({ type: ACTIONS.UPDATE_EXPERIENCE, payload: { id, data } }), []),
    removeExperience: useCallback(id => dispatch({ type: ACTIONS.REMOVE_EXPERIENCE, payload: id }), []),

    addEducation:    useCallback(() => dispatch({ type: ACTIONS.ADD_EDUCATION }), []),
    updateEducation: useCallback((id, data) => dispatch({ type: ACTIONS.UPDATE_EDUCATION, payload: { id, data } }), []),
    removeEducation: useCallback(id => dispatch({ type: ACTIONS.REMOVE_EDUCATION, payload: id }), []),

    updateSkills: useCallback(data => dispatch({ type: ACTIONS.UPDATE_SKILLS, payload: data }), []),

    addCertification:    useCallback(() => dispatch({ type: ACTIONS.ADD_CERTIFICATION }), []),
    updateCertification: useCallback((id, data) => dispatch({ type: ACTIONS.UPDATE_CERTIFICATION, payload: { id, data } }), []),
    removeCertification: useCallback(id => dispatch({ type: ACTIONS.REMOVE_CERTIFICATION, payload: id }), []),

    updateMeta: useCallback(data => dispatch({ type: ACTIONS.UPDATE_META, payload: data }), []),

    setActiveSection:  useCallback(s => dispatch({ type: ACTIONS.SET_ACTIVE_SECTION, payload: s }), []),
    setSidePanel:      useCallback(s => dispatch({ type: ACTIONS.SET_SIDE_PANEL, payload: s }), []),
    setPreviewTab:     useCallback(t => dispatch({ type: ACTIONS.SET_PREVIEW_TAB, payload: t }), []),
    setZoom:           useCallback(z => dispatch({ type: ACTIONS.SET_ZOOM, payload: z }), []),

    updateJdText:    useCallback(t => dispatch({ type: ACTIONS.UPDATE_JD_TEXT, payload: t }), []),
    setAtsResults:   useCallback(r => dispatch({ type: ACTIONS.SET_ATS_RESULTS, payload: r }), []),
    injectKeywords:  useCallback(missing => dispatch({ type: ACTIONS.INJECT_KEYWORDS, payload: { missing } }), []),
    aiRewriteSummary: useCallback(() => dispatch({ type: ACTIONS.AI_REWRITE_SUMMARY }), []),
  };

  return (
    <ResumeContext.Provider value={{ state, dispatch, actions }}>
      {children}
    </ResumeContext.Provider>
  );
}

// ─── HOOK ─────────────────────────────────────────────────────────────────────
export function useResume() {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error('useResume must be used within <ResumeProvider>');
  return ctx;
}
