/* Teacher view, HR view, modals, events */
function evalReadOnly(c) {
  const p = pathwayOf(c);
  const att = c.attach.length ? `<h4>${tr('Attachments')}</h4><ul class="files">${c.attach.map(a => `<li>${esc(a)}</li>`).join('')}</ul>` : '';
  let main;
  if (c.kind === 'long') {
    main = c.flagged.map(n => { const s = lfSel(c, n), L = comp(n)[LANG]; const ks = L.ke.map((ke, i) => s.sel[i] ? `<li><b>${esc(ke)}</b><br>${esc(s.c1[i] || '')} ${esc(s.c2[i] || '')}</li>` : '').join('');
      return `<article class="comp"><header><span class="num">${n}</span><div><h4>${esc(ctitle(n))}</h4></div>${ratingPill(s.score)}</header><ul class="ro-ke">${ks}</ul><p><b>${tr('Summary comment')}:</b> ${esc(s.summary)}</p></article>`; }).join('');
  } else {
    const ph = p === 'two' ? 'm2' : 'm1', phn = n => (c.kind === 'regular' ? phOf(c, n) : ph);
    main = `<div class="tablewrap"><table class="tbl"><thead><tr><th>${tr('Competency')}</th><th>${tr('Rating')}</th><th>${tr('Comment')}</th></tr></thead><tbody>${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(n => `<tr><td>${n}. ${esc(ctitle(n))}</td><td>${ratingPill(c[phn(n)].ratings[n])}</td><td>${esc(c[phn(n)].comments[n] || '')}</td></tr>`).join('')}</tbody></table></div>`;
  }
  const mt = (d, label) => `<p><b>${label}</b>: ${esc(d.date || '—')}<br>${tr('Teacher\'s proposed actions')}: ${esc(d.actions || '—')}${d.decision ? `<br>${tr('Principal\'s decision on the proposed actions')}: ${d.decision === 'modify' ? tr('Approved with modifications') + (d.mods ? ' (' + esc(d.mods) + ')' : '') : tr('Approved')}` : ''}${d.final ? `<br>${tr('Principal\'s final comment')}: ${esc(d.final)}` : ''}</p>`;
  const gen = ['m1', 'm2'].concat(c.extra ? ['m1b', 'm2b'] : []).filter(ph => (ph === 'm1' || p === 'two') && c[ph].general).map(ph => `<p><b>${tr('General comments')} (${({ m1: 'M1', m2: 'M2', m1b: tr('M1 repeat'), m2b: tr('M2 repeat') })[ph]}):</b> ${esc(c[ph].general)}</p>`).join('');
  const pdl = { yes: 'Yes', no: 'No', undecided: 'Undecided' }, dll = { yes: 'Offered and delivered', part: 'Offered, partly delivered', no: 'Offered, not delivered', none: 'No support offered' };
  const lfplan = c.kind === 'long' ? `<h4>${tr('Professional development plan for the school year')}</h4>${c.plan.status === 'confirmed' ? confirmedReadOnly(c) : '<p class="note">' + tr('Not confirmed yet.') + '</p>'}<h4>${tr('Follow-up meeting notes')}</h4>${notesList(c)}` : '';
  const sup = NEEDS_SUPPORT(c) ? (c.kind === 'long' ? `<h4>${tr('Review of support measures')}</h4><p>${esc(c.support.offered || '—')}<br>${tr('Offered by')}: ${esc(c.support.by || '—')} · ${esc(tr(dll[c.support.delivered] || 'Choose'))}<br>${esc(c.support.notes || '')}</p>` : '') + `<h4>${tr('Plan for the upcoming year')}</h4><p>${esc(c.tplan.plan || '—')}<br>${tr('Will the teacher use professional development funds?')} ${esc(tr(pdl[c.tplan.pd] || 'Choose'))}<br>${esc(c.tplan.flex || '')}</p>` : '';
  const rep = c.reply.at ? `<h4>${tr('Principal\'s reply to the teacher\'s response')}</h4><p>${esc(c.reply.text)}</p><p class="note">${esc(c.reply.at)}</p>` : '';
  return `${main}${gen}${rep}${lfplan}${sup}<h4>${tr('Meetings')}</h4>${mt(c.d1, tr('M1 Debrief meeting'))}${p !== 'one' ? mt(c.d2, tr('M2 Dialogue meeting')) : ''}${c.extra ? mt(c.d3, tr('M1 Debrief meeting (repeat)')) + mt(c.d4, tr('M2 Dialogue meeting (repeat)')) : ''}${att}`;
}
function teacherView() {
  const c = S.cases[S.tcase]; const p = pathwayOf(c);
  const mine = S.outbox.filter(o => o.caseId === c.id && NT[o.code].to === 't');
  const list = mine.map(o => `<li><button type="button" class="linkbtn" data-act="notice" data-arg="${S.outbox.indexOf(o)}">${o.date} · ${o.code} · ${esc(resolveNotice(o).subject)}</button></li>`).join('');
  const myList = [];
  if (c.prev) myList.push(`<li><button type="button" class="linkbtn" data-act="modal" data-arg="prev">${esc(c.prev.year)} · ${tr('Evaluation')} · ${esc(c.prev.date)}</button> <span class="note">· ${tr('Completed by')} ${esc(c.prev.by || '')}</span></li>`);
  if (p !== 'none') myList.push(c.stage === 'draft' ? `<li>${tr('Current evaluation')}: ${tr('In progress. It appears here once your evaluator shares it.')}</li>` : `<li>${tr('Current evaluation')}: ${esc(tr(stageLabel(c)))} (${tr('shown above')})</li>`);
  let main = '';
  if (p === 'none') main = `<div class="callout">${tr('No evaluation is required for this contract.')}</div>`;
  else if (c.stage === 'draft') {
    main = `<div class="callout">${tr('Your evaluation is in progress. You will see it once your evaluator shares it with you. You do not need to respond now.')}</div>`;
    const rows13 = setFor(c, 'm1');
    if (c.r1done && c.kind !== 'long') main += `<div class="card"><h3>${tr('Summary of the evaluation to date')}</h3><p class="note">${tr('Your principal\'s ratings and comments after the first visit.')}</p><div class="tablewrap"><table class="tbl"><thead><tr><th>${tr('Competency')}</th><th>${tr('Rating')}</th><th>${tr('Comment')}</th></tr></thead><tbody>${rows13.map(n => `<tr><td>${n}. ${esc(ctitle(n))}</td><td>${ratingPill(c.m1.ratings[n])}</td><td>${esc(c.m1.comments[n] || '')}</td></tr>`).join('')}</tbody></table></div></div>`;
    const tmc = k => { const d = c['d' + k], na = noActions(c, k), lock = !!d.decision && (d.actions || '').trim().length > 0; const odd = k % 2 === 1; return `<div class="card"><h3>${[0, tr('First visit and debrief: your comments'), tr('M2 conversation: your comments'), tr('Additional visit and debrief: your comments'), tr('Additional M2 conversation: your comments')][k]}</h3><p class="note">${tr('After the observation and your principal\'s comments, add yours here. Your principal can read them but cannot edit them.')}</p>${true ? `<label class="lbl" for="tmr${k}">${odd ? tr('Your initial reflections and self-assessment') : tr('Your comments on the M2 conversation')}</label>${ta('tmr' + k, 'd' + k + '.refl', d.refl, 4, lock || d.reflNone)}<label class="check"><input type="checkbox" data-path="d${k}.reflNone" ${d.reflNone ? 'checked' : ''} ${lock || (d.refl || '').trim() ? 'disabled' : ''}> ${tr('I do not wish to add any comments.')}</label>` : ''}${na ? `<div class="callout good">${tr('Every competency is Proficient or Distinguished, so you have no proposed actions to add.')}</div>` : `<label class="lbl" for="tma${k}">${tr('Your proposed actions')}</label>${ta('tma' + k, 'd' + k + '.actions', d.actions, 4, lock)}`}${decisionHtml(d)}${d.final ? `<h4>${tr('Principal\'s final comment')}</h4><p>${esc(d.final)}</p>` : ''}</div>`; };
    if (c.step >= 3) main += tmc(1);
    if (p !== 'one' && c.step >= 5 && !(c.kind === 'long' && c.absence.decision === 'complete')) main += tmc(2);
    if (c.extra && reached(c, 11) && (c.kind !== 'long' || c.lfRep.v.length)) main += tmc(3);
    if (c.extra && reached(c, 13) && (c.kind !== 'long' || c.lfRep.c.length)) main += tmc(4);
    if (NEEDS_SUPPORT(c) && c.kind !== 'long') { const t = c.tplan; main += `<div class="card"><h3>${tr('Your plan for the upcoming year')}</h3><p class="note">${tr('Your principal can read this but cannot edit it. It must be completed before the evaluation is shared.')}</p><label class="lbl" for="tpp">${tr('How you plan to address the concerns')}</label>${ta('tpp', 'tplan.plan', t.plan, 3)}<label class="lbl" for="tpd">${tr('Will you use professional development funds?')}</label><select id="tpd" data-path="tplan.pd">${[['', 'Choose'], ['yes', 'Yes'], ['no', 'No'], ['undecided', 'Undecided']].map(o => `<option value="${o[0]}" ${t.pd === o[0] ? 'selected' : ''}>${tr(o[1])}</option>`).join('')}</select><label class="lbl" for="tpf">${tr('How you may use flexible time in the collective agreement to address the concerns')}</label>${ta('tpf', 'tplan.flex', t.flex, 3)}</div>`; }
    if (c.kind === 'long') {
      const sel = c.flagged.map(n => { const s = lfSel(c, n); const ks = comp(n)[LANG].ke.filter((k, i) => s.sel[i]); return ks.length ? `<h4>${n}. ${esc(ctitle(n))}</h4><ul>${ks.map(k => `<li>${esc(k)}</li>`).join('')}</ul>` : ''; }).join('');
      main += `<div class="card"><h3>${tr('Key elements your principal will evaluate')}</h3>${sel || `<p class="note">${tr('The selection appears at the start of the in-depth evaluation round.')}</p>`}</div>`;
    }
  } else {
    const r = c.resp, locked = c.stage === 'locked', closed = r.confirmed || r.deemed || locked;
    main = `<div class="card"><h3>${tr('Your evaluation')}</h3>${evalReadOnly(c)}<div class="row"><button type="button" class="btn sm" data-act="pdf">${tr('Download PDF')}</button></div></div>`;
    if (!locked) {
      main += `<div class="card"><h3>${tr('Your response')}</h3><p>${tr('Response deadline: {d} (5 business days).', { d: '<b>' + c.deadline + '</b>' })} ${c.paused ? chip(tr('Clock paused: illness leave in PAIE'), 'warn') : ''}</p>
      ${r.deemed ? `<div class="callout warn">${tr('The response period ended. The evaluation is treated as confirmed and comments can no longer be added.')}</div>` : ''}
      <label class="lbl" for="rc">${tr('Your comments')}</label>${ta('rc', 'resp.comments', r.comments, 3, closed)}
      <label class="lbl" for="ra">${tr('Your proposed actions')}</label>${ta('ra', 'resp.actions', r.actions, 3, closed)}
      <label class="lbl" for="rp">${tr('Proposed PD within the professional development requirements')}</label>${ta('rp', 'resp.pd', r.pd, 3, closed)}
      <label class="lbl" for="rq">${tr('How you plan to use your PD time')}</label>${ta('rq', 'resp.pdPlan', r.pdPlan, 3, closed)}
      <label class="check"><input type="checkbox" data-path="resp.ack" ${r.ack ? 'checked' : ''} ${closed ? 'disabled' : ''}> ${tr('I confirm the meetings took place and the notes reflect the discussions.')}</label>
      <div class="row"><button type="button" class="btn primary" data-act="confirm" ${closed || !r.ack ? 'disabled' : ''}>${tr('Confirm my response')}</button>
      <label class="check"><input type="checkbox" data-act-change="pause" ${c.paused ? 'checked' : ''}> ${tr('Demo: PAIE shows me on illness leave')}</label></div></div>`;
    } else main += `<div class="callout good">${tr('Your evaluation is complete and locked. You can view and print it.')} <button type="button" class="btn sm ghost" data-act="print">${tr('Print')}</button></div>`;
  }
  if (c.kind === 'long' && p !== 'none') {
    const pl = c.plan;
    const form = pl.status === 'draft'
      ? `<p class="note">${tr('Before the visits, propose a professional development plan for the year. Your principal reviews it and confirms the professional development plan.')}</p>
        <label class="lbl" for="tp1">${tr('Your proposed professional development plan for the year')}</label>${ta('tp1', 'plan.pd', pl.pd, 4)}
        <label class="lbl" for="tp2">${tr('Will you use professional development funds?')}</label><select id="tp2" data-path="plan.funds"><option value="">${tr('Choose')}</option>${[['yes', 'Yes'], ['no', 'No'], ['undecided', 'Undecided']].map(o => `<option value="${o[0]}" ${pl.funds === o[0] ? 'selected' : ''}>${tr(o[1])}</option>`).join('')}</select>
        <label class="lbl" for="tp3">${tr('How you may use flexible time in the collective agreement to address the concerns')}</label>${ta('tp3', 'plan.flex', pl.flex, 3)}
        <div class="row"><button type="button" class="btn primary" data-act="tplansubmit">${tr('Submit my plan')}</button></div>`
      : pl.status === 'submitted' ? `<div class="callout">${tr('Submitted on {d}. Your principal is reviewing it.', { d: pl.submittedAt })}</div>${planReadOnly(c)}`
      : `${planReadOnly(c)}${confirmedReadOnly(c)}`;
    main = `<div class="card"><h3>${tr('Your professional development plan for the school year')}</h3>${form}</div><div class="card"><h3>${tr('Follow-up meeting notes')}</h3>${notesList(c)}</div>` + main;
  }
  return `<section class="page"><h1>${tr('Your evaluation')}: ${esc(c.name)}</h1><p class="lede">${esc(c.school)} · ${c.contract} · ${esc(tr(PWLAB[p]))}</p>${main}
  <div class="grid2"><div class="card"><h3>${tr('Notices you received')}</h3><ul class="files">${list || `<li class="note">${tr('None yet.')}</li>`}</ul></div><div class="card"><h3>${tr('My evaluations')}</h3><p class="note">${tr('Every evaluation completed in the tool appears here. There is nothing to request or unlock.')}</p><ul class="files">${myList.join('') || `<li class="note">${tr('None yet.')}</li>`}</ul>${c.stage === 'locked' ? `<p class="note">${tr('Current evaluation: locked.')}</p>` : ''}</div></div></section>`;
}
/* ---------- HR ---------- */
const COHORT = [
  ['Alice Moreau', 0, '2024-08-27'], ['Brandon Lee', 0, '2025-08-26'], ['Carla Mendes', 1, '2026-08-26'], ['Dmitri Volkov', 1, '2025-08-26'], ['Elise Roy', 2, '2024-08-27'], ['Farid Khan', 2, '2026-08-26'],
  ['Grace Tan', 0, '2025-08-26'], ['Hugo Lavoie', 1, '2024-08-27'], ['Ines Santos', 2, '2025-08-26'], ['Jamal Cooper', 0, '2026-08-26'], ['Elliot Brandt', 0, '2026-08-26']
];
function hrTabs() {
  const tabs = [['master', 'All teachers'], ['cohort', 'Launch cohort'], ['exc', 'Exceptions'], ['agg', 'Aggregates'], ['jobcat', 'Job categories'], ['audit', 'Audit']];
  return `<div class="tabs" role="tablist">${tabs.map(t => `<button type="button" role="tab" class="${S.hrTab === t[0] ? 'on' : ''}" aria-selected="${S.hrTab === t[0]}" data-act="hrtab" data-arg="${t[0]}">${tr(t[1])}</button>`).join('')}</div>`;
}
function remStatus(c) { if (c.remedial && c.remedial !== 'none') return c.remedial; if (c.stage === 'locked' && c.kind === 'regular' && flagOf(c).flagged) return 'Flagged'; return 'None'; }
function visitCell(c, v) {
  const p = pathwayOf(c); if (p === 'none') return '—'; if (v === 2 && p === 'one') return '—';
  const w = windows(c)[v === 1 ? 'v1' : 'v2'];
  const done = v === 1 ? (c.r1done || c.stage !== 'draft') : (c.stage !== 'draft' && p !== 'one');
  const sid = (c.step === 8 || c.step === 9) ? 1 : c.step;
  const prog = v === 1 ? (sid >= 2) : (sid >= 4);
  const late = !done && S.today > w;
  return `${done ? tr('Done') : prog ? tr('In progress') : tr('Not started')}<br><small>${tr('by')} ${w}</small>${late ? ' ' + chip(tr('Late'), 'warn') : ''}`;
}
function masterRows() {
  const f = S.hrf;
  return Object.values(S.cases).filter(c => (!f.school || c.school === f.school) && (!f.region || REGION[c.school] === f.region) && (!f.sector || SECTOR[c.school] === f.sector) && (!f.jobcat || c.jobcat === f.jobcat) && (!f.contract || c.contract === f.contract) && (!f.pathway || pathwayOf(c) === f.pathway) && (!f.stage || stageLabel(c) === f.stage) && (!f.rem || (f.rem === 'yes' ? remStatus(c) !== 'None' : remStatus(c) === 'None')));
}
function hrView() {
  if (S.hrCase) return hrCaseView();
  let inner = '';
  if (S.hrTab === 'master') {
    const all = Object.values(S.cases), rows = masterRows(), f = S.hrf;
    const sel = (key, opts, lab) => `<label>${tr(lab)} <select data-act-change="hrf" data-key="${key}"><option value="">${tr('All')}</option>${opts.map(o => `<option value="${o[0]}" ${f[key] === o[0] ? 'selected' : ''}>${esc(tr(o[1]))}</option>`).join('')}</select></label>`;
    const tiles = [['Teachers', all.length], ['In progress', all.filter(c => stageLabel(c) === 'In progress').length], ['Awaiting teacher response', all.filter(c => stageLabel(c) === 'Awaiting teacher response').length], ['Locked', all.filter(c => c.stage === 'locked').length], ['Incomplete (to confirm)', all.filter(c => stageLabel(c) === 'Incomplete (to confirm)').length], ['In-depth evaluation cases', all.filter(c => remStatus(c) !== 'None').length], ['Additional visits required', all.filter(c => c.extra).length], ['Reduced visits', all.filter(c => c.waived || c.reduced).length]];
    const isDue = c => { const p = pathwayOf(c), w = windows(c); return p !== 'none' && c.stage === 'draft' && !c.r1done && c.start <= S.today && schoolCount(S.today, w.v1) <= 20; };
    inner = `<div class="tiles wide">${tiles.map(t => `<div class="tile"><b>${t[1]}</b><span>${tr(t[0])}</span></div>`).join('')}</div>
    <div class="filters">${sel('region', REGIONS.map(s => [s, s]), 'Region')}${sel('sector', SECTORS.map(s => [s, s]), 'Sector')}${sel('school', SCHOOLS.filter(s => (!f.sector || SECTOR[s] === f.sector) && (!f.region || REGION[s] === f.region)).map(s => [s, s]), 'School')}<label>${tr('Job category')} <select data-act-change="hrf" data-key="jobcat"><option value="">${tr('All')}</option>${jcOpts(f.sector, f.jobcat)}</select></label>${sel('contract', ['E1', 'E2', 'E3', 'E4', 'E8'].map(s => [s, s]), 'Contract type')}${sel('pathway', Object.keys(PWLAB).map(k => [k, PWLAB[k]]), 'Pathway')}
    ${sel('stage', ['Not started', 'In progress', 'Awaiting teacher response', 'Awaiting principal confirmation', 'Locked', 'Incomplete (to confirm)', 'Incomplete', 'No evaluation'].map(s => [s, s]), 'Stage')}${sel('rem', [['yes', 'Flagged or active'], ['no', 'None']], 'In-depth evaluation')}
    <button type="button" class="btn ghost sm" data-act="csv">${tr('Copy as CSV')}</button></div>
    <div class="tablewrap"><table class="tbl dense"><thead><tr><th>${tr('Teacher')}</th><th>${tr('School')}</th><th>${tr('Job category')}</th><th>${tr('Contract')}</th><th>${tr('Cycle')}</th><th>${tr('Pathway')}</th><th>${tr('Visit 1')}</th><th>${tr('M2 conversation')}</th><th>${tr('Stage')}</th><th>${tr('In-depth evaluation')}</th><th>${tr('In-depth evaluation cycles')}</th><th>${tr('Reduced visits')}</th><th></th></tr></thead><tbody>
    ${rows.map(c => `<tr><td><b>${esc(c.name)}</b></td><td>${esc(c.school)}</td><td>${esc(c.jobcat || '')}</td><td>${c.contract}</td><td>${esc(tr(c.cycle))}</td><td>${esc(tr(PWLAB[pathwayOf(c)]))}</td><td>${visitCell(c, 1)}</td><td>${visitCell(c, 2)}</td><td>${chip(tr(stageLabel(c)), c.stage === 'locked' ? 'good' : '')}${c.extra ? '<br>' + chip(tr('Additional visit required'), 'warn') : ''}</td><td>${remStatus(c) === 'None' ? '—' : chip(tr(remStatus(c)), 'warn')}${c.deferred ? `<br><small class="hint">${tr('Macro rubric evaluation deferred')}</small>` : ''}</td><td>${c.lfCycles || '—'}</td><td>${c.waived ? tr('Waived') : c.reduced ? tr('Reduced') : '—'}</td><td class="acts"><button type="button" class="btn sm" data-act="hropen" data-arg="${c.id}">${tr('View')}</button>${isDue(c) ? `<button type="button" class="btn sm ghost" data-act="n13" data-arg="${c.id}">${tr('Send reminder (N13)')}</button>` : ''}</td></tr>`).join('')}</tbody></table></div>
    <p class="note">${tr('In-depth evaluation cycles are shown for information only. Visit windows are guiding principles: late visits are flagged, never blocked.')}</p>`;
  } else if (S.hrTab === 'cohort') inner = cohortView();
  else if (S.hrTab === 'jobcat') inner = jobcatView();
  else if (S.hrTab === 'exc') inner = excView();
  else if (S.hrTab === 'agg') inner = aggView();
  else inner = `<div class="tablewrap"><table class="tbl dense"><thead><tr><th>${tr('Date')}</th><th>${tr('Who')}</th><th>${tr('Action')}</th><th>${tr('Detail')}</th></tr></thead><tbody>${S.audit.map(a => `<tr><td>${a.date}</td><td>${esc(a.who)}</td><td>${esc(tr(a.action))}</td><td>${esc(a.detail)}</td></tr>`).join('')}</tbody></table></div>`;
  return `<section class="page wide"><h1>${tr('HR dashboard')}</h1><p class="lede">${tr('Assistant director responsible for teachers and director of HR. One view of every teacher, every stage and every in-depth evaluation case.')}</p>${hrTabs()}${inner}</section>`;
}
function cohortView() {
  const A = S.cohort.assign, L = S.cohort.launched, sel = S.cohortSel || (S.cohortSel = {});
  const rows = COHORT.map(r => { const first = r[2] >= '2026-08-26'; const v = first ? 'A' : (A[r[0]] || ''); return { name: r[0], school: SCHOOLS[r[1]], start: r[2], first, v }; });
  const cnt = {}; SCHOOLS.forEach(s => cnt[s] = { A: 0, B: 0 }); rows.forEach(r => { if (r.v) cnt[r.school][r.v]++; });
  const nSel = rows.filter(r => !r.first && sel[r.name]).length;
  return `<div class="callout">${tr('At launch, current E1 and E2 teachers are split between two cycles: A (due this year) and B (due next year). Teachers in their first E1/E2 year are always due. Principals can then sort their own teachers between the two years. HR launches once; after that the process runs automatically each year.')}</div>
  <div class="row"><button type="button" class="btn" data-act="suggest">${tr('Suggest a starting split')}</button><button type="button" class="btn primary" data-act="launch" ${L || rows.some(r => !r.v) ? 'disabled' : ''}>${L ? tr('Launched') : tr('Launch')}</button></div>
  <div class="card"><h3>${tr('Adjust the cohort')}</h3><p class="note">${tr('Move teachers between cycle A and cycle B one at a time or in bulk. A reason is required for every change and is logged with your name.')}</p>
    <label class="lbl" for="cr">${tr('Reason for the change')}</label><input id="cr" type="text" data-path="S.cohortReason" value="${esc(S.cohortReason || '')}">
    <div class="row"><label>${tr('School')} <select id="cs" data-act-change="cschool"><option value="">${tr('Select all at this school')}</option>${SCHOOLS.map(s => `<option>${s}</option>`).join('')}</select></label>
    <button type="button" class="btn sm" data-act="bulk" data-arg="A" ${nSel ? '' : 'disabled'}>${tr('Move selected to A')}</button><button type="button" class="btn sm" data-act="bulk" data-arg="B" ${nSel ? '' : 'disabled'}>${tr('Move selected to B')}</button><span class="note">${tr('{n} selected', { n: nSel })}</span></div></div>
  <div class="grid2"><div class="tablewrap"><table class="tbl dense"><thead><tr><th><input type="checkbox" data-csel="*" aria-label="${esc(tr('Select all'))}"></th><th>${tr('Teacher')}</th><th>${tr('School')}</th><th>${tr('First E1/E2 start (PAIE)')}</th><th>${tr('Cycle')}</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r.first ? '' : `<input type="checkbox" data-csel="${esc(r.name)}" ${sel[r.name] ? 'checked' : ''} aria-label="${esc(r.name)}">`}</td><td>${esc(r.name)}</td><td>${esc(r.school)}</td><td>${r.start}</td><td>${r.first ? chip(tr('A: first year, always due'), 'info') : `<select data-act-change="assign" data-key="${esc(r.name)}"><option value="">${tr('Choose')}</option><option value="A" ${r.v === 'A' ? 'selected' : ''}>A · ${tr('this year')}</option><option value="B" ${r.v === 'B' ? 'selected' : ''}>B · ${tr('next year')}</option></select>`}</td></tr>`).join('')}</tbody></table></div>
  <div class="tablewrap"><table class="tbl dense"><thead><tr><th>${tr('School')}</th><th>A</th><th>B</th></tr></thead><tbody>${SCHOOLS.map(s => `<tr><td>${s}</td><td>${cnt[s].A}</td><td>${cnt[s].B}</td></tr>`).join('')}</tbody></table></div></div>`;
}
function excView() {
  const c5 = S.cases.c5, ov = S.exceptions.overrides.c5;
  return `<div class="grid2"><div class="card"><h3>${tr('Teachers in two schools')}</h3><p>${esc(c5.name)}: Demo School B 0.6 · Demo School A 0.4</p><p>${tr('Evaluating school (largest assignment)')}: <b>Demo School B</b></p>
    <label class="lbl" for="ov">${tr('Override the evaluating school')}</label><select id="ov" data-act-change="override"><option value="">${tr('No override')}</option><option value="Demo School A" ${ov === 'Demo School A' ? 'selected' : ''}>Demo School A</option></select></div>
  <div class="card"><h3>${tr('Missing PAIE data')}</h3><ul class="files"><li>Daniel Moreau: ${tr('no email address in PAIE')}</li></ul><h3>${tr('Reopen requests')}</h3><ul class="files"><li>${tr('None')}</li></ul></div></div>
  <div class="card"><h3>${tr('Add or defer a teacher')}</h3><p class="note">${tr('Only HR can add or defer a teacher. A reason is required and logged.')}</p>
    <div class="grid3"><div><label class="lbl" for="xt">${tr('Teacher')}</label><input id="xt" type="text" placeholder="${esc(tr('Name'))}"></div><div><label class="lbl" for="xa">${tr('Action')}</label><select id="xa"><option value="Add">${tr('Add')}</option><option value="Defer">${tr('Defer')}</option></select></div><div><label class="lbl" for="xr">${tr('Reason')}</label><input id="xr" type="text" placeholder="${esc(tr('For example: leave, transfer'))}"></div></div>
    <button type="button" class="btn" data-act="addexc">${tr('Save')}</button>${S.exceptions.extra.length ? `<ul class="files">${S.exceptions.extra.map(e => `<li>${esc(e)}</li>`).join('')}</ul>` : ''}</div>`;
}
const AGG = [[1, 9, 31, 8, 2], [2, 6, 28, 12, 4], [3, 8, 35, 5, 2], [4, 3, 24, 19, 4], [5, 10, 30, 9, 1], [6, 7, 27, 14, 2], [7, 4, 29, 14, 3], [8, 2, 22, 21, 5], [9, 1, 20, 24, 5], [10, 3, 25, 19, 3], [11, 6, 30, 11, 3], [12, 2, 1, 0, 0], [13, 1, 1, 1, 0]];
function aggView() {
  const sch = SCHOOLS.map(s => { const cs = Object.values(S.cases).filter(c => c.school === s && pathwayOf(c) !== 'none'); const lk = cs.filter(c => c.stage === 'locked').length; return `<tr><td>${s}</td><td>${cs.length}</td><td>${lk}</td><td>${cs.length ? Math.round(100 * lk / cs.length) : 0}%</td></tr>`; }).join('');
  const bars = AGG.map(r => { const n = r[1] + r[2] + r[3] + r[4]; if (n < 5) return `<tr><td>${r[0]}. ${esc(ctitle(r[0]))}</td><td colspan="2" class="note">${tr('Hidden: fewer than 5 evaluations')}</td></tr>`; const seg = (v, k) => `<i class="r${k}" style="width:${100 * v / n}%" title="${esc(rl(k))} ${v}"></i>`; return `<tr><td>${r[0]}. ${esc(ctitle(r[0]))}</td><td><div class="bar100">${seg(r[1], 'U')}${seg(r[2], 'B')}${seg(r[3], 'P')}${seg(r[4], 'D')}</div></td><td>${n}</td></tr>`; }).join('');
  return `<div class="grid2"><div><h3>${tr('Completion by school')}</h3><div class="tablewrap"><table class="tbl dense"><thead><tr><th>${tr('School')}</th><th>${tr('Evaluations')}</th><th>${tr('Locked')}</th><th>${tr('Rate')}</th></tr></thead><tbody>${sch}</tbody></table></div></div>
  <div><h3>${tr('Ratings by competency (sample board-wide data)')}</h3><p><button type="button" class="btn ghost sm" data-act="xlsx" data-arg="hr">${tr('Export to Excel')}</button></p><div class="legend">${RK.map(k => `<span><i class="r${k}"></i>${esc(rl(k))}</span>`).join('')}</div><div class="tablewrap"><table class="tbl dense"><thead><tr><th>${tr('Competency')}</th><th>${tr('Distribution')}</th><th>n</th></tr></thead><tbody>${bars}</tbody></table></div><p class="note">${tr('Groups smaller than 5 are hidden to protect identities.')}</p></div></div>`;
}
function jcOpts(sec, cur) {
  return SECTORS.filter(x => !sec || x === sec).map(x => `<optgroup label="${esc(tr(x))}">${S.jobcats.filter(j => j.sector === x).map(j => `<option value="${j.code}" ${cur === j.code ? 'selected' : ''}>${j.code} · ${esc(tr(j.label))}</option>`).join('')}</optgroup>`).join('');
}
function jobcatView() {
  const used = code => Object.values(S.cases).filter(c => c.jobcat === code).length;
  const blocks = SECTORS.map(x => { const L = S.jobcats.filter(j => j.sector === x); return `<h3>${esc(tr(x))}</h3><div class="tablewrap"><table class="tbl dense"><thead><tr><th>${tr('Code')}</th><th>${tr('Description')}</th><th>${tr('Teachers')}</th><th></th></tr></thead><tbody>${L.length ? L.map(j => `<tr><td><b>${j.code}</b></td><td>${esc(tr(j.label))}</td><td>${used(j.code)}</td><td>${used(j.code) ? `<small class="hint">${tr('In use')}</small>` : `<button type="button" class="btn sm ghost" data-act="jcdel" data-arg="${j.code}">${tr('Remove')}</button>`}</td></tr>`).join('') : `<tr><td colspan="4" class="note">${tr('No job categories yet.')}</td></tr>`}</tbody></table></div>`; }).join('');
  return `<div class="card"><h3>${tr('Job categories by sector')}</h3><p class="note">${tr('Each teacher gets a job category from the PAIE job category field. The lists below feed the Job category filters in the HR, Regional Director and ESD views. The codes shown are samples.')}</p>
  <div class="grid3"><div><label class="lbl" for="jcc">${tr('Code')}</label><input id="jcc" type="text" inputmode="numeric" placeholder="3413"></div><div><label class="lbl" for="jcl">${tr('Description')}</label><input id="jcl" type="text"></div><div><label class="lbl" for="jcs">${tr('Sector')}</label><select id="jcs">${SECTORS.map(x => `<option value="${x}">${esc(tr(x))}</option>`).join('')}</select></div></div>
  <button type="button" class="btn" data-act="jcadd">${tr('Add job category')}</button></div>${blocks}`;
}
function esdView(rd) {
  const reg = S.esdRegion || '', sch = S.esdSchool || '', sec = rd ? (S.rdSector || SECTORS[0]) : (S.esdSector || ''), jc = S.esdJobcat || '';
  const filt = !!(reg || sch || sec || jc);
  const all = Object.values(S.cases).filter(c => (!sch || c.school === sch) && (!reg || REGION[c.school] === reg) && (!sec || SECTOR[c.school] === sec) && (!jc || c.jobcat === jc) && pathwayOf(c) !== 'none');
  const n = all.length, lk = all.filter(c => c.stage === 'locked').length, sens = v => (filt && v < 5 && v > 0) ? '<5' : String(v);
  const st = l => all.filter(c => stageLabel(c) === l).length;
  const late = all.filter(c => { const p = pathwayOf(c); const done = c.r1done || c.stage !== 'draft'; return !done && S.today > windows(c).v1; }).length;
  const rem = all.filter(c => remStatus(c) !== 'None').length, wv = all.filter(c => c.waived || c.reduced).length;
  const tiles = [[tr('Evaluations this year'), String(n)], [tr('Completed and locked'), lk + ' (' + (n ? Math.round(100 * lk / n) : 0) + '%)'], [tr('Not started'), String(st('Not started'))], [tr('In progress'), String(st('In progress'))], [tr('Awaiting teacher response'), String(st('Awaiting teacher response'))], [tr('First visit overdue'), sens(late)], [tr('In-depth evaluation cases'), sens(rem)], [tr('Reduced visits'), sens(wv)]];
  const pw = Object.keys(PWLAB).filter(k => k !== 'none').map(k => `<tr><td>${esc(tr(PWLAB[k]))}</td><td>${all.filter(c => pathwayOf(c) === k).length}</td></tr>`).join('');
  const schList = SCHOOLS.filter(s => (!sch || s === sch) && (!reg || REGION[s] === reg) && (!sec || SECTOR[s] === sec));
  const bySchool = schList.map(s => { const cs = all.filter(c => c.school === s); const l = cs.filter(c => c.stage === 'locked').length; const stc = lb => cs.filter(c => stageLabel(c) === lb).length; const late = cs.filter(c => !(c.r1done || c.stage !== 'draft') && S.today > windows(c).v1).length; const f = v => (v < 5 && v > 0) ? '<5' : String(v); return rd ? `<tr><td>${s}</td><td>${f(cs.length)}</td><td>${f(stc('Not started'))}</td><td>${f(stc('In progress'))}</td><td>${f(stc('Awaiting teacher response'))}</td><td>${f(l)}</td><td>${f(late)}</td><td>${cs.length ? Math.round(100 * l / cs.length) : 0}%</td></tr>` : `<tr><td>${s}</td><td>${cs.length}</td><td>${l}</td><td>${cs.length ? Math.round(100 * l / cs.length) : 0}%</td></tr>`; }).join('');
  const bySchoolHead = rd ? `<th>${tr('School')}</th><th>${tr('Evaluations')}</th><th>${tr('Not started')}</th><th>${tr('In progress')}</th><th>${tr('Awaiting teacher response')}</th><th>${tr('Locked')}</th><th>${tr('First visit overdue')}</th><th>${tr('Rate')}</th>` : `<th>${tr('School')}</th><th>${tr('Evaluations')}</th><th>${tr('Locked')}</th><th>${tr('Rate')}</th>`;
  const full = Object.values(S.cases).filter(c => pathwayOf(c) !== 'none').length;
  const w = (filt && full) ? n / full : 1;
  window.LASTAGG = { w, filt, rd, reg, sch, sec, jc };
  const bars = AGG.map(r => { const v = [r[1], r[2], r[3], r[4]].map(x => Math.round(x * w)), t = v[0] + v[1] + v[2] + v[3]; if (t < 5) return `<tr><td>${r[0]}. ${esc(ctitle(r[0]))}</td><td colspan="2" class="note">${tr('Hidden: fewer than 5 evaluations')}</td></tr>`; const seg = (x, k) => `<i class="r${k}" style="width:${100 * x / t}%" title="${esc(rl(k))} ${x}"></i>`; return `<tr><td>${r[0]}. ${esc(ctitle(r[0]))}</td><td><div class="bar100">${seg(v[0], 'U')}${seg(v[1], 'B')}${seg(v[2], 'P')}${seg(v[3], 'D')}</div></td><td>${t}</td></tr>`; }).join('');
  return `<section class="page wide"><h1>${rd ? tr('Regional overview') : tr('Evaluation overview')}</h1><p class="lede">${rd ? tr('Regional Director. Progress of the evaluations in the sector you oversee, school by school, with the same figures as the ESD view. No teacher names are shown in this view.') : tr('Educational Services Department. System-wide figures for the evaluation process, with sector, school and job category filters. No teacher names are shown in this view.')}</p>
  <div class="filters"><label>${tr('Region')} <select id="esdreg" data-act-change="esdregion"><option value="">${tr('All regions')}</option>${REGIONS.map(x => `<option value="${x}" ${reg === x ? 'selected' : ''}>${esc(tr(x))}</option>`).join('')}</select></label>${rd ? `<label>${tr('Sector overseen (demo selector)')} <select id="rdsec" data-act-change="rdsector">${SECTORS.map(x => `<option value="${x}" ${sec === x ? 'selected' : ''}>${esc(tr(x))}</option>`).join('')}</select></label>` : `<label>${tr('Sector')} <select id="esdsec" data-act-change="esdsector"><option value="">${tr('All sectors')}</option>${SECTORS.map(x => `<option value="${x}" ${sec === x ? 'selected' : ''}>${esc(tr(x))}</option>`).join('')}</select></label>`}<label>${tr('School')} <select id="esdsch" data-act-change="esdschool"><option value="">${tr('All schools')}</option>${SCHOOLS.filter(s => (!sec || SECTOR[s] === sec) && (!reg || REGION[s] === reg)).map(s => `<option ${sch === s ? 'selected' : ''}>${s}</option>`).join('')}</select></label><label>${tr('Job category')} <select id="esdjc" data-act-change="esdjobcat"><option value="">${tr('All job categories')}</option>${jcOpts(sec, jc)}</select></label></div>
  <div class="tiles wide">${tiles.map(t => `<div class="tile"><b>${t[1]}</b><span>${t[0]}</span></div>`).join('')}</div>
  <p class="note">${tr('Counts under 5 are shown as <5 when a filter is selected, to protect identities.')}</p>
  <div class="${rd ? '' : 'grid2'}"><div><h3>${tr('Completion by school')}</h3><div class="tablewrap"><table class="tbl dense"><thead><tr>${bySchoolHead}</tr></thead><tbody>${bySchool}</tbody></table></div>
  <h3>${tr('Pathway')}</h3><div class="tablewrap"><table class="tbl dense"><thead><tr><th>${tr('Pathway')}</th><th>${tr('Evaluations')}</th></tr></thead><tbody>${pw}</tbody></table></div></div>
  <div><h3>${tr('Ratings by competency (sample data)')}</h3><p><button type="button" class="btn ghost sm" data-act="xlsx" data-arg="esd">${tr('Export to Excel')}</button></p><div class="legend">${RK.map(k => `<span><i class="r${k}"></i>${esc(rl(k))}</span>`).join('')}</div><div class="tablewrap"><table class="tbl dense"><thead><tr><th>${tr('Competency')}</th><th>${tr('Distribution')}</th><th>n</th></tr></thead><tbody>${bars}</tbody></table></div><p class="note">${tr('Groups smaller than 5 are hidden to protect identities.')}</p></div></div></section>`;
}
function hrCaseView() {
  const c = S.cases[S.hrCase], p = pathwayOf(c);
  const unsat = c.kind === 'long' && c.stage === 'locked' && c.flagged.some(n => lfSel(c, n).score === 'U');
  return `<section class="page wide"><button type="button" class="back" data-act="hrback">← ${tr('All teachers')}</button><h1>${esc(c.name)}</h1><p class="lede">${esc(c.school)} · ${c.contract} · ${esc(tr(PWLAB[p]))} · ${esc(tr(stageLabel(c)))}</p>
  ${c.incomplete === 'draft' ? `<div class="callout warn">${tr('The tool marked this evaluation as incomplete as a draft. HR confirms it here.')}${CONTRACT_TYPE(c) ? ' ' + tr('For E3, E4 and E8 contracts an incomplete evaluation counts as a pass.') : ''}</div><div class="row"><button type="button" class="btn primary" data-act="confirminc" data-arg="${c.id}">${tr('Confirm as incomplete')}</button></div>` : ''}
  ${c.stage !== 'draft' ? `<div class="row"><button type="button" class="btn" data-act="pdf">${tr('Download PDF')}</button></div>` : ''}
  ${c.stage === 'locked' ? `<div class="row"><button type="button" class="btn" data-act="modal" data-arg="reopen">${tr('Reopen with a reason')}</button><span class="note">${tr('Only HR can reopen a locked evaluation. The earlier version stays on file.')}</span></div>` : ''}
  <div class="card">${p === 'none' ? tr('No evaluation is required for this contract.') : evalReadOnly(c)}</div>
  ${unsat ? `<div class="card"><h3>${tr('HR meeting record')}</h3><p class="note">${tr('Only HR sees this section. The letter of expectations is tracked outside the tool.')}</p>
  <label class="lbl" for="hm1">${tr('Summary of the meeting')}</label>${ta('hm1', 'hrMeeting.summary', c.hrMeeting.summary, 4)}<label class="lbl" for="hm2">${tr('Summary of expectations')}</label>${ta('hm2', 'hrMeeting.exp', c.hrMeeting.exp, 4)}
  <div class="callout">${tr('Consider giving the teacher an administrative measure, such as a letter of expectations.')}</div></div>` : ''}</section>`;
}
/* ---------- Modals and toast ---------- */
function modalHtml() {
  const m = S.modal; if (!m) return '';
  let t = '', b = '';
  if (m.type === 'prev') {
    const c = S.role === 'teacher' ? S.cases[S.tcase] : (S.hrCase ? S.cases[S.hrCase] : CUR()); const pv = c.prev;
    t = tr('Previous evaluation') + ' · ' + pv.year;
    b = `<p>${tr('Read only. Principals see only the previous completed evaluation.')}</p><p><b>${tr('Completed by')}:</b> ${esc(pv.by || '')} · ${esc(pv.date)}</p><div class="tablewrap"><table class="tbl dense"><tbody>${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(n => `<tr><td>${n}. ${esc(ctitle(n))}</td><td>${ratingPill(pv.ratings[n])}</td></tr>`).join('')}</tbody></table></div><p>${esc(pv.summary)}</p>`;
  } else if (m.type === 'notice') {
    const o = resolveNotice(S.outbox[m.i]); t = o.subject;
    b = `${o.review ? `<div class="callout warn">${tr('Wording under review')}</div>` : ''}<dl class="dl"><dt>${tr('To')}</dt><dd>${esc(o.to)}</dd><dt>Cc</dt><dd>${o.cc.length ? esc(o.cc.join('; ')) : tr('none')}</dd><dt>${tr('Date')}</dt><dd>${o.date}</dd></dl><div class="mail">${o.body.map(l => `<p>${esc(l).replace(/\n/g, '<br>')}</p>`).join('')}</div>`;
  } else if (m.type === 'outbox') {
    t = tr('Emails sent');
    b = S.outbox.length ? `<ul class="files big">${S.outbox.map((o, i) => { const r = resolveNotice(o); return `<li><button type="button" class="linkbtn" data-act="notice" data-arg="${i}">${r.date} · ${r.code} · ${esc(tr(NNAME[r.code]))}${LANG === 'fr' ? ' :' : ':'} ${esc(r.caseName)}</button>${r.review ? ' ' + chip(tr('under review'), 'warn') : ''}</li>`; }).join('')}</ul>` : `<p>${tr('None yet.')}</p>`;
  } else if (m.type === 'print') {
    const c = ctx();
    t = m.pdf ? tr('PDF copy') : tr('Print preview'); b = `<p class="note">${m.pdf ? tr('The real tool downloads this evaluation as a PDF. In this prototype, use your browser\'s print command (Ctrl+P or Cmd+P) and choose Save as PDF.') : tr('Use your browser\'s print command (Ctrl+P or Cmd+P) to print this page. The report shows the teacher, school, dates and confirmations.')}</p><h3>${esc(c.name)} · ${esc(c.school)} · ${c.contract}</h3>${evalReadOnly(c)}<p>${tr('Confirmations')}: ${c.resp.confirmed ? esc(c.name) + ' ' + c.resp.at : (c.resp.deemed ? tr('Treated as confirmed') : '—')} · ${c.pconfirmed ? esc(evaluatorOf(c)) + ' ' + c.lockedAt : '—'}</p>`;
  } else if (m.type === 'reopen') {
    t = tr('Reopen this evaluation'); b = `<p>${tr('A reason is required. It is logged with your name and the time.')}</p><label class="lbl" for="rr">${tr('Reason')}</label><textarea id="rr" rows="3" data-path="S.reopenReason"></textarea><div class="row"><button type="button" class="btn primary" data-act="doreopen">${tr('Reopen')}</button></div>`;
  } else if (m.type === 'unrated') {
    const c = CUR(), r = c[m.ph].ratings, still = m.list.filter(n => !r[n]);
    t = tr('Some competencies were not evaluated');
    b = `<p>${tr('These competencies have no rating yet. Go back and rate them, or tick Not observed if they could not be observed on this visit.')}</p><ul class="files">${m.list.map(n => `<li><label class="check"><input type="checkbox" data-na="${m.ph}:${n}" ${r[n] === 'N' ? 'checked' : ''} ${r[n] && r[n] !== 'N' ? 'disabled' : ''}> ${n}. ${esc(ctitle(n))} · ${tr('Not observed')}</label></li>`).join('')}</ul><div class="row"><button type="button" class="btn" data-act="unratedback">${tr('Go back and rate')}</button><button type="button" class="btn primary" data-act="unratedgo" ${still.length ? 'disabled' : ''}>${tr('Continue')}</button></div>`;
  } else if (m.type === 'explain') {
    t = tr('Complete the competencies before continuing');
    b = `<p>${tr('Each competency needs a key element, a score and a summary comment that explains it (at least {n} characters). Still to complete:', { n: MINC })}</p><ul class="files">${m.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul><div class="row"><button type="button" class="btn primary" data-act="explainback">${tr('Go back and explain')}</button></div>`;
  } else if (m.type === 'absence') {
    const c = CUR(); t = tr('Absence of more than 80 school days');
    b = `<p>${tr('PAIE shows {n} school days of absence for {name} during this in-depth evaluation. No medical information is stored.', { n: c.leaveDays, name: esc(c.name) })}</p><p>${tr('Choose what happens next.')}</p><div class="row"><button type="button" class="btn primary" data-act="absnext">${tr('Continue the evaluation next year')}</button><button type="button" class="btn" data-act="absdone">${tr('I have sufficient evidence to complete the evaluation this year')}</button></div><p class="note">${tr('Continuing next year closes the current plan and a new in-depth evaluation plan is set up next year. The current evaluation stays on file.')}</p>`;
  } else if (m.type === 'csv') { t = 'CSV'; b = `<textarea rows="10" class="mono" readonly>${esc(m.text)}</textarea>`; }
  return `<div class="overlay" data-act="closemodal"><div class="modal" role="dialog" aria-modal="true" aria-label="${esc(t)}" data-stop="1"><div class="mh"><h3>${esc(t)}</h3><button type="button" class="x" data-act="closemodal" aria-label="${esc(tr('Close'))}">×</button></div><div class="mb">${b}</div></div></div>`;
}
function toastHtml() { return S.toast ? `<div class="toast" role="status">${esc(S.toast)}</div>` : ''; }
let toastT;
function toast(msg) { S.toast = msg; render(); clearTimeout(toastT); toastT = setTimeout(() => { S.toast = ''; const el = document.querySelector('.toast'); if (el) el.remove(); }, 3500); }
