import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../utils/api';
import { scoreColor } from '../utils/atsUtils';

export default function DashboardPage() {
  const { user, logout, isPro } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [data, setData]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [jdInput, setJdInput] = useState('');

  useEffect(() => {
    api.get('/dashboard')
      .then(r => { setData(r.data); setLoading(false); })
      .catch(() => {
        setLoading(false);
        addToast('Failed to load dashboard data. Check database connection.', 'error');
      });
  }, [addToast]);

  async function handleUpgrade() {
    try {
      const { data: d } = await api.post('/stripe/create-checkout');
      window.location.href = d.url;
    } catch (err) { addToast('Upgrade failed: ' + err.message, 'error'); }
  }

  async function deleteResume(id) {
    if (!window.confirm('Delete this resume?')) return;
    try {
      await api.delete(`/resume/${id}`);
      setData(prev => ({ ...prev, resumes: prev.resumes.filter(r => r._id !== id) }));
      addToast('Resume deleted successfully', 'success');
    } catch (err) { addToast('Delete failed', 'error'); }
  }

  return (
    <div style={s.page}>
      {/* Topbar */}
      <header style={s.topbar}>
        <div style={s.logo}>⚒ <span style={{color:'var(--accent)'}}>CareerForge</span> <span style={s.badge}>Pro</span></div>
        <div style={s.topRight}>
          <div style={s.planBadge(isPro)}>
            {isPro ? '⭐ Pro Plan' : '🆓 Free Plan'}
          </div>
          <span style={{color:'var(--text2)', fontSize:'0.85rem'}}>{user?.name}</span>
          <button style={s.logoutBtn} onClick={logout}>Sign out</button>
        </div>
      </header>

      <div style={s.body}>
        {/* Upgraded banner */}
        {params.get('upgraded') === 'true' && (
          <div style={s.banner} className="fade-in">🎉 Welcome to Pro! You now have unlimited resumes and AI tools.</div>
        )}

        {/* Hero Welcome */}
        <div style={{ marginBottom: 32 }} className="fade-up">
          <h1 style={{ fontFamily:'var(--font-serif)', fontSize:'2.2rem', marginBottom:8 }}>Welcome back, {user?.name.split(' ')[0]}</h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>Here's what's happening with your career search.</p>
        </div>

        {/* Stats row */}
        {data && (
          <div style={s.stats} className="fade-up">
            <StatCard label="Total Resumes" value={data.stats.totalResumes} icon="📄" />
            <StatCard label="Avg ATS Score" value={`${data.stats.avgScore}%`} icon="📊" color={scoreColor(data.stats.avgScore)} />
            <StatCard label="Best Match"    value={`${data.stats.bestScore}%`} icon="🏆" color={scoreColor(data.stats.bestScore)} />
            <StatCard label="Active Applications" value="12" icon="🚀" color="var(--accent2)" />
          </div>
        )}

        <div style={s.mainLayout}>
          <div style={{ flex: 1.6 }}>
            {/* Upsell */}
            {!isPro && (
              <div style={s.upsell} className="fade-in">
                <div>
                  <div style={{fontWeight:600, marginBottom:4, fontSize:'1.1rem'}}>Unlock the Power of AI</div>
                  <div style={{fontSize:'0.85rem', color:'var(--muted)', maxWidth: 400}}>Unlimited AI scans, premium templates, and custom cover letters optimized for any JD.</div>
                </div>
                <button style={s.upgradeBtn} onClick={handleUpgrade}>🚀 Go Pro for $9/mo</button>
              </div>
            )}

            {/* Resumes */}
            <div style={s.section}>
              <div style={s.sectionHeader}>
                <h2 style={s.sectionTitle}>My Resumes</h2>
                <button style={s.newBtn} onClick={() => navigate('/builder')}>+ Create New</button>
              </div>

              {loading ? (
                <div style={s.empty}>Loading your resumes…</div>
              ) : data?.resumes?.length ? (
                <div style={s.grid}>
                  {data.resumes.map(r => (
                    <ResumeCard key={r._id} resume={r}
                      onEdit={() => navigate(`/builder/${r._id}`)}
                      onDelete={() => deleteResume(r._id)}
                    />
                  ))}
                </div>
              ) : (
                <div style={s.empty}>
                  <div style={{fontSize:'2rem', marginBottom:12}}>📄</div>
                  <div style={{marginBottom:16, color:'var(--muted)'}}>No resumes yet. Start building your future.</div>
                  <button style={s.newBtn} onClick={() => navigate('/builder')}>Create First Resume</button>
                </div>
              )}
            </div>
          </div>

          <div style={s.sidebar}>
            {/* Quick Match Tool */}
            <div style={s.matchPanel}>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 12 }}>🚀 Quick Matcher</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: 16 }}>Paste a Job Description to see your best match score instantly.</p>
              <textarea 
                style={s.matchInput} 
                placeholder="Paste Job Description here..."
                value={jdInput}
                onChange={(e) => setJdInput(e.target.value)}
              />
              <button style={s.matchBtn} onClick={() => addToast('Matching engine initializing...', 'info')}>
                Analyze Alignment
              </button>
            </div>

            {/* Recent Activity */}
            <div style={s.activityPanel}>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 16 }}>🕒 Recent Activity</h3>
              <ActivityItem text="Resume 'Senior Engineer' was scanned" time="2 hours ago" />
              <ActivityItem text="Downloaded 'Software Dev V2' as PDF" time="5 hours ago" />
              <ActivityItem text="Upgraded to Pro Plan" time="Yesterday" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, color }) {
  return (
    <div style={s.statCard}>
      <div style={s.statIcon}>{icon}</div>
      <div style={{fontFamily:'var(--font-mono)', fontSize:'1.6rem', fontWeight:700, color: color || 'var(--text)', marginBottom:4}}>{value}</div>
      <div style={{fontSize:'0.72rem', color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.06em'}}>{label}</div>
    </div>
  );
}

function ActivityItem({ text, time }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:4, marginBottom:16, paddingLeft: 12, borderLeft: '2px solid var(--border)' }}>
      <div style={{ fontSize: '0.82rem', color: 'var(--text)' }}>{text}</div>
      <div style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>{time}</div>
    </div>
  );
}

function ResumeCard({ resume, onEdit, onDelete }) {
  const sc = resume.ats?.score || 0;
  return (
    <div style={s.card}>
      <div style={s.cardTop}>
        <div style={{fontFamily:'var(--font-mono)', fontSize:'1.2rem', fontWeight:700, color: scoreColor(sc)}}>{sc}<span style={{fontSize:'0.7rem', color:'var(--muted)'}}>/100</span></div>
        <span style={{fontSize:'0.65rem', color:'var(--muted)', background:'var(--panel2)', padding:'2px 8px', borderRadius:99, textTransform:'uppercase', fontWeight:600}}>{resume.meta?.template || 'classic'}</span>
      </div>
      <div style={{fontWeight:600, marginBottom:4, fontSize:'0.95rem'}}>{resume.title || 'Untitled Resume'}</div>
      <div style={{fontSize:'0.8rem', color:'var(--muted)', marginBottom:12}}>{resume.personal?.title || 'No title set'}</div>
      <div style={{display:'flex', gap:8, marginTop:'auto'}}>
        <button style={s.editBtn}   onClick={onEdit}>Edit</button>
        <button style={s.deleteBtn} onClick={onDelete}>Delete</button>
      </div>
    </div>
  );
}

const s = {
  page:     { minHeight:'100vh', background:'var(--bg)', display:'flex', flexDirection:'column' },
  topbar:   { display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 32px', height:64, background:'var(--surface)', borderBottom:'1px solid var(--border)', position:'sticky', top:0, zIndex:10 },
  logo:     { fontFamily:'var(--font-serif)', fontSize:'1.3rem', color:'var(--text)' },
  badge:    { fontFamily:'var(--font-sans)', fontSize:'0.6rem', fontWeight:700, background:'var(--accent)', color:'#0c0f14', padding:'2px 6px', borderRadius:3, letterSpacing:'0.1em', verticalAlign:'middle' },
  topRight: { display:'flex', alignItems:'center', gap:20 },
  planBadge: (pro) => ({ fontSize:'0.72rem', fontWeight:700, padding:'4px 12px', borderRadius:99, background: pro ? 'var(--accent-dim)' : 'var(--panel)', color: pro ? 'var(--accent)' : 'var(--muted)', border:`1px solid ${pro ? 'var(--accent)' : 'var(--border)'}` }),
  logoutBtn:{ background:'transparent', border:'1px solid var(--border)', borderRadius:6, padding:'6px 14px', color:'var(--muted)', cursor:'pointer', fontSize:'0.82rem', transition:'color 0.2s' },
  body:     { flex:1, maxWidth:1200, margin:'0 auto', width:'100%', padding:'40px 32px' },
  mainLayout: { display: 'flex', gap: 32 },
  sidebar:  { flex: 1, display: 'flex', flexDirection: 'column', gap: 24 },
  banner:   { background:'var(--accent3-dim)', border:'1px solid var(--accent3)', borderRadius:12, padding:'16px 20px', fontSize:'0.9rem', color:'var(--accent3)', marginBottom:32 },
  stats:    { display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:20, marginBottom:40 },
  statCard: { background:'var(--surface)', border:'1px solid var(--border)', borderRadius:16, padding:'24px', textAlign:'center', transition:'transform 0.2s', boxShadow:'var(--shadow-sm)' },
  statIcon: { fontSize:'1.6rem', marginBottom:10 },
  upsell:   { display:'flex', alignItems:'center', justifyContent:'space-between', background:'linear-gradient(135deg, rgba(232,201,122,0.1), rgba(167,139,250,0.1))', border:'1px solid var(--border)', borderRadius:16, padding:'24px 30px', marginBottom:40, gap:20 },
  upgradeBtn:{ background:'var(--accent)', color:'#0c0f14', border:'none', borderRadius:10, padding:'12px 24px', fontWeight:700, cursor:'pointer', fontSize:'0.9rem', boxShadow:'var(--shadow)' },
  sectionHeader:{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:24 },
  sectionTitle: { fontFamily:'var(--font-serif)', fontSize:'1.5rem', fontWeight:500 },
  newBtn:   { background:'var(--accent)', color:'#0c0f14', border:'none', borderRadius:8, padding:'10px 20px', fontWeight:700, cursor:'pointer', fontSize:'0.88rem' },
  grid:     { display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px,1fr))', gap:20 },
  card:     { background:'var(--panel)', border:'1px solid var(--border)', borderRadius:16, padding:'24px', display:'flex', flexDirection:'column', transition:'border-color 0.2s', position:'relative' },
  cardTop:  { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 },
  editBtn:  { flex:1, background:'var(--accent2)', color:'#fff', border:'none', borderRadius:8, padding:'9px 0', fontWeight:600, cursor:'pointer', fontSize:'0.85rem' },
  deleteBtn:{ background:'transparent', color:'var(--danger)', border:'1px solid var(--danger)', borderRadius:8, padding:'9px 14px', cursor:'pointer', fontSize:'0.85rem' },
  empty:    { textAlign:'center', padding:'80px 0', color:'var(--muted)', background:'var(--surface)', borderRadius:16, border:'1px dashed var(--border)' },
  matchPanel: { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 24 },
  matchInput: { width: '100%', height: 100, background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 8, padding: 12, color: 'var(--text)', fontSize: '0.82rem', fontFamily: 'inherit', resize: 'none', marginBottom: 12, outline: 'none' },
  matchBtn: { width: '100%', padding: 12, background: 'var(--accent2)', color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem' },
  activityPanel: { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: 24, flex: 1 },
};
