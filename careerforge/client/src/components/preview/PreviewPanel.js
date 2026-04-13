import React from 'react';
import { useResume } from '../../context/ResumeContext';
import ResumePreview from './ResumePreview';

export default function PreviewPanel() {
  const { state, actions } = useResume();
  const { zoom, activePreviewTab } = state.ui;
  const zoomPct = Math.round(zoom * 100);

  const adj = d => actions.setZoom(Math.round(Math.min(1.3, Math.max(0.4, zoom + d)) * 10) / 10);

  return (
    <div style={s.panel}>
      <div style={s.bar}>
        <div style={s.tabs}>
          {['Preview','Schema','ATS Text'].map(t => {
            const key = t.toLowerCase().replace(' ','');
            const active = activePreviewTab === key || (t==='Preview' && activePreviewTab==='preview');
            return (
              <button key={t} style={{ ...s.tab, ...(active ? s.tabActive:{}) }}
                onClick={() => { if(t!=='Preview') alert(`${t} view wired in Week 2`); else actions.setPreviewTab('preview'); }}>
                {t}
              </button>
            );
          })}
        </div>
        <div style={s.zoom}>
          <button style={s.zBtn} onClick={() => adj(-0.1)}>−</button>
          <span style={s.zVal}>{zoomPct}%</span>
          <button style={s.zBtn} onClick={() => adj(+0.1)}>+</button>
        </div>
      </div>
      <div style={s.scroll}>
        <div style={{ transform:`scale(${zoom})`, transformOrigin:'top center', transition:'transform 0.2s' }}>
          <ResumePreview />
        </div>
      </div>
    </div>
  );
}

const s = {
  panel:  { flex:1, background:'#1a1f2d', display:'flex', flexDirection:'column', overflow:'hidden', minWidth:0 },
  bar:    { display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 20px', height:44, borderBottom:'1px solid var(--border)', background:'var(--surface)', flexShrink:0 },
  tabs:   { display:'flex' },
  tab:    { padding:'0 16px', height:44, background:'transparent', border:'none', fontSize:'0.8rem', color:'var(--muted)', cursor:'pointer', fontFamily:'var(--font-sans)', borderBottom:'2px solid transparent', transition:'all 0.2s' },
  tabActive:{ color:'var(--accent)', borderBottomColor:'var(--accent)' },
  zoom:   { display:'flex', alignItems:'center', gap:8 },
  zBtn:   { background:'var(--panel)', border:'1px solid var(--border)', borderRadius:5, width:26, height:26, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'var(--muted)', fontSize:'1rem', fontFamily:'var(--font-sans)' },
  zVal:   { fontFamily:'var(--font-mono)', fontSize:'0.75rem', color:'var(--muted)', minWidth:38, textAlign:'center' },
  scroll: { flex:1, overflow:'auto', display:'flex', alignItems:'flex-start', justifyContent:'center', padding:'32px 24px' },
};
