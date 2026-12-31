import React, { useMemo, useState } from 'react';
import { Search, MapPin, BriefcaseBusiness, FileText, Bell, Building2, BookOpen, ArrowRight, CheckCircle2, Target, Eye, Award, Users, Clock, CalendarDays, Wallet, GraduationCap, Flag, Link2, ShieldCheck, Shuffle, Phone, ExternalLink, SlidersHorizontal, ChevronLeft, ChevronRight, CircleHelp } from 'lucide-react';
import { A, IMG, DATA, PREVIEW, WHATSAPP, go, liveJobs, findJob, employer, fmt, ago, daysLeft, useStore, setState, getState, isoDay, toast, slugify, log } from './lib.jsx';
import { Btn, Field, Select, EmpLogo, TypeTag, SaveBtn, Closes, JobCard, PageHero, Dialog, SampleNote, Empty, GUIDE_ICON, Brand, homeFor } from './ui.jsx';

const M = DATA.meta, REGIONS = Object.keys(M.regions);
const crit = { words: '', region: [], type: [], category: [], experience: [], education: [], sort: 'Newest first', page: 1 };
let kept = { ...crit }; // keeps filters when coming back from a job

const SeekerArt = () => <svg viewBox="0 0 120 120" aria-hidden="true"><g fill="#0755B8"><circle cx="60" cy="26" r="19" /><path d="M18 108c0-34 14-54 42-54s42 20 42 54z" /></g><rect x="42" y="68" width="66" height="42" rx="5" fill="#073B8C" stroke="#fff" strokeWidth="3" /><circle cx="75" cy="89" r="5" fill="#fff" /><path d="M34 110h82" stroke="#073B8C" strokeWidth="6" strokeLinecap="round" /></svg>;
const CityArt = () => <svg viewBox="0 0 170 150" aria-hidden="true"><path d="M20 150V62l34-12v100z" fill="#0755B8" /><path d="M54 150V20l44-16 38 16v130z" fill="#073B8C" /><path d="M136 150V52l28 12v86z" fill="#0755B8" /><g fill="#fff">{[36, 56, 76, 96, 116].map(y => [66, 82, 100, 116].map(x => <rect key={x + '-' + y} x={x} y={y} width="9" height="11" />))}{[72, 92, 112].map(y => [28, 40].map(x => <rect key={x + '-' + y} x={x} y={y} width="7" height="10" />))}{[74, 94, 114].map(y => <rect key={y} x="146" y={y} width="8" height="10" />)}</g><path d="M0 150c50-22 110-26 170-24v24z" fill="#D71920" /><path d="M0 143c50-22 110-26 170-24v7C110 124 50 128 0 150z" fill="#F7C600" /></svg>;

export const Home = () => {
  const s = useStore(), [f, setF] = useState({ words: '', region: '', category: '' });
  const latest = [...liveJobs(s)].sort((a, b) => b.posted.localeCompare(a.posted)).slice(0, 5);
  const search = e => { e.preventDefault(); kept = { ...crit, words: f.words, region: f.region ? [f.region] : [], category: f.category ? [f.category] : [] }; go('/jobs'); };
  return <>
    <section className="hero">
      <div className="hero-photo" role="img" aria-label="Four young professionals smiling in front of the Eswatini flag" style={{ backgroundImage: `url(${IMG}hero.webp)` }} />
      <svg className="hero-shape desk" viewBox="0 0 1536 440" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="hg" x1="0" x2="1"><stop offset="0" stopColor="#0B4FB3" /><stop offset=".7" stopColor="#073B8C" /></linearGradient></defs>
        <path d="M0 0H700C630 70 550 250 525 440H0z" fill="url(#hg)" /><path d="M695 0h52C675 80 595 260 572 440h-52C545 250 625 70 695 0z" fill="#D71920" /><path d="M743 0h38C709 80 628 260 605 440h-38C590 260 671 80 743 0z" fill="#F7C600" /><path d="M777 0h52C755 80 675 260 652 440h-51C624 260 705 80 777 0z" fill="#0B4FB3" />
        <path d="M0 0H660C560 6 540 48 420 48H0z" fill="#fff" />
      </svg>
      <svg className="hero-shape phone" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34C120 60 280 0 400 18V60H0z" fill="#D71920" /><path d="M0 42C120 66 280 8 400 26V60H0z" fill="#F7C600" /><path d="M0 50C120 72 280 16 400 34V60H0z" fill="#073B8C" /></svg>
      <div className="wrap hero-in">
        <h1>Discover Your <em>Next Opportunity</em></h1>
        <p>Search, apply and grow your career in Eswatini.</p>
        <form className="searchbar" onSubmit={search} role="search">
          <label><Search size={20} /><span className="vh">Job title, skills or keywords</span><input id="home-words" placeholder="Job title, skills or keywords" value={f.words} onChange={e => setF({ ...f, words: e.target.value })} /></label>
          <label><MapPin size={20} /><span className="vh">Region</span><Select id="home-region" any="All regions" options={REGIONS} value={f.region} onChange={e => setF({ ...f, region: e.target.value })} /></label>
          <label><BriefcaseBusiness size={20} /><span className="vh">Category</span><Select id="home-category" any="All categories" options={M.categories} value={f.category} onChange={e => setF({ ...f, category: e.target.value })} /></label>
          <button className="btn red"><Search size={19} />Search Jobs</button>
        </form>
      </div>
    </section>
    <div className="wrap">
      <nav className="quick" aria-label="Quick actions">
        {[[Search, 'Find Jobs', 'Browse vacancies', '/jobs', 'b'], [FileText, 'Create Your CV', 'Free, no account needed', '/cv-builder', 'r'], [Bell, 'Get Job Alerts', 'Never miss a closing date', '/dashboard/alerts', 'b'], [Building2, 'Employers', 'Advertise for free', '/employer/post', 'r'], [Shuffle, 'Switch Careers', 'See where your skills fit', '/career-switch', 'b']].map(([I, t, d, p, c]) =>
          <A key={t} to={p}><span className={'qi ' + c}><I size={26} /></span><span><b>{t}</b><small>{d}</small></span></A>)}
      </nav>
      <div className="home-grid">
        <section className="panel latest"><header className="ph blue"><h2>Latest Job Opportunities</h2><Btn to="/jobs" kind="yellow" small>View All Jobs <ArrowRight size={16} /></Btn></header>
          <ul>{latest.map(j => <li key={j.slug}><EmpLogo slug={j.employer} /><div><A to={'/jobs/' + j.slug}>{j.title}</A><small>{employer(j.employer).name}, {j.town}</small></div><TypeTag>{j.type}</TypeTag><span className="dt"><CalendarDays size={15} /><span className="vh">Closes </span>{fmt(j.closes)}</span></li>)}</ul>
          {latest.length === 0 && <Empty title="No open vacancies right now">Set up an alert and we will show new ones here first.</Empty>}
          <SampleNote />
        </section>
        <section className="panel seekers"><header className="ph red"><Users size={26} /><h2>For Job Seekers</h2></header><div className="pb"><ul className="ticks red">{['Create a profile and upload your CV', 'Apply for jobs with ease', 'Track your applications', 'Receive personalised job alerts'].map(x => <li key={x}><CheckCircle2 size={18} />{x}</li>)}</ul><SeekerArt /><Btn to="/register" kind="red">Get Started <ArrowRight size={17} /></Btn></div></section>
        <section className="panel emps"><header className="ph yellow"><BriefcaseBusiness size={26} /><h2>For Employers</h2></header><div className="pb"><ul className="ticks yel">{['Post job vacancies free', 'Manage applications', 'Find the right talent', 'Grow your team'].map(x => <li key={x}><CheckCircle2 size={18} />{x}</li>)}</ul><CityArt /><Btn to="/employer/post">Advertise Now <ArrowRight size={17} /></Btn></div></section>
        <section className="build"><Target size={58} strokeWidth={1.5} aria-hidden="true" /><div><h2>Build Your Career</h2><p>A brighter future is waiting for you!</p></div><svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><path d="M40 100C100 84 130 40 150 0h22c-20 44-52 86-104 100z" fill="#D71920" /><path d="M68 100C120 86 152 44 172 0h14c-20 48-54 88-100 100z" fill="#F7C600" /></svg><Btn to="/career-centre" kind="yellow">Explore Career Resources <ArrowRight size={17} /></Btn></section>
      </div>
      <section className="home-guides"><div className="sec-head"><h2>Guides people ask for most</h2><A to="/career-centre">All guides <ArrowRight size={16} /></A></div>
        <div className="guide-row">{['switching-careers', 'cv-writing-tips', 'spot-a-job-scam'].map(x => <GuideCard key={x} g={DATA.articles.find(a => a.slug === x)} />)}</div></section>
      <section className="home-regions"><h2>Jobs by region</h2><div>{REGIONS.map(r => { const n = liveJobs(s).filter(j => j.region === r).length; return <button key={r} type="button" onClick={() => { kept = { ...crit, region: [r] }; go('/jobs'); }}><b>{r}</b><span>{n} open {n === 1 ? 'vacancy' : 'vacancies'}</span><ArrowRight size={18} /></button>; })}</div></section>
    </div>
  </>;
};

const Checks = ({ title, name, options, f, set, counts }) => <fieldset><legend>{title}</legend>{options.map(o => <label key={o}><input type="checkbox" checked={f[name].includes(o)} onChange={() => set({ [name]: f[name].includes(o) ? f[name].filter(x => x !== o) : [...f[name], o] })} /><span>{o}</span>{counts && <small>{counts[o] || 0}</small>}</label>)}</fieldset>;

export const Jobs = ({ type }) => {
  const s = useStore();
  const typeName = type && M.types.find(t => slugify(t) === type);
  const [f, setF] = useState(() => typeName ? { ...crit, type: [typeName] } : kept), [show, setShow] = useState(false);
  const set = p => { const n = { ...f, page: 1, ...p }; kept = n; setF(n); };
  const live = liveJobs(s);
  const list = useMemo(() => {
    const w = f.words.toLowerCase().split(/\s+/).filter(Boolean);
    const score = j => w.reduce((n, x) => n + (j.title.toLowerCase().includes(x) ? 3 : 0) + (employer(j.employer).name.toLowerCase().includes(x) ? 2 : 0) + ([j.summary, j.category, j.town, ...j.requirements].join(' ').toLowerCase().includes(x) ? 1 : 0), 0);
    let r = live.filter(j => ['region', 'type', 'category', 'experience', 'education'].every(k => !f[k].length || f[k].includes(j[k])));
    if (w.length) r = r.filter(j => w.every(x => [j.title, employer(j.employer).name, j.summary, j.category, j.town, j.region, j.type, ...j.requirements].join(' ').toLowerCase().includes(x)));
    return r.sort(f.sort === 'Closing soon' ? (a, b) => a.closes.localeCompare(b.closes) : f.sort === 'Best match' ? (a, b) => score(b) - score(a) : (a, b) => b.posted.localeCompare(a.posted));
  }, [f, s]);
  const counts = k => live.reduce((o, j) => (o[j[k]] = (o[j[k]] || 0) + 1, o), {});
  const N = 8, pages = Math.max(1, Math.ceil(list.length / N)), page = Math.min(f.page, pages);
  const active = ['region', 'type', 'category', 'experience', 'education'].flatMap(k => f[k].map(v => [k, v]));
  return <>
    <PageHero title={typeName ? (typeName.endsWith('ship') || typeName.endsWith('programme') ? typeName + 's' : typeName + ' jobs') : 'Find Jobs'} sub="Explore the latest vacancies across Eswatini" Icon={Search} />
    <div className="wrap jobs-page">
      <form className="jobsearch" role="search" onSubmit={e => { e.preventDefault(); document.getElementById('results').focus(); }}><Search size={20} aria-hidden="true" /><label className="vh" htmlFor="job-words">Search jobs</label><input id="job-words" placeholder="Job title, employer, skill or town" value={f.words} onChange={e => set({ words: e.target.value })} /><button className="btn blue">Search</button></form>
      <button type="button" className="btn ghost filter-btn" aria-expanded={show} onClick={() => setShow(!show)}><SlidersHorizontal size={18} />Filters{active.length > 0 && ` (${active.length})`}</button>
      <div className="jobs-grid">
        <aside className={show ? 'open' : ''} aria-label="Filters"><h2>Filter jobs</h2>
          <Checks title="Region" name="region" options={REGIONS} f={f} set={set} counts={counts('region')} />
          <Checks title="Job type" name="type" options={M.types} f={f} set={set} counts={counts('type')} />
          <Checks title="Category" name="category" options={M.categories} f={f} set={set} counts={counts('category')} />
          <Checks title="Experience" name="experience" options={M.experience} f={f} set={set} />
          <Checks title="Education" name="education" options={M.education} f={f} set={set} />
          <button type="button" className="btn ghost" onClick={() => set(crit)}>Clear filters</button>
        </aside>
        <section aria-label="Results">
          <div className="res-head"><p id="results" tabIndex="-1" aria-live="polite">{list.length ? `Showing ${(page - 1) * N + 1} to ${Math.min(page * N, list.length)} of ${list.length} ${list.length === 1 ? 'job' : 'jobs'}` : 'No jobs found'}</p>
            <label>Sort by <Select options={['Newest first', 'Closing soon', 'Best match']} value={f.sort} onChange={e => set({ sort: e.target.value })} /></label></div>
          {active.length > 0 && <p className="chips">{active.map(([k, v]) => <button key={v} type="button" onClick={() => set({ [k]: f[k].filter(x => x !== v) })} aria-label={'Remove filter ' + v}>{v} <b aria-hidden="true">×</b></button>)}</p>}
          <SampleNote />
          {list.slice((page - 1) * N, page * N).map(j => <JobCard key={j.slug} j={j} />)}
          {!list.length && <Empty title="Nothing matches all of those filters" action={<Btn onClick={() => set(crit)}>Clear filters</Btn>}>Try fewer words, or remove a filter. You can also set an alert and check back.</Empty>}
          {pages > 1 && <nav className="pager" aria-label="Pages"><button type="button" disabled={page === 1} onClick={() => { set({ page: page - 1 }); scrollTo(0, 0); }}><ChevronLeft size={18} />Previous</button><span>Page {page} of {pages}</span><button type="button" disabled={page === pages} onClick={() => { set({ page: page + 1 }); scrollTo(0, 0); }}>Next<ChevronRight size={18} /></button></nav>}
        </section>
      </div>
    </div></>;
};

const ApplyDialog = ({ j, onClose }) => {
  const s = useStore(), cvs = [...s.docs.filter(d => d.kind === 'CV').map(d => d.name), ...(s.cv ? ['CV made with the CV builder'] : [])];
  const [cv, setCv] = useState(cvs[0] || ''), [note, setNote] = useState(''), [ok, setOk] = useState(false), [err, setErr] = useState('');
  const send = e => {
    e.preventDefault(); if (!cv) return setErr('Add a CV first'); if (!ok) return setErr('Please confirm that your details are correct');
    setState(x => ({ applications: [{ job: j.slug, status: 'Submitted', date: isoDay(new Date()), route: 'internal', who: x.profile.name, me: true, cv, note, history: [['Submitted', isoDay(new Date())]] }, ...x.applications] }));
    onClose(true);
  };
  return <Dialog title={'Apply: ' + j.title} onClose={() => onClose()}><form onSubmit={send} noValidate>
    <p className="muted">{employer(j.employer).name}, {j.town}. Closes {fmt(j.closes)}.</p>
    {cvs.length ? <Field label="CV to send" required><Select options={cvs} value={cv} onChange={e => setCv(e.target.value)} /></Field> : <p>You have no CV yet. <A to="/cv-builder">Build one free</A> or <A to="/dashboard/cv">upload one</A>.</p>}
    <Field label="Cover note" hint="Optional. Say in a few lines why you fit this job."><textarea rows="5" maxLength="1200" value={note} onChange={e => setNote(e.target.value)} /></Field>
    <label className="check"><input type="checkbox" checked={ok} onChange={e => setOk(e.target.checked)} /><span>My details are correct and the employer may see this application.</span></label>
    {err && <p className="err" role="alert">{err}</p>}
    <div className="row-btns"><Btn kind="ghost" onClick={() => onClose()}>Cancel</Btn><button className="btn blue">Send application</button></div></form></Dialog>;
};

export const Job = ({ slug }) => {
  const s = useStore(), j = findJob(s, slug), [dlg, setDlg] = useState(null), [reason, setReason] = useState('Asks for money');
  if (!j || !['Published', 'Expired', 'Closed', 'Paused'].includes(j.status)) return <NotFound what="This vacancy is not available" />;
  const e = employer(j.employer), mine = s.user?.role === 'seeker' && s.applications.find(a => a.job === slug && a.me && a.status !== 'Withdrawn'), open = j.status === 'Published';
  const similar = liveJobs(s).filter(x => x.slug !== slug && (x.category === j.category || x.region === j.region)).sort((a, b) => (b.category === j.category) - (a.category === j.category)).slice(0, 4);
  const apply = () => { if (!s.user) { toast('Sign in to apply'); return go('/login'); } setDlg(j.route === 'external' ? 'external' : 'apply'); };
  const link = PREVIEW ? location.href : location.origin + '/jobs/' + slug, text = encodeURIComponent(`${j.title} at ${e.name}. Closes ${fmt(j.closes)}. ${link}`);
  return <>
    <PageHero title="Job Details" sub="View full details and apply" />
    <div className="wrap job-page">
      <nav className="crumbs" aria-label="Breadcrumb"><A to="/">Home</A> / <A to="/jobs">Find Jobs</A> / <span>{j.title}</span></nav>
      <section className="job-head card"><EmpLogo slug={j.employer} size={92} /><div><h2>{j.title}</h2><p className="jc-emp"><A to={'/companies/' + e.slug}>{e.name}</A> {e.verified && <span className="verified"><ShieldCheck size={16} />Verified</span>}</p>
        <ul className="facts"><li><MapPin size={17} />{j.town}, {j.region}</li><li><Clock size={17} />{j.type}</li><li><Wallet size={17} />{j.salary || 'Salary not stated'}</li><li><BriefcaseBusiness size={17} />{j.experience}</li><li><GraduationCap size={17} />{j.education}</li><li><Closes d={j.closes} /></li></ul>
        <div className="row-btns">{mine ? <Btn to="/dashboard/applications" kind="ghost"><CheckCircle2 size={18} />{mine.route === 'external' ? 'Marked as applied by you' : 'You applied: ' + mine.status}</Btn> : open ? <Btn onClick={apply}>{j.route === 'external' ? <>Apply on employer's site <ExternalLink size={17} /></> : <>Apply Now <ArrowRight size={17} /></>}</Btn> : <Btn disabled>Applications closed</Btn>}<SaveBtn slug={slug} text /></div></div></section>
      <SampleNote>Preview: this vacancy and employer are samples, not a real job.</SampleNote>
      <div className="job-grid"><div className="card prose">
        <h2>Job description</h2><p>{j.summary}</p><h3>Key responsibilities</h3><ul>{j.duties.map(x => <li key={x}>{x}</li>)}</ul><h3>Requirements</h3><ul>{j.requirements.map(x => <li key={x}>{x}</li>)}</ul>{j.benefits.length > 0 && <><h3>What you get</h3><ul>{j.benefits.map(x => <li key={x}>{x}</li>)}</ul></>}
        <h3>How to apply</h3><p>{j.route === 'external' ? "This employer takes applications on its own website. Afterwards you can mark the job as applied, so it stays on your list." : 'Apply here with your CV. The employer sees only what you send with this application.'}</p>
        <p className="muted">Posted {ago(j.posted).toLowerCase()}. Never pay anyone to apply for a job. <button type="button" className="linkbtn" onClick={() => setDlg('report')}><Flag size={15} />Report this vacancy</button></p></div>
        <aside><section className="card"><h2>Share job</h2><p className="social"><a className="whatsapp" href={'https://wa.me/?text=' + text} target="_blank" rel="noopener" aria-label="Share on WhatsApp">{Brand.whatsapp}</a><a className="facebook" href={'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(link)} target="_blank" rel="noopener" aria-label="Share on Facebook">{Brand.facebook}</a><a className="linkedin" href={'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(link)} target="_blank" rel="noopener" aria-label="Share on LinkedIn">{Brand.linkedin}</a><button type="button" className="copy" aria-label="Copy link" onClick={() => navigator.clipboard.writeText(link).then(() => toast('Link copied'), () => toast('Copying is blocked here'))}><Link2 size={18} /></button></p></section>
          <section className="card"><h2>Similar jobs</h2><ul className="mini">{similar.map(x => <li key={x.slug}><EmpLogo slug={x.employer} size={38} /><span><A to={'/jobs/' + x.slug}>{x.title}</A><small>{employer(x.employer).name}</small></span></li>)}</ul></section>
          <section className="card tint"><h2>Coming from another career?</h2><p>See which of your skills already count for work like this.</p><Btn to="/career-switch" kind="ghost" small>Check my skills</Btn></section></aside></div>
      <section className="help-strip"><div><h2>Need help with your application?</h2><p>Read our CV and interview guides before you send it.</p></div><Btn to="/career-centre" kind="ghost">Get advice</Btn></section>
    </div>
    {dlg === 'apply' && <ApplyDialog j={j} onClose={sent => { setDlg(null); sent && toast('Application sent. Track it in My Applications.'); }} />}
    {dlg === 'external' && <Dialog title="Apply on the employer's site" onClose={() => setDlg(null)}>{j.link ? <p><a href={j.link} target="_blank" rel="noopener">Open {e.name}'s application page</a>. Tell us once you have applied, because we cannot see what happens there.</p> : <p>On a real vacancy this opens {e.name}'s own application page. We cannot see what happens there, so tell us once you have applied.</p>}<div className="row-btns"><Btn kind="ghost" onClick={() => setDlg(null)}>Not yet</Btn><Btn onClick={() => { setState(x => ({ applications: [{ job: slug, status: 'Applied', date: isoDay(new Date()), route: 'external', who: x.profile.name, me: true, history: [['Marked as applied by you', isoDay(new Date())]] }, ...x.applications] })); setDlg(null); toast('Added to My Applications'); }}>I have applied</Btn></div></Dialog>}
    {dlg === 'report' && <Dialog title="Report this vacancy" onClose={() => setDlg(null)}><form onSubmit={ev => { ev.preventDefault(); setState(x => ({ reports: [{ id: Date.now(), job: slug, reason, date: isoDay(new Date()), open: true }, ...x.reports] })); setDlg(null); toast('Report sent to the moderators'); }}><Field label="What is wrong?"><Select options={['Asks for money', 'Not a real job', 'Already closed', 'Discriminates unfairly', 'Wrong details', 'Something else']} value={reason} onChange={ev => setReason(ev.target.value)} /></Field><div className="row-btns"><Btn kind="ghost" onClick={() => setDlg(null)}>Cancel</Btn><button className="btn red">Send report</button></div></form></Dialog>}
  </>;
};

export const Companies = () => {
  const s = useStore(), [q, setQ] = useState(''), [r, setR] = useState(''), live = liveJobs(s);
  const list = DATA.employers.filter(e => (!r || e.region === r) && (e.name + e.sector + e.town).toLowerCase().includes(q.toLowerCase()));
  return <><PageHero title="Companies" sub="See who is hiring and where they work" Icon={Building2} /><div className="wrap pad">
    <div className="filters"><Field label="Company or sector"><input value={q} onChange={e => setQ(e.target.value)} placeholder="Try logistics or Matsapha" /></Field><Field label="Region"><Select any="All regions" options={REGIONS} value={r} onChange={e => setR(e.target.value)} /></Field></div><SampleNote />
    <div className="co-list">{list.map(e => { const n = live.filter(j => j.employer === e.slug).length; return <article className="card" key={e.slug}><EmpLogo slug={e.slug} size={60} /><div><h2><A to={'/companies/' + e.slug}>{e.name}</A></h2><p className="muted">{e.sector}<br />{e.town}, {e.region}</p><p><b>{n}</b> open {n === 1 ? 'vacancy' : 'vacancies'}</p></div></article>; })}</div>
    {!list.length && <Empty title="No companies found">Try another name, sector or region.</Empty>}</div></>;
};
export const Company = ({ slug }) => {
  const s = useStore(), e = DATA.employers.find(x => x.slug === slug); if (!e) return <NotFound />;
  const jobs = liveJobs(s).filter(j => j.employer === slug);
  return <><PageHero title={e.name} sub={`${e.sector}. ${e.town}, ${e.region}`} /><div className="wrap pad"><section className="card co-head"><EmpLogo slug={slug} size={92} /><div><p>{e.about}</p><p className="verified"><ShieldCheck size={16} />Verified: we checked this employer's registration documents</p><small className="muted">Verified does not mean endorsed by government.</small></div></section><SampleNote /><h2>{jobs.length ? 'Open vacancies' : 'No open vacancies'}</h2>{jobs.map(j => <JobCard key={j.slug} j={j} />)}{!jobs.length && <Btn to="/jobs">See all jobs</Btn>}</div></>;
};

const GuideCard = ({ g }) => { const I = GUIDE_ICON[g.icon]; return <A className="guide" to={'/career-centre/' + g.slug}><I size={30} /><h3>{g.title}</h3><p>{g.intro}</p><small>{g.category}, {g.minutes} min read</small></A>; };
export const Centre = () => {
  const cats = ['All', ...new Set(DATA.articles.map(a => a.category))], [c, setC] = useState('All');
  return <><PageHero title="Career Resources" sub="Tips, tools and advice to help you succeed" Icon={GraduationCap} /><div className="wrap pad">
    <div className="tools"><A to="/career-switch" className="tool"><Shuffle size={34} /><span><b>Switch careers</b>Pick the work you do now and see where your skills fit next.</span><ArrowRight /></A><A to="/cv-builder" className="tool"><FileText size={34} /><span><b>CV builder</b>Make a clean CV in about 15 minutes. It stays on your device.</span><ArrowRight /></A></div>
    <p className="chips cats">{cats.map(x => <button key={x} type="button" aria-pressed={c === x} className={c === x ? 'on' : ''} onClick={() => setC(x)}>{x}</button>)}</p>
    <div className="guide-row wrapd">{DATA.articles.filter(a => c === 'All' || a.category === c).map(g => <GuideCard key={g.slug} g={g} />)}</div>
    <section className="invest"><p>Invest in your skills,<br />invest in your future.</p><Btn to="/career-centre/skills-development" kind="yellow">Skills worth building <ArrowRight size={17} /></Btn></section></div></>;
};
export const Article = ({ slug }) => {
  const g = DATA.articles.find(a => a.slug === slug); if (!g) return <NotFound />;
  return <><PageHero title={g.title} sub={`${g.category}. ${g.minutes} minute read`} Icon={GUIDE_ICON[g.icon]} /><div className="wrap article"><nav className="crumbs" aria-label="Breadcrumb"><A to="/career-centre">Career Centre</A> / <span>{g.category}</span></nav><article className="prose"><p className="lead">{g.intro}</p>{g.sections.map(x => <section key={x.h}><h2>{x.h}</h2>{x.p?.map(p => <p key={p}>{p}</p>)}{x.list && <ul>{x.list.map(l => <li key={l}>{l}</li>)}</ul>}{x.link && <p><a className="btn blue" href={x.link[0]} target="_blank" rel="noopener">{x.link[1]} <ExternalLink size={17} /></a></p>}</section>)}<p className="muted">Written by the EmaSwati Careers team. Reviewed December 2026.</p></article>
    <aside><h2>Read next</h2>{DATA.articles.filter(a => a.slug !== slug).slice(0, 3).map(a => <GuideCard key={a.slug} g={a} />)}</aside></div></>;
};
export const Switch = () => {
  const O = DATA.switch.origins, [id, setId] = useState('retail'), o = O.find(x => x.id === id), s = useStore();
  return <><PageHero title="Switch Careers" sub="Your experience counts for more than you think" Icon={Shuffle} /><div className="wrap pad switch">
    <fieldset className="origins"><legend>What do you do now?</legend>{O.map(x => <label key={x.id} className={id === x.id ? 'on' : ''}><input type="radio" name="origin" checked={id === x.id} onChange={() => setId(x.id)} />{x.name}</label>)}</fieldset>
    <section aria-live="polite"><h2>What you already bring</h2><p className="have">{o.skills.map(k => <span key={k}><CheckCircle2 size={18} />{k}</span>)}</p><h2>Where it could take you</h2>
      <ol className="paths">{o.to.map(([t, why, gap]) => <li key={t}><h3>{t}</h3><p>{why}</p><p className="gap"><b>To add:</b> {gap}</p></li>)}</ol>
      <div className="row-btns"><Btn to="/career-centre/switching-careers">Read the switching guide</Btn><Btn to="/jobs" kind="ghost">See open jobs</Btn></div><p className="muted">General guidance to start your thinking. Check real adverts for what each employer asks.</p></section></div></>;
};

export const About = () => <><PageHero title="About EmaSwati Careers" sub="Our mission, vision and values" /><div className="wrap pad about"><div>
  {[[Target, 'Our mission', 'To make employment opportunities easier to find, understand and apply for, for everyone in Eswatini.'], [Eye, 'Our vision', 'To be a trusted digital gateway between people in Eswatini and the work they want.']].map(([I, t, d]) => <section key={t}><I size={52} strokeWidth={1.6} /><div><h2>{t}</h2><p>{d}</p></div></section>)}
  <section><Award size={52} strokeWidth={1.6} /><div><h2>Our values</h2><ul className="ticks">{['Integrity: we check employers and vacancies before they go live', 'Honesty: we only show a status an employer has recorded', 'Inclusivity: free for every job seeker and student', 'Respect: your CV is yours, and private by default'].map(x => <li key={x}><CheckCircle2 size={18} />{x}</li>)}</ul></div></section></div>
  <aside className="card tint"><img src={IMG + 'mark.webp'} width="360" height="278" alt="" /><h2>Who runs it</h2><p>EmaSwati Careers is operated by M-Tech Business Solutions, which builds digital and business systems.</p><p>The site is free to use. It is funded by clearly labelled sponsors and adverts, never by charging people to find work.</p><Btn to="/contact">Contact us</Btn></aside></div></>;

export const Contact = () => {
  const [f, setF] = useState({ name: '', email: '', msg: '', ok: false }), [err, setErr] = useState({}), [link, setLink] = useState('');
  const send = e => { e.preventDefault(); const x = {}; if (!f.name.trim()) x.name = 'Enter your name'; if (f.msg.trim().length < 10) x.msg = 'Write a little more so we can help'; if (!f.ok) x.ok = 1; setErr(x); if (Object.keys(x).length) return; setLink(`https://wa.me/${WHATSAPP}?text=` + encodeURIComponent(`EmaSwati Careers enquiry\nName: ${f.name}\n${f.email ? 'Email: ' + f.email + '\n' : ''}\n${f.msg}`)); };
  const on = k => e => { setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }); setLink(''); };
  return <><PageHero title="Contact Us" sub="We'd love to hear from you" /><div className="wrap pad contact"><form className="card" onSubmit={send} noValidate><h2>Send us a message</h2><Field label="Full name" required error={err.name}><input autoComplete="name" value={f.name} onChange={on('name')} /></Field><Field label="Email address" hint="Optional"><input type="email" autoComplete="email" value={f.email} onChange={on('email')} /></Field><Field label="Your message" required error={err.msg}><textarea rows="6" value={f.msg} onChange={on('msg')} /></Field>
    <label className="check"><input type="checkbox" checked={f.ok} onChange={on('ok')} /><span>You may use these details to answer me. See the <A to="/privacy">privacy notice</A>.</span></label>{err.ok && <p className="err" role="alert">Please tick the box so we may reply</p>}
    {link ? <div className="done"><p>Your message is ready. Send it on WhatsApp:</p><a className="btn wa" href={link} target="_blank" rel="noopener">{Brand.whatsapp}Open WhatsApp</a></div> : <button className="btn red">Prepare message <ArrowRight size={17} /></button>}</form>
    <aside className="card"><h2>Our contact details</h2><p><Phone size={18} /><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener">+27 72 259 2240</a> (WhatsApp and calls)</p><p><MapPin size={18} />Serving all four regions of Eswatini</p><p className="muted">An email address will be added when the site's own domain is registered.</p></aside></div></>;
};
const FAQ = [['Is it free?', 'Yes. Job seekers and students never pay to search, apply, build a CV or get alerts. Posting a vacancy is free too.'], ['Do I need an account?', 'Not to search, read guides or build a CV. You need one to apply on the site, save jobs and track applications.'], ['How are employers checked?', 'We look at registration documents and phone the organisation before its first vacancy goes live. A moderator also reads every vacancy.'], ['What does Submitted mean?', 'Your application reached the employer\'s list. It changes to In review only when the employer records that.'], ['What if a job sends me to another website?', 'You apply there. We cannot see that application, so you can mark it as applied yourself.'], ['Who can see my CV?', 'Only employers you apply to. Your profile is private unless you change it in Settings.'], ['Someone asked me to pay for a job. What do I do?', 'Do not pay. Use Report this vacancy on the job page and we will look at it.'], ['How do I post a vacancy?', 'Register as an employer, get verified, then use Post a vacancy. It goes live after a moderator approves it.']];
export const Help = () => <><PageHero title="Help" sub="Quick answers to common questions" Icon={CircleHelp} /><div className="wrap pad narrow faq">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}<p>Still stuck? <A to="/contact">Send us a message</A>.</p></div></>;
export const Legal = ({ kind }) => <><PageHero title={kind === 'privacy' ? 'Privacy Notice' : 'Terms of Use'} sub="Draft for legal review before launch" /><div className="wrap pad narrow prose">
  {(kind === 'privacy' ? [['What we collect', 'Your name, contact details, town, CV and applications, and only when you give them to us. We do not ask for your ID number, health, religion or bank details.'], ['Why', 'To show you jobs, send your applications to the employers you choose, and answer your messages.'], ['Who sees it', 'Employers you apply to, and a small number of staff who keep the site running. We do not sell personal information.'], ['How long we keep it', 'Applications are kept for 12 months after a vacancy closes. Inactive accounts are deleted after 24 months, with a warning first.'], ['Your rights', 'You can ask to see, correct or delete your information under the Data Protection Act, 2022, and complain to the Eswatini Data Protection Authority.'], ['CV builder', 'Your CV is saved only in your own browser. We do not receive it unless you apply with it.']] : [['Using the site', 'You must be 18 or older to create an account. Give true information and keep your sign-in details private.'], ['Vacancies', 'We check employers and adverts, but the employer is responsible for the job, the process and the decision.'], ['No fees for work', 'Nobody may charge you to apply for or get a job through this site.'], ['Employers', 'Post only real vacancies that you are authorised to fill. Do not discriminate unfairly. Use applicants\' information only for that vacancy.'], ['Sponsors and adverts', 'Paid content is always labelled.']]).map(([h, p]) => <section key={h}><h2>{h}</h2><p>{p}</p></section>)}</div></>;

export const Auth = ({ mode }) => {
  const [role, setRole] = useState('seeker'), [f, setF] = useState({ name: '', email: '', ok: false }), [err, setErr] = useState('');
  const enter = r => { setState(s => ({ user: { role: r, name: r === 'seeker' ? s.profile.name : r === 'employer' ? 'M-Tech Business Solutions' : 'Moderator' } })); go(homeFor(r)); };
  const reg = mode === 'register';
  const submit = e => { e.preventDefault(); if (!f.name.trim() || !/\S+@\S+\.\S+/.test(f.email)) return setErr('Enter your name and a valid email address'); if (!f.ok) return setErr('Please accept the terms to continue'); if (role === 'seeker') setState(s => ({ profile: { ...s.profile, name: f.name.trim(), email: f.email.trim() } })); enter(role); toast('Account created in this preview'); };
  return <div className="auth wrap"><section className="card"><h1>{reg ? 'Create your free account' : 'Welcome back'}</h1>
    {reg ? <form onSubmit={submit} noValidate><div className="seg" role="radiogroup" aria-label="Account type">{[['seeker', 'I want a job'], ['employer', 'I am hiring']].map(([r, t]) => <button type="button" key={r} role="radio" aria-checked={role === r} onClick={() => setRole(r)}>{t}</button>)}</div>
      <Field label={role === 'seeker' ? 'Full name' : 'Organisation name'} required><input autoComplete="name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></Field><Field label="Email address" required><input type="email" autoComplete="email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} /></Field>
      <label className="check"><input type="checkbox" checked={f.ok} onChange={e => setF({ ...f, ok: e.target.checked })} /><span>I am 18 or older and accept the <A to="/terms">terms</A> and <A to="/privacy">privacy notice</A>.</span></label>{err && <p className="err" role="alert">{err}</p>}<button className="btn blue wide">Create account</button><p className="muted">Passwords and email checks are added when the database is connected.</p><p>Already registered? <A to="/login">Log in</A></p></form>
      : <><p>Choose an account to look around. Real sign-in comes with the database.</p><div className="demo-ins"><button type="button" onClick={() => enter('seeker')}><Users size={26} /><span><b>Job seeker</b>Dashboard, applications, CV and alerts</span><ArrowRight /></button><button type="button" onClick={() => enter('employer')}><Building2 size={26} /><span><b>Employer</b>Post vacancies and manage applicants</span><ArrowRight /></button><button type="button" onClick={() => enter('admin')}><ShieldCheck size={26} /><span><b>M-Tech staff</b>Job totals, approvals and reports</span><ArrowRight /></button></div><p>New here? <A to="/register">Create a free account</A></p></>}</section></div>;
};
export const NotFound = ({ what = 'Page not found' }) => <div className="wrap pad nf"><h1>{what}</h1><p>It may have closed or moved. Try one of these instead.</p><div className="row-btns"><Btn to="/jobs">Find jobs</Btn><Btn to="/" kind="ghost">Go home</Btn></div></div>;
