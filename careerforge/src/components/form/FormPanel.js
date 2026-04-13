import React from 'react';
import { useResume } from '../../context/ResumeContext';
import PersonalSection from './PersonalSection';
import ExperienceSection from './ExperienceSection';
import EducationSection from './EducationSection';
import SkillsSection from './SkillsSection';
import SummarySection from './SummarySection';
import styles from './FormPanel.module.css';

const SECTIONS = [
  { key: 'personal',    label: 'Personal' },
  { key: 'experience',  label: 'Experience' },
  { key: 'education',   label: 'Education' },
  { key: 'skills',      label: 'Skills' },
  { key: 'summary',     label: 'Summary' },
];

export default function FormPanel() {
  const { state, actions } = useResume();
  const { activeSection } = state.ui;

  return (
    <div className={styles.panel}>
      {/* Section tabs */}
      <nav className={styles.tabs}>
        {SECTIONS.map(s => (
          <button
            key={s.key}
            className={`${styles.tab} ${activeSection === s.key ? styles.active : ''}`}
            onClick={() => actions.setActiveSection(s.key)}
          >
            {s.label}
          </button>
        ))}
      </nav>

      {/* Scrollable form body */}
      <div className={styles.scroll}>
        {activeSection === 'personal'   && <PersonalSection />}
        {activeSection === 'experience' && <ExperienceSection />}
        {activeSection === 'education'  && <EducationSection />}
        {activeSection === 'skills'     && <SkillsSection />}
        {activeSection === 'summary'    && <SummarySection />}
      </div>
    </div>
  );
}
