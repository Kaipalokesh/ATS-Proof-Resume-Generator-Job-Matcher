import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Field, TextArea, PrimaryButton } from './FormFields';
import styles from './SummarySection.module.css';

export default function SummarySection() {
  const { state, actions } = useResume();
  const { summary } = state.resume;
  const { matchedKeywords, keywords } = state.ats;

  const missingCritical = keywords.high.filter(
    kw => !matchedKeywords.some(m => m.toLowerCase() === kw.toLowerCase())
  );

  return (
    <div>
      <Field label="Professional Summary">
        <TextArea
          value={summary}
          onChange={e => actions.updateSummary(e.target.value)}
          placeholder="Results-driven engineer with…"
          style={{ minHeight: 140 }}
        />
      </Field>

      <div className={styles.charCount}>{summary.length} characters</div>

      {missingCritical.length > 0 && (
        <div className={styles.hint}>
          <span className={styles.hintIcon}>💡</span>
          Missing critical keywords:{' '}
          <strong style={{ color: 'var(--score-med)' }}>
            {missingCritical.join(', ')}
          </strong>
        </div>
      )}

      <PrimaryButton onClick={actions.aiRewriteSummary}>
        ✨ AI Rewrite with JD Keywords
      </PrimaryButton>

      <div className={styles.tip}>
        Tip: Run JD Analyzer first (🔍 sidebar) then click AI Rewrite to
        automatically inject matched keywords into your summary.
      </div>
    </div>
  );
}
