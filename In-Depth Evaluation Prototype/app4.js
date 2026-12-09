/* Render loop, actions and events */
function render() {
  checkDeadlines();
  document.documentElement.lang = LANG;
  const y = window.scrollY;
  $('#app').innerHTML = topbar() + demobar() + `<main id="main" class="main">${body()}</main>` + `<footer class="partners" aria-label="Partners"><div class="plogos"><img src="hrmatters.png" alt="HR Matters"><img src="deen_hires.png" alt="DEEN, Directors of English Education Network"></div><div class="plogos small"><img src="p1.png" alt="" ><img src="p2.png" alt=""><img src="p3.png" alt=""></div><p class="credit">${tr('Created by Lynda Da Silveira, Anna Sanalitro and James Walker')}</p><p class="thanks">${tr('Thank you to the many participants who contributed to this work.')}</p></footer>` + modalHtml() + toastHtml();
  window.scrollTo(0, y);
}
function triggerRepeat(c) {
  if (c.kind === 'long') return lfRepeat(c);
  if (c.kind !== 'regular' || !splitSets(c) || c.extra || noRepeat(c)) return false;
  const f = flagOf(c); if (!f.flagged) return false;
  c.extra = true; c.repSnap = { m1b: Object.assign({}, c.m1.ratings), m2b: Object.assign({}, c.m2.ratings) };
  [['m1', 'm1b'], ['m2', 'm2b']].forEach(a => { const src = c[a[0]], dst = c[a[1]]; Object.keys(src.ratings).forEach(n => { if (src.ratings[n] && src.ratings[n] !== 'N') { dst.ratings[n] = src.ratings[n]; if (src.comments[n]) dst.comments[n] = src.comments[n]; if (src.wants[n]) dst.wants[n] = src.wants[n]; } }); });
  sendNotice('N26', c);
  audit(evaluatorOf(c), 'Additional visit required', c.name + ': ' + f.k.U + ' Unsatisfactory and ' + f.k.B + ' Basic after the M1 and M2 phases (N26)');
  c.step = 10; render(); window.scrollTo(0, 0); return true;
}
function unratedList(c, ph) { const r = c[ph].ratings; return setFor(c, ph).filter(n => !r[n]); }
function lfMissing(c, step) {
  if (c.kind !== 'long') return [];
  const r = c.lfRep || { v: [], c: [] };
  const set = step === 2 ? lfVisitSet(c) : step === 4 ? lfConvSet(c) : step === 10 ? r.v : step === 12 ? r.c : [];
  const out = [];
  set.forEach(n => { const s = lfSel(c, n); if (step === 2 && n === 12 && s.na) return;
    if (!Object.values(s.sel).some(Boolean)) out.push(tr('Competency {n}: tick at least one key element', { n }));
    else if (!s.score) out.push(tr('Competency {n}: choose a global score', { n }));
    else if ((s.summary || '').trim().length < MINC) out.push(tr('Competency {n}: explain the score', { n })); });
  return out;
}
function lfRepeat(c) {
  const need = lfRepNeed(c); if (!need.v.length && !need.c.length) return false;
  c.extra = true; c.lfRep = need;
  need.v.concat(need.c).forEach(n => { const s = lfSel(c, n); s.first = s.score; Object.keys(s.c1).forEach(i => { if (s.c1[i]) s.c2[i] = s.c1[i]; }); });
  const steps = need.v.length && need.c.length ? tr('A second classroom visit and a second professional conversation will take place.') : need.v.length ? tr('A second classroom visit will take place.') : tr('A second professional conversation will take place.');
  sendNotice('N27', c, { rv: need.v.slice(), rc: need.c.slice() });
  audit(evaluatorOf(c), 'Repeat required (in-depth evaluation)', c.name + ': competencies ' + need.v.concat(need.c).join(', ') + ' rated Basic or Unsatisfactory (N27)');
  c.step = need.v.length ? 10 : 12; render(); window.scrollTo(0, 0); return true;
}
function gateUnrated(c, t) {
  if (c.kind !== 'regular' || c.stage !== 'draft' || S.role === 'teacher') return null;
  const ph = ({ 2: 'm1', 4: 'm2', 10: 'm1b', 12: 'm2b' })[c.step] || null; const st = stepsOf(c);
  if (!ph || st.indexOf(t) <= st.indexOf(c.step) || t === 9) return null;
  const list = unratedList(c, ph); return list.length ? { ph, list } : null;
}
const ctx = () => (S.role === 'teacher' ? S.cases[S.tcase] : S.role === 'hr' && S.hrCase ? S.cases[S.hrCase] : CUR());
function whoRole() { return S.role === 'hr' ? 'HR' : S.role === 'teacher' ? tr('Teacher') : S.role === 'vp' ? tr('Vice-principal') : tr('Principal'); }
function fillRatings(c, ph, kind) {
  const set = setFor(c, ph), r0 = kind === 'P' ? sampleRatings('D') : (() => { const x = sampleRatings('P'); if (set.length === 13) { x[5] = 'U'; x[3] = 'B'; x[6] = 'B'; x[11] = 'B'; } else { x[set[0]] = 'U'; x[set[1]] = 'B'; } return x; })();
  const r = {}; set.forEach(n => { r[n] = r0[n]; });
  c[ph].ratings = r; for (const n of set) if (!c[ph].comments[n] || (BU(r[n]) && c[ph].comments[n].length < MINC)) c[ph].comments[n] = BU(r[n]) ? tr('Sample explanation (demo): the evidence from the visit shows this practice is not yet consistent. Examples and next steps would be written here.') : tr('Sample comment (demo).');
}
function afterLock(c) {
  c.stage = 'locked'; c.pconfirmed = true; c.lockedAt = S.today; c.step = 7;
  if (c.kind === 'long') {
    c.lfCycles = (c.lfCycles || 0) + 1; sendNotice('N11', c);
    const un = c.flagged.filter(n => lfSel(c, n).score === 'U');
    if (un.length) { sendNotice('N12', c); audit(evaluatorOf(c), 'HR meeting required', c.name + ': Unsatisfactory on an in-depth evaluation (N12)'); }
    const stay = c.flagged.filter(n => !['P', 'D'].includes(lfSel(c, n).score)); c.remedial = stay.length ? 'In-depth evaluation active' : 'none';
  } else {
    sendNotice('N9', c); const f = flagOf(c);
    if (f.flagged && CONTRACT_TYPE(c)) { c.remedial = 'Unsuccessful (contract)'; c.flagged = f.list; audit('System', 'Unsuccessful evaluation', c.name + ': competencies ' + f.list.join(', ') + '. No in-depth evaluation for this contract (N19 was sent at release)'); }
    else if (f.flagged) { c.remedial = 'Flagged'; c.flagged = f.list; audit('System', 'In-depth evaluation flag raised', c.name + ': competencies ' + f.list.join(', ') + ' (N10 is sent at the start of the next period)'); }
  }
  audit(evaluatorOf(c), 'Evaluation locked', c.name);
}
const ACT = {
  lang(a) { LANG = a; S.lang = a; render(); },
  adv(a) { S.today = bizAdd(S.today, +a); render(); },
  jump(a) { if (a > S.today) S.today = a; render(); },
  reset() { const l = LANG; S = initialState(); S.open = {}; LANG = l; render(); },
  home() { S.view = 'home'; render(); },
  open(a) { S.caseId = a; S.view = 'case'; const c = CUR(); audit(whoRole(), 'Opened evaluation', c.name); if (S.role === 'principal' && c.kind === 'long' && c.leaveDays > 80 && !c.absence.decision && c.stage === 'draft') S.modal = { type: 'absence' }; render(); window.scrollTo(0, 0); },
  step(a) { const c = CUR(), t = +a; if (t === 0) { S.view = 'home'; render(); window.scrollTo(0, 0); return; }
    if (c.kind === 'long' && c.stage === 'draft' && S.role !== 'teacher' && t !== 9 && [2, 4, 10, 12].includes(c.step)) { const st = stepsOf(c); if (st.indexOf(t) > st.indexOf(c.step)) { const miss = lfMissing(c, c.step); if (miss.length) { S.modal = { type: 'explain', list: miss, back: c.step }; render(); return; } } }
    const g = gateUnrated(c, t); if (g) { S.modal = { type: 'unrated', ph: g.ph, list: g.list, go: 'step:' + t }; render(); return; }
    if ((t === 6 || t === 7) && c.step <= 5 && triggerRepeat(c)) return;
    c.step = t; render(); window.scrollTo(0, 0); },
  rate(a, el) { setPath(ctx(), el.dataset.path, el.dataset.val); render(); },
  fill(a) { const [ph, k] = a.split(':'); fillRatings(CUR(), ph, k); render(); },
  r1() { const c = CUR(), p = pathwayOf(c);
    if (c.kind === 'long') { const miss = lfMissing(c, 2); if (miss.length) { S.modal = { type: 'explain', list: miss, back: c.step }; render(); return; } }
    if (c.kind === 'regular') { const list = unratedList(c, 'm1'); if (list.length) { S.modal = { type: 'unrated', ph: 'm1', list, go: 'r1' }; render(); return; } }
    c.r1done = true;
    if (p === 'one') { c.step = 6; } else { if (c.kind === 'regular' && !splitSets(c) && !Object.keys(c.m2.ratings).length) { c.m2.ratings = Object.fromEntries(Object.entries(c.m1.ratings).filter(e => e[1] !== 'N')); c.m2.comments = Object.assign({}, c.m1.comments); } sendNotice('N6', c); audit(evaluatorOf(c), 'Round 1 completed', c.name + ' (N6)'); c.step = 4; }
    render(); window.scrollTo(0, 0); },
  r1b() { const c = CUR(); if (c.kind === 'long') { const miss = lfMissing(c, 10); if (miss.length) { S.modal = { type: 'explain', list: miss, back: 10 }; render(); return; } audit(evaluatorOf(c), 'Repeat visit completed', c.name); c.step = (c.lfRep.c.length ? 12 : 6); render(); window.scrollTo(0, 0); return; } const list = unratedList(c, 'm1b'); if (list.length) { S.modal = { type: 'unrated', ph: 'm1b', list, go: 'r1b' }; render(); return; } audit(evaluatorOf(c), 'Additional visit completed', c.name); c.step = 12; render(); window.scrollTo(0, 0); },
  explainback() { const c = CUR(), m = S.modal; S.modal = null; c.step = m.back; render(); window.scrollTo(0, 0); },
  unratedback() { const c = CUR(), m = S.modal; S.modal = null; c.step = ({ m1: 2, m2: 4, m1b: 10, m2b: 12 })[m.ph]; render(); window.scrollTo(0, 0); },
  unratedgo() { const g = S.modal.go; S.modal = null; if (g === 'r1') { ACT.r1(); return; } if (g === 'r1b') { ACT.r1b(); return; } CUR().step = +g.split(':')[1]; render(); window.scrollTo(0, 0); },
  pdf() { S.modal = { type: 'print', pdf: 1 }; render(); },
  reply() { const c = CUR(), x = c.reply; if ((x.text || '').trim().length < 10) { toast(tr('Write a reply of at least 10 characters.')); return; } x.at = S.today; sendNotice('N24', c); audit(evaluatorOf(c), 'Principal replied to the teacher', c.name + ' (N24)'); render(); },
  absopen() { S.modal = { type: 'absence' }; render(); },
  absnext() { const c = CUR(); c.absence = { decision: 'next', at: S.today }; c.remedial = 'Carried to next year'; S.modal = null; sendNotice('N25', c); audit(evaluatorOf(c), 'In-depth evaluation continues next year', c.name + ': more than 80 school days of absence. The current plan is closed and a new in-depth evaluation plan is set up next year (N25)'); render(); },
  absdone() { const c = CUR(); c.absence = { decision: 'complete', at: S.today }; S.modal = null; c.step = 6; audit(evaluatorOf(c), 'Evaluation completed on the evidence gathered', c.name + ': more than 80 school days of absence. The principal has sufficient evidence to complete the evaluation this year'); render(); window.scrollTo(0, 0); },
  bulk(a) { const reason = (S.cohortReason || '').trim(); const names = COHORT.filter(r => r[2] < YEAR.start && (S.cohortSel || {})[r[0]]).map(r => r[0]); if (!reason) { toast(tr('Write the reason for the change first.')); return; } if (!names.length) return; names.forEach(n => { S.cohort.assign[n] = a; }); audit('HR', 'Launch cohort changed', names.length + ' teacher(s) moved to cycle ' + a + ': ' + names.join(', ') + '. Reason: ' + reason); S.cohortSel = {}; render(); },
  reduce() { const c = CUR(); c.reduced = true; audit(evaluatorOf(c), 'Reduced to a single round', c.name + ': 80 or more school days of absence in PAIE (no medical detail stored)'); render(); },
  simleave() { const c = CUR(); c.leaveDays = 85; if (c.kind === 'long' && S.role === 'principal' && !c.absence.decision) S.modal = { type: 'absence' }; render(); },
  extend(a) { const c = S.cases[a]; c.days = 45 - (c.priorDays || 0); c.end = '2026-12-18'; c.extend = 1; sendNotice('N4', c); audit('System (PAIE)', 'Evaluation now required', c.name + ': running total at ' + c.school + ' passed 40 school days (N4)'); render(); },
  confirminc(a) { const c = S.cases[a]; c.incomplete = 'confirmed'; audit('HR', 'Incomplete evaluation confirmed', c.name + (CONTRACT_TYPE(c) ? ': counts as a pass (E3, E4, E8)' : '')); toast(tr('Marked incomplete and confirmed.')); render(); },
  n13(a) { const c = S.cases[a], w = windows(c); sendNotice('N13', c, { visit_number: '1st', window_end: w.v1, days_left: String(schoolCount(S.today, w.v1)) }); audit('HR', 'Reminder sent to the principal', c.name + ' (N13)'); toast(tr('Reminder N13 sent.')); render(); },
  share() { const c = CUR(), rc = releaseCheck(S.today); if (readiness(c).length || !rc.ok) return; c.stage = 'shared'; c.shared = S.today; c.deadline = rc.deadline; const uns = unsuccessful(c); sendNotice(uns ? 'N19' : 'N5', c); audit(evaluatorOf(c), 'Evaluation shared', c.name + (uns ? ' (N19, unsuccessful evaluation)' : ' (N5)') + ', deadline ' + rc.deadline); render(); },
  plock() { const c = CUR(); if (!(c.resp.confirmed || c.resp.deemed)) return; afterLock(c); render(); },
  confirm() { const c = ctx(); if (!c.resp.ack || c.resp.confirmed) return; c.resp.confirmed = true; c.resp.at = S.today; sendNotice('N7', c); audit(c.name, 'Teacher confirmed', 'Digital confirmation, ' + S.today + ' ' + NOW() + ' (N7)'); render(); },
  rmatt(a) { CUR().attach.splice(+a, 1); render(); },
  print() { S.modal = { type: 'print' }; render(); },
  tplansubmit() { const c = S.cases[S.tcase], p = c.plan; if ((p.pd || '').trim().length < MINC || !p.funds || (p.flex || '').trim().length < 10) { toast(tr('Complete the plan, the funds answer and the flexible-time answer.')); return; } p.status = 'submitted'; p.submittedAt = S.today; sendNotice('N20', c); audit(c.name, 'Professional development plan submitted', 'Proposed professional development plan (N20)'); render(); },
  demoplan() { const c = CUR(), p = c.plan; p.pd = tr('Sample plan (demo): two workshops on the flagged competencies and a peer-observation cycle with a colleague.'); p.funds = 'yes'; p.flex = tr('Sample (demo): use flexible time for peer observation and planning.'); p.status = 'submitted'; p.submittedAt = S.today; sendNotice('N20', c); audit(c.name, 'Professional development plan submitted', 'Proposed professional development plan (N20)'); render(); },
  planconfirm() { const c = CUR(), p = c.plan; if ((p.review || '').trim().length < MINC || (p.measures || '').trim().length < MINC || !p.pdDecision) { toast(tr('Write your review, the support measures and the PD decision.')); return; } p.status = 'confirmed'; p.confirmedAt = S.today; sendNotice('N21', c); audit(evaluatorOf(c), 'Professional development plan confirmed', c.name + ' (N21)'); render(); },
  noteadd() { const c = CUR(), d = S.noteDraft || {}; if (!(d.date && (d.text || '').trim())) { toast(tr('Add the meeting date and the notes.')); return; } c.notes.unshift({ date: d.date, by: S.role === 'vp' ? VPS[evalSchool(c)][0] : evaluatorOf(c), text: d.text.trim() }); S.noteDraft = { date: '', text: '' }; sendNotice('N22', c); audit(evaluatorOf(c), 'Follow-up meeting note added', c.name + ' (N22)'); render(); },
  modal(a) { S.modal = { type: a }; render(); },
  closemodal() { S.modal = null; render(); },
  outbox() { S.modal = { type: 'outbox' }; render(); },
  notice(a) { S.modal = { type: 'notice', i: +a }; render(); },
  jcadd() { const g = id => (document.getElementById(id) || {}).value || ''; const code = g('jcc').trim(), label = g('jcl').trim(), sector = g('jcs'); if (!/^\d{3,6}$/.test(code)) { toast(tr('Enter a job category code of 3 to 6 digits.')); return; } if (!label) { toast(tr('Enter a description.')); return; } if (S.jobcats.some(j => j.code === code)) { toast(tr('That job category code already exists.')); return; } S.jobcats.push({ code, label, sector }); audit('HR', 'Job category added', code + ' ' + label + ' (' + sector + ')'); render(); },
  jcdel(a) { if (Object.values(S.cases).some(c => c.jobcat === a)) return; S.jobcats = S.jobcats.filter(j => j.code !== a); audit('HR', 'Job category removed', a); render(); },
  hrtab(a) { S.hrTab = a; S.hrCase = null; render(); },
  hropen(a) { S.hrCase = a; audit('HR', 'Opened evaluation', S.cases[a].name); render(); window.scrollTo(0, 0); },
  hrback() { S.hrCase = null; render(); },
  xlsx(a) {
    const hr = a === 'hr', L = window.LASTAGG || { w: 1 }, w = hr ? 1 : L.w, hide = !hr;
    const rows = [['No.', 'Competency', 'Unsatisfactory', 'Basic', 'Proficient', 'Distinguished', 'Total']];
    AGG.forEach(r => { const v = [r[1], r[2], r[3], r[4]].map(q => Math.round(q * w)), t = v[0] + v[1] + v[2] + v[3]; rows.push(hide && t < 5 ? [r[0], ctitle(r[0]), '<5', '<5', '<5', '<5', '<5'] : [r[0], ctitle(r[0]), v[0], v[1], v[2], v[3], t]); });
    const f = hr ? [['View', 'Human Resources'], ['Scope', 'Board-wide']] : [['View', L.rd ? 'Regional Director' : 'Educational Services Department'], ['Region', L.reg || 'All'], ['Sector', L.sec || 'All'], ['School', L.sch || 'All'], ['Job category', L.jc || 'All'], ['Note', 'Totals under 5 are shown as <5 to protect identities.']];
    const blob = makeXlsx([{ name: 'Totals by competency', rows, widths: [6, 64, 16, 10, 12, 15, 10] }, { name: 'Filters', rows: [['Filter', 'Value']].concat(f, [['Data', 'Sample data (prototype)'], ['Exported', S.today]]), widths: [16, 60] }]);
    downloadBlob(blob, 'ratings-by-competency-' + S.today + '.xlsx'); audit(whoRole(), 'Exported ratings by competency', hr ? 'Board-wide' : 'Filtered view'); },
  csv() { const h = ['Teacher', 'School', 'Contract', 'Pathway', 'Stage', 'In-depth evaluation']; const lines = [h.join(',')].concat(masterRows().map(c => [c.name, c.school, c.contract, PWLAB[pathwayOf(c)], stageLabel(c), remStatus(c)].join(','))); const text = lines.join('\n'); try { navigator.clipboard.writeText(text).then(() => toast(tr('Copied to the clipboard.')), () => { S.modal = { type: 'csv', text }; render(); }); } catch (e) { S.modal = { type: 'csv', text }; render(); } },
  suggest() { let i = 0; COHORT.forEach(r => { if (r[2] < '2026-08-26') S.cohort.assign[r[0]] = (i++ % 2 === 0) ? 'A' : 'B'; }); render(); },
  launch() { S.cohort.launched = true; audit('HR', 'Cohort launched', 'First-year split locked. From now on the cycle runs automatically each year.'); toast(tr('Launched. The process now runs automatically each year.')); },
  addexc() { const t = $('#xt').value.trim(), a = $('#xa').value, r = $('#xr').value.trim(); if (!t || !r) { toast(tr('A name and a reason are required.')); return; } S.exceptions.extra.push(a + ': ' + t + ' (' + r + ')'); audit('HR', a + ' teacher', t + ': ' + r); render(); },
  doreopen() { const r = (S.reopenReason || '').trim(); if (!r) { toast(tr('A reason is required.')); return; } const c = S.cases[S.hrCase]; c.stage = 'draft'; c.pconfirmed = false; c.lockedAt = null; c.resp.confirmed = false; c.resp.deemed = false; c.resp.ack = false; c.reopened++; S.modal = null; S.reopenReason = ''; audit('HR', 'Evaluation reopened', c.name + ': ' + r); render(); },
  mic(a) { const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) { toast(tr('Voice to text is not available in this browser.')); return; }
    try { const rec = new SR(); rec.lang = LANG === 'fr' ? 'fr-CA' : 'en-CA'; rec.onresult = ev => { const el = document.getElementById(a); el.value += (el.value ? ' ' : '') + ev.results[0][0].transcript; el.dispatchEvent(new Event('input', { bubbles: true })); }; rec.onerror = () => toast(tr('Voice to text is not available here.')); rec.start(); } catch (e) { toast(tr('Voice to text is not available here.')); } }
};
const CH = {
  role(el) { S.role = el.value; S.view = 'home'; S.hrCase = null; render(); },
  school(el) { S.school = el.value; render(); },
  tsel(el) { S.tcase = el.value; render(); },
  esdschool(el) { S.esdSchool = el.value; render(); },
  esdregion(el) { S.esdRegion = el.value; S.esdSchool = ''; render(); },
  esdsector(el) { S.esdSector = el.value; S.esdSchool = ''; S.esdJobcat = ''; render(); },
  esdjobcat(el) { S.esdJobcat = el.value; render(); },
  rdsector(el) { S.rdSector = el.value; S.esdSchool = ''; S.esdJobcat = ''; render(); },
  hrf(el) { S.hrf[el.dataset.key] = el.value; if (el.dataset.key === 'sector' || el.dataset.key === 'region') { S.hrf.school = ''; S.hrf.jobcat = ''; } render(); },
  assign(el) { if (!(S.cohortReason || '').trim()) { toast(tr('Write the reason for the change first.')); render(); return; } S.cohort.assign[el.dataset.key] = el.value; audit('HR', 'Launch cohort changed', el.dataset.key + ': cycle ' + (el.value || 'none') + '. Reason: ' + S.cohortReason.trim()); render(); },
  cschool(el) { if (!el.value) return; S.cohortSel = S.cohortSel || {}; COHORT.forEach(r => { if (r[2] < YEAR.start && SCHOOLS[r[1]] === el.value) S.cohortSel[r[0]] = true; }); render(); },
  pause(el) { const c = S.cases[S.tcase]; c.paused = el.checked; audit('System (PAIE)', el.checked ? 'Response clock paused' : 'Response clock resumed', c.name + ': illness leave'); render(); },
  override(el) { const c = S.cases.c5; if (el.value) S.exceptions.overrides.c5 = el.value; else delete S.exceptions.overrides.c5; audit('HR', 'Evaluating school overridden', c.name + ': ' + (el.value || 'no override')); render(); }
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  if (el.classList.contains('overlay') && e.target.closest('.modal')) return;
  const a = el.dataset.act; if (ACT[a]) ACT[a](el.dataset.arg, el);
});
function applyField(el) {
  const path = el.dataset.path; if (!path) return;
  const val = el.type === 'checkbox' ? el.checked : el.value;
  if (path.startsWith('S.')) setPath(S, path.slice(2), val); else setPath(ctx(), path, val);
}
document.addEventListener('input', e => { const el = e.target; if (el.dataset && el.dataset.path && el.type !== 'checkbox' && el.tagName !== 'SELECT') applyField(el); });
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.actChange) { CH[el.dataset.actChange](el); return; }
  if (el.dataset.pre) { const [n, i] = el.dataset.pre.split(':').map(Number); const c = CUR(); const s = new Set(c.nextLong[n] || []); el.checked ? s.add(i) : s.delete(i); c.nextLong[n] = [...s]; return; }
  if (el.dataset.na) { const [ph, n] = el.dataset.na.split(':'), c = CUR(); if (el.checked) c[ph].ratings[n] = 'N'; else delete c[ph].ratings[n]; render(); return; }
  if (el.dataset.csel) { S.cohortSel = S.cohortSel || {}; if (el.dataset.csel === '*') COHORT.forEach(r => { if (r[2] < YEAR.start) S.cohortSel[r[0]] = el.checked; }); else S.cohortSel[el.dataset.csel] = el.checked; render(); return; }
  if (el.dataset.file) { const c = CUR(); [...el.files].forEach(f => c.attach.push(f.name)); render(); return; }
  if (el.dataset.path) { applyField(el); if (el.type === 'checkbox' || el.tagName === 'SELECT') render(); else if (el.type === 'date' || el.type === 'time') { /* no re-render */ } }
});
document.addEventListener('toggle', e => { const d = e.target; if (d.tagName === 'DETAILS' && d.dataset.key) S.open[d.dataset.key] = d.open; }, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && S.modal) { S.modal = null; render(); } });
function boot() { render(); }
if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(boot); else boot();
