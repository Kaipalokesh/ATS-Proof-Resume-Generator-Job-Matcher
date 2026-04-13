import React from 'react';
import { useResume } from '../../context/ResumeContext';
import styles from './StatusBar.module.css';

export default function StatusBar() {
  const { state } = useResume();
  const { matchedKeywords } = state.ats;
  const { isDirty } = state.ui;

  return (
    <footer className={styles.statusbar}>
      <span>
        <span className={styles.dot} />
        {isDirty ? 'Unsaved changes' : 'Auto-saved'}
      </span>
      <span className={styles.schema}>
        Schema:{' '}
        <code>{'{ name, title, contact, experience[], education[], skills[] }'}</code>
      </span>
      <span className={styles.right}>
        Keywords matched:{' '}
        <strong style={{ color: 'var(--score-high)', fontFamily: 'var(--font-mono)' }}>
          {matchedKeywords.length}
        </strong>
      </span>
      <span>Week 1 — Builder Core</span>
    </footer>
  );
}
