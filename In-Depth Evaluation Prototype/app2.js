/* Views: shell, principal home, evaluation workspace */
S.open = {};
const chip = (t, cls = '') => `<span class="chip ${cls}">${esc(t)}</span>`;
const mic = id => `<button type="button" class="mic" data-act="mic" data-arg="${id}" title="${esc(tr('Voice to text'))}">${tr('Dictate')}</button>`;
function details(key, title, inner, openDefault) {
  const o = S.open[key] != null ? S.open[key] : openDefault;
  return `<details data-key="${key}" ${o ? 'open' : ''}><summary>${esc(title)}</summary><div class="dbody">${inner}</div></details>`;
}
function ratingGroup(path, cur, dis) {
  return `<div class="rate" role="group" aria-label="${esc(tr('Rating'))}">${RK.map(k => `<button type="button" class="rb r${k} ${cur === k ? 'on' : ''}" data-act="rate" data-path="${path}" data-val="${k}" aria-pressed="${cur === k}" ${dis ? 'disabled' : ''}>${esc(rl(k))}</button>`).join('')}</div>`;
}
function ta(id, path, val, rows, dis) {
  return `<div class="ta"><textarea id="${id}" data-path="${path}" rows="${rows || 3}" ${dis ? 'disabled' : ''}>${esc(val || '')}</textarea>${dis ? '' : mic(id)}</div>`;
}
function ratingPill(k) { return k === 'N' ? `<span class="pill rN">${tr('Not observed')}</span>` : k ? `<span class="pill r${k}">${esc(rl(k))}</span>` : `<span class="pill none">${tr('Not rated')}</span>`; }
function refKeyHtml(n) {
  const L = comp(n)[LANG];
  const list = a => a.length ? `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
  return `<h5>${tr('Key elements')}</h5><ol>${L.ke.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
  <h5>${tr('Possible teacher evidence')}</h5>${list(L.te)}
  ${L.se.length ? `<h5>${tr('Possible outcomes (student evidence)')}</h5><p class="note">${tr('Cannot be used on its own for a summary judgement.')}</p>${list(L.se)}` : ''}`;
}
function refDescHtml(n, cur) {
  const L = comp(n)[LANG];
  const list = a => a.length ? `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
  return `<div class="dgrid">${RK.map(k => `<div class="dcol r${k} ${cur === k ? 'cur' : ''}"><h6>${esc(rl(k))}</h6>${list(L.desc[k])}</div>`).join('')}</div>`;
}
function refHtml(n, cur) { return refKeyHtml(n) + `<h5>${tr('Evaluation descriptors')}</h5>` + refDescHtml(n, cur); }
function refDetails(key, n, cur) {
  return details(key + '-k', tr('Key elements, possible teacher evidence and possible outcomes'), refKeyHtml(n)) + details(key + '-d', tr('Evaluation descriptors'), refDescHtml(n, cur));
}
const AREAS = [['Fundamental competencies', [1, 2]], ['Area 1: Working with and for students', [3, 4, 5, 6, 7, 8]], ['Area 2: Collaborative professionalism', [9, 10]], ['Area 3: Inherent in teachers\' professionalism', [11, 13]], ['Cross-curricular competencies', [12]]];
function m100Note(c) {
  if (c.kind !== 'regular' || pathwayOf(c) !== 'two') return '';
  return `<div class="callout">${tr('Phases 2 and 3 (the classroom visit and the dialogue and review) should be completed within the first 100 days of the school calendar, by {d}.', { d: windows(c).m100 })}${CONTRACT_TYPE(c) ? ' <b>' + tr('For E3, E4 and E8 contracts, it is recommended to do it even earlier.') + '</b>' : ''}</div>`;
}
function sameWarn(c, ph) {
  if (c.kind === 'long') { const L = (c.lfRep || { v: [], c: [] })[ph === 'v' ? 'v' : 'c']; if (!L.length) return '';
    const done = L.every(n => lfSel(c, n).score), same = L.every(n => lfSel(c, n).score === lfSel(c, n).first);
    return done && same ? `<div class="callout warn">${tr('You have not changed any of the pre-filled scores. If the repeat did not change your assessment, confirm that the scores still stand before you continue.')}</div>` : ''; }
  const snap = (c.repSnap || {})[ph]; if (!snap) return ''; const set = setFor(c, ph); if (!set.length) return '';
  const r = c[ph].ratings, done = set.every(n => r[n]), same = set.every(n => r[n] === snap[n]);
  return done && same ? `<div class="callout warn">${tr('You have not changed any of the pre-filled ratings. If the repeat did not change your assessment, confirm that the ratings still stand before you continue.')}</div>` : '';
}
function areaCards(c, set, ph) { return AREAS.map(a => { const L = a[1].filter(n => set.includes(n)); return L.length ? `<h3 class="sec">${tr(a[0])}</h3>${L.map(n => compCard(c, n, ph)).join('')}` : ''; }).join(''); }
function compCard(c, n, ph, dis) {
  const r = c[ph].ratings[n] || '', cm = c[ph].comments[n] || '', need = BU(r), want = !!c[ph].wants[n] || !!cm || need;
  return `<article class="comp ${r ? 'rated r' + r : ''}" id="cc-${ph}-${n}">
    <header><span class="num">${n}</span><div><h4>${esc(ctitle(n))}</h4><p class="aim">${esc(comp(n).aim[LANG])}</p></div>${ratingPill(r)}</header>
    ${ratingGroup(ph + '.ratings.' + n, r, dis)}
    ${(ph.startsWith('m2') && splitSets(c) && n !== 12) || (ph.startsWith('m1') && n === 4) ? '' : `<label class="check na"><input type="checkbox" data-na="${ph}:${n}" ${r === 'N' ? 'checked' : ''} ${dis ? 'disabled' : ''}> ${tr('Not observed on this visit')}</label>`}
    <label class="check wantc"><input type="checkbox" data-path="${ph}.wants.${n}" ${want ? 'checked' : ''} ${dis || need ? 'disabled' : ''}> ${need ? tr('An explanation is required for a Basic or Unsatisfactory score') : tr('I will add an individual comment for this competency')}</label>
    ${want ? `<label class="lbl" for="t-${ph}-${n}">${need ? tr('Explain this score (required)') : tr('Comment supporting the score')}</label>${need ? `<p class="note">${tr('Describe what you observed, why it falls short of Proficient and what the teacher can do. A short phrase is not enough.')}</p>` : ''}${ta('t-' + ph + '-' + n, ph + '.comments.' + n, cm, 3, dis)}` : ''}
    ${refDetails(ph + '-' + n, n, r)}
  </article>`;
}
function supportCard(c) {
  if (!NEEDS_SUPPORT(c)) return '';
  const s = c.support, t = c.tplan, so = (v, cur, lab) => `<option value="${v}" ${cur === v ? 'selected' : ''}>${tr(lab)}</option>`;
  const planned = c.kind === 'long' ? `<div class="callout"><b>${tr('Confirmed professional development plan for the year')}</b><p>${esc(c.plan.measures || '—')}</p><p class="note">${tr('Follow-up meeting notes: {n}', { n: c.notes.length })}</p></div>` : '';
  const review = `<div class="card"><h3>${tr('Review of support measures')}</h3><p class="note">${tr('Record what the school and the board offered to help the teacher, and whether it was delivered. This stays in the file.')}</p>${planned}
    <label class="lbl" for="sup-o">${tr('Support measures offered (mentor, release time, resources, training)')}</label>${ta('sup-o', 'support.offered', s.offered, 3)}
    <div class="grid3"><div><label class="lbl" for="sup-b">${tr('Offered by')}</label><input id="sup-b" type="text" data-path="support.by" value="${esc(s.by)}"></div>
    <div><label class="lbl" for="sup-d">${tr('Was it delivered?')}</label><select id="sup-d" data-path="support.delivered">${so('', s.delivered, 'Choose')}${so('yes', s.delivered, 'Offered and delivered')}${so('part', s.delivered, 'Offered, partly delivered')}${so('no', s.delivered, 'Offered, not delivered')}${so('none', s.delivered, 'No support offered')}</select></div></div>
    <label class="lbl" for="sup-n">${tr('Notes on the support')}</label>${ta('sup-n', 'support.notes', s.notes, 2)}</div>`;
  if (c.kind === 'long') return review;
  return `<div class="card"><h3>${tr('Plan for the upcoming year')}</h3><p class="note">${tr('Entered by the teacher in their own view before the evaluation is shared.')}</p>
    <label class="lbl" for="tp-p">${tr('How the teacher plans to address the concerns')}</label>${ta('tp-p', 'tplan.plan', t.plan, 3, true)}
    <label class="lbl" for="tp-d">${tr('Will the teacher use professional development funds?')}</label><select id="tp-d" data-path="tplan.pd" disabled>${so('', t.pd, 'Choose')}${so('yes', t.pd, 'Yes')}${so('no', t.pd, 'No')}${so('undecided', t.pd, 'Undecided')}</select>
    <label class="lbl" for="tp-f">${tr('How the teacher may use flexible time in the collective agreement to address the concerns')}</label>${ta('tp-f', 'tplan.flex', t.flex, 3, true)}</div>`;
}
const FUNDS = { yes: 'Yes', no: 'No', undecided: 'Undecided' };
function planReadOnly(c) {
  const p = c.plan;
  return `<dl class="dl"><dt>${tr('Proposed professional development plan')}</dt><dd>${esc(p.pd || '—')}</dd><dt>${tr('Will the teacher use professional development funds?')}</dt><dd>${esc(tr(FUNDS[p.funds] || 'Choose'))}</dd><dt>${tr('How the teacher may use flexible time in the collective agreement')}</dt><dd>${esc(p.flex || '—')}</dd></dl>`;
}
function confirmedReadOnly(c) {
  const p = c.plan, dec = { yes: 'Approved as proposed', part: 'Approved with changes', no: 'Not approved' };
  return `<div class="callout good"><b>${tr('Professional development plan confirmed on {d}', { d: p.confirmedAt })}</b></div><dl class="dl"><dt>${tr('Administrator\'s review')}</dt><dd>${esc(p.review)}</dd><dt>${tr('Confirmed support measures for the school year')}</dt><dd>${esc(p.measures)}</dd><dt>${tr('Professional development plan')}</dt><dd>${esc(tr(dec[p.pdDecision] || 'Choose'))}${p.pdNote ? ' · ' + esc(p.pdNote) : ''}</dd></dl>`;
}
function notesList(c) {
  return c.notes.length ? `<ul class="files notes">${c.notes.map(n => `<li><b>${esc(n.date)}</b> · ${esc(n.by)}<br>${esc(n.text)}</li>`).join('')}</ul>` : `<p class="note">${tr('No follow-up meeting notes yet.')}</p>`;
}
function generalBox(c, ph, dis) {
  return `<div class="card general"><h3>${tr('General comments')}</h3><p class="note">${tr('Overall comments on this visit. Optional.')}</p>${ta('gen-' + ph, ph + '.general', c[ph].general, 4, dis)}</div>`;
}
function lfCard(c, n, phase, dis, mode) {
  const s = lfSel(c, n), L = comp(n)[LANG], pre = preTicked(c, n), prev = c.prev ? c.prev.ratings[n] : null;
  const nSel = Object.keys(s.sel).filter(k => s.sel[k]).length;
  const short = v => (v || '').trim().length < MINC;
  const rows = L.ke.map((ke, i) => {
    const on = !!s.sel[i];
    const cm = phase === 1 ? s.c1[i] : s.c2[i];
    const canTick = phase === 1 && !dis;
    return `<div class="kerow ${on ? 'on' : 'off'}">
      <label class="kecell"><input type="checkbox" data-path="lf.${n}.sel.${i}" ${on ? 'checked' : ''} ${canTick ? '' : 'disabled'}><span>${esc(ke)} ${pre.includes(i) ? `<em class="pretick">${tr('Pre-ticked by the previous evaluator')}</em>` : ''}</span></label>
      <div class="kecom">${on ? ta('lf-' + phase + '-' + n + '-' + i, 'lf.' + n + '.c' + phase + '.' + i, cm, 2, dis) : `<p class="note">${tr('Not evaluated')}</p>`}</div></div>`;
  }).join('');
  const tail = `<label class="lbl" for="lfs-${n}">${tr('Summary comment (required: explain this score)')}</label>${ta('lfs-' + n, 'lf.' + n + '.summary', s.summary, 3, dis)}${!!s.score && short(s.summary) && !dis ? `<p class="note warn">${tr('Explain this score before continuing (at least {n} characters).', { n: MINC })}</p>` : ''}
    <label class="lbl">${tr('Score for this competency')}</label>${ratingGroup('lf.' + n + '.score', s.score, dis || nSel < 1)}
    <p class="note">${tr('The score is the principal\'s judgment against the four descriptors. It is not an average.')}</p>`;
  const na12 = n === 12 && mode === 'v' && phase === 1;
  if (na12 && s.na) return `<article class="comp lf"><header><span class="num">${n}</span><div><h4>${esc(ctitle(n))}</h4></div></header><label class="check na"><input type="checkbox" data-path="lf.12.na" checked ${dis ? 'disabled' : ''}> ${tr('Not observed at this visit')}</label><p class="note">${tr('Competency 12 moves to the professional conversation.')}</p></article>`;
  return `<article class="comp lf ${s.score ? 'rated r' + s.score : ''}">
    <header><span class="num">${n}</span><div><h4>${esc(ctitle(n))}</h4><p class="aim">${tr('Previous rating')}: ${prev ? `<span class="pill rect r${prev}">${esc(rl(prev))}</span>` : '—'}</p></div>
      <span class="pill cnt">${tr('Evaluating {a} of {b}', { a: nSel, b: L.ke.length })}</span></header>
    ${na12 ? `<label class="check na"><input type="checkbox" data-path="lf.12.na" ${dis ? 'disabled' : ''}> ${tr('Not observed at this visit')}</label>` : ''}
    ${phase === 1 ? `<p class="note">${tr('Tick each key element you are evaluating (at least one) and write comments beside it.')}</p>` : ''}
    <div class="kegrid">${rows}</div>${tail}
    ${refDetails('lfref-' + phase + '-' + n, n, s.score)}
  </article>`;
}
function topbar() {
  const roles = [['principal', 'Principal'], ['vp', 'Vice-principal'], ['teacher', 'Teacher'], ['hr', 'Human Resources'], ['rd', 'Regional Director'], ['esd', 'Educational Services Department']];
  const noti = S.outbox.length;
  return `<header class="top"><div class="brand"><div><b>${tr('Teacher Evaluation Tool')}</b><small>${tr('Prototype with fictional data. Nothing is saved.')}</small></div></div>
  <div class="ctl">
    <label>${tr('View as')} <select id="role" data-act-change="role">${roles.map(r => `<option value="${r[0]}" ${S.role === r[0] ? 'selected' : ''}>${tr(r[1])}</option>`).join('')}</select></label>
    ${(S.role === 'principal' || S.role === 'vp') ? `<label>${tr('School')} <select id="school" data-act-change="school">${SCHOOLS.map(x => `<option ${S.school === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>` : ''}
    ${S.role === 'teacher' ? `<label>${tr('Teacher')} <select id="tsel" data-act-change="tsel">${Object.values(S.cases).filter(c => pathwayOf(c) !== 'none').map(c => `<option value="${c.id}" ${S.tcase === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>` : ''}
    <div class="seg" role="group" aria-label="Language"><button type="button" class="${LANG === 'en' ? 'on' : ''}" data-act="lang" data-arg="en">EN</button><button type="button" class="${LANG === 'fr' ? 'on' : ''}" data-act="lang" data-arg="fr">FR</button></div>
    <button type="button" class="btn ghost" data-act="outbox">${tr('Emails sent')} <span class="badge">${noti}</span></button>
  </div></header>`;
}
function demobar() {
  return `<div class="demo"><span>${tr('Demo date')}: <b>${S.today}</b></span>
  <button type="button" data-act="adv" data-arg="1">${tr('+1 business day')}</button><button type="button" data-act="adv" data-arg="5">${tr('+5 business days')}</button><button type="button" data-act="jump" data-arg="2026-12-14">${tr('Jump to 14 Dec')}</button><button type="button" data-act="jump" data-arg="2027-05-03">${tr('Jump to 3 May')}</button><button type="button" data-act="jump" data-arg="2027-06-01">${tr('Jump to 1 June')}</button>
  <span class="sp"></span><button type="button" data-act="reset">${tr('Reset demo')}</button></div>`;
}
function body() {
  if (S.role === 'teacher') return teacherView();
  if (S.role === 'hr') return hrView();
  if (S.role === 'esd') return esdView();
  if (S.role === 'rd') return esdView(true);
  return S.view === 'case' ? caseView() : homeView();
}
/* ---------- Principal home ---------- */
function homeView() {
  const rows = Object.values(S.cases).filter(c => evalSchool(c) === S.school);
  const tr_ = rows.map(c => {
    const p = pathwayOf(c), w = windows(c), st = stageLabel(c);
    const rem = p !== 'none' && c.stage === 'draft' && !c.r1done && schoolCount(S.today, w.v1) <= 20 && c.start <= S.today;
    return `<tr><td><b>${esc(c.name)}</b><br>${c.note && c.cycle === 'Contract' ? '' : `<small>${esc(tr(c.cycle))}</small>`}${c.note ? `${c.cycle === 'Contract' ? '' : '<br>'}<small class="hint">${esc(tr(c.note))}</small>` : ''}</td><td>${c.contract}</td><td>${esc(tr(PWLAB[p]))}${c.waived ? '<br><small>' + tr('Second visit waived') + '</small>' : ''}${c.reduced ? '<br><small>' + tr('Reduced to a single round') + '</small>' : ''}</td>
      <td>${p === 'none' ? '—' : `${tr('Visit 1 by')} <span style="white-space:nowrap">${w.v1}</span>${p !== 'one' ? `<br>${tr('Visit 2 by')} <span style="white-space:nowrap">${w.v2}</span>` : ''}`}</td>
      <td>${chip(tr(st), st === 'Locked' ? 'good' : st === 'No evaluation' ? '' : 'info')}${rem ? ' ' + chip(tr('Window closing'), 'warn') : ''}</td>
      <td class="acts">${p === 'none' ? (totalDays(c) < 40 && c.extend !== 1 ? `<button type="button" class="btn sm" data-act="extend" data-arg="${c.id}">${tr('Simulate PAIE extension')}</button>` : '') : `<button type="button" class="btn sm primary" data-act="open" data-arg="${c.id}">${c.stage === 'locked' ? tr('View') : tr('Open')}</button>`}
</td></tr>`;
  }).join('');
  return `<section class="page"><h1>${tr('Evaluations due at {school}', { school: S.school })}</h1>
  <p class="lede">${tr('The list comes from PAIE and refreshes every evening. Principals cannot add teachers. HR can add or defer a teacher.')}</p>
  <div class="tablewrap"><table class="tbl"><thead><tr><th>${tr('Teacher')}</th><th>${tr('Contract')}</th><th>${tr('Pathway')}</th><th>${tr('Visit windows (guiding principles)')}</th><th>${tr('Status')}</th><th></th></tr></thead><tbody>${tr_ || `<tr><td colspan="6">${tr('No teachers due.')}</td></tr>`}</tbody></table></div>
  <p class="note">${tr('First visit within 60 school days of the start of the school year (E1, E2) or of the contract (E3, E4, E8). The first conversation is targeted within 100 school days, or by April 30 if that comes first. The whole evaluation is due by April 30. After that date E1 and E2 evaluations have until May 31, and E3, E4 and E8 evaluations are marked incomplete. Windows are guiding principles and never block you.')}</p></section>`;
}
/* ---------- Workspace ---------- */
const STEPN = {
  1: 'Profile & Context', 2: 'M1 Classroom Macro (first visit)', 3: 'M1 Debrief meeting', 4: 'M2 Evidence Review (Professional Conversation)', 5: 'M2 Dialogue meeting', 6: 'Summary & Outcome', 7: 'Finalize, Share & Lock',
  10: 'M1 Classroom Macro (repeat visit)', 11: 'M1 Debrief meeting (repeat)', 12: 'M2 Evidence Review (repeat)', 13: 'M2 Dialogue meeting (repeat)'
};
const STEPN_X = { 8: 'Professional development plan', 9: 'Follow-up meetings' };
const STEPN_LF = { 2: 'In-depth evaluations: classroom visit', 4: 'In-depth evaluations: professional conversation', 10: 'In-depth evaluations: repeat classroom visit', 12: 'In-depth evaluations: repeat professional conversation' };
const PHASE = { 1: 'Phase 1: Setup', 2: 'Phase 2: Classroom visit', 3: 'Phase 3: Dialogue & review', 4: 'Phase 4: Synthesis', R1: 'Phase 4: Repeat classroom visit', R2: 'Phase 5: Repeat dialogue & review' };
function stepName(c, s) { return tr((c.kind === 'long' && STEPN_LF[s]) || STEPN_X[s] || STEPN[s]); }
function caseView() {
  const c = CUR(); const steps = stepsOf(c); if (!steps.includes(c.step) && !(c.kind === 'long' && c.step === 9)) c.step = steps[steps.length - 1];
  const ph = s => (s === 1 || s === 8 ? 1 : s === 10 || s === 11 ? 'R1' : s === 12 || s === 13 ? 'R2' : s <= 3 ? 2 : s <= 5 ? 3 : 4);
  let last = 0; const nav = steps.map((s, ix) => { const p = ph(s); const head = p !== last ? `<div class="phase">${tr(p === 4 && c.extra ? 'Phase 6: Synthesis' : PHASE[p])}</div>` : ''; last = p; return head + `<button type="button" class="step ${c.step === s ? 'on' : ''}" data-act="step" data-arg="${s}"><span class="n">${ix + 1}</span>${esc(stepName(c, s))}</button>`; }).join('') + (c.kind === 'long' ? `<div class="phase">${tr('Throughout the year')}</div><button type="button" class="step ${c.step === 9 ? 'on' : ''}" data-act="step" data-arg="9"><span class="n">+</span>${tr('Follow-up meetings')}${c.notes.length ? ' (' + c.notes.length + ')' : ''}</button>` : '');
  const locked = c.stage === 'locked', vpRO = S.role === 'vp' && c.kind === 'long';
  return `<div class="ws"><nav class="steps" aria-label="${tr('Steps')}"><button type="button" class="back" data-act="home">← ${tr('All evaluations')}</button><div class="who"><b>${esc(c.name)}</b><small>${esc(c.school)} · ${c.contract}</small></div>${nav}</nav>
  <section class="stage"><div class="bar"><div><h2>${c.step === 9 ? '' : tr('Step {n}', { n: steps.indexOf(c.step) + 1 }) + ': '}${esc(stepName(c, c.step))}</h2><div class="chips">${chip(tr(PWLAB[pathwayOf(c)]), 'info')}${chip(tr(stageLabel(c)), locked ? 'good' : '')}${c.waived ? chip(tr('Second visit waived'), 'good') : ''}</div></div>
  <div class="saved"><span class="dot"></span>${tr('Saved to the board database at {t}', { t: NOW() })}<button type="button" class="btn ghost sm" data-act="home">${tr('Save & pause')}</button>${c.stage !== 'draft' ? `<button type="button" class="btn ghost sm" data-act="pdf">${tr('Download PDF')}</button>` : ''}<button type="button" class="btn ghost sm" data-act="print">${tr('Print')}</button></div></div>
  ${locked ? `<div class="callout good">${tr('This evaluation is locked. It can only be reopened by HR, with a logged reason.')}</div>` : ''}
  ${vpRO ? `<div class="callout">${tr('You can view this in-depth evaluation and add notes for meetings. Only the principal completes it.')}</div>` : ''}
  <div class="content ${locked || vpRO ? 'ro' : ''}">${STEPS[c.step](c)}</div></section></div>`;
}
function navBtns(c, prev, next, label) {
  if (c.kind === 'long') { const st = stepsOf(c), ix = st.indexOf(c.step); if (ix >= 0) { if (prev) prev = st[ix - 1] || 0; if (next) next = st[ix + 1] || 0; } }
  return `<div class="nav2">${prev ? `<button type="button" class="btn" data-act="step" data-arg="${prev}">← ${tr('Back')}</button>` : '<span></span>'}${next ? `<button type="button" class="btn primary" data-act="step" data-arg="${next}">${label || tr('Continue')} →</button>` : ''}</div>`;
}
function demoFill(c, ph) {
  return `<div class="demofill"><b>${tr('Demo shortcut')}</b>
  <button type="button" class="btn sm" data-act="fill" data-arg="${ph}:P">${setFor(c, ph).length === 13 ? tr('Rate all 13 Proficient or Distinguished') : tr('Rate all competencies for this visit Proficient or Distinguished')}</button>
  <button type="button" class="btn sm" data-act="fill" data-arg="${ph}:X">${tr('Rate with concerns (1 Unsatisfactory, 2 Basic)')}</button></div>`;
}
const STEPS = {
  8(c) {
    const p = c.plan, conf = p.status === 'confirmed';
    const teacherPart = p.status === 'draft'
      ? `<div class="callout">${tr('Waiting for the teacher to submit a proposed professional development plan for the year. The teacher enters it in their own view.')} <button type="button" class="btn sm ghost" data-act="demoplan">${tr('Demo: teacher submits a plan')}</button></div>`
      : `<div class="card"><h3>${tr('Teacher\'s proposed plan')}</h3><p class="note">${tr('Submitted on {d}.', { d: p.submittedAt })}</p>${planReadOnly(c)}</div>`;
    const decide = (p.status === 'draft') ? '' : conf ? `<div class="card"><h3>${tr('Confirmed professional development plan for the school year')}</h3>${confirmedReadOnly(c)}</div>`
      : `<div class="card"><h3>${tr('Review and confirm the professional development plan')}</h3><p class="note">${tr('The teacher sees this once you confirm it.')}</p>
        <label class="lbl" for="pl-r">${tr('Your review of the proposed plan')}</label>${ta('pl-r', 'plan.review', p.review, 3)}
        <label class="lbl" for="pl-m">${tr('Support measures for the school year (mentor, release time, resources, training; who and when)')}</label>${ta('pl-m', 'plan.measures', p.measures, 4)}
        <label class="lbl" for="pl-d">${tr('Professional development plan')}</label><select id="pl-d" data-path="plan.pdDecision"><option value="">${tr('Choose')}</option>${[['yes', 'Approved as proposed'], ['part', 'Approved with changes'], ['no', 'Not approved']].map(o => `<option value="${o[0]}" ${p.pdDecision === o[0] ? 'selected' : ''}>${tr(o[1])}</option>`).join('')}</select>
        <label class="lbl" for="pl-n">${tr('Changes or comments on the professional development plan')}</label>${ta('pl-n', 'plan.pdNote', p.pdNote, 2)}
        <div class="row"><button type="button" class="btn primary" data-act="planconfirm">${tr('Confirm the professional development plan')}</button></div></div>`;
    return `<p class="lede">${tr('Before the visits, the teacher proposes a professional development plan for the year. You review it, then confirm the professional development plan. Follow-up meetings during the year are recorded under Follow-up meetings.')}</p>${teacherPart}${decide}${navBtns(c, 1, 2)}`;
  },
  9(c) {
    S.noteDraft = S.noteDraft || { date: '', text: '' };
    return `<p class="lede">${tr('Record a note after each follow-up meeting about the support measures. You can add notes at any point in the year. The teacher can read every note.')}</p>
    ${c.plan.status === 'confirmed' ? `<div class="card"><h3>${tr('Confirmed professional development plan for the school year')}</h3><p>${esc(c.plan.measures)}</p></div>` : `<div class="callout warn">${tr('The professional development plan is not confirmed yet (step 2).')}</div>`}
    <div class="card allow"><h3>${tr('Add a note')}</h3><div class="grid3"><div><label class="lbl" for="nt-d">${tr('Meeting date')}</label><input id="nt-d" type="date" data-path="S.noteDraft.date" value="${esc(S.noteDraft.date)}"></div></div>
      <label class="lbl" for="nt-t">${tr('Notes from the follow-up meeting')}</label>${ta('nt-t', 'S.noteDraft.text', S.noteDraft.text, 4)}
      <p class="note">${tr('Visible to the teacher. The teacher is notified (N22).')}</p><div class="row"><button type="button" class="btn primary" data-act="noteadd">${tr('Add the note')}</button></div></div>
    <div class="card"><h3>${tr('Follow-up meeting notes')}</h3>${notesList(c)}</div>`;
  },
  1(c) {
    const p = pathwayOf(c), w = windows(c), days = schoolCount(c.start, c.end < S.today ? c.end : S.today);
    const two = c.secondSchool ? `<div class="callout">${tr('Teacher in two schools: the school with the larger assignment in PAIE evaluates (Demo School B, 0.6 against Demo School A, 0.4). HR can override.')} ${S.exceptions.overrides[c.id] ? chip(tr('Overridden by HR'), 'warn') : ''}</div>` : '';
    const prev = c.prev ? `<button type="button" class="linkbtn" data-act="modal" data-arg="prev">${tr('Last evaluation in the tool: {y}', { y: c.prev.year })}</button> <span class="note">· ${tr('Completed by')} ${esc(c.prev.by || '')}</span>` : `<span class="note">${tr('No evaluation in the tool yet. Only evaluations done in the tool count.')}</span>`;
    const leave = p === 'two' && c.kind === 'regular' ? `<div class="callout ${c.leaveDays >= 80 ? 'warn' : ''}">${tr('PAIE absence record')}: <b>${c.leaveDays}</b> ${tr('school days of absence')}.
      ${c.leaveDays >= 80 ? `${tr('The principal may reduce the evaluation to a single round (visit and conversation, no repeat). No medical information is entered or stored.')} ${c.reduced ? chip(tr('Reduced to one visit'), 'good') : `<button type="button" class="btn sm" data-act="reduce">${tr('Reduce to a single round')}</button>`}` : `<button type="button" class="btn sm ghost" data-act="simleave">${tr('Demo: simulate 85 school days of absence')}</button>`}</div>` : '';
    const dec = c.absence.decision;
    const absent = c.kind === 'long' ? `<div class="callout ${c.leaveDays > 80 ? 'warn' : ''}">${tr('PAIE absence record')}: <b>${c.leaveDays}</b> ${tr('school days of absence')}. ${dec ? chip(dec === 'next' ? tr('Continues next year') : tr('Completing this year on the evidence gathered'), 'info') : c.leaveDays > 80 ? `<button type="button" class="btn sm" data-act="absopen">${tr('Decide what happens next')}</button>` : `<button type="button" class="btn sm ghost" data-act="simleave">${tr('Demo: simulate 85 school days of absence')}</button>`}</div>` : '';
    const flagged = c.kind === 'long' ? `<div class="callout warn"><b>${tr('Areas of concern from the previous evaluation')}</b><ul class="flaglist">${c.flagged.map(n => `<li>${tr('Competency')} ${n} · ${esc(ctitle(n))}</li>`).join('')}</ul><p class="note">${tr('Only these competencies are evaluated, on the in-depth evaluation, with two visits.')}</p><p class="note">${tr('The macro rubric evaluation that would be due this year is not done. The open in-depth evaluation takes precedence.')}</p></div>` : '';
    return `<div class="grid2"><div class="card"><h3>${tr('From PAIE')}</h3><dl class="dl">
      <dt>${tr('Teacher')}</dt><dd>${esc(c.name)}</dd><dt>${tr('Work location')}</dt><dd>${esc(evalSchool(c))}</dd><dt>${tr('Contract')}</dt><dd>${c.contract} · ${c.start} → ${c.end}</dd>
      <dt>${tr('School days so far')}</dt><dd>${days}</dd>${c.prior.length ? `<dt>${tr('Running total at this school (this school year)')}</dt><dd>${totalDays(c)} ${tr('school days')}<br><small>${c.prior.map(x => x.start + ' → ' + x.end + ': ' + x.days).join('<br>')}<br>${c.start} → ${c.end}: ${c.days}</small></dd>` : ''}<dt>${tr('Evaluation cycle')}</dt><dd>${esc(tr(c.cycle))}</dd><dt>${tr('Pathway')}</dt><dd>${esc(tr(PWLAB[p]))}</dd>
      ${p !== 'none' ? `<dt>${tr('Visit 1 expected by')}</dt><dd>${w.v1}</dd>${p !== 'one' ? `<dt>${tr('M2 conversation expected by')}</dt><dd>${w.v2}</dd>` : ''}` : ''}</dl>
      <p class="note">${tr('The teacher, the school and the pathway come from PAIE. The tool picks the pathway automatically.')}</p>${two}</div>
    <div class="card"><h3>${tr('Evaluator and history')}</h3>
      ${c.kind === 'long' ? `<div class="callout"><b>${tr('In-depth evaluation')}</b>: ${tr('The principal completes this evaluation and cannot delegate it. A vice-principal can view it and add notes for meetings.')}</div>` : `<label class="lbl" for="vp">${tr('Vice-principal acting for the principal (optional)')}</label>
      <select id="vp" data-path="vp"><option value="">${tr('None')}</option>${VPS[evalSchool(c)].map(v => `<option ${c.vp === v ? 'selected' : ''}>${v}</option>`).join('')}</select>
      <p class="note">${tr('The list comes from PAIE (work location and supervisor). A vice-principal assigned here is copied on every later notice.')}</p>`}
      <h4>${tr('Previous evaluation')}</h4>${prev}</div></div>${m100Note(c)}${leave}${absent}${flagged}${navBtns(c, 0, 2)}`;
  },
  2(c) {
    const od = `<div class="card allow"><label class="lbl" for="od">${tr('Observation date (first visit)')}</label><input id="od" type="date" data-path="m1.date" value="${esc(c.m1.date)}"></div>`;
    if (c.kind === 'long') { const L = lfVisitShow(c); return `${od}<p class="lede">${tr('Classroom visit: in-depth evaluations for the flagged competencies that are evaluated in the classroom. Tick the key elements you evaluate, comment beside them, write the summary comment and choose a score for each.')}</p>${L.length ? L.map(n => lfCard(c, n, 1, false, 'v')).join('') : `<div class="callout">${tr('No flagged competency is evaluated at the classroom visit.')}</div>`}${generalBox(c, 'm1')}${navBtns(c, 1, 3)}`; }
    if (splitSets(c)) return `${od}<p class="lede">${tr('First visit: rate these competencies and add a comment to support each score. The other competencies are rated at the M2 professional conversation. Competency 12 moves to the conversation if it is not observed at this visit.')}</p>${demoFill(c, 'm1')}${areaCards(c, setFor(c, 'm1'), 'm1')}${generalBox(c, 'm1')}${navBtns(c, 1, 3)}`;
    return `${od}${m100Note(c)}<p class="lede">${tr('Rate each competency and add a comment to support the score.')}</p>${demoFill(c, 'm1')}${areaCards(c, ALL13, 'm1')}${generalBox(c, 'm1')}${navBtns(c, 1, 3)}`;
  },
  10(c) {
    if (c.kind === 'long') { const L = (c.lfRep || { v: [] }).v; return `<div class="callout warn">${tr('A repeat classroom visit is required for the competencies below, which were rated Basic or Unsatisfactory. The previous comments and score are already filled in: change any that no longer fit. The latest rating counts.')}</div><div class="card allow"><label class="lbl" for="od2">${tr('Observation date (additional visit)')}</label><input id="od2" type="date" data-path="m1b.date" value="${esc(c.m1b.date)}"></div>${L.map(n => lfCard(c, n, 2, false, 'v')).join('')}${sameWarn(c, 'v')}${navBtns(c, 5, 11)}`; }
    const od = `<div class="card allow"><label class="lbl" for="od2">${tr('Observation date (additional visit)')}</label><input id="od2" type="date" data-path="m1b.date" value="${esc(c.m1b.date)}"></div>`;
    return `<div class="callout warn">${tr('An additional visit is required: after the M1 and M2 phases, the ratings show one Unsatisfactory or three or more Basic. Repeat the classroom visit. The previous ratings and comments are already selected: change any that no longer fit. The latest rating for each competency counts.')}</div>${od}<p class="lede">${tr('Additional visit: rate these competencies again and add a comment to support each score.')}</p>${demoFill(c, 'm1b')}${areaCards(c, setFor(c, 'm1b'), 'm1b')}${sameWarn(c, 'm1b')}${generalBox(c, 'm1b')}${navBtns(c, 5, 11)}`;
  },
  11(c) { return debrief(c, 3); },
  12(c) {
    if (c.kind === 'long') { const L = (c.lfRep || { c: [] }).c; return `<div class="callout warn">${tr('A repeat professional conversation is required for the competencies below, which were rated Basic or Unsatisfactory. The previous comments and score are already filled in: change any that no longer fit. The latest rating counts.')}</div>${L.map(n => lfCard(c, n, 2, false, 'c')).join('')}${sameWarn(c, 'c')}${navBtns(c, 11, 13)}`; }
    return `<p class="lede">${tr('Repeat of the professional conversation and evidence review: rate these competencies again. The previous ratings and comments are already selected: change any that no longer fit. The latest rating for each competency counts.')}</p>${demoFill(c, 'm2b')}${areaCards(c, setFor(c, 'm2b'), 'm2b')}${sameWarn(c, 'm2b')}${generalBox(c, 'm2b')}${navBtns(c, 11, 13)}`;
  },
  13(c) { return debrief(c, 4); },
  3(c) { return debrief(c, 1); },
  4(c) {
    if (c.kind === 'long') { const L = lfConvSet(c); return `<p class="lede">${tr('Professional conversation: in-depth evaluations for the flagged competencies that are evaluated through conversation. Tick the key elements you evaluate, comment beside them, write the summary comment and choose a score for each.')}</p>${L.length ? L.map(n => lfCard(c, n, 1, false, 'c')).join('') : `<div class="callout">${tr('No flagged competency is evaluated through the conversation.')}</div>`}${generalBox(c, 'm2')}${navBtns(c, 3, 5)}`; }
    return `<p class="lede">${tr('Professional conversation and evidence review: rate these competencies and add a comment to support each score. Competency 12 appears here only if it was not observed at the classroom visit.')}</p>${demoFill(c, 'm2')}${areaCards(c, setFor(c, 'm2'), 'm2')}${generalBox(c, 'm2')}${navBtns(c, 3, 5)}`;
  },
  5(c) { return debrief(c, 2); },
  6(c) { return summary(c); },
  7(c) { return finalize(c); }
};
function noActions(c, k) {
  let sc;
  if (c.kind === 'long') sc = c.flagged.map(n => lfSel(c, n).score);
  else sc = Object.values(c[['', 'm1', 'm2', 'm1b', 'm2b'][k]].ratings);
  sc = sc.filter(x => x && x !== 'N');
  return sc.length > 0 && sc.every(x => x === 'P' || x === 'D');
}
function decisionHtml(d) {
  if (!d.decision) return '';
  return `<div class="callout good"><b>${tr('Principal\'s decision on the proposed actions')}:</b> ${d.decision === 'modify' ? tr('Approved with modifications') : tr('Approved')}${d.decision === 'modify' && d.mods ? `<p>${esc(d.mods)}</p>` : ''}</div>`;
}
function rqBlock(c, k) {
  const ph = ['m1', 'm2', 'm1b', 'm2b'][k - 1], list = c.kind === 'long' ? c.flagged : setFor(c, ph);
  const items = list.map(n => { const q = (comp(n)[LANG].rq || []); const r = c.kind === 'long' ? '' : (c[ph].ratings[n] || ''); return q.length ? `<h5>${n}. ${esc(ctitle(n))} ${r && r !== 'N' ? `<span class="pill rect r${r}">${esc(rl(r))}</span>` : ''}</h5><ul>${q.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''; }).join('');
  return items ? details('rq-' + k, tr('Reflective questions to support growth'), items) : '';
}
function debrief(c, k) {
  const d = c['d' + k], key = 'd' + k, p = pathwayOf(c), odd = k % 2 === 1;
  const all = RK.slice(2); const r = c.m1.ratings;
  const na = noActions(c, k), hasAct = (d.actions || '').trim().length > 0;
  const teacherIn = (d.refl || '').trim() || d.reflNone || hasAct || d.noc || (!odd && na);
  const reg = c.kind === 'regular' && p === 'two' && k === 1 && !c.r1done;
  const waive = '';
  const done = k === 1 ? `<div class="row"><button type="button" class="btn primary" data-act="r1">${p === 'one' ? tr('Complete the visit and go to the summary') : tr('Complete round 1 and notify the teacher')}</button></div>` : k === 3 ? `<div class="row"><button type="button" class="btn primary" data-act="r1b">${tr('Complete the additional visit')}</button></div>` : '';
  const acts = na ? `<div class="callout good">${tr('Every competency is Proficient or Distinguished, so there are no proposed actions to add.')}</div>`
    : `<label class="lbl" for="${key}a">${tr('Teacher\'s proposed actions')}</label>${ta(key + 'a', key + '.actions', d.actions, 4, true)}${!hasAct ? `<p class="note">${tr('Waiting for the teacher to add comments.')}</p>` : ''}
  <label class="lbl" for="${key}dc">${tr('Your decision on the proposed actions')}</label><select id="${key}dc" data-path="${key}.decision"><option value="">${tr('Choose')}</option><option value="approve" ${d.decision === 'approve' ? 'selected' : ''}>${tr('Approve')}</option><option value="modify" ${d.decision === 'modify' ? 'selected' : ''}>${tr('Approve with modifications')}</option></select>
  ${d.decision === 'modify' ? `<label class="lbl" for="${key}m">${tr('Modifications to the proposed actions (required)')}</label>${ta(key + 'm', key + '.mods', d.mods, 3)}` : ''}`;
  return `<div class="card"><div class="grid3"><div><label class="lbl" for="${key}d">${tr('Meeting date')}</label><input id="${key}d" type="date" data-path="${key}.date" value="${esc(d.date)}"></div></div>
  <div class="callout">${tr('Only the teacher can enter their comments. They add them in their own view after the observation.')}</div>${rqBlock(c, k)}
  ${odd ? '' : `<label class="lbl" for="${key}r">${tr('Evaluation evidence synthesis')}</label>${ta(key + 'r', key + '.synth', d.synth, 4)}`}
  <label class="lbl" for="${key}tr">${odd ? tr('Teacher\'s initial reflections and self-assessment') : tr('Teacher\'s comments on the M2 conversation')}</label>${ta(key + 'tr', key + '.refl', d.refl, 4, true)}${!d.refl ? `<p class="note">${d.reflNone ? tr('The teacher chose not to add comments.') : tr('Waiting for the teacher to add comments.')}</p>` : ''}
  ${acts}
  <label class="lbl" for="${key}f">${tr('Your final comment')}</label>${ta(key + 'f', key + '.final', d.final, 3)}
  <label class="check"><input type="checkbox" data-path="${key}.ack" ${d.ack ? 'checked' : ''}> ${tr('I confirm the meeting took place and the notes reflect the discussion.')}</label>
  <p class="note">${tr('The teacher confirms the same after the evaluation is shared with them.')}</p></div>${waive}${done}${navBtns(c, [0, 2, 4, 10, 12][k], [0, 0, 6, 0, 6][k])}`;
}
function summary(c) {
  if (c.kind === 'long') {
    const rows = c.flagged.map(n => { const s = lfSel(c, n); const sc = s.score; const out = !sc ? tr('Not scored') : ['P', 'D'].includes(sc) ? tr('Leaves the in-depth evaluation for this competency') : sc === 'B' ? tr('Stays on the in-depth evaluation for this competency') : tr('Stays on the in-depth evaluation and a meeting with HR is arranged'); return `<tr><td>${n}. ${esc(ctitle(n))}</td><td>${ratingPill(sc)}</td><td>${esc(out)}</td></tr>`; }).join('');
    const allP = c.flagged.every(n => ['P', 'D'].includes(lfSel(c, n).score));
    return `<p class="lede">${tr('The outcome follows from the scores. There is nothing to choose.')}</p><div class="tablewrap"><table class="tbl"><thead><tr><th>${tr('Competency')}</th><th>${tr('Global score')}</th><th>${tr('Outcome')}</th></tr></thead><tbody>${rows}</tbody></table></div>
    <div class="callout ${allP ? 'good' : 'warn'}">${allP ? tr('Every flagged competency is Proficient or Distinguished. The teacher returns to the macro rubric cycle: the following year counts as year 1.') : tr('At least one competency stays on the in-depth evaluation. Proficient is needed in each area to leave it.')}</div>${supportCard(c)}${navBtns(c, 5, 7)}`;
  }
  const r = finalRatings(c), f = flagOf(c), k = f.k, p = pathwayOf(c);
  const tbl = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(n => `<tr><td>${n}. ${esc(ctitle(n))}</td><td>${ratingPill(r[n])}</td></tr>`).join('');
  const when = (c.contract === 'E1' || c.contract === 'E2') ? tr('the start of the next school year') : tr('the start of the next contract');
  let flagBox;
  const isCt = CONTRACT_TYPE(c);
  if (k.none) flagBox = `<div class="callout warn">${tr('{n} competencies are not rated yet.', { n: k.none })}</div>`;
  else if (f.flagged && isCt) flagBox = `<div class="callout warn"><b>${tr('This is an unsuccessful evaluation.')}</b> ${tr('At least 1 Unsatisfactory or at least 3 Basic. There is no in-depth evaluation for this contract. The teacher receives notice N19 when the evaluation is shared.')}
    <ul class="flaglist">${f.list.map(n => `<li>${n} · ${esc(ctitle(n))}</li>`).join('')}</ul></div>`;
  else if (f.flagged) flagBox = `<div class="callout warn"><b>${tr('An in-depth evaluation is required.')}</b> ${tr('At least 1 Unsatisfactory or at least 3 Basic. Every competency rated Basic or Unsatisfactory is flagged. The teacher is notified at {when}.', { when })}
    <ul class="flaglist">${f.list.map(n => `<li>${n} · ${esc(ctitle(n))}</li>`).join('')}</ul></div>`;
  else flagBox = `<div class="callout good">${tr('No in-depth evaluation. The teacher stays on the regular cycle.')}</div>`;
  const setup = f.flagged && !k.none && !isCt ? `<div class="card"><h3>${tr('Set up next year\'s in-depth evaluation')}</h3><p class="note">${tr('Pre-tick the key elements of greatest concern. This only helps the next evaluator, who can change them. The notice to the teacher does not name them.')}</p>
    ${f.list.map(n => `<div class="preset"><b>${n}. ${esc(ctitle(n))}</b>${comp(n)[LANG].ke.map((ke, i) => `<label class="check"><input type="checkbox" data-pre="${n}:${i}" ${(c.nextLong[n] || []).includes(i) ? 'checked' : ''}> ${esc(ke)}</label>`).join('')}</div>`).join('')}</div>` : '';
  return `<p class="lede">${tr('The final ratings combine the M1 classroom visit and the M2 conversation. If a repeat takes place, the latest rating for each competency counts.')} ${tr('The result is automatic. There is no pathway to choose.')}</p>
  <div class="grid2"><div class="tablewrap"><table class="tbl"><thead><tr><th>${tr('Competency')}</th><th>${tr('Rating')}</th></tr></thead><tbody>${tbl}</tbody></table></div>
  <div><div class="tiles">${RK.map(x => `<div class="tile r${x}"><b>${k[x]}</b><span>${esc(rl(x))}</span></div>`).join('')}${k.na ? `<div class="tile rN"><b>${k.na}</b><span>${tr('Not observed')}</span></div>` : ''}</div>${flagBox}</div></div>${setup}${supportCard(c)}${navBtns(c, p === 'one' ? 3 : 5, 7)}`;
}
function readiness(c) {
  const miss = [], p = pathwayOf(c);
  if (c.kind === 'long') {
    c.flagged.forEach(n => { const s = lfSel(c, n); if (!Object.values(s.sel).some(Boolean)) miss.push(tr('Competency {n}: tick at least one key element', { n })); else if (!s.score) miss.push(tr('Competency {n}: choose a global score', { n })); });
  } else { const k = counts(finalRatings(c)); if (k.none) miss.push(tr('{n} competencies are not rated', { n: k.none })); }
  const short = v => (v || '').trim().length < MINC;
  if (c.kind === 'long') c.flagged.forEach(n => { const s = lfSel(c, n); if (!!s.score && short(s.summary)) miss.push(tr('Competency {n}: explain the score', { n })); });
  else ['m1'].concat(p === 'two' ? ['m2'] : []).concat(c.extra ? ['m1b', 'm2b'] : []).forEach(ph => setFor(c, ph).forEach(n => { if (BU(c[ph].ratings[n]) && short(c[ph].comments[n])) miss.push(tr('{ph}, competency {n}: explain the score', { ph: ph.toUpperCase(), n })); }));
  if (NEEDS_SUPPORT(c)) { if (c.kind === 'long' && (short(c.support.offered) || !c.support.delivered)) miss.push(tr('Review of support measures')); if (c.kind !== 'long' && (short(c.tplan.plan) || !c.tplan.pd || short(c.tplan.flex))) miss.push(tr('Plan for the upcoming year: waiting for the teacher')); }
  if (c.kind === 'long' && c.plan.status !== 'confirmed') miss.push(tr('Professional development plan (step 2): not yet confirmed'));
  [[1, c.d1], [2, c.d2]].concat(c.extra ? [[3, c.d3], [4, c.d4]] : []).forEach(a => { const d = a[1]; if (a[0] === 2 && (p === 'one' || (c.kind === 'long' && c.absence.decision === 'complete'))) return; if ((d.actions || '').trim() && !d.decision) miss.push(tr('Meeting {k}: decide on the teacher\'s proposed actions', { k: a[0] })); if (d.decision === 'modify' && short(d.mods)) miss.push(tr('Meeting {k}: describe the modifications', { k: a[0] })); });
  if (!c.d1.ack) miss.push(tr('Debrief meeting: acknowledgement missing'));
  if (p !== 'one' && !c.d2.ack && !(c.kind === 'long' && c.absence.decision === 'complete')) miss.push(tr('Dialogue meeting: acknowledgement missing'));
  if (!c.checks.long || !c.checks.feedback || !c.checks.questions) miss.push(tr('Complete the final checklist'));
  return miss;
}
function finalize(c) {
  const p = pathwayOf(c), f = flagOf(c);
  const chk = (key, txt) => `<label class="check"><input type="checkbox" data-path="checks.${key}" ${c.checks[key] ? 'checked' : ''}> ${tr(txt)}</label>`;
  const auto = (ok, txt) => `<label class="check auto"><input type="checkbox" disabled ${ok ? 'checked' : ''}> ${tr(txt)}</label>`;
  const outcome = c.kind === 'long' ? tr('Outcome follows the scores for each competency') : f.flagged ? (CONTRACT_TYPE(c) ? tr('Unsuccessful evaluation') : tr('In-depth evaluation to take place next year')) : tr('Person continues in the regular evaluation cycle');
  const checklist = `<div class="card"><h3>${tr('Final compliance checks')}</h3>
    ${auto(true, 'The classroom practice evaluation (M1) was completed.')}${auto(c.d1.ack, 'The M1 debrief meeting was held and notes logged.')}
    ${p !== 'one' ? auto(c.d2.ack, 'The M2 dialogue meeting was held and documented.') : ''}
    ${c.extra ? auto(c.d3.ack, 'The repeat M1 debrief meeting was held and notes logged.') + auto(c.d4.ack, 'The repeat M2 dialogue meeting was held and documented.') : ''}
    ${chk('long', 'The classroom visit(s) have been long enough in duration to accurately assess the information indicated above.')}
    ${chk('feedback', 'Feedback provided to the teacher is specific, actionable and connected to professional expectations.')}
    ${chk('questions', 'The teacher was given an opportunity to ask questions and provide feedback.')}
    <p class="outcome"><b>${tr('Outcome')}</b> (${tr('automatic')}): ${esc(outcome)}</p></div>`;
  const att = `<div class="card"><h3>${tr('Attachments')}</h3><p class="note">${tr('Photos, PDFs and Word documents. The teacher sees them once the evaluation is shared.')}</p>
    <input type="file" id="att" multiple accept="image/*,.pdf,.doc,.docx" data-file="1">${c.attach.length ? `<ul class="files">${c.attach.map((a, i) => `<li>${esc(a)} <button type="button" class="linkbtn" data-act="rmatt" data-arg="${i}">${tr('Remove')}</button></li>`).join('')}</ul>` : ''}</div>`;
  let share;
  if (c.stage === 'draft') {
    const miss = readiness(c), rc = releaseCheck(S.today);
    share = `<div class="card share"><h3>${tr('Share with the teacher')}</h3>
      ${miss.length ? `<div class="callout warn"><b>${tr('Before you can share')}</b><ul>${miss.map(m => `<li>${esc(m)}</li>`).join('')}</ul></div>` : `<div class="callout good">${tr('Everything is complete.')}</div>`}
      ${rc.ok ? `<p>${tr('The teacher will have 5 business days, until {d}, to respond.', { d: '<b>' + rc.deadline + '</b>' })}</p>` : `<div class="callout crit"><b>${tr('Sharing is blocked today.')}</b> ${tr('The 5 business days would run across the winter holidays or the March break. The earliest day you can share is {d}.', { d: rc.next })}</div>`}
      <button type="button" class="btn primary" data-act="share" ${miss.length || !rc.ok ? 'disabled' : ''}>${tr('Complete and share with the teacher')}</button></div>`;
  } else if (c.stage === 'shared') {
    const r = c.resp;
    const replyBlock = c.reply.at ? `<h4>${tr('Your reply')}</h4><p>${esc(c.reply.text)}</p><p class="note">${tr('Replied on {d}.', { d: c.reply.at })}</p>` : (r.confirmed || r.deemed) ? `<h4>${tr('Reply to the teacher\'s response')}</h4><p class="note">${tr('One reply only. The teacher is notified (N24). It is added to the file before it is locked.')}</p><label class="lbl" for="rep">${tr('Your reply')}</label>${ta('rep', 'reply.text', c.reply.text, 3)}<div class="row"><button type="button" class="btn" data-act="reply">${tr('Add my reply')}</button></div>` : '';
    share = `<div class="card share"><h3>${tr('Shared with the teacher')}</h3><p>${tr('Shared on {s}. Response deadline: {d}.', { s: c.shared, d: c.deadline })} ${c.paused ? chip(tr('Clock paused: illness leave in PAIE'), 'warn') : ''}</p>
      ${r.confirmed ? `<div class="callout good">${tr('The teacher responded and confirmed on {d}.', { d: r.at })}</div>` : r.deemed ? `<div class="callout warn">${tr('The 5 business days ended. The evaluation is treated as confirmed and comments can no longer be added.')}</div>` : `<div class="callout">${tr('Waiting for the teacher. Use the demo date buttons to move past the deadline, or switch to the teacher view.')}</div>`}
      ${r.comments || r.actions || r.pdPlan ? `<h4>${tr('Teacher\'s response')}</h4><p>${esc(r.comments)}</p><p>${esc(r.actions)}</p><p>${esc(r.pdPlan)}</p>` : ''}
      ${replyBlock}
      <button type="button" class="btn primary" data-act="plock" ${r.confirmed || r.deemed ? '' : 'disabled'}>${tr('Confirm and lock')}</button></div>`;
  } else {
    share = `<div class="card share"><h3>${tr('Locked')}</h3><p>${tr('Locked on {d}. It can no longer be edited.', { d: c.lockedAt })}</p></div>`;
  }
  return `<div class="grid2">${checklist}${att}</div>${share}${navBtns(c, 6, 0)}`;
}
