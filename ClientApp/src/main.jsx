import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './site.css';
import { useRoute, DATA, findJob, getState } from './lib.jsx';
import { Header, Footer, Toast } from './ui.jsx';
import * as P from './public.jsx';
import { CvBuilder } from './cv.jsx';
import { Portal } from './portal.jsx';
import { InstallLink } from './install.jsx';

const page = r => {
  const [a, b, c] = r.split('/').filter(Boolean);
  switch (a) {
    case undefined: return [<P.Home />, 'EmaSwati Careers: jobs, internships and career advice in Eswatini'];
    case 'jobs': return !b ? [<P.Jobs key="all" />, 'Find jobs in Eswatini'] : b === 'type' ? [<P.Jobs key={c} type={c} />, 'Find jobs in Eswatini'] : [<P.Job slug={b} key={b} />, findJob(getState(), b)?.title || 'Vacancy'];
    case 'companies': return b ? [<P.Company slug={b} />, DATA.employers.find(e => e.slug === b)?.name || 'Company'] : [<P.Companies />, 'Companies hiring in Eswatini'];
    case 'career-centre': return b ? [<P.Article slug={b} />, DATA.articles.find(x => x.slug === b)?.title || 'Guide'] : [<P.Centre />, 'Career guides'];
    case 'career-switch': return [<P.Switch />, 'Switch careers'];
    case 'cv-builder': return [<CvBuilder />, 'Free CV builder'];
    case 'about': return [<P.About />, 'About us'];
    case 'contact': return [<P.Contact />, 'Contact us'];
    case 'help': return [<P.Help />, 'Help'];
    case 'privacy': case 'terms': return [<P.Legal kind={a} />, a === 'privacy' ? 'Privacy notice' : 'Terms of use'];
    case 'login': case 'register': return [<P.Auth mode={a} key={a} />, a === 'login' ? 'Log in' : 'Register'];
    case 'dashboard': case 'employer': case 'admin': return [<Portal area={a} tab={b} />, { dashboard: 'My dashboard', employer: 'Employer portal', admin: 'Admin centre' }[a]];
    default: return [<P.NotFound />, 'Page not found'];
  }
};
const App = () => {
  const r = useRoute(), [el, title] = page(r);
  useEffect(() => { document.title = title.includes('EmaSwati') ? title : title + ' | EmaSwati Careers'; }, [title]);
  return <><Header /><main id="main" tabIndex="-1">{el}</main><Footer install={<InstallLink />} /><Toast /></>;
};
createRoot(document.getElementById('root')).render(<App />);
