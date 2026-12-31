import React, { useState } from 'react';
import { Check, Plus, Trash2, ArrowLeft, ArrowRight, Printer, Copy } from 'lucide-react';
import { CAN_PRINT, useStore, setState, toast } from './lib.jsx';
import { Btn, Field, PageHero, Select } from './ui.jsx';

const STEPS = ['Personal details', 'Education', 'Work experience', 'Skills', 'Review and download'];
const blank = { step: 0, look: 'Classic', name: '', headline: '', phone: '', email: '', town: '', about: '', edu: [{ q: '', i: '', y: '' }], work: [{ t: '', c: '', d: '', r: '' }], skills: '', langs: 'English, siSwati', refs: '' };
const lines = s => s.split('\n').map(x => x.trim()).filter(Boolean);
const list = s => s.split(',').map(x => x.trim()).filter(Boolean);

export const CvSheet = ({ c }) => <article className={'cv-sheet ' + c.look.toLowerCase()} id="cv-sheet">
  <header><h2>{c.name || 'Your name'}</h2><p className="hl">{c.headline || 'The work you do or want'}</p><p>{[c.phone, c.email, c.town].filter(Boolean).join('  |  ') || 'Phone  |  Email  |  Town'}</p></header>
  {c.about && <section><h3>Profile</h3><p>{c.about}</p></section>}
  {c.work.some(w => w.t) && <section><h3>Work experience</h3>{c.work.filter(w => w.t).map((w, i) => <div key={i}><p className="l"><b>{w.t}</b><span>{w.d}</span></p><p>{w.c}</p><ul>{lines(w.r).map((r, k) => <li key={k}>{r}</li>)}</ul></div>)}</section>}
  {c.edu.some(e => e.q) && <section><h3>Education</h3>{c.edu.filter(e => e.q).map((e, i) => <div key={i}><p className="l"><b>{e.q}</b><span>{e.y}</span></p><p>{e.i}</p></div>)}</section>}
  {c.skills && <section><h3>Skills</h3><p>{list(c.skills).join(', ')}</p></section>}
  {c.langs && <section><h3>Languages</h3><p>{c.langs}</p></section>}
  {c.refs && <section><h3>References</h3>{lines(c.refs).map((r, i) => <p key={i}>{r}</p>)}</section>}
</article>;
const asText = c => [c.name, c.headline, [c.phone, c.email, c.town].filter(Boolean).join(' | '), c.about && '\nPROFILE\n' + c.about, c.work.some(w => w.t) && '\nWORK EXPERIENCE\n' + c.work.filter(w => w.t).map(w => `${w.t}, ${w.c} (${w.d})\n${lines(w.r).map(r => '- ' + r).join('\n')}`).join('\n'), c.edu.some(e => e.q) && '\nEDUCATION\n' + c.edu.filter(e => e.q).map(e => `${e.q}, ${e.i} (${e.y})`).join('\n'), c.skills && '\nSKILLS\n' + c.skills, c.langs && '\nLANGUAGES\n' + c.langs, c.refs && '\nREFERENCES\n' + c.refs].filter(Boolean).join('\n');

export const CvBuilder = () => {
  const s = useStore(), c = { ...blank, ...s.cv }, [err, setErr] = useState('');
  const set = p => setState({ cv: { ...c, ...p } });
  const on = k => e => set({ [k]: e.target.value });
  const row = (k, i, f) => e => set({ [k]: c[k].map((x, n) => n === i ? { ...x, [f]: e.target.value } : x) });
  const next = () => { if (c.step === 0 && !c.name.trim()) return setErr('Enter your name to continue'); setErr(''); set({ step: c.step + 1 }); document.getElementById('cv-form').scrollIntoView({ block: 'start' }); };
  const del = (k, i) => <button type="button" className="linkbtn" onClick={() => set({ [k]: c[k].filter((_, n) => n !== i) })}><Trash2 size={15} />Remove</button>;
  return <><PageHero title="CV Builder" sub="Create a professional CV in minutes. Free, and saved only on your device." />
    <div className="wrap cvb"><ol className="steps">{STEPS.map((t, i) => <li key={t} className={i < c.step ? 'done' : i === c.step ? 'now' : ''}><button type="button" aria-current={i === c.step ? 'step' : undefined} onClick={() => set({ step: i })}><i>{i < c.step ? <Check size={16} /> : i + 1}</i><span>{t}</span></button></li>)}</ol>
      <form className="card" id="cv-form" onSubmit={e => { e.preventDefault(); next(); }}><h2>{STEPS[c.step]}</h2>
        {c.step === 0 && <><Field label="Full name" required error={err}><input autoComplete="name" value={c.name} onChange={on('name')} /></Field><Field label="Headline" hint="For example: Office administrator with 3 years' experience"><input value={c.headline} onChange={on('headline')} /></Field><div className="two"><Field label="Phone"><input type="tel" autoComplete="tel" placeholder="+268" value={c.phone} onChange={on('phone')} /></Field><Field label="Email"><input type="email" autoComplete="email" value={c.email} onChange={on('email')} /></Field></div><Field label="Town"><input value={c.town} onChange={on('town')} /></Field><Field label="About you" hint="Two or three lines. What do you do well, and what do you want next?"><textarea rows="4" maxLength="500" value={c.about} onChange={on('about')} /></Field></>}
        {c.step === 1 && <>{c.edu.map((e, i) => <div className="rep" key={i}><Field label="Qualification"><input placeholder="For example: Diploma in Accounting" value={e.q} onChange={row('edu', i, 'q')} /></Field><div className="two"><Field label="Institution"><input value={e.i} onChange={row('edu', i, 'i')} /></Field><Field label="Year completed"><input inputMode="numeric" value={e.y} onChange={row('edu', i, 'y')} /></Field></div>{c.edu.length > 1 && del('edu', i)}</div>)}<Btn kind="ghost" small onClick={() => set({ edu: [...c.edu, { q: '', i: '', y: '' }] })}><Plus size={16} />Add another</Btn></>}
        {c.step === 2 && <><p className="muted">No paid work yet? Add volunteering, church, school or family business work.</p>{c.work.map((w, i) => <div className="rep" key={i}><Field label="Job title"><input value={w.t} onChange={row('work', i, 't')} /></Field><div className="two"><Field label="Employer"><input value={w.c} onChange={row('work', i, 'c')} /></Field><Field label="Dates"><input placeholder="Jan 2024 to now" value={w.d} onChange={row('work', i, 'd')} /></Field></div><Field label="What you did and achieved" hint="One point per line. Use numbers where you can."><textarea rows="4" value={w.r} onChange={row('work', i, 'r')} /></Field>{c.work.length > 1 && del('work', i)}</div>)}<Btn kind="ghost" small onClick={() => set({ work: [...c.work, { t: '', c: '', d: '', r: '' }] })}><Plus size={16} />Add another</Btn></>}
        {c.step === 3 && <><Field label="Skills" hint="Separate with commas"><textarea rows="3" placeholder="Excel, customer service, driving code 08" value={c.skills} onChange={on('skills')} /></Field><Field label="Languages"><input value={c.langs} onChange={on('langs')} /></Field><Field label="References" hint="Optional. One per line, with their permission."><textarea rows="3" placeholder="Name, position, phone" value={c.refs} onChange={on('refs')} /></Field></>}
        {c.step === 4 && <><Field label="Style"><Select options={['Classic', 'Modern', 'Compact']} value={c.look} onChange={on('look')} /></Field><p>Check the preview for spelling and dates, then save your CV.</p>
          {!CAN_PRINT ? <p className="sample">Saving as PDF is switched off in this preview link. It works in the .NET project and on the live site.</p> : null}
          <div className="row-btns">{CAN_PRINT && <Btn onClick={() => print()}><Printer size={18} />Save as PDF</Btn>}<Btn kind={!CAN_PRINT ? 'blue' : 'ghost'} onClick={() => navigator.clipboard.writeText(asText(c)).then(() => toast('CV text copied'), () => toast('Copying is blocked here'))}><Copy size={18} />Copy as text</Btn></div><button type="button" className="linkbtn" onClick={() => { setState({ cv: null }); toast('CV cleared from this device'); }}><Trash2 size={15} />Delete my CV from this device</button></>}
        <div className="row-btns nav-btns">{c.step > 0 && <Btn kind="ghost" onClick={() => set({ step: c.step - 1 })}><ArrowLeft size={17} />Previous</Btn>}{c.step < 4 && <button className="btn blue">Next step <ArrowRight size={17} /></button>}</div><p className="muted">Step {c.step + 1} of 5</p></form>
      <section className="cv-prev" aria-label="CV preview"><p className="muted">Live preview</p><CvSheet c={c} /></section></div></>;
};
