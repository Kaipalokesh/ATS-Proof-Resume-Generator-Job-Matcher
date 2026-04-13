import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import TopBar      from '../components/layout/TopBar';
import StatusBar   from '../components/layout/StatusBar';
import SidebarIcons from '../components/layout/SidebarIcons';
import FormPanel   from '../components/form/FormPanel';
import JDPanel     from '../components/jd/JDPanel';
import PreviewPanel from '../components/preview/PreviewPanel';
import TemplatePanel from '../components/layout/TemplatePanel';
import ConfigPanel from '../components/layout/ConfigPanel';

export default function BuilderPage() {
  const { id } = useParams();
  const { state, actions } = useResume();
  const { activeSidePanel } = state.ui;
  const navigate = useNavigate();

  // Load resume from API if id is present
  useEffect(() => {
    if (!id) return;
    api.get(`/resume/${id}`)
      .then(({ data }) => actions.loadResume(data.resume, data.resume._id))
      .catch(() => navigate('/dashboard'));
  }, [id]); // eslint-disable-line

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100vh', overflow:'hidden' }}>
      <TopBar />
      <div style={{ display:'flex', flex:1, overflow:'hidden', minHeight:0 }}>
        <SidebarIcons />
        {activeSidePanel === 'form' && <FormPanel />}
        {activeSidePanel === 'jd'   && <JDPanel />}
        {activeSidePanel === 'tpl'  && <TemplatePanel />}
        {activeSidePanel === 'cfg'  && <ConfigPanel />}
        <PreviewPanel />
      </div>
      <StatusBar />
    </div>
  );
}
