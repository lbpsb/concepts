/* Core: helpers, language, state, sample data */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
let LANG = 'en';
function tr(s, v) { let o = (LANG === 'fr' && FR[s]) || s; if (v) for (const k in v) o = o.split('{' + k + '}').join(v[k]); return o; }
const RK = ['U', 'B', 'P', 'D'];
const RLAB = { U: 'Unsatisfactory', B: 'Basic', P: 'Proficient', D: 'Distinguished' };
const rl = k => k ? tr(RLAB[k]) : '';
const REGION = { 'Demo School A': 'East', 'Demo School B': 'West', 'Demo School C': 'West', 'Demo Adult Centre D': 'East', 'Demo Vocational Centre E': 'West' };
const REGIONS = ['East', 'West'];
const SCHOOLS = ['Demo School A', 'Demo School B', 'Demo School C', 'Demo Adult Centre D', 'Demo Vocational Centre E'];
const SECTORS = ['Elementary', 'High school', 'Adult education', 'Vocational training'];
const SECTOR = { 'Demo School A': 'Elementary', 'Demo School B': 'High school', 'Demo School C': 'Elementary', 'Demo Adult Centre D': 'Adult education', 'Demo Vocational Centre E': 'Vocational training' };
const JOBCATS0 = [
  { code: '3413', label: 'Elementary teacher (sample)', sector: 'Elementary' }, { code: '3417', label: 'Preschool teacher (sample)', sector: 'Elementary' },
  { code: '3414', label: 'Secondary teacher (sample)', sector: 'High school' },
  { code: '3421', label: 'Adult education teacher (sample)', sector: 'Adult education' },
  { code: '3431', label: 'Vocational training teacher (sample)', sector: 'Vocational training' }
];
const JC_DEFAULT = { 'Elementary': '3413', 'High school': '3414', 'Adult education': '3421', 'Vocational training': '3431' };
const PRIN = { 'Demo School A': 'Principal Dupont (demo)', 'Demo School B': 'Principal Okafor (demo)', 'Demo School C': 'Principal Lemieux (demo)' };
const VPS = { 'Demo School A': ['VP Chen (demo)', 'VP Roy (demo)'], 'Demo School B': ['VP Singh (demo)'], 'Demo School C': ['VP Martel (demo)'] };
const ADHR = 'Assistant Director, HR (Teachers) (demo)';
const comp = n => COMP[n - 1];
const ctext = (n, k) => comp(n)[LANG][k];
const ctitle = n => comp(n).title[LANG];
const fmtD = s => s || '';
const NOW = () => '10:24';

function sampleRatings(kind) {
  const r = {};
  for (let n = 1; n <= 13; n++) r[n] = kind === 'D' ? (n % 3 === 0 ? 'D' : 'P') : 'P';
  return r;
}
function mkCase(o) {
  return Object.assign({
    step: 1, stage: 'draft', kind: 'regular', days: 200, leaveDays: 0, vp: '', secondSchool: null, overridden: false,
    m1: { date: '', ratings: {}, comments: {}, wants: {}, general: '' }, m2: { ratings: {}, comments: {}, wants: {}, general: '', evidence: '' },
    m1b: { date: '', ratings: {}, comments: {}, wants: {}, general: '' }, m2b: { ratings: {}, comments: {}, wants: {}, general: '', evidence: '' }, extra: false,
    d3: { date: '', refl: '', reflNone: false, actions: '', ack: false, decision: '', mods: '', final: '', noc: false },
    d4: { date: '', synth: '', refl: '', reflNone: false, actions: '', ack: false, decision: '', mods: '', final: '', noc: false },
    d1: { date: '', refl: '', reflNone: false, actions: '', ack: false, decision: '', mods: '', final: '', noc: false },
    d2: { date: '', synth: '', refl: '', reflNone: false, actions: '', ack: false, decision: '', mods: '', final: '', noc: false },
    r1done: false, waived: false, reduced: false,
    checks: { long: false, feedback: false, questions: false }, attach: [],
    shared: null, deadline: null, paused: false,
    resp: { comments: '', actions: '', pd: '', pdPlan: '', confirmed: false, at: null, deemed: false },
    pconfirmed: false, lockedAt: null, flag: null, nextLong: {}, lf: {}, flagged: [], prev: null,
    hrMeeting: { summary: '', exp: '' }, support: { offered: '', by: '', delivered: '', notes: '' }, plan: { pd: '', funds: '', flex: '', status: 'draft', submittedAt: '', review: '', measures: '', pdDecision: '', pdNote: '', confirmedAt: '' }, notes: [], tplan: { plan: '', pd: '', flex: '' }, lfCycles: 0, pastReq: '', onPriorityList: false, reminded: false, remedial: 'none', cycle: 'Year 1', reopened: 0, priorDays: 0, prior: [], reply: { text: '', at: '' }, absence: { decision: '', at: '' }, ext120: false
  }, o);
}
function lockedStub(o, ratings) {
  const c = mkCase(Object.assign({ stage: 'locked', step: 7, r1done: true, pconfirmed: true, lockedAt: '2026-06-10', shared: '2026-06-02', deadline: '2026-06-09' }, o));
  c.m1.ratings = Object.assign({}, ratings); c.m2.ratings = Object.assign({}, ratings); c.resp.confirmed = true;
  return c;
}
function initialState() {
  const cases = {};
  const add = c => { cases[c.id] = c; };
  add(mkCase({ id: 'c1', name: 'Theo Marchetti', school: 'Demo School A', contract: 'E2', start: '2026-08-26', end: '2027-06-18', cycle: 'Year 1', note: 'Visit and conversation pathway. Start here to walk the whole workflow.' }));
  const pv = (year, date, base, summary, over) => ({ year, date, ratings: Object.assign(sampleRatings(base), over || {}), summary });
  add(mkCase({ id: 'c2', name: 'Samir Haddad', school: 'Demo School A', contract: 'E3', start: '2026-09-14', end: '2027-01-29', days: 90, cycle: 'Contract', note: 'Contract of 90 school days: one round (M1 visit and M2 conversation), no repeat. One Unsatisfactory or three or more Basic means the evaluation is failed.' }));
  add(mkCase({ id: 'c3', name: 'Léa Gagnon', school: 'Demo School A', contract: 'E4', start: '2026-10-19', end: '2026-10-30', days: 9, cycle: 'Contract', note: 'Contract under 40 school days: notice, then cancelled.' }));
  const c4 = mkCase({ id: 'c4', name: 'Noah Bergeron', school: 'Demo School A', contract: 'E1', start: '2026-08-26', end: '2027-06-18', kind: 'long', cycle: 'In-depth evaluation', remedial: 'In-depth evaluation active', lfCycles: 1, flagged: [3, 5, 6, 11],
    note: 'In-depth evaluation: flagged areas only, a visit set and a conversation set. The open in-depth evaluation takes precedence: no regular evaluation this year.' });
  c4.prev = { year: '2025-2026', date: '2026-05-12', ratings: { 1: 'P', 2: 'P', 3: 'B', 4: 'P', 5: 'U', 6: 'B', 7: 'P', 8: 'P', 9: 'P', 10: 'P', 11: 'B', 12: 'P', 13: 'P' }, summary: 'Sample summary: strengths in classroom climate and collaboration; areas of concern in planning, evaluation of learning, class management and professional development.' };
  c4.deferred = true;
  c4.nextLong = { 3: [0, 2], 5: [0, 1, 3], 6: [1], 11: [0] };
  add(c4);
  add(mkCase({ id: 'c5', name: 'Priya Nair', school: 'Demo School B', secondSchool: 'Demo School A', contract: 'E2', start: '2026-08-26', end: '2027-06-18', cycle: 'Year 1', note: 'Teacher in two schools: PAIE assignment decides the evaluating school.' }));
  add(lockedStub({ id: 'c6', name: 'Jordan Pelletier', school: 'Demo School B', contract: 'E1', start: '2026-08-26', end: '2027-06-18', cycle: 'Year 1' }, sampleRatings('P')));
  const c7 = mkCase({ id: 'c7', name: 'Mei Lin Zhao', school: 'Demo School B', contract: 'E3', start: '2026-09-08', end: '2027-02-12', days: 110, stage: 'shared', step: 7, r1done: true, shared: '2026-11-02', deadline: '2026-11-09', cycle: 'Contract', d1: { date: '2026-10-05', refl: '', actions: '', ack: true } });
  c7.m1.ratings = sampleRatings('P'); c7.m2.ratings = sampleRatings('P'); c7.d2 = { date: '2026-10-19', synth: '', actions: '', ack: true, decision: '', mods: '', final: '', noc: false }; add(c7);
  const c8 = mkCase({ id: 'c8', name: 'Omar Benali', school: 'Demo School C', contract: 'E2', start: '2026-08-26', end: '2027-06-18', step: 4, r1done: true, cycle: 'Year 1' });
  c8.m1.ratings = sampleRatings('P'); add(c8);
  add(mkCase({ id: 'c9', name: 'Chloé Fortin', school: 'Demo Vocational Centre E', contract: 'E8', start: '2026-10-26', end: '2026-11-18', days: 16, cycle: 'Contract' }));
  const c10 = mkCase({ id: 'c10', name: 'Ethan Wright', school: 'Demo Adult Centre D', contract: 'E1', start: '2026-08-26', end: '2027-06-18', step: 2, cycle: 'Year 1' }); add(c10);
  add(lockedStub({ id: 'c11', name: 'Aïcha Diallo', school: 'Demo School B', contract: 'E4', start: '2026-09-14', end: '2027-01-15', days: 80, cycle: 'Contract' }, sampleRatings('D')));
  const c12 = lockedStub({ id: 'c12', name: 'Lucas Marchand', school: 'Demo School A', contract: 'E2', start: '2026-08-26', end: '2027-06-18', cycle: 'Year 3' }, sampleRatings('P')); add(c12);
  const c13 = mkCase({ id: 'c13', name: 'Sofia Ricci', school: 'Demo School C', contract: 'E1', start: '2026-08-26', end: '2027-06-18', kind: 'long', cycle: 'In-depth evaluation', remedial: 'In-depth evaluation active', lfCycles: 2, flagged: [8, 12], step: 3, note: 'Second in-depth evaluation cycle. The open in-depth evaluation takes precedence over a regular evaluation.' }); add(c13);
  c13.plan = { pd: 'Two workshops on formative assessment and a peer-observation cycle with a colleague.', funds: 'yes', flex: 'Use flexible time for two peer observations and planning with the mentor.', status: 'confirmed', submittedAt: '2026-09-18', review: 'Plan is realistic and targets competencies 8 and 12.', measures: 'Mentor teacher assigned (weekly 30-minute meetings). Two release days for peer observation in November and February. Access to the board assessment resource bank.', pdDecision: 'yes', pdNote: '', confirmedAt: '2026-09-25' };
  c13.notes = [{ date: '2026-10-16', by: 'Demo Principal C', text: 'Met to review the mentor meetings. Two of four held. The first peer observation is booked for November. No change to the plan.' }];
  const c11x = cases.c11, c12x = cases.c12, c2x = cases.c2, c7x = cases.c7, c13x = cases.c13;
  c2x.prev = pv('2025-2026', '2025-12-04', 'P', 'Sample summary: solid classroom management; planning is a strength.', { 8: 'D' });
  c7x.prev = pv('2025-2026', '2026-02-11', 'P', 'Sample summary: strong rapport with students; continue developing digital tools.', { 12: 'B' });
  c11x.prev = pv('2025-2026', '2025-11-20', 'D', 'Sample summary: exemplary practice across competencies.');
  c11x.onPriorityList = true;
  c12x.prev = pv('2024-2025', '2025-05-09', 'P', 'Sample summary: year 1 of the regular cycle completed with no concerns.');
  c13x.prev = pv('2025-2026', '2026-03-18', 'P', 'Sample summary: areas of concern in competencies 8 and 12 led to an in-depth evaluation.', { 8: 'B', 12: 'U' });
  c13x.deferred = true;
  add(mkCase({ id: 'c14', name: 'Dana Whitfield', school: 'Demo School A', contract: 'E4', start: '2026-10-13', end: '2026-10-30', days: 14, priorDays: 24, prior: [{ start: '2026-09-08', end: '2026-10-09', days: 24 }], cycle: 'Contract', note: 'Two contracts at the same school add up to a running total of 38 school days. Simulate an extension to see the evaluation appear.' }));
  add(mkCase({ id: 'c15', name: 'Elliot Brandt', school: 'Demo School A', contract: 'E1', start: '2026-08-26', end: '2027-06-18', cycle: 'Year 1', note: 'E1 teacher in year 1: visit and conversation pathway with the M1 classroom visit and the M2 professional conversation.' }));
  const outbox = [
    { code: 'N1', caseId: 'c1', date: '2026-08-26' }, { code: 'N1', caseId: 'c2', date: '2026-09-14' },
    { code: 'N1', caseId: 'c3', date: '2026-10-19' }, { code: 'N3', caseId: 'c3', date: '2026-10-30' },
    { code: 'N10', caseId: 'c4', date: '2026-08-26' }, { code: 'N1', caseId: 'c5', date: '2026-08-26' }
  ];
  Object.values(cases).forEach(c => { c.jobcat = c.jobcat || JC_DEFAULT[SECTOR[c.school]]; }); if (cases.c3) cases.c3.jobcat = '3417';
  Object.values(cases).forEach(c => { if (c.prev && !c.prev.by) c.prev.by = PRIN[c.school]; }); if (cases.c12 && cases.c12.prev) cases.c12.prev.by = VPS[cases.c12.school][0];
  return {
    lang: 'en', role: 'principal', school: 'Demo School A', view: 'home', caseId: 'c1', tcase: 'c1', hrTab: 'master', today: '2026-11-03',
    cases, outbox, modal: null, toast: '', openN: null, hrCase: null, hrf: { school: '', region: '', sector: '', jobcat: '', contract: '', pathway: '', stage: '', rem: '' }, jobcats: JOBCATS0.map(j => Object.assign({}, j)), esdSector: '', esdRegion: '', esdJobcat: '', rdSector: 'Elementary',
    audit: [
      { date: '2026-08-26', who: 'System (PAIE nightly refresh)', action: 'Notices sent', detail: 'N1 to 5 teachers' },
      { date: '2026-08-26', who: 'System', action: 'Macro rubric evaluation deferred', detail: 'Noah Bergeron: an open in-depth evaluation takes precedence over the regular evaluation' },
      { date: '2026-10-30', who: 'System', action: 'Evaluation cancelled', detail: 'Léa Gagnon: contract closed before 40 school days (N3)' }
    ],
    cohort: { launched: false, assign: {} }, exceptions: { overrides: {}, extra: [] }, secondary: {}
  };
}
let S = initialState();
const CUR = () => S.cases[S.caseId];
function audit(who, action, detail) { S.audit.unshift({ date: S.today, who, action, detail }); }
const totalDays = c => (c.days || 0) + (c.priorDays || 0);
function pathwayOf(c) {
  if (c.kind === 'long') return 'long';
  if (totalDays(c) < 40) return 'none';
  return 'two';
}
const PWLAB = { two: 'Visit and conversation', long: 'In-depth evaluation (visit and conversation)', none: 'No evaluation' };
const lfVisitSet = c => c.flagged.filter(n => (n === 12 ? !lfSel(c, 12).na : M1SET.includes(n)));
const lfVisitShow = c => c.flagged.filter(n => M1SET.includes(n));
const lfConvSet = c => c.flagged.filter(n => (n === 12 ? !!lfSel(c, 12).na : M2SET.includes(n)));
const lfRepNeed = c => ({ v: lfVisitSet(c).filter(n => BU(lfSel(c, n).score)), c: lfConvSet(c).filter(n => BU(lfSel(c, n).score)) });
function stepsOf(c) { if (c.kind === 'long') { const r = c.lfRep || { v: [], c: [] }; return [1, 8, 2, 3, 4, 5].concat(c.extra ? (r.v.length ? [10, 11] : []).concat(r.c.length ? [12, 13] : []) : [], [6, 7]); } const p = pathwayOf(c); return c.extra ? [1, 2, 3, 4, 5, 10, 11, 12, 13, 6, 7] : [1, 2, 3, 4, 5, 6, 7]; }
function reached(c, s) { const st = stepsOf(c); return st.indexOf(c.step) >= st.indexOf(s); }
const ALL13 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], M1SET = [1, 2, 4, 6, 7, 8, 12], M2SET = [3, 5, 9, 10, 11, 12, 13];
function splitSets(c) { return c.kind === 'regular' && pathwayOf(c) === 'two'; }
const real12 = r => !!r && r !== 'N';
function setFor(c, ph) {
  if (!splitSets(c)) return ALL13;
  const no12 = M2SET.filter(n => n !== 12);
  if (ph === 'm1') return M1SET;
  if (ph === 'm2') return real12(c.m1.ratings[12]) ? no12 : M2SET;
  if (ph === 'm1b') return real12(c.m1.ratings[12]) ? M1SET : M1SET.filter(n => n !== 12);
  return real12(c.m1.ratings[12]) ? no12 : M2SET;
}
const noRepeat = c => c.kind === 'regular' && (!['E1', 'E2'].includes(c.contract) || !!c.reduced);
function pickPh(c, n) {
  if (!splitSets(c)) return pathwayOf(c) === 'two' ? 'm2' : 'm1';
  const order = ['m2b', 'm1b', 'm2', 'm1'].filter(ph => setFor(c, ph).includes(n));
  const real = order.find(ph => c[ph].ratings[n] && c[ph].ratings[n] !== 'N'); if (real) return real;
  return order.find(ph => c[ph].ratings[n] === 'N') || order[order.length - 1];
}
function phOf(c, n) { return pickPh(c, n); }
function finalRatings(c) {
  const p = pathwayOf(c); if (p !== 'two') return c.m1.ratings; if (c.kind !== 'regular') return c.m2.ratings;
  const r = {}; ALL13.forEach(n => { const v = c[pickPh(c, n)].ratings[n]; if (v) r[n] = v; }); return r;
}
function counts(r) { const o = { U: 0, B: 0, P: 0, D: 0, none: 0, na: 0 }; for (let n = 1; n <= 13; n++) { const k = r[n]; if (k === 'N') o.na++; else if (k) o[k]++; else o.none++; } return o; }
function flagOf(c) {
  const r = finalRatings(c), k = counts(r);
  const bad = []; for (let n = 1; n <= 13; n++) if (r[n] === 'U' || r[n] === 'B') bad.push(n);
  return { flagged: (k.U >= 1 || k.B >= 3) && k.none === 0, list: bad, k };
}
function evalSchool(c) { return S.exceptions.overrides[c.id] || c.school; }
function principalOf(c) { return PRIN[evalSchool(c)]; }
function evaluatorOf(c) { return c.vp || principalOf(c); }
function stageLabel(c) {
  if (pathwayOf(c) === 'none') return 'No evaluation';
  if (c.incomplete) return c.incomplete === 'confirmed' ? 'Incomplete' : 'Incomplete (to confirm)';
  if (c.stage === 'locked') return 'Locked';
  if (c.stage === 'shared') return c.resp.confirmed || c.resp.deemed ? 'Awaiting principal confirmation' : 'Awaiting teacher response';
  const started = c.step > 1 || Object.keys(c.m1.ratings).length || c.r1done;
  return started ? 'In progress' : 'Not started';
}
function windows(c) { const base = CONTRACT_TYPE(c) ? c.start : YEAR.start; const a = schoolAdd(base, 60); const cap = YEAR.visits; const m = schoolAdd(base, 100); return { v1: a < cap ? a : cap, v2: m < cap ? m : cap, m100: m < cap ? m : cap, cap }; }
function lfSel(c, n) { return c.lf[n] || (c.lf[n] = { sel: {}, c1: {}, c2: {}, summary: '', note1: '', score: '' }); }
function preTicked(c, n) { return c.nextLong[n] || []; }
function setPath(obj, path, val) { const p = path.split('.'); let o = obj; for (let i = 0; i < p.length - 1; i++) { if (o[p[i]] == null) o[p[i]] = {}; o = o[p[i]]; } o[p[p.length - 1]] = val; }
function getPath(obj, path) { return path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj); }
function ccList(c, mode) {
  const out = [];
  const p = principalOf(c); out.push(p);
  if (c.vp) out.push(c.vp);
  if (c.secondSchool && mode !== 'rem') { const other = (evalSchool(c) === c.school ? c.secondSchool : c.school); out.push(PRIN[other] + ' (' + tr('other school') + ')'); }
  if (mode === 'vp') return c.vp ? [c.vp] : [];
  if (mode === 'rem' || mode === 'meet') out.push(ADHR);
  return mode === 'none' ? [] : out;
}
function mf(str, vars) { return str.replace(/\{\{(\w+)\}\}/g, (m, k) => (vars[k] != null ? vars[k] : m)); }
function noticeVars(c, x) {
  const first = c.name.split(' ')[0];
  const fl = (c.flagged && c.flagged.length ? c.flagged : (c.prev ? [] : []));
  const compList = (list) => list.map(n => '• ' + tr('Competency') + ' ' + n + ' – ' + ctitle(n)).join('\n');
  const w = windows(c);
  const outList = c.flagged.map(n => { const s = lfSel(c, n).score; return '• ' + tr('Competency') + ' ' + n + ': ' + (s ? rl(s) : '—'); }).join('\n');
  const left = c.flagged.filter(n => ['P', 'D'].includes(lfSel(c, n).score));
  const stay = c.flagged.filter(n => !['P', 'D'].includes(lfSel(c, n).score));
  const unsat = c.flagged.filter(n => lfSel(c, n).score === 'U');
  const rv = (x && x.rv) || [], rc = (x && x.rc) || [];
  const repSteps = rv.length && rc.length ? tr('A second classroom visit and a second professional conversation will take place.') : rv.length ? tr('A second classroom visit will take place.') : tr('A second professional conversation will take place.');
  const repList = rv.map(n => '• ' + tr('Competency') + ' ' + n + ' – ' + ctitle(n) + ' (' + tr('classroom visit') + ')').concat(rc.map(n => '• ' + tr('Competency') + ' ' + n + ' – ' + ctitle(n) + ' (' + tr('professional conversation') + ')')).join('\n');
  return Object.assign({
    repeat_steps: repSteps, repeat_list: repList,
    first_name: first, teacher_name: c.name, school: c.school, contract_start: c.start, contract_end: c.end, notice_date: c.start,
    evaluator_name: evaluatorOf(c), response_deadline: c.deadline || '', hr_contact: ADHR, adhr_name: ADHR, link: '[link to the evaluation file]',
    new_contract_end: c.end, running_total: String(totalDays(c)), visits_end: YEAR.visits, meeting_date: c.d1.date || S.today, window_2_end: w.v2, response_date: c.resp.at || S.today, lock_date: c.lockedAt || S.today,
    contract_or_year: c.contract + ' (' + c.start + ')', previous_evaluation_date: c.prev ? c.prev.date : '2026-05-12', competency_list: compList(c.kind === 'long' ? (unsat.length ? unsat : c.flagged) : flagOf(c).list.length ? flagOf(c).list : c.flagged),
    start_date: c.start, outcome_list: outList, visit_number: '2nd', window_end: w.v2, days_left: '18',
    deadline: c.deadline || '', pd_deadline: bizAdd(S.today, 10), hr_first_name: 'Assistant Director',
    priority_list_note: c.onPriorityList ? '' : tr('This contract does not count towards your placement on the priority of employment list.'),
    next_step: stay.length ? tr('Your next in-depth evaluation will cover') + ' ' + stay.map(n => tr('Competency') + ' ' + n).join(', ') + '.' : tr('You return to the regular evaluation cycle.')
  }, x || {});
}
function resolveNotice(o) {
  const c = S.cases[o.caseId], T = NT[o.code], lang = T[LANG];
  const v = noticeVars(c, o.extra);
  let to = T.to === 't' ? c.name + ' (' + tr('teacher') + ')' : T.to === 'hr' ? ADHR : evaluatorOf(c);
  let cc = T.cc === 'std' ? ccList(c, 'std') : T.cc === 'rem' ? ccList(c, 'rem') : T.cc === 'meet' ? ccList(c, 'meet') : T.cc === 'vp' ? ccList(c, 'vp') : T.cc === 'prin' ? [principalOf(c)] : [];
  const first = T.to === 'e' ? evaluatorOf(c).split(' ').pop() : null;
  if (T.to === 'e') v.first_name = evaluatorOf(c).replace(/ \(demo\)/, '');
  return { code: o.code, to, cc, subject: mf(lang.s, v), body: lang.b.map(l => mf(l, v)).filter(l => l.trim() !== ''), review: !!T.review, date: o.date, caseName: c.name };
}
const CONTRACT_TYPE = c => !['E1', 'E2'].includes(c.contract);
const NEEDS_SUPPORT = c => !CONTRACT_TYPE(c) && (c.kind === 'long' || flagOf(c).flagged);
const BU = x => x === 'B' || x === 'U';
const MINC = 40;
function unsuccessful(c) { return c.kind === 'regular' && CONTRACT_TYPE(c) && flagOf(c).flagged; }
function sendNotice(code, c, extra) { S.outbox.unshift({ code, caseId: c.id, date: S.today, extra: extra || null, id: S.outbox.length + 1 }); }
function checkDeadlines() {
  Object.values(S.cases).forEach(c => {
    if (pathwayOf(c) !== 'none' && c.stage !== 'locked' && !c.incomplete) {
      if (CONTRACT_TYPE(c)) {
        if (S.today > YEAR.visits) { c.incomplete = 'draft'; sendNotice('N29', c); audit('System', 'Marked incomplete (draft)', c.name + ': April 30 passed. Counts as a pass if HR confirms (N29)'); }
      } else {
        if (S.today > YEAR.visits && !c.overdueNotified) { c.overdueNotified = true; sendNotice('N28', c); audit('System', 'April 30 passed', c.name + ': administrator has until May 31 (N28)'); }
        if (S.today > YEAR.extended) { c.incomplete = 'draft'; sendNotice('N29', c); audit('System', 'Marked incomplete (draft)', c.name + ': still open after May 31 (N29)'); }
      }
    }
    if (c.stage === 'shared' && !c.resp.confirmed && !c.resp.deemed && !c.paused && c.deadline && S.today > c.deadline) {
      c.resp.deemed = true; sendNotice('N8', c); audit('System', 'Treated as confirmed', c.name + ': 5 business days ended without confirmation (N8)');
    }
    if (c.stage === 'shared' && (c.resp.confirmed || c.resp.deemed) && !c.pconfirmed && !c.reminded && c.deadline && S.today > bizAdd(c.deadline, 5)) {
      c.reminded = true; sendNotice('N18', c); audit('System', 'Reminder sent to the principal', c.name + ': evaluation not confirmed 5 business days after the response period (N18)');
    }
  });
}
