import React, { createContext, useContext, useReducer, useCallback, useEffect, useRef } from 'react';
import { DEFAULT_RESUME, createExperience, createEducation, createCertification } from '../data/resumeSchema';
import { flattenResumeToText, calculateAtsScore } from '../utils/atsUtils';
import api, { createSSEStream } from '../utils/api';

/* ── Initial State ─────────────────────────────────────────────────────────── */
const init = {
  resume: DEFAULT_RESUME,
  resumeId: null,        // MongoDB _id once saved
  isSaving: false,
  lastSaved: null,
  isDirty: false,

  ui: {
    activeSection:   'personal',
    activeSidePanel: 'form',
    activePreviewTab:'preview',
    zoom: 0.9,
  },

  ats: {
    score: 64,
    jdText: 'We are looking for a Senior Python Engineer with 5+ years building distributed microservices. Must have strong experience with Docker, Kubernetes, AWS, and Agile methodologies. React knowledge is a plus. Leadership and communication skills required. Experience with PostgreSQL and Redis is essential.',
    keywords: { high:['Python','Kubernetes','Docker','Agile','AWS'], med:['Microservices','PostgreSQL','Redis','Leadership'], low:['React','Communication','TypeScript'] },
    matchedKeywords: ['Python','React','Agile','AWS','Leadership','PostgreSQL','Docker'],
    breakdown: { keywordMatch:72, formatScore:80, readability:91 },
    isAnalyzing: false,
  },

  ai: {
    isRewriting: false,
    streamingText: '',
    isCoverLetterGenerating: false,
    coverLetter: '',
  },
};

/* ── Action Types ──────────────────────────────────────────────────────────── */
export const A = {
  SET_RESUME_ID:       'SET_RESUME_ID',
  UPDATE_PERSONAL:     'UPDATE_PERSONAL',
  UPDATE_SUMMARY:      'UPDATE_SUMMARY',
  ADD_EXP:             'ADD_EXP',
  UPDATE_EXP:          'UPDATE_EXP',
  REMOVE_EXP:          'REMOVE_EXP',
  ADD_EDU:             'ADD_EDU',
  UPDATE_EDU:          'UPDATE_EDU',
  REMOVE_EDU:          'REMOVE_EDU',
  UPDATE_SKILLS:       'UPDATE_SKILLS',
  ADD_CERT:            'ADD_CERT',
  UPDATE_CERT:         'UPDATE_CERT',
  REMOVE_CERT:         'REMOVE_CERT',
  UPDATE_META:         'UPDATE_META',
  LOAD_RESUME:         'LOAD_RESUME',
  SET_SAVING:          'SET_SAVING',
  SET_SAVED:           'SET_SAVED',
  SET_DIRTY:           'SET_DIRTY',
  SET_SECTION:         'SET_SECTION',
  SET_SIDE_PANEL:      'SET_SIDE_PANEL',
  SET_PREVIEW_TAB:     'SET_PREVIEW_TAB',
  SET_ZOOM:            'SET_ZOOM',
  SET_JD_TEXT:         'SET_JD_TEXT',
  SET_ATS_RESULTS:     'SET_ATS_RESULTS',
  SET_ANALYZING:       'SET_ANALYZING',
  INJECT_KEYWORDS:     'INJECT_KEYWORDS',
  SET_AI_REWRITING:    'SET_AI_REWRITING',
  APPEND_STREAM:       'APPEND_STREAM',
  CLEAR_STREAM:        'CLEAR_STREAM',
  APPLY_REWRITTEN_SUMMARY: 'APPLY_REWRITTEN_SUMMARY',
  SET_COVER_LETTER:    'SET_COVER_LETTER',
  APPEND_COVER_LETTER: 'APPEND_COVER_LETTER',
};

/* ── Reducer ───────────────────────────────────────────────────────────────── */
function reducer(state, { type, payload }) {
  const r = state.resume;
  switch (type) {
    case A.SET_RESUME_ID:   return { ...state, resumeId: payload };
    case A.UPDATE_PERSONAL: return { ...state, resume: { ...r, personal: { ...r.personal, ...payload } }, isDirty: true };
    case A.UPDATE_SUMMARY:  return { ...state, resume: { ...r, summary: payload }, isDirty: true };
    case A.ADD_EXP:         return { ...state, resume: { ...r, experience: [...r.experience, createExperience()] }, isDirty: true };
    case A.UPDATE_EXP:      return { ...state, resume: { ...r, experience: r.experience.map(e => e.id===payload.id ? {...e,...payload.data} : e) }, isDirty: true };
    case A.REMOVE_EXP:      return { ...state, resume: { ...r, experience: r.experience.filter(e => e.id!==payload) }, isDirty: true };
    case A.ADD_EDU:         return { ...state, resume: { ...r, education: [...r.education, createEducation()] }, isDirty: true };
    case A.UPDATE_EDU:      return { ...state, resume: { ...r, education: r.education.map(e => e.id===payload.id ? {...e,...payload.data} : e) }, isDirty: true };
    case A.REMOVE_EDU:      return { ...state, resume: { ...r, education: r.education.filter(e => e.id!==payload) }, isDirty: true };
    case A.UPDATE_SKILLS:   return { ...state, resume: { ...r, skills: { ...r.skills, ...payload } }, isDirty: true };
    case A.ADD_CERT:        return { ...state, resume: { ...r, certifications: [...r.certifications, createCertification()] }, isDirty: true };
    case A.UPDATE_CERT:     return { ...state, resume: { ...r, certifications: r.certifications.map(c => c.id===payload.id ? {...c,...payload.data} : c) }, isDirty: true };
    case A.REMOVE_CERT:     return { ...state, resume: { ...r, certifications: r.certifications.filter(c => c.id!==payload) }, isDirty: true };
    case A.UPDATE_META:     return { ...state, resume: { ...r, meta: { ...r.meta, ...payload } }, isDirty: true };
    case A.LOAD_RESUME:     return { ...state, resume: payload.resume, resumeId: payload.id, isDirty: false };
    case A.SET_SAVING:      return { ...state, isSaving: payload };
    case A.SET_SAVED:       return { ...state, isSaving: false, isDirty: false, lastSaved: new Date() };
    case A.SET_DIRTY:       return { ...state, isDirty: true };
    case A.SET_SECTION:     return { ...state, ui: { ...state.ui, activeSection: payload } };
    case A.SET_SIDE_PANEL:  return { ...state, ui: { ...state.ui, activeSidePanel: payload } };
    case A.SET_PREVIEW_TAB: return { ...state, ui: { ...state.ui, activePreviewTab: payload } };
    case A.SET_ZOOM:        return { ...state, ui: { ...state.ui, zoom: payload } };
    case A.SET_JD_TEXT:     return { ...state, ats: { ...state.ats, jdText: payload } };
    case A.SET_ANALYZING:   return { ...state, ats: { ...state.ats, isAnalyzing: payload } };
    case A.SET_ATS_RESULTS: return { ...state, ats: { ...state.ats, ...payload, isAnalyzing: false } };
    case A.INJECT_KEYWORDS: {
      const updated = r.experience.map((exp, i) => i !== 0 ? exp : {
        ...exp,
        bullets: [...exp.bullets, ...payload.map(kw => `Leveraged ${kw} to improve team performance and delivery speed.`)],
      });
      const newMatched = [...state.ats.matchedKeywords, ...payload];
      const { score, breakdown } = calculateAtsScore(state.ats.keywords, newMatched);
      return { ...state, resume: { ...r, experience: updated }, ats: { ...state.ats, matchedKeywords: newMatched, score, breakdown }, isDirty: true };
    }
    case A.SET_AI_REWRITING:    return { ...state, ai: { ...state.ai, isRewriting: payload, streamingText: payload ? '' : state.ai.streamingText } };
    case A.APPEND_STREAM:       return { ...state, ai: { ...state.ai, streamingText: state.ai.streamingText + payload } };
    case A.CLEAR_STREAM:        return { ...state, ai: { ...state.ai, streamingText: '' } };
    case A.APPLY_REWRITTEN_SUMMARY: return { ...state, resume: { ...r, summary: payload }, ai: { ...state.ai, isRewriting: false, streamingText: '' }, isDirty: true };
    case A.SET_COVER_LETTER:    return { ...state, ai: { ...state.ai, coverLetter: payload, isCoverLetterGenerating: false } };
    case A.APPEND_COVER_LETTER: return { ...state, ai: { ...state.ai, coverLetter: state.ai.coverLetter + payload } };
    default: return state;
  }
}

/* ── Context ───────────────────────────────────────────────────────────────── */
const ResumeContext = createContext(null);
const AUTOSAVE_DELAY = 3000;

export function ResumeProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, init);
  const saveTimer = useRef(null);

  /* Auto-save to MongoDB when dirty */
  useEffect(() => {
    if (!state.isDirty || !state.resumeId) return;
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => saveResume(), AUTOSAVE_DELAY);
    return () => clearTimeout(saveTimer.current);
  }, [state.resume, state.isDirty]); // eslint-disable-line

  const saveResume = useCallback(async () => {
    dispatch({ type: A.SET_SAVING, payload: true });
    try {
      if (state.resumeId) {
        await api.put(`/resume/${state.resumeId}`, state.resume);
      } else {
        const { data } = await api.post('/resume', state.resume);
        dispatch({ type: A.SET_RESUME_ID, payload: data.resume._id });
      }
      dispatch({ type: A.SET_SAVED });
    } catch (err) {
      dispatch({ type: A.SET_SAVING, payload: false });
      console.error('Save failed:', err.message);
    }
  }, [state.resumeId, state.resume]);

  const analyzeJD = useCallback(async () => {
    dispatch({ type: A.SET_ANALYZING, payload: true });
    try {
      const { data } = await api.post('/ai/analyze-jd', {
        jdText: state.ats.jdText,
        resumeId: state.resumeId,
      });
      const resumeText = flattenResumeToText(state.resume);
      const allKw = [...(data.analysis.high||[]), ...(data.analysis.med||[]), ...(data.analysis.low||[])];
      const matched = allKw.filter(kw => resumeText.includes(kw.toLowerCase()));
      const { score, breakdown } = calculateAtsScore(data.analysis, matched);
      dispatch({ type: A.SET_ATS_RESULTS, payload: { keywords: data.analysis, matchedKeywords: matched, score, breakdown } });
    } catch (err) {
      // Fallback: client-side keyword extraction
      console.warn('AI analyze failed, using fallback:', err.message);
      dispatch({ type: A.SET_ANALYZING, payload: false });
    }
  }, [state.ats.jdText, state.resume, state.resumeId]);

  const rewriteSummary = useCallback(() => {
    dispatch({ type: A.SET_AI_REWRITING, payload: true });
    let result = '';
    createSSEStream('/ai/rewrite-summary', {
      resumeId: state.resumeId,
      keywords: state.ats.keywords.high,
      targetRole: state.resume.personal.title,
      experienceLevel: state.resume.meta.experienceLevel,
    }, {
      onToken: t => { result += t; dispatch({ type: A.APPEND_STREAM, payload: t }); },
      onDone:  () => dispatch({ type: A.APPLY_REWRITTEN_SUMMARY, payload: result }),
      onError: () => dispatch({ type: A.SET_AI_REWRITING, payload: false }),
    });
  }, [state.resumeId, state.ats.keywords, state.resume]);

  const generateCoverLetter = useCallback((company) => {
    dispatch({ type: A.SET_COVER_LETTER, payload: '' });
    dispatch({ type: A.APPEND_COVER_LETTER, payload: '' });
    createSSEStream('/ai/cover-letter/stream', { resumeId: state.resumeId, company }, {
      onToken: t => dispatch({ type: A.APPEND_COVER_LETTER, payload: t }),
      onDone:  () => {},
      onError: (e) => console.error('Cover letter error:', e),
    });
  }, [state.resumeId]);

  const actions = {
    updatePersonal: p => dispatch({ type: A.UPDATE_PERSONAL, payload: p }),
    updateSummary:  t => dispatch({ type: A.UPDATE_SUMMARY,  payload: t }),
    addExp:    ()       => dispatch({ type: A.ADD_EXP }),
    updateExp: (id, d)  => dispatch({ type: A.UPDATE_EXP, payload: { id, data: d } }),
    removeExp: id       => dispatch({ type: A.REMOVE_EXP, payload: id }),
    addEdu:    ()       => dispatch({ type: A.ADD_EDU }),
    updateEdu: (id, d)  => dispatch({ type: A.UPDATE_EDU, payload: { id, data: d } }),
    removeEdu: id       => dispatch({ type: A.REMOVE_EDU, payload: id }),
    updateSkills: d     => dispatch({ type: A.UPDATE_SKILLS, payload: d }),
    addCert:    ()      => dispatch({ type: A.ADD_CERT }),
    updateCert: (id, d) => dispatch({ type: A.UPDATE_CERT, payload: { id, data: d } }),
    removeCert: id      => dispatch({ type: A.REMOVE_CERT, payload: id }),
    updateMeta: d       => dispatch({ type: A.UPDATE_META, payload: d }),
    loadResume: (resume, id) => dispatch({ type: A.LOAD_RESUME, payload: { resume, id } }),
    setSection:    s => dispatch({ type: A.SET_SECTION,    payload: s }),
    setSidePanel:  s => dispatch({ type: A.SET_SIDE_PANEL, payload: s }),
    setPreviewTab: t => dispatch({ type: A.SET_PREVIEW_TAB,payload: t }),
    setZoom:       z => dispatch({ type: A.SET_ZOOM,       payload: z }),
    setJdText:     t => dispatch({ type: A.SET_JD_TEXT,    payload: t }),
    injectKeywords: missing => dispatch({ type: A.INJECT_KEYWORDS, payload: missing }),
    analyzeJD,
    rewriteSummary,
    generateCoverLetter,
    saveResume,
  };

  return (
    <ResumeContext.Provider value={{ state, actions }}>
      {children}
    </ResumeContext.Provider>
  );
}

export const useResume = () => {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error('useResume must be inside <ResumeProvider>');
  return ctx;
};
