import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Field, Row, Input } from './FormFields';

export default function PersonalSection() {
  const { state, actions } = useResume();
  const p = state.resume.personal;
  const h = f => e => actions.updatePersonal({ [f]: e.target.value });
  return (
    <div>
      <Field label="Full Name"><Input value={p.name} onChange={h('name')} placeholder="Alexandra Chen" /></Field>
      <Field label="Professional Title"><Input value={p.title} onChange={h('title')} placeholder="Senior Software Engineer" /></Field>
      <Row>
        <Field label="Email"><Input type="email" value={p.email} onChange={h('email')} placeholder="alex@email.com" /></Field>
        <Field label="Phone"><Input value={p.phone} onChange={h('phone')} placeholder="+1 555-0100" /></Field>
      </Row>
      <Row>
        <Field label="Location"><Input value={p.location} onChange={h('location')} placeholder="San Francisco, CA" /></Field>
        <Field label="LinkedIn"><Input value={p.linkedin} onChange={h('linkedin')} placeholder="linkedin.com/in/you" /></Field>
      </Row>
      <Row>
        <Field label="Portfolio / GitHub"><Input value={p.portfolio} onChange={h('portfolio')} placeholder="github.com/you" /></Field>
        <Field label="Website"><Input value={p.website} onChange={h('website')} placeholder="yoursite.com" /></Field>
      </Row>
    </div>
  );
}
