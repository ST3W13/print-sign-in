export function normalizeSheet(values) {
  const clean = (key, n) => String(values[key] ?? '').trim().slice(0, n);
  const title = clean('title', 70) || 'Attendance sheet';
  const date = clean('date', 10);
  const location = clean('location', 60);
  const paper = values.paper === 'Letter' ? 'Letter' : 'A4';
  const n = Number(values.rows);
  const rows = Number.isFinite(n) && n > 0 ? Math.max(5, Math.min(24, Math.trunc(n))) : 16;
  const columns = ['#', 'Name', ...(values.organization ? ['Organization'] : []), ...(values.arrival ? ['Arrival time'] : []), 'Signature'];
  return { title, date, location, paper, rows, columns };
}
