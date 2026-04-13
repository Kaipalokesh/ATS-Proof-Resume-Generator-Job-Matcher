import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Field, FieldRow, Input } from './FormFields';

export default function PersonalSection() {
  const { state, actions } = useResume();
  const p = state.resume.personal;

  const handle = field => e => actions.updatePersonal({ [field]: e.target.value });

  return (
    <div>
      <Field label="Full Name">
        <Input value={p.name} onChange={handle('name')} placeholder="Alexandra Chen" />
      </Field>

      <Field label="Professional Title">
        <Input value={p.title} onChange={handle('title')} placeholder="Senior Software Engineer" />
      </Field>

      <FieldRow>
        <Field label="Email">
          <Input type="email" value={p.email} onChange={handle('email')} placeholder="alex@email.com" />
        </Field>
        <Field label="Phone">
          <Input value={p.phone} onChange={handle('phone')} placeholder="+1 555-0100" />
        </Field>
      </FieldRow>

      <FieldRow>
        <Field label="Location">
          <Input value={p.location} onChange={handle('location')} placeholder="San Francisco, CA" />
        </Field>
        <Field label="LinkedIn">
          <Input value={p.linkedin} onChange={handle('linkedin')} placeholder="linkedin.com/in/you" />
        </Field>
      </FieldRow>

      <FieldRow>
        <Field label="Portfolio / GitHub">
          <Input value={p.portfolio} onChange={handle('portfolio')} placeholder="github.com/you" />
        </Field>
        <Field label="Website">
          <Input value={p.website} onChange={handle('website')} placeholder="yoursite.com" />
        </Field>
      </FieldRow>
    </div>
  );
}
