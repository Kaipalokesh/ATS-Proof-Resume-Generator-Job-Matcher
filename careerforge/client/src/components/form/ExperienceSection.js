import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Field, Row, Input, CardItem, CardHeader, AddBtn } from './FormFields';

export default function ExperienceSection() {
  const { state, actions } = useResume();
  const { experience } = state.resume;

  const h = (id, f) => e => actions.updateExp(id, { [f]: e.target.value });

  const handleBullet = (id, i) => e => {
    const exp = experience.find(x => x.id === id);
    const bullets = [...exp.bullets];
    bullets[i] = e.target.value;
    actions.updateExp(id, { bullets });
  };

  const addBullet = id => {
    const exp = experience.find(x => x.id === id);
    actions.updateExp(id, { bullets: [...exp.bullets, ''] });
  };

  const removeBullet = (id, i) => {
    const exp = experience.find(x => x.id === id);
    const bullets = exp.bullets.filter((_, idx) => idx !== i);
    actions.updateExp(id, { bullets: bullets.length ? bullets : [''] });
  };

  return (
    <div>
      {experience.map((exp, idx) => (
        <CardItem key={exp.id}>
          <CardHeader title={`Experience #${idx + 1}`} onRemove={() => actions.removeExp(exp.id)} />
          <Field label="Job Title"><Input value={exp.role} onChange={h(exp.id,'role')} placeholder="Software Engineer II" /></Field>
          <Row>
            <Field label="Company"><Input value={exp.company} onChange={h(exp.id,'company')} placeholder="Acme Corp" /></Field>
            <Field label="Location"><Input value={exp.location} onChange={h(exp.id,'location')} placeholder="Remote" /></Field>
          </Row>
          <Row>
            <Field label="Start"><Input value={exp.startDate} onChange={h(exp.id,'startDate')} placeholder="Jan 2022" /></Field>
            <Field label="End"><Input value={exp.current ? 'Present' : exp.endDate} onChange={h(exp.id,'endDate')} placeholder="Present" disabled={exp.current} /></Field>
          </Row>
          <label style={chk}>
            <input type="checkbox" checked={exp.current} onChange={e => actions.updateExp(exp.id, { current: e.target.checked })} />
            Currently working here
          </label>
          <Field label="Key Achievements">
            {exp.bullets.map((b, i) => (
              <div key={i} style={{ display:'flex', gap:6, marginBottom:6 }}>
                <Input value={b} onChange={handleBullet(exp.id, i)} placeholder={`Achievement ${i+1}…`} style={{ flex:1 }} />
                <button onClick={() => removeBullet(exp.id, i)} style={delBtn}>✕</button>
              </div>
            ))}
            <button onClick={() => addBullet(exp.id)} style={addBulletBtn}>+ Add bullet</button>
          </Field>
        </CardItem>
      ))}
      <AddBtn onClick={actions.addExp}>+ Add Experience</AddBtn>
    </div>
  );
}

const chk = { display:'flex', alignItems:'center', gap:8, fontSize:'0.78rem', color:'var(--muted)', marginBottom:12, cursor:'pointer' };
const delBtn = { background:'transparent', border:'none', color:'var(--muted)', cursor:'pointer', fontSize:'0.85rem', padding:'0 4px' };
const addBulletBtn = { background:'transparent', border:'1px dashed var(--border)', borderRadius:6, padding:'5px 10px', color:'var(--muted)', fontSize:'0.75rem', cursor:'pointer', fontFamily:'var(--font-sans)', marginTop:2 };
