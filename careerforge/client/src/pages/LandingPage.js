import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      {/* ── Navigation ────────────────────────────────────────────────────────── */}
      <nav style={styles.nav}>
        <div style={styles.logo}>⚒ <span style={{color:'var(--accent)'}}>CareerForge</span> <span style={styles.badge}>Pro</span></div>
        <div style={styles.navLinks}>
          <button style={styles.navBtn} onClick={() => navigate('/login')}>Sign In</button>
          <button style={styles.ctaBtn} onClick={() => navigate('/login')}>Get Started — It's Free</button>
        </div>
      </nav>

      {/* ── Hero Section ──────────────────────────────────────────────────────── */}
      <header style={styles.hero} className="fade-up">
        <div style={styles.heroBadge}>✨ AI-Powered Career Excellence</div>
        <h1 style={styles.h1}>Forge Your Future with <br/><span style={styles.gradientText}>Intelligent Resumes</span></h1>
        <p style={styles.subtext}>
          The world's most advanced AI resume builder. Optimize for ATS, 
          highlight your impact, and land interviews at top companies in seconds.
        </p>
        <div style={styles.heroActions}>
          <button style={styles.primaryBtn} onClick={() => navigate('/login')}>Build My Resume Now</button>
          <button style={styles.secondaryBtn}>View Demo</button>
        </div>
      </header>

      {/* ── Demo Section (Visual Representation) ──────────────────────────────── */}
      <section style={styles.demoSection} className="fade-in">
        <div style={styles.demoFrame}>
          <div style={styles.demoHeader}>
            <div style={styles.dotRed}></div>
            <div style={styles.dotYellow}></div>
            <div style={styles.dotGreen}></div>
          </div>
          <div style={styles.demoContent}>
            <div style={styles.demoSidebar}>
              <div style={styles.skeletonLineShort}></div>
              <div style={styles.skeletonLine}></div>
              <div style={styles.skeletonLine}></div>
            </div>
            <div style={styles.demoMain}>
              <div style={styles.skeletonTitle}></div>
              <div style={styles.skeletonPara}></div>
              <div style={styles.skeletonPara}></div>
              <div style={styles.aiHighlight}>
                <span style={{color:'var(--accent)'}}>✨ AI Suggestion:</span> "Quantify your impact using the STAR method for better ATS ranking."
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────────────── */}
      <section style={styles.features}>
        <Feature 
          icon="🚀" 
          title="ATS Optimization" 
          desc="Our AI identifies the exact keywords you need to pass through automated screening systems."
        />
        <Feature 
          icon="🧠" 
          title="Smart Editing" 
          desc="Get real-time suggestions to improve your language and highlight your achievements."
        />
        <Feature 
          icon="📊" 
          title="Impact Scoring" 
          desc="See exactly how your resume ranks against job descriptions before you apply."
        />
      </section>

      {/* ── Footer ───────────────────────────────────────────────────────────── */}
      <footer style={styles.footer}>
        <p>© 2026 CareerForge Pro. Empowering the next generation of talent.</p>
      </footer>
    </div>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <div style={styles.featureCard}>
      <div style={styles.featureIcon}>{icon}</div>
      <h3 style={styles.featureTitle}>{title}</h3>
      <p style={styles.featureDesc}>{desc}</p>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'var(--bg)',
    color: 'var(--text)',
    display: 'flex',
    flexDirection: 'column',
    overflowX: 'hidden',
  },
  nav: {
    padding: '24px 8%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'sticky',
    top: 0,
    background: 'rgba(12, 15, 20, 0.8)',
    backdropFilter: 'blur(10px)',
    zIndex: 100,
    borderBottom: '1px solid var(--border)',
  },
  logo: {
    fontFamily: 'var(--font-serif)',
    fontSize: '22px',
    color: 'var(--text)',
  },
  badge: {
    fontFamily: 'var(--font-sans)',
    fontSize: '10px',
    fontWeight: 700,
    background: 'var(--accent)',
    color: '#0c0f14',
    padding: '2px 6px',
    borderRadius: 3,
    letterSpacing: '0.1em',
    marginLeft: 4,
  },
  navLinks: {
    display: 'flex',
    gap: '24px',
    alignItems: 'center',
  },
  navBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text2)',
    fontSize: '14px',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'color 0.2s',
  },
  ctaBtn: {
    background: 'var(--accent)',
    color: '#0c0f14',
    border: 'none',
    borderRadius: '8px',
    padding: '10px 20px',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
    boxShadow: 'var(--shadow-sm)',
  },
  hero: {
    padding: '100px 8% 60px',
    textAlign: 'center',
    maxWidth: '900px',
    margin: '0 auto',
  },
  heroBadge: {
    display: 'inline-block',
    background: 'var(--accent-dim)',
    color: 'var(--accent)',
    padding: '6px 16px',
    borderRadius: '100px',
    fontSize: '12px',
    fontWeight: 600,
    marginBottom: '24px',
    border: '1px solid var(--accent-dim)',
  },
  h1: {
    fontFamily: 'var(--font-serif)',
    fontSize: '64px',
    lineHeight: 1.1,
    marginBottom: '24px',
    letterSpacing: '-0.02em',
  },
  gradientText: {
    background: 'linear-gradient(135deg, var(--accent) 0%, var(--purple) 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtext: {
    fontSize: '18px',
    color: 'var(--text2)',
    lineHeight: 1.6,
    maxWidth: '650px',
    margin: '0 auto 40px',
  },
  heroActions: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
  },
  primaryBtn: {
    padding: '16px 32px',
    background: 'var(--accent)',
    color: '#0c0f14',
    border: 'none',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: 'var(--shadow)',
  },
  secondaryBtn: {
    padding: '16px 32px',
    background: 'var(--panel)',
    color: 'var(--text)',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: 600,
    cursor: 'pointer',
  },
  demoSection: {
    padding: '40px 8% 100px',
    display: 'flex',
    justifyContent: 'center',
  },
  demoFrame: {
    width: '100%',
    maxWidth: '1000px',
    background: 'var(--surface)',
    border: '1px solid var(--border2)',
    borderRadius: '14px',
    boxShadow: 'var(--shadow-lg)',
    overflow: 'hidden',
  },
  demoHeader: {
    background: 'var(--panel)',
    padding: '12px 16px',
    display: 'flex',
    gap: '6px',
    borderBottom: '1px solid var(--border)',
  },
  dotRed: { width: 10, height: 10, borderRadius: '50%', background: '#ff5f56' },
  dotYellow: { width: 10, height: 10, borderRadius: '50%', background: '#ffbd2e' },
  dotGreen: { width: 10, height: 10, borderRadius: '50%', background: '#27c93f' },
  demoContent: {
    display: 'flex',
    height: '400px',
  },
  demoSidebar: {
    width: '200px',
    borderRight: '1px solid var(--border)',
    padding: '30px 20px',
    background: 'rgba(0,0,0,0.1)',
  },
  demoMain: {
    flex: 1,
    padding: '40px',
  },
  skeletonLine: { height: '10px', background: 'var(--border)', borderRadius: '4px', marginBottom: '15px', width: '100%' },
  skeletonLineShort: { height: '10px', background: 'var(--accent-dim)', borderRadius: '4px', marginBottom: '15px', width: '60%' },
  skeletonTitle: { height: '24px', background: 'var(--panel2)', borderRadius: '4px', marginBottom: '24px', width: '40%' },
  skeletonPara: { height: '12px', background: 'var(--panel2)', borderRadius: '4px', marginBottom: '12px', width: '100%' },
  aiHighlight: {
    marginTop: '40px',
    background: 'var(--accent-dim)',
    border: '1px solid var(--accent)',
    borderRadius: '8px',
    padding: '16px',
    fontSize: '14px',
    fontStyle: 'italic',
  },
  features: {
    padding: '80px 8%',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '30px',
    background: 'rgba(255,255,255,0.02)',
  },
  featureCard: {
    background: 'var(--panel)',
    padding: '30px',
    borderRadius: '16px',
    border: '1px solid var(--border)',
    transition: 'transform 0.3s ease',
  },
  featureIcon: { fontSize: '32px', marginBottom: '20px' },
  featureTitle: { fontSize: '20px', marginBottom: '12px', fontWeight: 600 },
  featureDesc: { fontSize: '15px', color: 'var(--text2)', lineHeight: 1.6 },
  footer: {
    padding: '60px 8%',
    textAlign: 'center',
    borderTop: '1px solid var(--border)',
    color: 'var(--muted)',
    fontSize: '14px',
  }
};
