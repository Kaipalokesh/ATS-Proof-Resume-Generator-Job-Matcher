import React from 'react';
import { useResume } from '../../context/ResumeContext';
import styles from './SidebarIcons.module.css';

const TABS = [
  { key: 'form', icon: '✏️', label: 'Edit Resume' },
  { key: 'jd',   icon: '🔍', label: 'JD Analyzer' },
  { key: 'tpl',  icon: '🎨', label: 'Templates' },
  { key: 'cfg',  icon: '⚙️', label: 'Settings' },
];

export default function SidebarIcons() {
  const { state, actions } = useResume();
  const { activeSidePanel } = state.ui;

  return (
    <nav className={styles.sidebar}>
      {TABS.map(tab => (
        <button
          key={tab.key}
          className={`${styles.tab} ${activeSidePanel === tab.key ? styles.active : ''}`}
          title={tab.label}
          onClick={() => actions.setSidePanel(tab.key)}
        >
          {tab.icon}
        </button>
      ))}
    </nav>
  );
}
