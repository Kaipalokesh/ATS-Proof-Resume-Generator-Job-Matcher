import React from 'react';
import { useResume } from '../../context/ResumeContext';
import styles from './SidePanelShared.module.css';

const TEMPLATES = [
  { key: 'classic',   label: 'Classic',   pro: false, colors: ['#1a1a2e','#2d2d4e'] },
  { key: 'modern',    label: 'Modern',    pro: true,  colors: ['#5b8ef0','#7c6cf5'] },
  { key: 'executive', label: 'Executive', pro: true,  colors: ['#6ee7b7','#059669'] },
  { key: 'creative',  label: 'Creative',  pro: true,  colors: ['#f87171','#dc2626'] },
];

export function TemplatePanel() {
  const { state, actions } = useResume();
  const { template } = state.resume.meta;

  function selectTemplate(t) {
    if (t.pro) { alert('⭐ Upgrade to Pro to unlock premium templates!'); return; }
    actions.updateMeta({ template: t.key });
  }

  return (
    <div className={styles.panel}>
      <div className={styles.sectionTitle}>Resume Templates</div>
      <div className={styles.tplGrid}>
        {TEMPLATES.map(t => (
          <div
            key={t.key}
            className={`${styles.tplCard} ${template === t.key ? styles.tplActive : ''}`}
            onClick={() => selectTemplate(t)}
          >
            <div
              className={styles.tplPreview}
              style={{ background: `linear-gradient(135deg, ${t.colors[0]}, ${t.colors[1]})` }}
            />
            <div className={styles.tplName}>{t.label}</div>
            <div className={styles.tplStatus}>
              {t.pro
                ? <span style={{ color: 'var(--accent)' }}>⭐ Pro</span>
                : <span style={{ color: 'var(--score-high)' }}>✓ Active</span>
              }
            </div>
          </div>
        ))}
      </div>
      <div className={styles.upsellBox}>
        <div className={styles.upsellTitle}>Upgrade to Pro</div>
        <div className={styles.upsellSub}>Unlimited resumes, 4 premium templates, cover letters &amp; more.</div>
        <button className={styles.upsellBtn}>🚀 Go Pro — $9/mo</button>
      </div>
    </div>
  );
}

export function ConfigPanel() {
  const { state, actions } = useResume();
  const { paperSize, fontSize, industry, experienceLevel } = state.resume.meta;

  const update = field => e => actions.updateMeta({ [field]: e.target.value });

  return (
    <div className={styles.panel}>
      <div className={styles.sectionTitle}>Export Settings</div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Paper Size</label>
        <select className={styles.select} value={paperSize} onChange={update('paperSize')}>
          <option value="letter">Letter (US)</option>
          <option value="a4">A4</option>
        </select>
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Font Size</label>
        <select className={styles.select} value={fontSize} onChange={update('fontSize')}>
          <option value="small">Small (10pt)</option>
          <option value="medium">Medium (11pt)</option>
          <option value="large">Large (12pt)</option>
        </select>
      </div>

      <div className={styles.sectionTitle} style={{ marginTop: 20 }}>ATS Settings</div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Target Industry</label>
        <select className={styles.select} value={industry} onChange={update('industry')}>
          <option value="technology">Technology</option>
          <option value="finance">Finance</option>
          <option value="healthcare">Healthcare</option>
          <option value="marketing">Marketing</option>
        </select>
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Experience Level</label>
        <select className={styles.select} value={experienceLevel} onChange={update('experienceLevel')}>
          <option value="entry">Entry Level</option>
          <option value="mid">Mid Level</option>
          <option value="senior">Senior</option>
          <option value="executive">Executive</option>
        </select>
      </div>
    </div>
  );
}
