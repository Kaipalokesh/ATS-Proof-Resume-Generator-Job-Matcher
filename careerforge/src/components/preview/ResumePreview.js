import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { highlightKeywords } from '../../utils/atsUtils';
import styles from './ResumePreview.module.css';

export default function ResumePreview() {
  const { state } = useResume();
  const { resume } = state;
  const { matchedKeywords } = state.ats;
  const { personal, summary, experience, education, skills, certifications } = resume;

  function highlight(text) {
    return { __html: highlightKeywords(text, matchedKeywords) };
  }

  return (
    <div className={styles.paper}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.name}>{personal.name || 'Your Name'}</h1>
        {personal.title && <div className={styles.title}>{personal.title}</div>}
        <div className={styles.contact}>
          {personal.email    && <span>✉ {personal.email}</span>}
          {personal.phone    && <span>📞 {personal.phone}</span>}
          {personal.location && <span>📍 {personal.location}</span>}
          {personal.linkedin && <span>🔗 {personal.linkedin}</span>}
          {personal.portfolio && <span>💻 {personal.portfolio}</span>}
          {personal.website  && <span>🌐 {personal.website}</span>}
        </div>
      </div>

      <hr className={styles.divider} />

      {/* Summary */}
      {summary && (
        <section>
          <div className={styles.secTitle}>Summary</div>
          <p className={styles.summary} dangerouslySetInnerHTML={highlight(summary)} />
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section>
          <div className={styles.secTitle}>Experience</div>
          {experience.map(exp => (
            <div key={exp.id} className={styles.expItem}>
              <div className={styles.expTop}>
                <span className={styles.expRole}>{exp.role}</span>
                <span className={styles.expDate}>
                  {exp.startDate}{exp.startDate && ' — '}{exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              <div className={styles.expCompany}>
                {exp.company}{exp.location ? ` · ${exp.location}` : ''}
              </div>
              {exp.bullets.filter(Boolean).length > 0 && (
                <ul className={styles.bullets}>
                  {exp.bullets.filter(Boolean).map((b, i) => (
                    <li key={i} dangerouslySetInnerHTML={highlight(b)} />
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section>
          <div className={styles.secTitle}>Education</div>
          {education.map(edu => (
            <div key={edu.id} className={styles.eduItem}>
              <div>
                <div className={styles.eduDeg}>
                  {edu.degree} {edu.field}
                  {edu.honors ? ` — ${edu.honors}` : ''}
                </div>
                <div className={styles.eduSub}>
                  {edu.institution}{edu.gpa ? ` · GPA ${edu.gpa}` : ''}
                </div>
              </div>
              <span className={styles.eduDate}>{edu.year}</span>
            </div>
          ))}
        </section>
      )}

      {/* Technical Skills */}
      {skills.technical.length > 0 && (
        <section>
          <div className={styles.secTitle}>Technical Skills</div>
          <div className={styles.skillGrid}>
            {skills.technical.map(s => {
              const matched = matchedKeywords.some(m => m.toLowerCase() === s.toLowerCase());
              return (
                <span key={s} className={`${styles.skill} ${matched ? styles.skillMatched : ''}`}>
                  {s}
                </span>
              );
            })}
          </div>
        </section>
      )}

      {/* Soft Skills */}
      {skills.soft.length > 0 && (
        <section style={{ marginTop: 8 }}>
          <div className={styles.secTitle}>Soft Skills</div>
          <div className={styles.skillGrid}>
            {skills.soft.map(s => {
              const matched = matchedKeywords.some(m => m.toLowerCase() === s.toLowerCase());
              return (
                <span key={s} className={`${styles.skill} ${matched ? styles.skillMatched : ''}`}>
                  {s}
                </span>
              );
            })}
          </div>
        </section>
      )}

      {/* Languages */}
      {skills.languages.length > 0 && (
        <section style={{ marginTop: 8 }}>
          <div className={styles.secTitle}>Languages</div>
          <div className={styles.skillGrid}>
            {skills.languages.map(s => (
              <span key={s} className={styles.skill}>{s}</span>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section>
          <div className={styles.secTitle}>Certifications</div>
          <div className={styles.skillGrid}>
            {certifications.map(c => (
              <span key={c.id} className={`${styles.skill} ${styles.skillMatched}`}>
                {c.name}{c.year ? ` (${c.year})` : ''}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
