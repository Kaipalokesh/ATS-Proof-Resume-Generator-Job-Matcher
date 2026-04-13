import React from 'react';
import { useResume } from '../../context/ResumeContext';
import styles from './TopBar.module.css';

export default function TopBar() {
  const { state } = useResume();
  const { score } = state.ats;

  const scoreColor =
    score >= 80 ? 'var(--score-high)' :
    score >= 60 ? 'var(--score-med)' : 'var(--score-low)';

  function handleExport() {
    alert('🖨  PDF export via Puppeteer is wired in Week 2 (backend rendering service).\n\nFor now: File → Print → Save as PDF.');
  }

  function handleSave() {
    // Week 2: persist to localStorage / backend
    alert('Draft saved! (Persistence layer connects in Week 2)');
  }

  return (
    <header className={styles.topbar}>
      <div className={styles.logo}>
        <span className={styles.logoIcon}>⚒</span>
        CareerForge
        <span className={styles.badge}>Pro</span>
      </div>

      <div className={styles.right}>
        <div className={styles.atsPill}>
          <span className={styles.atsLabel}>ATS Score</span>
          <span className={styles.atsValue} style={{ color: scoreColor }}>
            {score}
          </span>
          <span className={styles.atsMax}>/100</span>
        </div>
        <button className={styles.btnGhost} onClick={handleSave}>
          Save Draft
        </button>
        <button className={styles.btnPrimary} onClick={handleExport}>
          ⬇ Export PDF
        </button>
      </div>
    </header>
  );
}
