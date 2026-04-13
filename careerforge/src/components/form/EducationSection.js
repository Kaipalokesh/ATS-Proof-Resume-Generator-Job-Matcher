import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Field, FieldRow, Input, CardItem, CardHeader, AddButton } from './FormFields';

export default function EducationSection() {
  const { state, actions } = useResume();
  const { education } = state.resume;

  const handle = (id, field) => e => actions.updateEducation(id, { [field]: e.target.value });

  return (
    <div>
      {education.map((edu, idx) => (
        <CardItem key={edu.id}>
          <CardHeader
            title={`Education #${idx + 1}`}
            onRemove={() => actions.removeEducation(edu.id)}
          />

          <FieldRow>
            <Field label="Degree">
              <Input value={edu.degree} onChange={handle(edu.id, 'degree')} placeholder="B.Sc." />
            </Field>
            <Field label="Field of Study">
              <Input value={edu.field} onChange={handle(edu.id, 'field')} placeholder="Computer Science" />
            </Field>
          </FieldRow>

          <Field label="Institution">
            <Input value={edu.institution} onChange={handle(edu.id, 'institution')} placeholder="MIT" />
          </Field>

          <Field label="Location">
            <Input value={edu.location} onChange={handle(edu.id, 'location')} placeholder="Cambridge, MA" />
          </Field>

          <FieldRow>
            <Field label="GPA">
              <Input value={edu.gpa} onChange={handle(edu.id, 'gpa')} placeholder="3.9" />
            </Field>
            <Field label="Graduation Year">
              <Input value={edu.year} onChange={handle(edu.id, 'year')} placeholder="2021" />
            </Field>
          </FieldRow>

          <Field label="Honors / Awards">
            <Input value={edu.honors} onChange={handle(edu.id, 'honors')} placeholder="Magna Cum Laude" />
          </Field>
        </CardItem>
      ))}

      <AddButton onClick={actions.addEducation}>+ Add Education</AddButton>
    </div>
  );
}
