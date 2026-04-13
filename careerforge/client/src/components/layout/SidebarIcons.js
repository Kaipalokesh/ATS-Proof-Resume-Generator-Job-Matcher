import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { useToast } from '../../context/ToastContext';

// ── SidebarIcons ──────────────────────────────────────────────────────────────
const TABS = [
  { key: 'form', icon: '✏️', label: 'Edit Resume' },
  { key: 'jd', icon: '🔍', label: 'JD Analyzer' },
  { key: 'tpl', icon: '🎨', label: 'Templates' },
  { key: 'cfg', icon: '⚙️', label: 'Settings' },
];

export function SidebarIcons() {
  const { state, actions } = useResume();
  const { activeSidePanel } = state.ui;
  return (
    <nav style={s.sidebar}>
      {TABS.map(t => (
        <button key={t.key} title={t.label}
          style={{ ...s.tab, ...(activeSidePanel === t.key ? s.tabActive : {}) }}
          onClick={() => actions.setSidePanel(t.key)}>
          <span style={{ fontSize: '1.1rem' }}>{t.icon}</span>
        </button>
      ))}
    </nav>
  );
}
export default SidebarIcons;

// ── StatusBar ─────────────────────────────────────────────────────────────────
export function StatusBar() {
  const { state } = useResume();
  const { isDirty, lastSaved } = state;
  const { matchedKeywords } = state.ats;
  return (
    <footer style={s.status}>
      <div style={s.statusGroup}>
        <div style={{ ...s.statusDot, background: isDirty ? 'var(--accent)' : 'var(--accent3)' }} />
        <span style={{ fontWeight: 500 }}>{isDirty ? 'Unsaved changes' : lastSaved ? 'Auto-saved' : 'Ready'}</span>
      </div>
      <div style={s.div} />
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--muted)', opacity: 0.8 }}>Structure: personal, experience[], education[], skills...</span>

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={s.keywordBadge}>
          MATCHED: <strong style={{ color: 'var(--accent3)', marginLeft: 4 }}>{matchedKeywords.length}</strong>
        </div>
        <div style={s.div} />
        <span style={{ fontSize: '0.68rem', letterSpacing: '0.05em', color: 'var(--muted)' }}>v1.0.0 PRO</span>
      </div>
    </footer>
  );
}

// ── TemplatePanel ─────────────────────────────────────────────────────────────
const TEMPLATES = [
  { key: 'classic', label: 'Classic', pro: false, grad: ['#1a1a2e', '#2d2d4e'] },
  { key: 'modern', label: 'Modern', pro: true, grad: ['#5b8ef0', '#7c6cf5'] },
  { key: 'executive', label: 'Executive', pro: true, grad: ['#6ee7b7', '#059669'] },
  { key: 'creative', label: 'Creative', pro: true, grad: ['#f87171', '#dc2626'] },
];

export function TemplatePanel() {
  const { state, actions } = useResume();
  const { addToast } = useToast();
  const { template } = state.resume.meta;

  const handleSelect = (t) => {
    if (t.pro) {
      addToast('⭐ Premium Template: Upgrade to Pro for full access!', 'info');
    } else {
      actions.updateMeta({ template: t.key });
      addToast(`Switched to ${t.label} template`, 'success');
    }
  };

  return (
    <div style={s.panel} className="fade-in">
      <Divider>Templates</Divider>
      <div style={s.tplGrid}>
        {TEMPLATES.map(t => (
          <div key={t.key} style={{ ...s.tplCard, ...(template === t.key ? s.tplActive : {}) }}
            onClick={() => handleSelect(t)}>
            <div style={{ height: 60, borderRadius: 8, marginBottom: 10, background: `linear-gradient(135deg,${t.grad[0]},${t.grad[1]})`, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)' }} />
            <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>{t.label}</div>
            <div style={{ fontSize: '0.7rem', color: t.pro ? 'var(--accent)' : 'var(--accent3)', marginTop: 2 }}>{t.pro ? '⭐ Pro' : '✓ Free'}</div>
          </div>
        ))}
      </div>
      <div style={s.upsell}>
        <div style={{ fontWeight: 600, marginBottom: 5 }}>Upgrade to Pro</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: 14, lineHeight: 1.5 }}>Unlimited resumes, premium templates, AI cover letters & more.</div>
        <button style={s.upsellBtn}>🚀 Go Pro — $9/mo</button>
      </div>
    </div>
  );
}

// ── ConfigPanel ───────────────────────────────────────────────────────────────
export function ConfigPanel() {
  const { state, actions } = useResume();
  const { paperSize, fontSize, industry, experienceLevel } = state.resume.meta;
  const upd = f => e => actions.updateMeta({ [f]: e.target.value });
  return (
    <div style={s.panel}>
      <Divider>Export Settings</Divider>
      <Sel label="Paper Size" value={paperSize} onChange={upd('paperSize')} options={[['letter', 'Letter (US)'], ['a4', 'A4']]} />
      <Sel label="Font Size" value={fontSize} onChange={upd('fontSize')} options={[['small', 'Small (10pt)'], ['medium', 'Medium (11pt)'], ['large', 'Large (12pt)']]} />
      <Divider>ATS Settings</Divider>
      <Sel label="Target Industry" value={industry} onChange={upd('industry')} options={[['technology', 'Technology'], ['finance', 'Finance'], ['healthcare', 'Healthcare'], ['marketing', 'Marketing']]} />
      <Sel label="Experience Level" value={experienceLevel} onChange={upd('experienceLevel')} options={[['entry', 'Entry Level'], ['mid', 'Mid Level'], ['senior', 'Senior'], ['executive', 'Executive']]} />
    </div>
  );
}

// ── Shared helpers ────────────────────────────────────────────────────────────
function Divider({ children }) {
  return <div style={s.divider}>{children}</div>;
}

function Sel({ label, value, onChange, options }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={s.label}>{label}</label>
      <select style={s.select} value={value} onChange={onChange}>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </div>
  );
}

const s = {
  sidebar: { width: 56, background: 'var(--surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 0', gap: 10, flexShrink: 0, zIndex: 10 },
  tab: { width: 40, height: 40, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: 'none', background: 'transparent', color: 'var(--muted)', transition: 'all 0.2s', outline: 'none' },
  tabActive: { background: 'var(--panel)', color: 'var(--accent)', boxShadow: 'var(--shadow-sm)' },
  status: { background: 'var(--surface)', borderTop: '1px solid var(--border)', padding: '0 24px', height: 32, fontSize: '0.72rem', color: 'var(--muted)', display: 'flex', gap: 24, alignItems: 'center', flexShrink: 0, zIndex: 10 },
  statusGroup: { display: 'flex', alignItems: 'center', gap: 8 },
  statusDot: { width: 6, height: 6, borderRadius: '50%', transition: 'background 0.3s' },
  div: { width: 1, height: 14, background: 'var(--border)' },
  keywordBadge: { background: 'var(--panel)', padding: '2px 10px', borderRadius: 99, border: '1px solid var(--border)', fontSize: '0.65rem', fontWeight: 600 },
  panel: { width: 400, minWidth: 400, background: 'var(--surface)', borderRight: '1px solid var(--border)', overflowY: 'auto', padding: '24px 28px', flexShrink: 0, position: 'relative' },
  divider: { fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)', margin: '24px 0 16px', display: 'flex', alignItems: 'center', gap: 12 },
  label: { display: 'block', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 8 },
  select: { width: '100%', background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px', color: 'var(--text)', fontSize: '0.88rem', fontFamily: 'var(--font-sans)', outline: 'none', cursor: 'pointer' },
  tplGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 },
  tplCard: { background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'center' },
  tplActive: { borderColor: 'var(--accent)', background: 'var(--accent-dim)' },
  upsell: { background: 'linear-gradient(135deg, var(--accent-dim), rgba(167,139,250,0.1))', border: '1px solid var(--accent-dim)', borderRadius: 14, padding: 20, marginTop: 10 },
  upsellBtn: { width: '100%', background: 'var(--accent)', color: '#0c0f14', border: 'none', borderRadius: 8, padding: '10px', fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: '0.85rem' },
};
