import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Field, Row, Input, CardItem, CardHeader, AddBtn } from './FormFields';

export default function EducationSection() {
  const { state, actions } = useResume();
  const { education } = state.resume;
  const h = (id, f) => e => actions.updateEdu(id, { [f]: e.target.value });
  return (
    <div>
      {education.map((edu, idx) => (
        <CardItem key={edu.id}>
          <CardHeader title={`Education #${idx + 1}`} onRemove={() => actions.removeEdu(edu.id)} />
          <Row>
            <Field label="Degree"><Input value={edu.degree} onChange={h(edu.id,'degree')} placeholder="B.Sc." /></Field>
            <Field label="Field of Study"><Input value={edu.field} onChange={h(edu.id,'field')} placeholder="Computer Science" /></Field>
          </Row>
          <Field label="Institution"><Input value={edu.institution} onChange={h(edu.id,'institution')} placeholder="MIT" /></Field>
          <Row>
            <Field label="GPA"><Input value={edu.gpa} onChange={h(edu.id,'gpa')} placeholder="3.9" /></Field>
            <Field label="Year"><Input value={edu.year} onChange={h(edu.id,'year')} placeholder="2021" /></Field>
          </Row>
          <Field label="Honors"><Input value={edu.honors} onChange={h(edu.id,'honors')} placeholder="Magna Cum Laude" /></Field>
        </CardItem>
      ))}
      <AddBtn onClick={actions.addEdu}>+ Add Education</AddBtn>
    </div>
  );
}
