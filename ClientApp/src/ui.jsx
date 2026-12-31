import React, { useEffect, useRef, useState, useId } from 'react';
import { Search, FileText, Bell, Building2, BookOpen, MapPin, Clock, CalendarDays, CheckCircle2, X, Menu, ChevronDown, CircleHelp, UserRound, UserPlus, House, ArrowRight, ShieldCheck, Mic, Compass, Shuffle, TrendingUp, GraduationCap, School, Heart, LogOut, Phone } from 'lucide-react';
import { A, IMG, WHATSAPP, employer, fmt, daysLeft, useStore, setState, useRoute, bindToast, toast, go, DATA } from './lib.jsx';

export const GUIDE_ICON = { file: FileText, mic: Mic, compass: Compass, shuffle: Shuffle, trend: TrendingUp, cap: GraduationCap, search: Search, shield: ShieldCheck, school: School };

const Svg = ({ d }) => <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d={d} /></svg>;
export const Brand = {
  facebook: <Svg d="M13.5 22v-8h2.7l.5-3.3h-3.2V8.6c0-1 .4-1.7 1.8-1.7h1.5V4a18 18 0 0 0-2.4-.2c-2.6 0-4.2 1.5-4.2 4.3v2.6H7.4V14h2.8v8z" />,
  whatsapp: <Svg d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.200-1.200l-.3-.2-3 .8.8-3-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.600-6.100c-.3-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.3-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.900c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3c-.2.3-.9.900-.9 2.200s.9 2.500 1.100 2.700 1.900 2.900 4.500 4c1.700.7 2.300.8 3.100.6.5 0 1.500-.6 1.700-1.200s.2-1.100.2-1.200-.3-.2-.5-.3z" />,
  linkedin: <Svg d="M6.900 8.800H3.600V20h3.300zM5.300 3.500a1.900 1.900 0 1 0 0 3.800 1.900 1.900 0 0 0 0-3.800zM20.500 13.600c0-3.300-1.800-4.900-4.100-4.900-1.900 0-2.700 1-3.200 1.800V8.800H9.900V20h3.300v-6.200c0-1.600.7-2.500 2-2.500 1.200 0 2 .8 2 2.500V20h3.300z" />,
  youtube: <Svg d="M22 8.200a2.800 2.800 0 0 0-2-2C18.200 5.700 12 5.700 12 5.700s-6.200 0-8 .5a2.800 2.800 0 0 0-2 2A29 29 0 0 0 1.700 12 29 29 0 0 0 2 15.800a2.800 2.800 0 0 0 2 2c1.800.5 8 .5 8 .5s6.200 0 8-.5a2.800 2.800 0 0 0 2-2 29 29 0 0 0 .3-3.800 29 29 0 0 0-.3-3.800zM10 15.200V8.800l5.300 3.200z" />
};

export const Btn = ({ to, kind = 'blue', small, className = '', ...p }) => {
  const c = `btn ${kind} ${small ? 'small' : ''} ${className}`;
  return to ? <A to={to} className={c} {...p} /> : <button type="button" className={c} {...p} />;
};
export const Field = ({ label, hint, required, error, children }) => {
  const id = useId();
  return <div className={'field' + (error ? ' bad' : '')}>
    <label htmlFor={id}>{label}{required && <span className="req" aria-hidden="true"> *</span>}</label>
    {React.cloneElement(children, { id, 'aria-invalid': !!error || undefined, 'aria-describedby': error || hint ? id + 'h' : undefined, required })}
    {(error || hint) && <small id={id + 'h'}>{error || hint}</small>}
  </div>;
};
export const Select = ({ options, any, ...p }) => <select {...p}>{any !== undefined && <option value="">{any}</option>}{options.map(o => <option key={o}>{o}</option>)}</select>;
export const EmpLogo = ({ slug, size = 44 }) => { const e = employer(slug); return <span className="emp-logo" style={{ width: size, height: size, background: e.colour, fontSize: size * .36 }} aria-hidden="true">{e.initials}</span>; };
export const TypeTag = ({ children }) => <span className="tag">{children}</span>;
const STATUS = { Shortlisted: 'green', Submitted: 'blue', 'In review': 'amber', 'Under review': 'amber', Interview: 'green', Offer: 'green', Unsuccessful: 'grey', Withdrawn: 'grey', Published: 'green', Paused: 'grey', Rejected: 'red', Closed: 'grey', Expired: 'grey', 'Changes requested': 'red', Applied: 'blue' };
export const Status = ({ children }) => <span className={'status ' + (STATUS[children] || 'grey')}>{children}</span>;
export const Empty = ({ title, children, action }) => <div className="empty"><h3>{title}</h3><p>{children}</p>{action}</div>;
export const SampleNote = ({ children }) => <p className="sample">{children || 'Preview: the vacancies and employers shown are samples, not real jobs.'}</p>;

export const SaveBtn = ({ slug, text }) => {
  const s = useStore(), on = s.saved.includes(slug);
  return <button type="button" className={(text ? 'btn ghost' : 'heart') + (on ? ' on' : '')} aria-pressed={on} aria-label={text ? undefined : on ? 'Remove from saved jobs' : 'Save job'}
    onClick={() => { setState({ saved: on ? s.saved.filter(x => x !== slug) : [...s.saved, slug] }); toast(on ? 'Removed from saved jobs' : 'Saved. Find it under Saved jobs.'); }}>
    <Heart size={18} fill={on ? 'currentColor' : 'none'} />{text && (on ? 'Saved' : 'Save job')}</button>;
};
export const Closes = ({ d }) => { const n = daysLeft(d); return <span className={'closes' + (n <= 7 ? ' soon' : '')}><CalendarDays size={15} />{n < 0 ? 'Closed ' + fmt(d) : n === 0 ? 'Closes today' : <>Closes {fmt(d)}</>}</span>; };

export const JobCard = ({ j }) => <article className="job-card">
  <EmpLogo slug={j.employer} size={52} />
  <div className="jc-main">
    <h3><A to={'/jobs/' + j.slug}>{j.title}</A></h3>
    <p className="jc-emp">{employer(j.employer).name}</p>
    <p className="jc-meta"><span><MapPin size={15} />{j.town}, {j.region}</span><span><Clock size={15} />{j.type}</span><Closes d={j.closes} /></p>
    <p className="jc-sum">{j.summary}</p>
  </div>
  <div className="jc-side"><SaveBtn slug={j.slug} /><Btn to={'/jobs/' + j.slug} small>View details <ArrowRight size={16} /></Btn></div>
</article>;

export const PageHero = ({ title, sub, Icon, children }) => <header className="page-hero"><div className="wrap"><div><h1>{title}</h1>{sub && <p>{sub}</p>}{children}</div>{Icon && <Icon className="ph-icon" size={110} strokeWidth={1.4} aria-hidden="true" />}</div>
  <svg className="ph-ribbon" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><path d="M150 200C260 170 340 90 400 0V48C350 124 290 180 220 200z" fill="#D71920" /><path d="M220 200C290 180 350 124 400 48V76C360 140 310 184 256 200z" fill="#F7C600" /><path d="M256 200C310 184 360 140 400 76V110C372 152 336 186 300 200z" fill="#1B6FE0" /></svg></header>;

export const Dialog = ({ title, onClose, children }) => {
  const r = useRef();
  useEffect(() => { const d = r.current; d.showModal(); return () => d.close(); }, []);
  return <dialog ref={r} onCancel={e => { e.preventDefault(); onClose(); }} onClick={e => e.target === r.current && onClose()} aria-label={title}>
    <div className="dlg"><header><h2>{title}</h2><button type="button" className="x" onClick={onClose} aria-label="Close"><X /></button></header>{children}</div></dialog>;
};
export const Toast = () => { const [t, set] = useState(null); useEffect(() => bindToast(set), []); useEffect(() => { if (!t) return; const i = setTimeout(() => set(null), 3600); return () => clearTimeout(i); }, [t]); return <div className="toast" role="status">{t && <span><CheckCircle2 size={18} />{t.m}</span>}</div>; };

const NAV = [
  ['Home', '/'],
  ['Find Jobs', '/jobs', [['All vacancies', '/jobs'], ['Internships', '/jobs/type/internship'], ['Graduate programmes', '/jobs/type/graduate-programme'], ['Apprenticeships', '/jobs/type/apprenticeship']]],
  ['Companies', '/companies'],
  ['Career Centre', '/career-centre', [['All guides', '/career-centre'], ['Switch careers', '/career-switch'], ['CV builder', '/cv-builder'], ['Scholarships', '/career-centre/scholarships'], ['Where to study', '/career-centre/where-to-study']]],
  ['Employer Services', '/employer', [['Post a vacancy', '/employer/post'], ['Employer dashboard', '/employer'], ['How checking works', '/help']]],
  ['About Us', '/about', [['Our mission', '/about'], ['Contact us', '/contact'], ['Help', '/help']]]
];
export const homeFor = r => r === 'employer' ? '/employer' : r === 'admin' ? '/admin' : '/dashboard';

export const Header = () => {
  const s = useStore(), route = useRoute(), [open, setOpen] = useState(false), [sub, setSub] = useState(null);
  useEffect(() => { setOpen(false); setSub(null); }, [route]);
  useEffect(() => { const k = e => { if (e.key === 'Escape') { setOpen(false); setSub(null); } }; const c = e => { if (!e.target.closest('.nav')) setSub(null); }; addEventListener('keydown', k); addEventListener('click', c); return () => { removeEventListener('keydown', k); removeEventListener('click', c); }; }, []);
  const active = p => p === '/' ? route === '/' : route === p || route.startsWith(p + '/');
  return <>
    <a className="skip" href="#main" onClick={e => { e.preventDefault(); document.getElementById('main').focus(); }}>Skip to content</a>
    <div className="topbar"><div className="wrap">
      <span className="loc"><MapPin size={15} />Eswatini</span><i className="tagline">Your Gateway to Opportunity</i>
      <span className="tb-links"><A to="/help" className="hide-s"><CircleHelp size={16} />Help</A><A to="/contact" className="hide-s">Contact Us</A>
        {s.user ? <><A to={homeFor(s.user.role)}><UserRound size={16} />My account</A><button type="button" onClick={() => { setState({ user: null }); go('/'); toast('Signed out'); }}><LogOut size={16} />Sign out</button></>
          : <><A to="/login"><UserRound size={16} />Login</A><A to="/register" className="btn yellow small"><UserPlus size={16} />Register</A></>}</span>
    </div></div>
    <div className="mainbar"><div className="wrap">
      <A to="/" className="logo" aria-label="EmaSwati Careers home"><img src={IMG + 'mark.webp'} width="360" height="278" alt="" /><img src={IMG + 'wordmark.webp'} width="560" height="189" alt="EmaSwati Careers. Connecting Talent to Opportunity" /></A>
      <button type="button" className="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}<span>Menu</span></button>
      <nav id="nav" className={'nav' + (open ? ' open' : '')} aria-label="Main">
        {NAV.map(([t, p, kids], i) => <div key={t} className={'ni' + (sub === i ? ' show' : '')}>
          {kids ? <button type="button" aria-expanded={sub === i} className={active(p) ? 'cur' : ''} onClick={() => setSub(sub === i ? null : i)}>{t}<ChevronDown size={16} /></button>
            : <A to={p} className={active(p) ? 'cur' : ''} aria-current={active(p) ? 'page' : undefined}>{p === '/' && <House size={17} />}{t}</A>}
          {kids && <div className="drop">{kids.map(([a, b]) => <A key={a} to={b}>{a}</A>)}</div>}
        </div>)}
      </nav>
    </div></div>
  </>;
};

export const Social = () => <span className="social">
  {['facebook', 'linkedin', 'youtube'].map(k => <button key={k} type="button" className={k} aria-label={k[0].toUpperCase() + k.slice(1)} onClick={() => toast('This page will be linked once it is created')}>{Brand[k]}</button>)}
  <a className="whatsapp" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener" aria-label="WhatsApp">{Brand.whatsapp}</a></span>;

export const Footer = ({ install }) => <footer className="footer">
  <div className="wrap">
    <A to="/" className="logo"><img src={IMG + 'mark-light.webp'} width="360" height="282" alt="" loading="lazy" /><img src={IMG + 'wordmark-light.webp'} width="560" height="189" alt="EmaSwati Careers" loading="lazy" /></A>
    <div><h2>Quick links</h2><p className="ql">{[['Home', '/'], ['Find Jobs', '/jobs'], ['Companies', '/companies'], ['Career Centre', '/career-centre'], ['Switch careers', '/career-switch'], ['CV builder', '/cv-builder'], ['About Us', '/about'], ['Help', '/help'], ['Privacy', '/privacy'], ['Terms', '/terms']].map(([t, p]) => <A key={p} to={p}>{t}</A>)}</p></div>
    <div><h2>Stay connected</h2><Social /></div>
    <div><h2>Contact us</h2><p><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener"><Phone size={15} />WhatsApp +27 72 259 2240</a></p><p><A to="/contact">Send us a message</A></p>{install}</div>
    <div className="unity"><i>Together, we build a stronger Eswatini</i><img src={IMG + 'flag.webp'} width="252" height="204" alt="Flag of Eswatini" loading="lazy" /></div>
  </div>
  <div className="wrap legal"><span>Operated by M-Tech Business Solutions</span><A to="/admin">Staff</A></div>
  <div className="stripes" aria-hidden="true"><i /><i /><i /></div>
</footer>;
export { DATA };
