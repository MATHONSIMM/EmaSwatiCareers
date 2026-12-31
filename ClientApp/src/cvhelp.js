// Writing help for the CV builder. Runs in the browser: nothing is sent anywhere and nothing is invented.
// Summaries use only what the person typed. Skills and points are suggestions they choose; ___ marks a number they must fill in.
const G = [
  ['account|bookkeep|financ|audit|payroll|credit|debt|bank|teller', ['Bank and supplier reconciliations', 'Creditors and debtors', 'Payroll processing', 'Budget and expense reports', 'Microsoft Excel: formulas and pivot tables', 'Sage or Pastel accounting software', 'Month-end reporting', 'Accuracy with figures'],
    ['Processed about ___ invoices a month', 'Reconciled ___ accounts and followed up differences within ___ days', 'Prepared month-end reports for ___ departments', 'Reduced overdue accounts from ___ to ___']],
  ['develop|software|programm|data|analyst|\\bit\\b|computer|network|technician|support|web', ['Troubleshooting hardware and software', 'Microsoft Windows and Office support', 'SQL and databases', 'Python or C# programming', 'Data analysis and reporting', 'Network setup and maintenance', 'Technical documentation', 'Explaining technical issues simply'],
    ['Resolved about ___ support requests a week', 'Built a ___ that saved ___ hours a month', 'Automated a manual report, cutting the time from ___ to ___', 'Set up and supported ___ computers and users']],
  ['teach|tutor|lectur|educat|trainer', ['Lesson planning', 'Classroom management', 'Marking and progress reports', 'Supporting learners who are behind', 'Communication with parents', 'EGCSE exam preparation', 'Extra-curricular activities'],
    ['Taught ___ to classes of about ___ learners', 'Raised the pass rate from ___% to ___%', 'Ran weekly extra lessons for ___ learners', 'Prepared learners for final examinations']],
  ['nurs|clinic|health|\\bcare|pharm|medical', ['Patient care', 'Accurate patient records', 'Infection control', 'Vital signs monitoring', 'First aid', 'Confidentiality', 'Working under pressure'],
    ['Cared for about ___ patients a day', 'Kept complete and accurate patient records', 'Supported ___ clinic sessions a week', 'Trained ___ new staff members on ___']],
  ['driv|logist|transport|warehouse|store|stock|fleet|procure', ['Valid driving licence', 'Stock control', 'Delivery planning', 'Vehicle checks', 'Forklift operation', 'Receiving and dispatch', 'Supplier communication', 'Health and safety'],
    ['Delivered to about ___ customers a day', 'Controlled stock worth about E___', 'Reduced stock losses from ___ to ___', 'Drove for ___ years without an accident']],
  ['sale|shop|retail|cashier|market|merchand', ['Customer service', 'Cash handling and balancing', 'Product knowledge', 'Merchandising', 'Meeting sales targets', 'Handling complaints calmly', 'Point of sale systems'],
    ['Served about ___ customers a day', 'Balanced a till of about E___ each day', 'Reached ___% of my monthly sales target', 'Trained ___ new team members']],
  ['admin|secretar|recept|clerk|office|assistant|human res|\\bhr\\b', ['Microsoft Word, Excel and Outlook', 'Filing and record keeping', 'Diary and meeting arrangements', 'Telephone and email etiquette', 'Taking minutes', 'Customer service', 'Confidentiality', 'Organising and prioritising work'],
    ['Managed calls and emails for a team of ___', 'Arranged about ___ meetings a month', 'Organised records so files could be found in ___ minutes', 'Prepared weekly reports for ___']],
  ['hotel|lodge|chef|cook|waiter|waitress|hospitality|tour|housekeep|restaurant', ['Guest relations', 'Reservations and bookings', 'Food safety and hygiene', 'Table service', 'Housekeeping standards', 'Handling payments', 'Working shifts and weekends'],
    ['Checked in about ___ guests a day', 'Served up to ___ tables a shift', 'Prepared about ___ meals a day', 'Kept a guest rating of ___']],
  ['electric|plumb|weld|build|construct|mechanic|artisan|carpent|engineer|maint', ['Reading technical drawings', 'Installation and repairs', 'Fault finding', 'Use of hand and power tools', 'Planned maintenance', 'Health and safety on site', 'Quoting and measuring'],
    ['Completed about ___ jobs a month', 'Maintained ___ machines and reduced breakdowns', 'Worked on ___ projects from start to finish', 'Supervised a team of ___']],
  ['secur|guard|clean', ['Access control', 'Patrols and inspections', 'Incident reporting', 'Emergency procedures', 'Reliability and punctuality', 'Hygiene and cleaning standards', 'Use of cleaning equipment'],
    ['Controlled access for about ___ people a day', 'Patrolled a site of ___ buildings', 'Wrote clear incident reports', 'Kept ___ rooms clean to standard each day']],
  ['farm|agric|estate|garden|forest', ['Crop care and harvesting', 'Irrigation', 'Livestock care', 'Tractor and machinery operation', 'Safe use of chemicals', 'Farm record keeping', 'Leading seasonal teams'],
    ['Looked after ___ hectares of ___', 'Led a team of ___ seasonal workers', 'Increased the harvest from ___ to ___', 'Maintained irrigation for ___ fields']],
  ['manag|supervis|lead|coordinat|project|programme|ngo|community|social', ['Team leadership', 'Planning and organising', 'Budget management', 'Report writing', 'Problem solving', 'Stakeholder communication', 'Monitoring results'],
    ['Led a team of ___', 'Managed a budget of E___', 'Delivered ___ projects on time', 'Reached ___ people through ___']]
];
const GENERAL = [['Communication in English and siSwati', 'Teamwork', 'Time management', 'Computer literacy', 'Problem solving', 'Willingness to learn', 'Customer service'], ['Helped a team of ___ to ___', 'Completed ___ on time every week', 'Improved ___ by ___', 'Trusted to ___ without supervision']];
// Look for guarding and cleaning first, so a hospital cleaner is not treated as a nurse.
G.unshift(...G.splice(G.findIndex(g => g[0].startsWith('secur')), 1));
const group = text => G.find(g => new RegExp(g[0], 'i').test(text || '')) || ['', ...GENERAL];

export const skillIdeas = c => {
  const text = [c.headline, ...c.work.map(w => w.t), ...c.edu.map(e => e.q)];
  const hit = text.find(t => t && group(t)[0]);
  return [...new Set([...group(hit)[1], ...GENERAL[0].slice(0, 4)])];
};
export const pointIdeas = title => group(title)[2];

const SOFT = new Set([...G.flatMap(g => g[1]), ...GENERAL[0]].filter(x => !/^(Microsoft|Sage|SQL|Python|EGCSE)/.test(x)));
const inline = x => SOFT.has(x) ? x[0].toLowerCase() + x.slice(1) : x;
const clean = s => (s || '').trim().replace(/[.\s]+$/, '');
const an = w => (/^(a|e|i|o|hon|hour|mba\b|m(com|sc|phil|ed|ba|tech)\b|mscfe\b|nqf\b|hr\b|ngo\b)/i.test(w) && !/^(uni|eu|one)/i.test(w) || /^u(?!ni|se|k)/i.test(w) ? 'an ' : 'a ') + w;
const now = d => /present|now|current|today/i.test(d || '');
const join = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
const VERB = /^(\w+ed|process|reconcile|manage|prepare|lead|led|build|built|run|ran|serve|teach|taught|train|drive|drove|cut|keep|kept|sell|sold|win|won|grow|grew|write|wrote|make|made|develop|own|maintain|design|deliver|handle|support|coordinate|organise|supervise|control|answer|clean|cook|care|help|introduce|improve|reduce|increase|oversee|oversaw|set)\b/i;
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

/** Whole years of work, from the years written in the Dates boxes. Overlapping jobs are counted once. Returns 0 when unsure. */
export const yearsWorked = work => {
  const MON = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(' '), t = new Date(), cur = t.getFullYear() * 12 + t.getMonth();
  const spans = work.filter(w => w.t).map(w => {
    const m = [...(w.d || '').matchAll(/(?:\b([a-z]{3})[a-z]*\.?\s+)?((?:19|20)\d\d)/gi)].map(x => +x[2] * 12 + Math.max(0, MON.indexOf((x[1] || '').toLowerCase())));
    return m.length && (m.length > 1 || now(w.d)) ? [m[0], now(w.d) ? cur : m[1]] : null;
  }).filter(x => x && x[1] >= x[0] && x[1] <= cur).sort((a, b) => a[0] - b[0]);
  let total = 0, end = -1;
  for (const [a, b] of spans) { total += Math.max(0, b - Math.max(a, end)); end = Math.max(end, b); }
  return Math.floor(total / 12);
};

/** Returns a summary, or '' when there is not enough to work with. `v` picks the wording. */
export const writeSummary = (c, v = 0) => {
  const jobs = c.work.filter(w => w.t.trim()), job = jobs[0], role = clean(c.headline) || clean(job?.t), y = yearsWorked(jobs);
  const e = c.edu.find(x => x.q.trim()), skills = (c.skills.includes('\n') ? c.skills.split('\n') : c.skills.split(',')).map(x => clean(x.split(/:| — | - /)[0])).filter(Boolean).slice(0, 3).map(inline);
  if (!role && !e) return '';
  const out = [], at = job?.c.trim() && now(job.d) ? ' at ' + clean(job.c) : '', exp = y > 0 ? `${WORDS[y] || y} ${y === 1 ? 'year' : 'years'} of ${jobs.length > 1 ? 'work ' : ''}experience` : '';
  const q = e && clean(e.q), from = e?.i.trim() ? ' from ' + clean(e.i) : '', studying = e && now(e.y);
  if (job) {
    // The headline may be the job someone wants, so state only the job they really have or had.
    const held = clean(job.t), last = job.c.trim() ? ' at ' + clean(job.c) : '';
    if (now(job.d)) out.push([`I am ${an(held)}${at}${exp ? ' with ' + exp : ''}.`, exp ? `I am ${an(held)} who brings ${exp}${at ? ', currently' + at : ''}.` : `I work as ${an(held)}${at}.`, `${held}${exp ? ' with ' + exp : ''}${at ? ', currently' + at : ''}.`][v % 3]);
    else out.push(exp ? [`I have ${exp}, most recently as ${an(held)}${last}.`, `I bring ${exp} and last worked as ${an(held)}${last}.`, `My background includes ${exp}, most recently as ${an(held)}${last}.`][v % 3] : `I have worked as ${an(held)}${last}.`);
  }
  else if (e) out.push(studying ? `I am studying towards ${an(q)}${e.i.trim() ? ' at ' + clean(e.i) : ''}.` : [`I hold ${an(q)}${from} and I am ready to start my career${role ? ' as ' + an(role) : ''}.`, `I recently completed my studies and hold ${an(q)}${from}.`, `${role ? 'Aspiring ' + role + ' with ' : 'Motivated candidate with '}${an(q)}${from}.`][v % 3]);
  else out.push(`I am looking to build my career as ${an(role)}.`);
  if (skills.length) out.push([`My main ${skills.length > 1 ? 'strengths are' : 'strength is'} ${join(skills)}.`, `I am skilled in ${join(skills)}.`, `${skills.length > 1 ? 'Key strengths include' : 'A key strength is'} ${join(skills)}.`][v % 3]);
  const pts = [...jobs, ...c.lead].flatMap(w => (w.r || '').split('\n')).map(clean).filter(p => VERB.test(p) && !p.includes('___') && p.length < 170), best = [...pts.filter(p => /\d/.test(p)), ...pts.filter(p => !/\d/.test(p))];
  if (best.length) { const p = best[Math.floor(v / 3) % best.length]; out.push(`I ${p[0].toLowerCase()}${p.slice(1)}.`); }
  if (job && e) out.push(studying ? `I am also studying towards ${an(q)}${e.i.trim() ? ' at ' + clean(e.i) : ''}.` : `I hold ${an(q)}${from}.`);
  const goal = clean(c.goal); if (goal) out.push([`I am now looking for ${goal}.`, `My next step is ${goal}.`, `I am looking for ${goal}.`][v % 3]);
  return out.join(' ');
};
