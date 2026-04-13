import React from 'react';
import { useResume } from '../../context/ResumeContext';
import SidebarIcons from './SidebarIcons';
import FormPanel from '../form/FormPanel';
import JDPanel from '../jd/JDPanel';
import TemplatePanel from './TemplatePanel';
import ConfigPanel from './ConfigPanel';
import PreviewPanel from '../preview/PreviewPanel';
import styles from './MainLayout.module.css';

export default function MainLayout() {
  const { state } = useResume();
  const { activeSidePanel } = state.ui;

  return (
    <div className={styles.main}>
      <SidebarIcons />

      {/* Conditional left content panel */}
      {activeSidePanel === 'form' && <FormPanel />}
      {activeSidePanel === 'jd'   && <JDPanel />}
      {activeSidePanel === 'tpl'  && <TemplatePanel />}
      {activeSidePanel === 'cfg'  && <ConfigPanel />}

      <PreviewPanel />
    </div>
  );
}
