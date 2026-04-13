import React from 'react';
import { useResume } from '../../context/ResumeContext';
import PersonalSection   from './PersonalSection';
import ExperienceSection from './ExperienceSection';
import EducationSection  from './EducationSection';
import SkillsSection     from './SkillsSection';
import SummarySection    from './SummarySection';

const SECTIONS = [
  { key:'personal',   label:'Personal' },
  { key:'experience', label:'Experience' },
  { key:'education',  label:'Education' },
  { key:'skills',     label:'Skills' },
  { key:'summary',    label:'Summary' },
];

export default function FormPanel() {
  const { state, actions } = useResume();
  const { activeSection }  = state.ui;

  return (
    <div style={s.panel}>
      <nav style={s.tabs}>
        {SECTIONS.map(sec => (
          <button key={sec.key}
            style={{ ...s.tab, ...(activeSection===sec.key ? s.tabActive:{}) }}
            onClick={() => actions.setSection(sec.key)}>
            {sec.label}
          </button>
        ))}
      </nav>
      <div style={s.scroll}>
        {activeSection==='personal'   && <PersonalSection />}
        {activeSection==='experience' && <ExperienceSection />}
        {activeSection==='education'  && <EducationSection />}
        {activeSection==='skills'     && <SkillsSection />}
        {activeSection==='summary'    && <SummarySection />}
      </div>
    </div>
  );
}

const s = {
  panel:   { width:420, minWidth:300, background:'var(--surface)', borderRight:'1px solid var(--border)', display:'flex', flexDirection:'column', overflow:'hidden', flexShrink:0 },
  tabs:    { display:'flex', borderBottom:'1px solid var(--border)', overflowX:'auto', flexShrink:0 },
  tab:     { padding:'10px 14px', fontSize:'0.78rem', fontWeight:500, color:'var(--muted)', border:'none', background:'transparent', cursor:'pointer', whiteSpace:'nowrap', borderBottom:'2px solid transparent', transition:'all 0.2s', fontFamily:'var(--font-sans)' },
  tabActive:{ color:'var(--accent)', borderBottomColor:'var(--accent)' },
  scroll:  { flex:1, overflowY:'auto', padding:20 },
};
