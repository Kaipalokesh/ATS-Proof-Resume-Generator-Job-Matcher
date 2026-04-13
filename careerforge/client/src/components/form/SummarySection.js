import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Field, TextArea, PrimaryBtn } from './FormFields';

export default function SummarySection() {
  const { state, actions } = useResume();
  const { summary } = state.resume;
  const { isRewriting, streamingText } = state.ai;
  const { keywords, matchedKeywords } = state.ats;

  const missing = (keywords.high || []).filter(
    kw => !matchedKeywords.some(m => m.toLowerCase() === kw.toLowerCase())
  );

  return (
    <div>
      <Field label="Professional Summary">
        <TextArea
          value={isRewriting ? streamingText : summary}
          onChange={e => actions.updateSummary(e.target.value)}
          placeholder="Results-driven engineer with…"
          style={{ minHeight:140, opacity: isRewriting ? 0.7 : 1 }}
          readOnly={isRewriting}
        />
      </Field>
      <div style={s.meta}>{summary.length} characters</div>

      {missing.length > 0 && (
        <div style={s.hint}>
          💡 Missing critical keywords: <strong style={{ color:'var(--score-med)' }}>{missing.join(', ')}</strong>
        </div>
      )}

      <PrimaryBtn onClick={actions.rewriteSummary} disabled={isRewriting}>
        {isRewriting ? '✨ AI Rewriting…' : '✨ AI Rewrite with JD Keywords'}
      </PrimaryBtn>

      <div style={s.tip}>
        Tip: Run the JD Analyzer (🔍) first, then click AI Rewrite to inject matched keywords into your summary automatically.
      </div>
    </div>
  );
}

const s = {
  meta: { fontSize:'0.72rem', color:'var(--muted)', textAlign:'right', marginTop:-10, marginBottom:12 },
  hint: { background:'rgba(232,201,122,0.07)', border:'1px solid rgba(232,201,122,0.2)', borderRadius:7, padding:'10px 12px', fontSize:'0.78rem', color:'var(--muted)', marginBottom:10, lineHeight:1.5 },
  tip:  { marginTop:14, fontSize:'0.73rem', color:'var(--muted)', lineHeight:1.6, padding:'10px 12px', background:'var(--panel)', borderRadius:7, borderLeft:'3px solid var(--accent2)' },
};
