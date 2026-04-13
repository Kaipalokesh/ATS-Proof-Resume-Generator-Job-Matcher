import React from 'react';
import { useResume } from '../../context/ResumeContext';
import ResumePreview from './ResumePreview';
import styles from './PreviewPanel.module.css';

const PREVIEW_TABS = [
  { key: 'preview', label: 'Preview' },
  { key: 'schema',  label: 'Schema' },
  { key: 'atstext', label: 'ATS Text' },
];

export default function PreviewPanel() {
  const { state, actions } = useResume();
  const { zoom, activePreviewTab } = state.ui;

  const zoomPct = Math.round(zoom * 100);

  function adjustZoom(delta) {
    const next = Math.min(1.3, Math.max(0.4, zoom + delta));
    actions.setZoom(Math.round(next * 10) / 10);
  }

  function handleTabClick(key) {
    if (key !== 'preview') {
      alert(`"${PREVIEW_TABS.find(t => t.key === key).label}" view is wired in Week 2.`);
      return;
    }
    actions.setPreviewTab(key);
  }

  return (
    <div className={styles.panel}>
      {/* Top bar */}
      <div className={styles.topbar}>
        <nav className={styles.tabs}>
          {PREVIEW_TABS.map(t => (
            <button
              key={t.key}
              className={`${styles.tab} ${activePreviewTab === t.key ? styles.active : ''}`}
              onClick={() => handleTabClick(t.key)}
            >
              {t.label}
            </button>
          ))}
        </nav>

        <div className={styles.zoomCtrl}>
          <button className={styles.zoomBtn} onClick={() => adjustZoom(-0.1)} title="Zoom out">−</button>
          <span className={styles.zoomVal}>{zoomPct}%</span>
          <button className={styles.zoomBtn} onClick={() => adjustZoom(+0.1)} title="Zoom in">+</button>
        </div>
      </div>

      {/* Scrollable paper */}
      <div className={styles.scroll}>
        <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top center', transition: 'transform 0.2s' }}>
          <ResumePreview />
        </div>
      </div>
    </div>
  );
}
