import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Field, TextArea, SectionTitle, Input, CardItem, CardHeader, AddButton, FieldRow } from './FormFields';

export default function SkillsSection() {
  const { state, actions } = useResume();
  const { skills, certifications } = state.resume;

  const handleSkills = field => e => {
    const list = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
    actions.updateSkills({ [field]: list });
  };

  const handleCert = (id, field) => e => actions.updateCertification(id, { [field]: e.target.value });

  return (
    <div>
      <SectionTitle>Technical Skills</SectionTitle>
      <Field label="Technologies (comma-separated)">
        <TextArea
          value={skills.technical.join(', ')}
          onChange={handleSkills('technical')}
          placeholder="Python, React, Docker, AWS…"
          style={{ minHeight: 90 }}
        />
      </Field>

      <SectionTitle>Soft Skills</SectionTitle>
      <Field label="Soft Skills (comma-separated)">
        <TextArea
          value={skills.soft.join(', ')}
          onChange={handleSkills('soft')}
          placeholder="Leadership, Agile, Communication…"
          style={{ minHeight: 60 }}
        />
      </Field>

      <SectionTitle>Languages</SectionTitle>
      <Field label="Programming Languages (comma-separated)">
        <Input
          value={skills.languages.join(', ')}
          onChange={handleSkills('languages')}
          placeholder="JavaScript, Python, SQL, Go…"
        />
      </Field>

      <SectionTitle>Certifications</SectionTitle>
      {certifications.map((cert, idx) => (
        <CardItem key={cert.id}>
          <CardHeader
            title={`Certification #${idx + 1}`}
            onRemove={() => actions.removeCertification(cert.id)}
          />
          <Field label="Certification Name">
            <Input value={cert.name} onChange={handleCert(cert.id, 'name')} placeholder="AWS Solutions Architect" />
          </Field>
          <FieldRow>
            <Field label="Issuer">
              <Input value={cert.issuer} onChange={handleCert(cert.id, 'issuer')} placeholder="Amazon" />
            </Field>
            <Field label="Year">
              <Input value={cert.year} onChange={handleCert(cert.id, 'year')} placeholder="2024" />
            </Field>
          </FieldRow>
        </CardItem>
      ))}
      <AddButton onClick={actions.addCertification}>+ Add Certification</AddButton>
    </div>
  );
}
