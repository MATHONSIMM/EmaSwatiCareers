import React, { useState } from 'react';
import { Check, Plus, WandSparkles, RotateCcw, Trash2, ArrowLeft, ArrowRight, Printer, Copy } from 'lucide-react';
import { CAN_PRINT, useStore, setState, toast } from './lib.jsx';
import { Btn, Field, PageHero } from './ui.jsx';
import { skillIdeas, pointIdeas, writeSummary } from './cvhelp.js';

const STEPS = ['Personal details', 'Work experience', 'Education', 'Skills and summary', 'Leadership', 'Review'];
const NEW = { work: { t: '', c: '', l: '', d: '', r: '' }, edu: { q: '', i: '', y: '', n: '' }, lead: { t: '', c: '', d: '', r: '' } };
const blank = { step: 0, name: '', headline: '', quals: '', phone: '', email: '', town: '', linkedin: '', github: '', web: '', about: '', goal: '', skills: '', work: [NEW.work], edu: [NEW.edu], certs: '', lead: [NEW.lead], langs: 'English, siSwati', refs: '' };

// Made-up person. Shown until the visitor starts typing.
const EXAMPLE = { ...blank, name: 'Nomcebo Precious Dlamini', headline: 'Accounts Clerk', quals: 'Diploma in Accounting | AAT Student', phone: '+268 7600 0000', email: 'nomcebo@example.com', town: 'Manzini, Eswatini', linkedin: 'linkedin.com',
  about: 'I am an accounts clerk with three years of experience in creditors, reconciliations and month-end reporting. I cut supplier query time by half by rebuilding the way invoices are filed and followed up. I am now looking for a bookkeeping role where I can take on full monthly accounts.',
  skills: 'Bookkeeping: creditors, debtors and bank reconciliation\nMicrosoft Excel: lookups, pivot tables and reports\nSage and Pastel accounting software\nSupplier and customer communication',
  work: [{ t: 'Accounts Clerk', c: 'Sample Traders', l: 'Manzini', d: 'February 2023 – Present', r: 'Process about 200 supplier invoices a month and keep the error rate below 1%.\nReconcile three bank accounts and report differences to the accountant within two days.\nIntroduced a shared query log that cut the time to answer suppliers from six days to three.' }, { t: 'Shop Assistant', c: 'Sample Stores', l: 'Matsapha', d: 'January 2021 – December 2022', r: 'Served up to 80 customers a day and balanced the till each evening.\nTrained four new team members on the point of sale system.' }],
  edu: [{ q: 'Diploma in Accounting', i: 'Sample College', y: '2022', n: 'Subjects included financial accounting, taxation and business law.' }, { q: 'EGCSE', i: 'Sample High School', y: '2018', n: '' }],
  certs: 'Microsoft Excel Intermediate | Sample Training Centre | 2024',
  lead: [{ t: 'Youth Treasurer', c: 'Community Church, Manzini', d: '2022 – Present', r: 'Manage the youth budget and report to members every quarter.' }] };

const lines = s => (s || '').split('\n').map(x => x.trim()).filter(Boolean);
const skillList = s => (s || '').includes('\n') ? lines(s) : (s || '').split(',').map(x => x.trim()).filter(Boolean);
const url = u => { const x = (u || '').trim(); return !x ? '' : /^https?:\/\//i.test(x) ? x : 'https://' + x.replace(/^[a-z]+:\/*/i, ''); };
const links = c => [['LinkedIn', c.linkedin], ['GitHub', c.github], ['Web Profile', c.web]].filter(x => x[1]?.trim()).map(([t, u]) => [t, url(u)]);
const bar = (...x) => x.map(y => (y || '').trim()).filter(Boolean).join('  |  ');
const started = c => !!(c.name || c.headline || c.about || c.skills || c.work.some(w => w.t) || c.edu.some(e => e.q));
const REFS = 'References available upon request.';

const Entry = ({ title, rest, boldRest, points }) => <div className="cv-entry"><p className="cv-line"><b>{title}</b>{rest.map(x => (x || '').trim()).filter(Boolean).map((x, i) => <React.Fragment key={i}>{'  |  '}{boldRest ? <b>{x}</b> : x}</React.Fragment>)}</p>{points && <ul>{points.map((p, i) => <li key={i}>{p}</li>)}</ul>}</div>;
const Sec = ({ t, children }) => <section><h3>{t}</h3>{children}</section>;

export const CvSheet = ({ c }) => { const contact = [c.phone, c.email].map(x => (x || '').trim()).filter(Boolean), ln = links(c); return <article className="cv-sheet" id="cv-sheet">
  <header><h2>{c.name || 'Your Name'}</h2>{c.headline && <p className="cv-head">{c.headline}</p>}{c.quals && <p className="cv-sub">{c.quals}</p>}{c.town && <p className="cv-sub">{c.town}</p>}
    {contact.length + ln.length > 0 && <p className="cv-contact">| {contact.map(x => <React.Fragment key={x}>{x} | </React.Fragment>)}{ln.map(([t, u]) => <React.Fragment key={t}><a href={u} target="_blank" rel="noopener">{t}</a> | </React.Fragment>)}</p>}</header>
  {c.about && <Sec t="Professional Summary"><p>{c.about}</p></Sec>}
  {skillList(c.skills).length > 0 && <Sec t="Key Skills"><ul>{skillList(c.skills).map((x, i) => <li key={i}>{x}</li>)}</ul></Sec>}
  {c.work.some(w => w.t) && <Sec t="Professional Experience">{c.work.filter(w => w.t).map((w, i) => <Entry key={i} title={w.t} rest={[w.c, w.l, w.d]} points={lines(w.r)} />)}</Sec>}
  {c.edu.some(e => e.q) && <Sec t="Education">{c.edu.filter(e => e.q).map((e, i) => <div className="cv-edu" key={i}><Entry title={e.q} rest={[e.i, e.y]} boldRest />{lines(e.n).map((n, k) => <p key={k}>{n}</p>)}</div>)}</Sec>}
  {lines(c.certs).length > 0 && <Sec t="Certifications"><ul>{lines(c.certs).map((x, i) => <li key={i}>{x}</li>)}</ul></Sec>}
  {c.lead.some(l => l.t) && <Sec t="Leadership & Community Impact">{c.lead.filter(l => l.t).map((l, i) => <Entry key={i} title={l.t} rest={[l.c, l.d]} points={lines(l.r)} />)}</Sec>}
  {c.langs?.trim() && <Sec t="Languages"><p>{c.langs}</p></Sec>}
  <Sec t="References">{(lines(c.refs).length ? lines(c.refs) : [REFS]).map((r, i) => <p key={i}>{r}</p>)}</Sec>
</article>; };

const asText = c => {
  const pts = r => lines(r).map(x => '• ' + x), sec = (t, x) => x.length ? ['', t, ...x] : [];
  return [c.name, c.headline, c.quals, c.town, bar(c.phone, c.email, ...links(c).map(x => x[1]))].filter(Boolean).concat(
    sec('PROFESSIONAL SUMMARY', c.about ? [c.about] : []), sec('KEY SKILLS', skillList(c.skills).map(x => '• ' + x)),
    sec('PROFESSIONAL EXPERIENCE', c.work.filter(w => w.t).flatMap(w => [bar(w.t, w.c, w.l, w.d), ...pts(w.r)])),
    sec('EDUCATION', c.edu.filter(e => e.q).flatMap(e => [bar(e.q, e.i, e.y), ...lines(e.n)])), sec('CERTIFICATIONS', pts(c.certs)),
    sec('LEADERSHIP & COMMUNITY IMPACT', c.lead.filter(l => l.t).flatMap(l => [bar(l.t, l.c, l.d), ...pts(l.r)])),
    sec('LANGUAGES', c.langs ? [c.langs] : []), sec('REFERENCES', lines(c.refs).length ? lines(c.refs) : [REFS])).join('\n');
};
const gaps = c => [c.about, c.skills, c.certs, ...c.work.map(w => w.r), ...c.lead.map(l => l.r)].join('\n').split('\n').filter(x => x.includes('___'));
const Ideas = ({ title, note, items, add }) => <div className="ideas"><p><b>{title}</b> {note}</p><div>{items.map(x => <button key={x} type="button" onClick={() => add(x)}><Plus size={14} />{x}</button>)}</div></div>;
// The page title becomes the PDF file name.
const savePdf = c => { const t = document.title; document.title = (c.name.trim() || 'My') + ' CV'; addEventListener('afterprint', () => { document.title = t; }, { once: true }); print(); };

export const CvBuilder = () => {
  const s = useStore(), c = { ...blank, ...s.cv }, [err, setErr] = useState(''), [ver, setVer] = useState(0), [before, setBefore] = useState(null);
  c.step = Math.min(c.step, STEPS.length - 1);
  const last = STEPS.length - 1, real = started(c);
  const set = p => setState({ cv: { ...c, ...p } });
  const on = k => e => set({ [k]: e.target.value });
  const row = (k, i, f) => e => set({ [k]: c[k].map((x, n) => n === i ? { ...x, [f]: e.target.value } : x) });
  const top = () => document.getElementById('cv-form').scrollIntoView({ block: 'start' });
  const next = () => { if (c.step === 0 && !c.name.trim()) return setErr('Enter your name to continue'); setErr(''); set({ step: c.step + 1 }); top(); };
  const addLine = (text, x) => (text.trim() ? text.replace(/\s+$/, '') + '\n' : '') + x;
  const write = v => {
    // Step past wordings that come out the same, so the button always changes something.
    let n = v, t = writeSummary(c, n); for (let k = 0; k < 9 && t && t === c.about; k++) t = writeSummary(c, ++n);
    if (!t) return toast('Add your job title, a job or a qualification first');
    setBefore(c.about); setVer(n); set({ about: t });
  };
  const rows = (k, body, add) => <>{c[k].map((x, i) => <div className="rep" key={i}>{body(x, i)}{c[k].length > 1 && <button type="button" className="linkbtn" onClick={() => set({ [k]: c[k].filter((_, n) => n !== i) })}><Trash2 size={15} />Remove</button>}</div>)}<Btn kind="ghost" small onClick={() => set({ [k]: [...c[k], NEW[k]] })}><Plus size={16} />{add}</Btn></>;
  return <><PageHero title="CV Builder" sub="Create a professional CV in minutes. Free, and saved only on your device." />
    <div className="wrap cvb"><ol className="steps">{STEPS.map((t, i) => <li key={t} className={i < c.step ? 'done' : i === c.step ? 'now' : ''}><button type="button" aria-label={t} aria-current={i === c.step ? 'step' : undefined} onClick={() => set({ step: i })}><i>{i < c.step ? <Check size={16} /> : i + 1}</i><span>{t}</span></button></li>)}</ol>
      <form className="card" id="cv-form" onSubmit={e => { e.preventDefault(); next(); }}><h2>{STEPS[c.step]}</h2>
        {c.step === 0 && <><Field label="Full name" required error={err}><input autoComplete="name" value={c.name} onChange={on('name')} /></Field><Field label="Job title" hint="The work you do now, or the work you want"><input placeholder="Accounts Clerk" value={c.headline} onChange={on('headline')} /></Field><Field label="Top qualifications" hint="Optional. One short line under your job title"><input placeholder="Diploma in Accounting | AAT Student" value={c.quals} onChange={on('quals')} /></Field><Field label="Town and country"><input placeholder="Manzini, Eswatini" value={c.town} onChange={on('town')} /></Field><div className="two"><Field label="Phone"><input type="tel" autoComplete="tel" placeholder="+268" value={c.phone} onChange={on('phone')} /></Field><Field label="Email"><input type="email" autoComplete="email" value={c.email} onChange={on('email')} /></Field></div>
          <details className="more" open={links(c).length > 0 || undefined}><summary>Add LinkedIn or a website</summary><Field label="LinkedIn address"><input inputMode="url" autoCapitalize="none" placeholder="linkedin.com/in/yourname" value={c.linkedin} onChange={on('linkedin')} /></Field><Field label="GitHub address"><input inputMode="url" autoCapitalize="none" value={c.github} onChange={on('github')} /></Field><Field label="Website or portfolio"><input inputMode="url" autoCapitalize="none" value={c.web} onChange={on('web')} /></Field></details></>}
        {c.step === 1 && <><p className="muted">Start with your newest job. No paid work yet? Leave this empty and use the Leadership step for church, school and volunteer work.</p>{rows('work', (w, i) => <><Field label="Job title"><input value={w.t} onChange={row('work', i, 't')} /></Field><Field label="Employer"><input value={w.c} onChange={row('work', i, 'c')} /></Field><div className="two"><Field label="Town"><input value={w.l || ''} onChange={row('work', i, 'l')} /></Field><Field label="Dates"><input placeholder="August 2022 – Present" value={w.d} onChange={row('work', i, 'd')} /></Field></div><Field label="What you achieved" hint="One point per line. Start with a verb and use numbers where you can"><textarea rows="6" placeholder={'Served about 60 customers a day\nCut waiting time from 20 minutes to 10'} value={w.r} onChange={row('work', i, 'r')} /></Field>{w.t.trim() && <Ideas title="Ideas for this job." note="Tap one that is true for you, then replace each ___ with your own number or word." items={pointIdeas(w.t).filter(x => !w.r.includes(x))} add={x => set({ work: c.work.map((y, n) => n === i ? { ...y, r: addLine(y.r, x) } : y) })} />}</>, 'Add another job')}</>}
        {c.step === 2 && <>{rows('edu', (e, i) => <><Field label="Qualification"><input placeholder="Diploma in Accounting" value={e.q} onChange={row('edu', i, 'q')} /></Field><div className="two"><Field label="Institution"><input value={e.i} onChange={row('edu', i, 'i')} /></Field><Field label="Year"><input placeholder="2025 or 2024 – Present" value={e.y} onChange={row('edu', i, 'y')} /></Field></div><Field label="Details" hint="Optional. Main subjects, project or results"><textarea rows="2" value={e.n || ''} onChange={row('edu', i, 'n')} /></Field></>, 'Add another qualification')}<div className="gap-top"><Field label="Certifications and short courses" hint="Optional. One per line: course | provider | year"><textarea rows="4" placeholder="First Aid Level 1 | Red Cross | 2025" value={c.certs} onChange={on('certs')} /></Field></div></>}
        {c.step === 3 && <><Field label="Key skills" hint="One per line. Six to twelve is enough"><textarea rows="7" placeholder={'Microsoft Excel: reports and pivot tables\nCustomer service\nDriving licence, code 08'} value={c.skills} onChange={on('skills')} /></Field>
          <Ideas title="Suggested for you." note="Add only what you can really do." items={skillIdeas(c).filter(x => !skillList(c.skills).includes(x))} add={x => set({ skills: addLine(skillList(c.skills).join('\n'), x) })} />
          <Field label="What do you want next?" hint="Optional. This ends your summary"><input placeholder="a bookkeeping role in Manzini" value={c.goal} onChange={on('goal')} /></Field>
          <Field label="Professional summary" hint="Written only from what you entered. Read it and make it sound like you"><textarea rows="7" maxLength="1200" value={c.about} onChange={on('about')} /></Field>
          <div className="row-btns write"><Btn onClick={() => write(c.about && c.about === writeSummary(c, ver) ? ver + 1 : ver)}><WandSparkles size={18} />{c.about ? 'Write it another way' : 'Write my summary'}</Btn>{before !== null && <Btn kind="ghost" onClick={() => { set({ about: before }); setBefore(null); }}><RotateCcw size={17} />Undo</Btn>}</div>
          <Field label="Languages"><input value={c.langs} onChange={on('langs')} /></Field></>}
        {c.step === 4 && <><p className="muted">Church, school, sport, mentoring or volunteer roles. This is optional, but it helps if you have little work experience.</p>{rows('lead', (l, i) => <><Field label="Role"><input placeholder="Youth Chairperson" value={l.t} onChange={row('lead', i, 't')} /></Field><div className="two"><Field label="Organisation"><input value={l.c} onChange={row('lead', i, 'c')} /></Field><Field label="Dates"><input placeholder="2023 – Present" value={l.d} onChange={row('lead', i, 'd')} /></Field></div><Field label="What you did" hint="One point per line"><textarea rows="4" value={l.r} onChange={row('lead', i, 'r')} /></Field></>, 'Add another role')}<div className="gap-top"><Field label="References" hint={`One per line, with their permission. If empty, your CV says "${REFS}"`}><textarea rows="3" placeholder="Name | Position | Phone" value={c.refs} onChange={on('refs')} /></Field></div></>}
        {c.step === last && <><p>Read the preview once more. Check spelling, dates and your phone number. Aim for two pages, three at most.</p>
          {gaps(c).length > 0 && <div className="warn" role="alert"><b>Finish these lines before you send your CV</b><ul>{gaps(c).map((x, i) => <li key={i}>{x}</li>)}</ul></div>}
          {!CAN_PRINT ? <p className="sample">Saving as PDF is switched off in this preview link. It works on the website.</p> : <p className="muted">On the next screen, choose Save as PDF. On an iPhone, tap Share, then Save to Files.</p>}
          <div className="row-btns">{CAN_PRINT && <Btn disabled={!real || gaps(c).length > 0} onClick={() => savePdf(c)}><Printer size={18} />Save as PDF</Btn>}<Btn disabled={!real} kind={!CAN_PRINT ? 'blue' : 'ghost'} onClick={() => navigator.clipboard.writeText(asText(c)).then(() => toast('CV text copied'), () => toast('Copying is blocked here'))}><Copy size={18} />Copy as text</Btn></div><button type="button" className="linkbtn" onClick={() => { setState({ cv: null }); toast('CV cleared from this device'); }}><Trash2 size={15} />Delete my CV from this device</button></>}
        <div className="row-btns nav-btns">{c.step > 0 && <Btn kind="ghost" onClick={() => { set({ step: c.step - 1 }); top(); }}><ArrowLeft size={17} />Previous</Btn>}{c.step < last && <button className="btn blue">Next step <ArrowRight size={17} /></button>}</div><p className="muted">Step {c.step + 1} of {STEPS.length}</p></form>
      <section className="cv-prev" aria-label="CV preview"><p className="cv-note">{real ? 'Live preview' : 'Example CV. Yours appears here as soon as you start typing.'}</p><CvSheet c={real ? c : EXAMPLE} /></section></div></>;
};
