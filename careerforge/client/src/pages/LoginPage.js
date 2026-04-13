import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function LoginPage() {
  const { login, register, loading } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ name:'', email:'', password:'' });

  const handle = f => e => setForm(p => ({ ...p, [f]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    const res = mode === 'login'
      ? await login(form.email, form.password)
      : await register(form.name, form.email, form.password);
    if (res.ok) {
      addToast(mode === 'login' ? 'Welcome back!' : 'Account created successfully!', 'success');
      navigate('/dashboard');
    } else {
      addToast(res.error, 'error');
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Logo */}
        <div style={styles.logo}>⚒ <span style={{color:'var(--accent)'}}>CareerForge</span> <span style={styles.badge}>Pro</span></div>
        <p style={styles.sub}>{mode === 'login' ? 'Welcome back. Sign in to continue.' : 'Create your account to get started.'}</p>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={submit} style={styles.form}>
          {mode === 'register' && (
            <Field label="Full Name">
              <input style={styles.input} value={form.name} onChange={handle('name')} placeholder="Alexandra Chen" required />
            </Field>
          )}
          <Field label="Email Address">
            <input style={styles.input} type="email" value={form.email} onChange={handle('email')} placeholder="you@email.com" required />
          </Field>
          <Field label="Password">
            <input style={styles.input} type="password" value={form.password} onChange={handle('password')} placeholder="••••••••" required minLength={8} />
          </Field>

          <button style={styles.btn} type="submit" disabled={loading}>
            {loading ? 'Please wait…' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p style={styles.toggle}>
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button style={styles.link} onClick={() => setMode(m => m === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? 'Sign up free' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display:'block', fontSize:'0.72rem', fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase', color:'var(--muted)', marginBottom:6 }}>{label}</label>
      {children}
    </div>
  );
}

const styles = {
  page:  { minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg)', padding:20 },
  card:  { background:'var(--surface)', border:'1px solid var(--border)', borderRadius:14, padding:'40px 36px', width:'100%', maxWidth:420 },
  logo:  { fontFamily:'var(--font-serif)', fontSize:'1.4rem', marginBottom:8, color:'var(--text)' },
  badge: { fontFamily:'var(--font-sans)', fontSize:'0.6rem', fontWeight:700, background:'var(--accent)', color:'#0c0f14', padding:'2px 6px', borderRadius:3, letterSpacing:'0.1em', verticalAlign:'middle' },
  sub:   { color:'var(--muted)', fontSize:'0.85rem', marginBottom:24, lineHeight:1.5 },
  error: { background:'var(--danger-dim)', border:'1px solid var(--danger)', borderRadius:7, padding:'10px 12px', fontSize:'0.82rem', color:'var(--danger)', marginBottom:16 },
  form:  { display:'flex', flexDirection:'column' },
  input: { width:'100%', background:'var(--panel)', border:'1px solid var(--border)', borderRadius:7, padding:'10px 12px', color:'var(--text)', fontSize:'0.85rem', fontFamily:'var(--font-sans)', outline:'none' },
  btn:   { marginTop:8, padding:'11px', background:'var(--accent)', color:'#0c0f14', border:'none', borderRadius:7, fontWeight:700, fontSize:'0.9rem', cursor:'pointer', fontFamily:'var(--font-sans)' },
  toggle:{ textAlign:'center', marginTop:20, fontSize:'0.82rem', color:'var(--muted)' },
  link:  { background:'none', border:'none', color:'var(--accent)', cursor:'pointer', fontFamily:'var(--font-sans)', fontSize:'0.82rem' },
};
