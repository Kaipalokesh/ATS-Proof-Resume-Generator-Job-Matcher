import React from 'react';

export function Field({ label, children, style }) {
  return (
    <div style={{ marginBottom:15, ...style }}>
      {label && <label style={s.label}>{label}</label>}
      {children}
    </div>
  );
}

export function Row({ children }) {
  return <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>{children}</div>;
}

export function Input({ style, ...props }) {
  return <input style={{ ...s.input, ...style }} {...props} />;
}

export function TextArea({ style, ...props }) {
  return <textarea style={{ ...s.input, minHeight:80, resize:'vertical', lineHeight:1.55, ...style }} {...props} />;
}

export function SectionDivider({ children }) {
  return (
    <div style={s.divider}>
      <span>{children}</span>
      <div style={s.dividerLine} />
    </div>
  );
}

export function CardItem({ children }) {
  return <div style={s.card}>{children}</div>;
}

export function CardHeader({ title, onRemove }) {
  return (
    <div style={s.cardHeader}>
      <span style={s.cardTitle}>{title}</span>
      <button style={s.delBtn} onClick={onRemove} title="Remove">✕</button>
    </div>
  );
}

export function AddBtn({ children, onClick }) {
  return (
    <button style={s.addBtn} onClick={onClick} type="button">{children}</button>
  );
}

export function PrimaryBtn({ children, onClick, disabled, style }) {
  return (
    <button style={{ ...s.primaryBtn, ...(disabled ? s.disabledBtn : {}), ...style }}
      onClick={onClick} disabled={disabled} type="button">
      {children}
    </button>
  );
}

const s = {
  label:     { display:'block', fontSize:'0.7rem', fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase', color:'var(--muted)', marginBottom:6 },
  input:     { width:'100%', background:'var(--panel)', border:'1px solid var(--border)', borderRadius:7, padding:'9px 12px', color:'var(--text)', fontSize:'0.84rem', fontFamily:'var(--font-sans)', outline:'none', transition:'border-color 0.2s, box-shadow 0.2s' },
  divider:   { display:'flex', alignItems:'center', gap:10, margin:'18px 0 10px', fontSize:'0.68rem', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--muted)' },
  dividerLine:{ flex:1, height:1, background:'var(--border)' },
  card:      { background:'var(--panel)', border:'1px solid var(--border)', borderRadius:9, padding:14, marginBottom:12, animation:'fadeUp 0.3s ease' },
  cardHeader:{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 },
  cardTitle: { fontSize:'0.82rem', fontWeight:600 },
  delBtn:    { background:'transparent', border:'none', color:'var(--muted)', cursor:'pointer', fontSize:'0.88rem', padding:'2px 6px', borderRadius:4, transition:'color 0.2s' },
  addBtn:    { width:'100%', background:'transparent', border:'1px dashed var(--border)', borderRadius:7, padding:'9px', color:'var(--muted)', fontSize:'0.8rem', cursor:'pointer', fontFamily:'var(--font-sans)', transition:'all 0.2s', marginTop:4 },
  primaryBtn:{ width:'100%', padding:'10px', background:'linear-gradient(135deg,var(--accent2),#7c6cf5)', border:'none', borderRadius:7, color:'#fff', fontSize:'0.85rem', fontWeight:600, cursor:'pointer', fontFamily:'var(--font-sans)', marginTop:8, transition:'opacity 0.2s' },
  disabledBtn:{ opacity:0.5, cursor:'not-allowed' },
};
