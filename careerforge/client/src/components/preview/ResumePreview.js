import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { highlightKeywords } from '../../utils/atsUtils';

export default function ResumePreview() {
  const { state } = useResume();
  const { resume } = state;
  const { matchedKeywords } = state.ats;
  const { personal, summary, experience, education, skills, certifications } = resume;

  const hl = text => ({ __html: highlightKeywords(text || '', matchedKeywords) });

  return (
    <div id="resume-paper" style={p}>
      {/* Header */}
      <h1 style={r.name}>{personal.name || 'Your Name'}</h1>
      {personal.title && <div style={r.title}>{personal.title}</div>}
      <div style={r.contact}>
        {personal.email    && <span>✉ {personal.email}</span>}
        {personal.phone    && <span>📞 {personal.phone}</span>}
        {personal.location && <span>📍 {personal.location}</span>}
        {personal.linkedin && <span>🔗 {personal.linkedin}</span>}
        {personal.portfolio&& <span>💻 {personal.portfolio}</span>}
      </div>
      <hr style={r.hr} />

      {/* Summary */}
      {summary && (<><SecTitle>Summary</SecTitle><p style={r.summary} dangerouslySetInnerHTML={hl(summary)} /></>)}

      {/* Experience */}
      {experience.length > 0 && (
        <>
          <SecTitle>Experience</SecTitle>
          {experience.map(exp => (
            <div key={exp.id} style={r.expItem}>
              <div style={r.expTop}>
                <span style={r.expRole}>{exp.role}</span>
                <span style={r.expDate}>{exp.startDate}{exp.startDate && ' — '}{exp.current ? 'Present' : exp.endDate}</span>
              </div>
              <div style={r.expCo}>{exp.company}{exp.location ? ` · ${exp.location}` : ''}</div>
              <ul style={r.bullets}>
                {exp.bullets.filter(Boolean).map((b, i) => (
                  <li key={i} dangerouslySetInnerHTML={hl(b)} />
                ))}
              </ul>
            </div>
          ))}
        </>
      )}

      {/* Education */}
      {education.length > 0 && (
        <>
          <SecTitle>Education</SecTitle>
          {education.map(edu => (
            <div key={edu.id} style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}>
              <div>
                <div style={r.expRole}>{edu.degree} {edu.field}{edu.honors ? ` — ${edu.honors}` : ''}</div>
                <div style={r.expCo}>{edu.institution}{edu.gpa ? ` · GPA ${edu.gpa}` : ''}</div>
              </div>
              <span style={r.expDate}>{edu.year}</span>
            </div>
          ))}
        </>
      )}

      {/* Skills */}
      {skills.technical.length > 0 && (
        <>
          <SecTitle>Technical Skills</SecTitle>
          <div style={r.skillGrid}>
            {skills.technical.map(sk => {
              const matched = matchedKeywords.some(m => m.toLowerCase()===sk.toLowerCase());
              return <span key={sk} style={{ ...r.skill, ...(matched ? r.skillMatch:{}) }}>{sk}</span>;
            })}
          </div>
        </>
      )}
      {skills.soft.length > 0 && (
        <><SecTitle>Soft Skills</SecTitle>
          <div style={r.skillGrid}>
            {skills.soft.map(sk => <span key={sk} style={r.skill}>{sk}</span>)}
          </div>
        </>
      )}
      {certifications.length > 0 && (
        <><SecTitle>Certifications</SecTitle>
          <div style={r.skillGrid}>
            {certifications.map(c => <span key={c.id} style={{ ...r.skill, ...r.skillMatch }}>{c.name}{c.year ? ` (${c.year})`:''}</span>)}
          </div>
        </>
      )}
    </div>
  );
}

function SecTitle({ children }) {
  return <div style={{ fontSize:'0.68rem', fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', color:'#1a1a2e', margin:'16px 0 8px' }}>{children}</div>;
}

const p = { background:'#fff', color:'#1a1a2e', width:680, minHeight:880, borderRadius:2, boxShadow:'0 8px 48px rgba(0,0,0,0.5)', padding:'48px 52px', fontFamily:"'DM Sans', sans-serif" };

const r = {
  name:      { fontFamily:"'DM Serif Display', serif", fontSize:'2rem', color:'#111', lineHeight:1.1, marginBottom:4 },
  title:     { fontSize:'0.9rem', color:'#555', marginBottom:10 },
  contact:   { display:'flex', flexWrap:'wrap', gap:'6px 18px', fontSize:'0.77rem', color:'#666', marginBottom:2 },
  hr:        { border:'none', borderTop:'2px solid #1a1a2e', margin:'14px 0 4px' },
  summary:   { fontSize:'0.8rem', color:'#333', lineHeight:1.65 },
  expItem:   { marginBottom:14 },
  expTop:    { display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:2 },
  expRole:   { fontSize:'0.88rem', fontWeight:600, color:'#111' },
  expDate:   { fontSize:'0.74rem', color:'#888', fontFamily:"'JetBrains Mono', monospace" },
  expCo:     { fontSize:'0.8rem', color:'#444', marginBottom:6 },
  bullets:   { paddingLeft:14, margin:0 },
  skillGrid: { display:'flex', flexWrap:'wrap', gap:5 },
  skill:     { fontSize:'0.72rem', padding:'3px 9px', borderRadius:3, background:'#f0f0f5', color:'#333', fontFamily:"'JetBrains Mono', monospace" },
  skillMatch:{ background:'rgba(232,201,122,0.3)', color:'#4a3300' },
};
