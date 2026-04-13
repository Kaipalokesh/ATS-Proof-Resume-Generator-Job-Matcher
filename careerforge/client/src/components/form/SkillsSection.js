import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Field, Row, Input, TextArea, SectionDivider, CardItem, CardHeader, AddBtn } from './FormFields';

export default function SkillsSection() {
  const { state, actions } = useResume();
  const { skills, certifications } = state.resume;
  const hSkill = f => e => actions.updateSkills({ [f]: e.target.value.split(',').map(s => s.trim()).filter(Boolean) });
  const hCert  = (id, f) => e => actions.updateCert(id, { [f]: e.target.value });
  return (
    <div>
      <SectionDivider>Technical Skills</SectionDivider>
      <Field label="Technologies (comma-separated)">
        <TextArea value={skills.technical.join(', ')} onChange={hSkill('technical')} placeholder="Python, React, Docker…" style={{ minHeight:90 }} />
      </Field>
      <SectionDivider>Soft Skills</SectionDivider>
      <Field label="Soft Skills (comma-separated)">
        <TextArea value={skills.soft.join(', ')} onChange={hSkill('soft')} placeholder="Leadership, Agile…" style={{ minHeight:60 }} />
      </Field>
      <SectionDivider>Languages</SectionDivider>
      <Field label="Programming Languages">
        <Input value={skills.languages.join(', ')} onChange={hSkill('languages')} placeholder="JavaScript, Python, SQL…" />
      </Field>
      <SectionDivider>Certifications</SectionDivider>
      {certifications.map((c, idx) => (
        <CardItem key={c.id}>
          <CardHeader title={`Cert #${idx+1}`} onRemove={() => actions.removeCert(c.id)} />
          <Field label="Name"><Input value={c.name} onChange={hCert(c.id,'name')} placeholder="AWS Solutions Architect" /></Field>
          <Row>
            <Field label="Issuer"><Input value={c.issuer} onChange={hCert(c.id,'issuer')} placeholder="Amazon" /></Field>
            <Field label="Year"><Input value={c.year} onChange={hCert(c.id,'year')} placeholder="2024" /></Field>
          </Row>
        </CardItem>
      ))}
      <AddBtn onClick={actions.addCert}>+ Add Certification</AddBtn>
    </div>
  );
}
