import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useResume } from '../../context/ResumeContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { scoreColor } from '../../utils/atsUtils';
import api from '../../utils/api';

export default function TopBar() {
  const { state, actions } = useResume();
  const { user, isPro }    = useAuth();
  const { addToast }       = useToast();
  const navigate           = useNavigate();
  const { score }          = state.ats;
  const { isSaving, isDirty, lastSaved } = state;

  async function handleExport() {
    const html = document.getElementById('resume-paper')?.outerHTML;
    if (!html) return addToast('Preview window not ready for export.', 'info');
    
    addToast('Generating your high-quality PDF...', 'info');
    try {
      const res = await api.post('/pdf/generate', { resumeId: state.resumeId, html }, { responseType:'blob' });
      const url = URL.createObjectURL(new Blob([res.data], { type:'application/pdf' }));
      const a = document.createElement('a'); a.href = url; a.download = `Resume_${state.resume.personal?.name.replace(/\s/g, '_') || 'Builder'}.pdf`; a.click();
      URL.revokeObjectURL(url);
      addToast('Resume exported successfully!', 'success');
    } catch { 
      addToast('PDF export failed. Ensure the server is running with Puppeteer installed.', 'error'); 
    }
  }

  const sc = scoreColor(score);
  const saveLabel = isSaving ? '⟳ Saving…' : isDirty ? '● Unsaved' : lastSaved ? '✓ Saved' : 'Save';

  return (
    <header style={s.bar}>
      <div style={s.left}>
        <button style={s.backBtn} onClick={() => navigate('/dashboard')} title="Back to Dashboard">
          <span style={{ marginRight: 8 }}>←</span> Dashboard
        </button>
        <div style={s.div} />
        <div style={s.logo}>⚒ <span style={{color:'var(--accent)'}}>CareerForge</span> <span style={s.badge}>Pro</span></div>
      </div>

      <div style={s.center}>
        <div style={s.atsPill}>
          <span style={{color:'var(--muted)', fontSize:'0.7rem', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.03em'}}>ATS Score</span>
          <span style={{fontFamily:'var(--font-mono)', fontSize:'1.15rem', fontWeight:700, color:sc, margin:'0 4px'}}>{score}</span>
          <span style={{color:'var(--muted)', fontSize:'0.7rem'}}>%</span>
        </div>
      </div>

      <div style={s.right}>
        <div style={{...s.saveStatus, color: isDirty ? 'var(--accent)' : 'var(--muted)'}}>
          {saveLabel}
        </div>
        
        {!isPro && (
          <button style={s.proBtn} onClick={() => navigate('/pricing')}>⭐ Upgrade</button>
        )}
        
        <button style={s.primaryBtn} onClick={handleExport}>
          <span style={{ marginRight: 8 }}>⬇</span> Export PDF
        </button>
      </div>
    </header>
  );
}

const s = {
  bar:        { display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 24px', height:64, background:'var(--surface)', borderBottom:'1px solid var(--border)', flexShrink:0, gap:12, position:'sticky', top:0, zIndex:100 },
  left:       { display:'flex', alignItems:'center', gap:16 },
  backBtn:    { background:'transparent', border:'none', color:'var(--muted)', cursor:'pointer', fontSize:'0.82rem', fontWeight:500, fontFamily:'var(--font-sans)', padding:'6px 10px', borderRadius:6, transition:'background 0.2s', ':hover':{ background:'var(--panel)' } },
  div:        { width:1, height:20, background:'var(--border)' },
  logo:       { fontFamily:'var(--font-serif)', fontSize:'1.2rem', color:'var(--text)' },
  badge:      { fontFamily:'var(--font-sans)', fontSize:'0.6rem', fontWeight:700, background:'var(--accent)', color:'#0c0f14', padding:'2px 6px', borderRadius:3, letterSpacing:'0.1em', verticalAlign:'middle' },
  center:     { display:'flex', alignItems:'center' },
  atsPill:    { display:'flex', alignItems:'center', gap:8, background:'var(--panel)', border:'1px solid var(--border)', padding:'6px 18px', borderRadius:99, boxShadow:'var(--shadow-sm)' },
  right:      { display:'flex', alignItems:'center', gap:16 },
  saveStatus: { fontSize:'0.75rem', fontWeight:500, fontFamily:'var(--font-mono)', minWidth: 80, textAlign: 'right' },
  proBtn:     { background:'var(--accent-dim)', border:'1px solid var(--accent)', borderRadius:8, padding:'8px 14px', fontSize:'0.8rem', fontWeight:700, color:'var(--accent)', cursor:'pointer', fontFamily:'var(--font-sans)' },
  primaryBtn: { background:'var(--accent)', color:'#0c0f14', border:'none', borderRadius:8, padding:'10px 20px', fontSize:'0.85rem', fontWeight:700, cursor:'pointer', fontFamily:'var(--font-sans)', boxShadow:'var(--shadow-sm)' },
};
