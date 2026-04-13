import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { scoreColor } from '../../utils/atsUtils';

export default function JDPanel() {
  const { state, actions } = useResume();
  const { jdText, keywords, matchedKeywords, score, breakdown, isAnalyzing } = state.ats;

  const allKw = [...(keywords.high||[]), ...(keywords.med||[]), ...(keywords.low||[])];
  const kwPct = allKw.length ? Math.round((matchedKeywords.filter(m => allKw.some(k => k.toLowerCase()===m.toLowerCase())).length / allKw.length) * 100) : 0;
  const sc = scoreColor(score);

  function handleInject() {
    const missing = [...(keywords.high||[]), ...(keywords.med||[])].filter(
      kw => !matchedKeywords.some(m => m.toLowerCase() === kw.toLowerCase())
    );
    if (!missing.length) { alert('✅ All critical keywords already present!'); return; }
    actions.injectKeywords(missing);
    alert(`⚡ Injected ${missing.length} missing keywords into your experience bullets!`);
  }

  return (
    <div style={s.panel}>
      <Div>Job Description</Div>
      <textarea style={s.jdBox} value={jdText} onChange={e => actions.setJdText(e.target.value)}
        placeholder="Paste the full job description here…" />

      <button style={s.analyzeBtn} onClick={actions.analyzeJD} disabled={isAnalyzing}>
        {isAnalyzing ? '🔍 Analyzing…' : '🔍 Analyze & Extract Keywords'}
      </button>

      <Div>ATS Score Breakdown</Div>
      <div style={s.scoreRow}>
        <div style={{ ...s.ring, borderColor:sc, color:sc }}>
          <span style={s.ringNum}>{score}</span>
          <span style={s.ringLbl}>ATS Score</span>
        </div>
        <div style={{ flex:1 }}>
          <Bar label="Keyword Match" val={kwPct}             color="var(--score-high)" />
          <Bar label="Format Score"  val={breakdown.formatScore}  color="var(--accent2)" />
          <Bar label="Readability"   val={breakdown.readability}   color="var(--score-high)" />
        </div>
      </div>

      <KwGroup title="Critical (Must-Have)" kws={keywords.high||[]} matched={matchedKeywords} tier="high" />
      <KwGroup title="Important"            kws={keywords.med||[]}  matched={matchedKeywords} tier="med" />
      <KwGroup title="Nice to Have"         kws={keywords.low||[]}  matched={matchedKeywords} tier="low" />

      <button style={s.injectBtn} onClick={handleInject}>⚡ Auto-Inject Missing Keywords</button>
    </div>
  );
}

function Bar({ label, val, color }) {
  return (
    <div style={{ marginBottom:8 }}>
      <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.72rem', color:'var(--muted)', marginBottom:3 }}>
        <span>{label}</span><span style={{ fontFamily:'var(--font-mono)' }}>{val}%</span>
      </div>
      <div style={{ height:5, background:'var(--border)', borderRadius:99, overflow:'hidden' }}>
        <div style={{ height:'100%', width:`${val}%`, background:color, borderRadius:99, transition:'width 0.6s' }} />
      </div>
    </div>
  );
}

function KwGroup({ title, kws, matched, tier }) {
  if (!kws.length) return null;
  const colors = { high:['var(--score-high)','rgba(110,231,183,0.07)'], med:['var(--score-med)','rgba(232,201,122,0.07)'], low:['var(--accent2)','rgba(91,142,240,0.07)'] };
  const [clr, bg] = colors[tier];
  return (
    <>
      <Div>{title}</Div>
      <div style={{ display:'flex', flexWrap:'wrap', gap:6, marginBottom:4 }}>
        {kws.map(kw => {
          const found = matched.some(m => m.toLowerCase()===kw.toLowerCase());
          return (
            <span key={kw} style={{ fontFamily:'var(--font-mono)', fontSize:'0.72rem', padding:'3px 9px', borderRadius:4, border:`1px solid ${clr}`, color:clr, background:bg }}>
              {found ? '✓ ' : '✗ '}{kw}
            </span>
          );
        })}
      </div>
    </>
  );
}

function Div({ children }) {
  return (
    <div style={{ fontSize:'0.68rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--muted)', margin:'16px 0 8px', display:'flex', alignItems:'center', gap:8 }}>
      {children}<div style={{ flex:1, height:1, background:'var(--border)' }} />
    </div>
  );
}

const s = {
  panel:      { width:420, minWidth:300, background:'var(--surface)', borderRight:'1px solid var(--border)', overflowY:'auto', padding:20, flexShrink:0 },
  jdBox:      { width:'100%', height:160, background:'var(--panel)', border:'1px solid var(--border)', borderRadius:8, padding:12, color:'var(--text)', fontSize:'0.83rem', fontFamily:'var(--font-sans)', resize:'none', outline:'none', lineHeight:1.5 },
  analyzeBtn: { width:'100%', marginTop:10, padding:10, background:'linear-gradient(135deg,var(--accent2),#7c6cf5)', border:'none', borderRadius:7, color:'#fff', fontSize:'0.85rem', fontWeight:600, cursor:'pointer', fontFamily:'var(--font-sans)' },
  scoreRow:   { display:'flex', alignItems:'center', gap:16, marginBottom:8 },
  ring:       { display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', width:86, height:86, borderRadius:'50%', border:'4px solid', flexShrink:0, transition:'all 0.5s' },
  ringNum:    { fontFamily:'var(--font-mono)', fontSize:'1.5rem', fontWeight:700, lineHeight:1 },
  ringLbl:    { fontSize:'0.58rem', textTransform:'uppercase', letterSpacing:'0.08em', color:'var(--muted)', marginTop:2 },
  injectBtn:  { width:'100%', marginTop:20, padding:10, background:'linear-gradient(135deg,var(--accent),#d4a853)', border:'none', borderRadius:7, color:'#1a1a2e', fontSize:'0.85rem', fontWeight:700, cursor:'pointer', fontFamily:'var(--font-sans)' },
};
