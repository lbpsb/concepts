/* Sample school-board calendar (stands in for the PAIE calendar). */
const D = {
  parse: s => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); },
  fmt: d => d.toISOString().slice(0, 10),
  add(s, n) { return D.fmt(new Date(D.parse(s).getTime() + n * 864e5)); },
  dow: s => D.parse(s).getUTCDay(),
};
const STAT = ['2026-12-25', '2027-01-01', '2027-04-02', '2027-05-24', '2027-06-24', '2027-07-01'];
const BREAKS = [{ k: 'winter', a: '2026-12-21', b: '2027-01-03' }, { k: 'march', a: '2027-03-01', b: '2027-03-05' }];
const YEAR = { start: '2026-08-26', end: '2027-06-18', visits: '2027-04-30', extended: '2027-05-31' };
const inBreak = s => BREAKS.some(b => s >= b.a && s <= b.b);
const isBiz = s => { const w = D.dow(s); return w > 0 && w < 6 && !STAT.includes(s); };
const isSchool = s => isBiz(s) && !inBreak(s) && s >= YEAR.start && s <= YEAR.end;
function bizAdd(s, n) { let c = s, k = 0; while (k < n) { c = D.add(c, 1); if (isBiz(c)) k++; } return c; }
function schoolAdd(s, n) { let c = s, k = 0; while (k < n && c < '2028-01-01') { c = D.add(c, 1); if (isSchool(c)) k++; } return c; }
function schoolCount(a, b) { let c = a, k = 0; while (c < b) { c = D.add(c, 1); if (isSchool(c)) k++; } return k; }
function overlapsBreak(a, b) { for (let c = a; c <= b; c = D.add(c, 1)) if (inBreak(c)) return true; return false; }
/* A release is blocked when its 5 business days would run across the winter holidays or March break. */
function releaseCheck(today) {
  const dl = bizAdd(today, 5);
  if (!overlapsBreak(today, dl)) return { ok: true, deadline: dl };
  let d = today;
  while (true) { d = D.add(d, 1); if (!isBiz(d)) continue; const e = bizAdd(d, 5); if (!overlapsBreak(d, e)) return { ok: false, deadline: dl, next: d }; }
}
