// Data, routing and saved state shared by every page.
import React, { useSyncExternalStore } from 'react';

export const DATA = JSON.parse(document.getElementById('site-data').textContent);
export const PREVIEW = window.ES_MODE === 'preview'; // preview = static hosting, hash links
// Printing is blocked inside the Claude preview frame, but works on GitHub Pages and the .NET site.
export const CAN_PRINT = !PREVIEW || /(^localhost$|\.github\.io$)/.test(location.hostname);
export const IMG = window.ES_IMG || '/img/';
export const WHATSAPP = '27722592240';

/* ---------- dates ---------- */
const DAY = 864e5;
const today = new Date(); today.setHours(0, 0, 0, 0);
export const addDays = n => new Date(today.getTime() + n * DAY + 36e5 * 2);
export const fmt = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
export const isoDay = d => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
export const daysLeft = d => Math.round((new Date(isoDay(d) + 'T00:00') - today) / DAY);
export const ago = d => { const n = -daysLeft(d); return n <= 0 ? 'Today' : n === 1 ? 'Yesterday' : `${n} days ago`; };
export const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* ---------- router ---------- */
// Live site: /jobs/software-developer. Preview: #jobs--software-developer
const routeSubs = new Set();
const readRoute = () => PREVIEW ? '/' + location.hash.slice(1).replace(/^home$/, '').split('--').join('/') : location.pathname;
let route = readRoute();
const sync = () => { route = readRoute(); routeSubs.forEach(f => f()); window.scrollTo(0, 0); };
addEventListener(PREVIEW ? 'hashchange' : 'popstate', sync);
export const useRoute = () => useSyncExternalStore(f => (routeSubs.add(f), () => routeSubs.delete(f)), () => route);
export const href = p => PREVIEW ? '#' + (p.replace(/^\//, '').split('/').join('--') || 'home') : p;
export const go = p => { if (PREVIEW) { location.hash = href(p).slice(1); } else { history.pushState(null, '', p); sync(); } };
export const A = ({ to, onClick, ...p }) => <a href={href(to)} {...p} onClick={e => {
  onClick?.(e);
  if (e.defaultPrevented || PREVIEW || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  e.preventDefault(); go(to);
}} />;

/* ---------- saved state (this browser only until the database is connected) ---------- */
const KEY = 'emaswati-careers-v1';
const seed = () => ({
  user: null,
  saved: ['it-support-internship', 'graduate-trainee-finance', 'sales-representative'],
  applications: [
    { job: 'software-developer', status: 'Shortlisted', date: isoDay(addDays(-1)), route: 'internal', who: 'Thabo Dlamini', me: true, history: [['Submitted', isoDay(addDays(-1))], ['Shortlisted', isoDay(addDays(0))]] },
    { job: 'customer-service-officer', status: 'Submitted', date: isoDay(addDays(-1)), route: 'internal', who: 'Thabo Dlamini', me: true, history: [['Submitted', isoDay(addDays(-1))]] },
    { job: 'operations-assistant', status: 'In review', date: isoDay(addDays(-2)), route: 'internal', who: 'Thabo Dlamini', me: true, history: [['Submitted', isoDay(addDays(-2))], ['In review', isoDay(addDays(-1))]] },
    { job: 'software-developer', status: 'Submitted', date: isoDay(addDays(-1)), route: 'internal', who: 'Nomsa Simelane', history: [['Submitted', isoDay(addDays(-1))]] },
    { job: 'software-developer', status: 'In review', date: isoDay(addDays(-1)), route: 'internal', who: 'Sipho Mamba', history: [['Submitted', isoDay(addDays(-1))], ['In review', isoDay(addDays(0))]] },
    { job: 'it-support-internship', status: 'Submitted', date: isoDay(addDays(0)), route: 'internal', who: 'Lindiwe Nkambule', history: [['Submitted', isoDay(addDays(0))]] },
    { job: 'it-support-internship', status: 'Submitted', date: isoDay(addDays(0)), route: 'internal', who: 'Mfanzile Zwane', history: [['Submitted', isoDay(addDays(0))]] }
  ],
  alerts: [{ id: 1, words: 'developer', region: 'Hhohho', category: '', often: 'Daily', on: true }, { id: 2, words: '', region: '', category: 'IT and telecoms', often: 'Weekly', on: true }],
  posted: [{ slug: 'web-designer-sample', title: 'Web Designer', employer: 'm-tech-business-solutions', type: 'Fixed-term contract', category: 'IT and telecoms', town: 'Mbabane', region: 'Hhohho', posted: isoDay(addDays(0)), closes: isoDay(addDays(26)), salary: '', experience: '1 to 2 years', education: 'Diploma', summary: 'Design clear, fast websites for small businesses and hand them over ready to build.', duties: ['Design pages for phone and desktop', 'Prepare images and icons', 'Work with a developer until launch'], requirements: ['A portfolio of real or practice websites', 'Good with Figma or similar'], benefits: [], route: 'internal', status: 'Under review' }],
  overrides: {}, // moderation decisions on sample vacancies, by slug
  employersPending: [{ slug: 'pending-1', name: 'Mhlambanyatsi Timber Works', contact: 'G. Shongwe', region: 'Manzini', docs: 'Incorporation certificate, trading licence' }, { slug: 'pending-2', name: 'Big Bend Cane Transport', contact: 'P. Gama', region: 'Lubombo', docs: 'Trading licence' }],
  reports: [{ id: 1, job: 'security-officer', reason: 'Closing date looks wrong', date: isoDay(addDays(-1)), open: true }],
  audit: [[isoDay(addDays(-1)), 'Moderator', 'Approved vacancy: Registered Nurse'], [isoDay(addDays(-2)), 'Moderator', 'Verified employer: Mbuluzi Estates']],
  docs: [{ name: 'Thabo-Dlamini-CV.pdf', kind: 'CV', size: '148 KB' }, { name: 'Diploma-certificate.pdf', kind: 'Certificate', size: '312 KB' }],
  profile: { name: 'Thabo Dlamini', email: 'thabo@example.com', phone: '', town: 'Mbabane', region: 'Hhohho', headline: 'Junior web developer', visible: false },
  cv: null, draft: null, prefs: { email: true, whatsapp: false, marketing: false }
});
let state;
try { state = { ...seed(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { state = seed(); }
const subs = new Set();
export const getState = () => state;
export const setState = patch => {
  state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) };
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private browsing: keep in memory */ }
  subs.forEach(f => f());
};
export const resetState = () => { const u = state.user; state = seed(); setState({ user: u }); };
export const useStore = () => useSyncExternalStore(f => (subs.add(f), () => subs.delete(f)), getState);
export const log = (who, text) => setState(s => ({ audit: [[isoDay(new Date()), who, text], ...s.audit].slice(0, 60) }));

/* ---------- vacancies ---------- */
const base = DATA.jobs.map(j => ({ ...j, posted: isoDay(addDays(-j.postedAgo)), closes: isoDay(addDays(j.closesIn)), status: 'Published' }));
export const allJobs = s => [...s.posted, ...base].map(j => s.overrides[j.slug] ? { ...j, status: s.overrides[j.slug] } : j)
  .map(j => j.status === 'Published' && daysLeft(j.closes) < 0 ? { ...j, status: 'Expired' } : j);
export const liveJobs = s => allJobs(s).filter(j => j.status === 'Published');
export const findJob = (s, slug) => allJobs(s).find(j => j.slug === slug);
export const employer = slug => DATA.employers.find(e => e.slug === slug) || { name: slug, initials: '?', colour: '#4A5568', slug };
export const setJobStatus = (slug, status, note) => {
  setState(s => ({ overrides: { ...s.overrides, [slug]: status } }));
  log('Moderator', `${status}: ${findJob(state, slug)?.title}${note ? ' (' + note + ')' : ''}`);
};

/* ---------- small messages ---------- */
let toastSet = () => {};
export const bindToast = f => { toastSet = f; };
export const toast = m => toastSet({ m, t: Date.now() });
