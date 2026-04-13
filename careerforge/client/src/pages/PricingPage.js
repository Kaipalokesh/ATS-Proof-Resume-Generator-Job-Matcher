import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const FEATURES = {
  free: ['1 Resume', 'Live Preview', 'ATS Scoring', 'Basic Templates', 'PDF Export'],
  pro:  ['Unlimited Resumes', 'AI Bullet Rewriter', 'AI Cover Letters', 'JD Keyword Analyzer', '4 Premium Templates', 'Priority Support', 'Dashboard Analytics'],
};

export default function PricingPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  async function handlePro() {
    if (!isAuthenticated) { navigate('/login'); return; }
    try {
      const { data } = await api.post('/stripe/create-checkout');
      window.location.href = data.url;
    } catch (err) { alert(err.response?.data?.error || err.message); }
  }

  return (
    <div style={s.page}>
      <button style={s.back} onClick={() => navigate(-1)}>← Back</button>
      <div style={s.logo}>⚒ <span style={{color:'var(--accent)'}}>CareerForge</span> <span style={s.badge}>Pro</span></div>
      <h1 style={s.heading}>Simple, transparent pricing</h1>
      <p style={s.sub}>Start free. Upgrade when you need more power.</p>

      <div style={s.cards}>
        {/* Free */}
        <div style={s.card}>
          <div style={s.planName}>Free</div>
          <div style={s.price}><span style={s.priceNum}>$0</span><span style={s.priceSub}>/month</span></div>
          <ul style={s.features}>
            {FEATURES.free.map(f => <li key={f} style={s.feature}><span style={{color:'var(--score-high)'}}>✓</span> {f}</li>)}
          </ul>
          <button style={{...s.btn, background:'var(--panel)', color:'var(--text)', border:'1px solid var(--border)'}} onClick={() => navigate('/builder')}>
            Get Started Free
          </button>
        </div>

        {/* Pro */}
        <div style={{...s.card, ...s.proCard}}>
          <div style={s.popularBadge}>Most Popular</div>
          <div style={{...s.planName, color:'var(--accent)'}}>Pro</div>
          <div style={s.price}><span style={{...s.priceNum, color:'var(--accent)'}}>$9</span><span style={s.priceSub}>/month</span></div>
          <ul style={s.features}>
            {FEATURES.pro.map(f => <li key={f} style={s.feature}><span style={{color:'var(--accent)'}}>⚡</span> {f}</li>)}
          </ul>
          <button style={s.btn} onClick={handlePro}>🚀 Upgrade to Pro</button>
          <p style={{fontSize:'0.72rem', color:'var(--muted)', textAlign:'center', marginTop:10}}>Cancel anytime. No contracts.</p>
        </div>
      </div>
    </div>
  );
}

const s = {
  page:       { minHeight:'100vh', background:'var(--bg)', display:'flex', flexDirection:'column', alignItems:'center', padding:'48px 24px' },
  back:       { position:'absolute', top:20, left:24, background:'none', border:'none', color:'var(--muted)', cursor:'pointer', fontSize:'0.85rem', fontFamily:'var(--font-sans)' },
  logo:       { fontFamily:'var(--font-serif)', fontSize:'1.4rem', color:'var(--text)', marginBottom:32 },
  badge:      { fontFamily:'var(--font-sans)', fontSize:'0.6rem', fontWeight:700, background:'var(--accent)', color:'#0c0f14', padding:'2px 6px', borderRadius:3, letterSpacing:'0.1em', verticalAlign:'middle' },
  heading:    { fontFamily:'var(--font-serif)', fontSize:'2rem', marginBottom:10, textAlign:'center' },
  sub:        { color:'var(--muted)', marginBottom:48, fontSize:'0.9rem' },
  cards:      { display:'flex', gap:24, maxWidth:700, width:'100%' },
  card:       { flex:1, background:'var(--surface)', border:'1px solid var(--border)', borderRadius:16, padding:'32px 28px', position:'relative' },
  proCard:    { border:'1px solid var(--accent)', background:'linear-gradient(160deg,var(--surface),rgba(232,201,122,0.04))' },
  popularBadge:{ position:'absolute', top:-12, left:'50%', transform:'translateX(-50%)', background:'var(--accent)', color:'#0c0f14', fontSize:'0.7rem', fontWeight:700, padding:'4px 14px', borderRadius:99, letterSpacing:'0.08em' },
  planName:   { fontSize:'1.1rem', fontWeight:700, marginBottom:16 },
  price:      { marginBottom:24 },
  priceNum:   { fontFamily:'var(--font-mono)', fontSize:'2.2rem', fontWeight:700 },
  priceSub:   { color:'var(--muted)', fontSize:'0.85rem', marginLeft:4 },
  features:   { listStyle:'none', marginBottom:28, display:'flex', flexDirection:'column', gap:10 },
  feature:    { fontSize:'0.85rem', display:'flex', alignItems:'center', gap:10 },
  btn:        { width:'100%', background:'var(--accent)', color:'#0c0f14', border:'none', borderRadius:8, padding:'12px', fontWeight:700, fontSize:'0.9rem', cursor:'pointer', fontFamily:'var(--font-sans)' },
};
