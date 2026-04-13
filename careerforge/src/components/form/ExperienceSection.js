import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Field, FieldRow, Input, CardItem, CardHeader, AddButton } from './FormFields';

export default function ExperienceSection() {
  const { state, actions } = useResume();
  const { experience } = state.resume;

  const handle = (id, field) => e => actions.updateExperience(id, { [field]: e.target.value });

  const handleBullet = (id, index) => e => {
    const exp = experience.find(x => x.id === id);
    const bullets = [...exp.bullets];
    bullets[index] = e.target.value;
    actions.updateExperience(id, { bullets });
  };

  const addBullet = id => {
    const exp = experience.find(x => x.id === id);
    actions.updateExperience(id, { bullets: [...exp.bullets, ''] });
  };

  const removeBullet = (id, index) => {
    const exp = experience.find(x => x.id === id);
    const bullets = exp.bullets.filter((_, i) => i !== index);
    actions.updateExperience(id, { bullets: bullets.length ? bullets : [''] });
  };

  return (
    <div>
      {experience.map((exp, idx) => (
        <CardItem key={exp.id}>
          <CardHeader
            title={`Experience #${idx + 1}`}
            onRemove={() => actions.removeExperience(exp.id)}
          />

          <Field label="Job Title">
            <Input value={exp.role} onChange={handle(exp.id, 'role')} placeholder="Software Engineer II" />
          </Field>

          <FieldRow>
            <Field label="Company">
              <Input value={exp.company} onChange={handle(exp.id, 'company')} placeholder="Acme Corp" />
            </Field>
            <Field label="Location">
              <Input value={exp.location} onChange={handle(exp.id, 'location')} placeholder="Remote" />
            </Field>
          </FieldRow>

          <FieldRow>
            <Field label="Start Date">
              <Input value={exp.startDate} onChange={handle(exp.id, 'startDate')} placeholder="Jan 2022" />
            </Field>
            <Field label="End Date">
              <Input
                value={exp.current ? 'Present' : exp.endDate}
                onChange={handle(exp.id, 'endDate')}
                placeholder="Present"
                disabled={exp.current}
              />
            </Field>
          </FieldRow>

          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.78rem', color: 'var(--muted)', marginBottom: 12, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={exp.current}
              onChange={e => actions.updateExperience(exp.id, { current: e.target.checked })}
            />
            Currently working here
          </label>

          <Field label="Key Achievements">
            {exp.bullets.map((bullet, i) => (
              <div key={i} style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                <Input
                  value={bullet}
                  onChange={handleBullet(exp.id, i)}
                  placeholder={`Achievement ${i + 1}…`}
                  style={{ flex: 1 }}
                />
                <button
                  onClick={() => removeBullet(exp.id, i)}
                  style={{ background: 'transparent', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: '0.85rem', padding: '0 4px' }}
                  title="Remove bullet"
                >✕</button>
              </div>
            ))}
            <button
              onClick={() => addBullet(exp.id)}
              style={{ background: 'transparent', border: '1px dashed var(--border)', borderRadius: 6, padding: '5px 10px', color: 'var(--muted)', fontSize: '0.75rem', cursor: 'pointer', fontFamily: 'var(--font-sans)', marginTop: 2 }}
            >
              + Add bullet
            </button>
          </Field>
        </CardItem>
      ))}

      <AddButton onClick={actions.addExperience}>+ Add Experience</AddButton>
    </div>
  );
}
