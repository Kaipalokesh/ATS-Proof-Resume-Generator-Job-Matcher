import React from 'react';
import { useResume } from '../../context/ResumeContext';
import {
  extractKeywordsFromJD,
  findMatchedKeywords,
  calculateAtsScore,
  flattenResumeToText,
} from '../../utils/atsUtils';
import styles from './JDPanel.module.css';

export default function JDPanel() {
  const { state, actions } = useResume();
  const { jdText, keywords, matchedKeywords, score, breakdown } = state.ats;

  function handleAnalyze() {
    const extracted = extractKeywordsFromJD(jdText);
    const resumeText = flattenResumeToText(state.resume);
    const matched = findMatchedKeywords(extracted, resumeText);
    const { score: newScore, breakdown: bd } = calculateAtsScore(extracted, matched);
    actions.setAtsResults({
      keywords: extracted,
      matchedKeywords: matched,
      score: newScore,
      breakdown: bd,
    });
  }

  function handleInject() {
    const allKw = [...keywords.high, ...keywords.med];
    const missing = allKw.filter(
      kw => !matchedKeywords.some(m => m.toLowerCase() === kw.toLowerCase())
    );
    if (!missing.length) {
      alert('✅ All critical keywords are already present in your resume!');
      return;
    }
    actions.injectKeywords(missing);
    alert(`⚡ Injected ${missing.length} missing keywords into your experience bullet points!`);
  }

  const scoreColor =
    score >= 80 ? 'var(--score-high)' :
    score >= 60 ? 'var(--score-med)' : 'var(--score-low)';

  const allKw = [...keywords.high, ...keywords.med, ...keywords.low];
  const kwMatchPct = allKw.length
    ? Math.round((matchedKeywords.filter(m => allKw.some(k => k.toLowerCase() === m.toLowerCase())).length / allKw.length) * 100)
    : 0;

  return (
    <div className={styles.panel}>
      <div className={styles.sectionTitle}>Job Description</div>

      <textarea
        className={styles.jdTextarea}
        value={jdText}
        onChange={e => actions.updateJdText(e.target.value)}
        placeholder="Paste the full job description here…&#10;&#10;e.g. We are looking for a Senior Python Engineer with experience in microservices, Docker, Kubernetes, and Agile methodologies…"
      />

      <button className={styles.analyzeBtn} onClick={handleAnalyze}>
        🔍 Analyze &amp; Extract Keywords
      </button>

      {/* ATS Score section */}
      <div className={styles.sectionTitle} style={{ marginTop: 20 }}>ATS Score Breakdown</div>

      <div className={styles.scoreRow}>
        <div className={styles.scoreRing} style={{ borderColor: scoreColor, color: scoreColor }}>
          <span className={styles.scoreNum}>{score}</span>
          <span className={styles.scoreLbl}>ATS Score</span>
        </div>

        <div className={styles.bars}>
          <ScoreBar label="Keyword Match" value={kwMatchPct} color="var(--score-high)" />
          <ScoreBar label="Format Score"  value={breakdown.formatScore}  color="var(--accent2)" />
          <ScoreBar label="Readability"   value={breakdown.readability}   color="var(--score-high)" />
        </div>
      </div>

      {/* Keyword tiers */}
      <KeywordGroup
        title="Critical (Must-Have)"
        keywords={keywords.high}
        matched={matchedKeywords}
        tier="high"
      />
      <KeywordGroup
        title="Important"
        keywords={keywords.med}
        matched={matchedKeywords}
        tier="med"
      />
      <KeywordGroup
        title="Nice to Have"
        keywords={keywords.low}
        matched={matchedKeywords}
        tier="low"
      />

      <button className={styles.injectBtn} onClick={handleInject}>
        ⚡ Auto-Inject Missing Keywords
      </button>
    </div>
  );
}

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────

function ScoreBar({ label, value, color }) {
  return (
    <div className={styles.bar}>
      <div className={styles.barTop}>
        <span>{label}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>{value}%</span>
      </div>
      <div className={styles.barTrack}>
        <div className={styles.barFill} style={{ width: `${value}%`, background: color }} />
      </div>
    </div>
  );
}

function KeywordGroup({ title, keywords, matched, tier }) {
  if (!keywords.length) return null;
  return (
    <>
      <div className={styles.sectionTitle} style={{ marginTop: 14 }}>{title}</div>
      <div className={styles.kwGrid}>
        {keywords.map(kw => {
          const isMatched = matched.some(m => m.toLowerCase() === kw.toLowerCase());
          return (
            <span
              key={kw}
              className={`${styles.kwTag} ${styles[`kw-${tier}`]}`}
              title={isMatched ? '✓ Found in resume' : '✗ Missing from resume'}
            >
              {isMatched ? '✓ ' : '✗ '}{kw}
            </span>
          );
        })}
      </div>
    </>
  );
}
