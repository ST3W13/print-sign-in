import { normalizeSheet } from './model.mjs';
const get = id => document.getElementById(id);
const form = get('settings');
function node(tag, text = '') { const el = document.createElement(tag); el.textContent = text; return el; }
function update() {
  const data = normalizeSheet(Object.fromEntries(new FormData(form)));
  get('a4').media = data.paper === 'A4' ? 'print' : 'not all';
  get('letter').media = data.paper === 'Letter' ? 'print' : 'not all';
  get('paper-label').textContent = data.paper + ' · ' + data.rows + ' blank rows';
  get('sheet-title').textContent = data.title;
  get('sheet-meta').textContent = [data.date, data.location].filter(Boolean).join(' · ');
  const header = node('tr');
  for (const column of data.columns) {
    const th = node('th', column); th.scope = 'col'; header.append(th);
  }
  get('sheet-head').replaceChildren(header);
  const rows = Array.from({length: data.rows}, (_, index) => {
    const row = node('tr');
    row.append(node('td', String(index + 1)));
    for (let i=1;i<data.columns.length;i++) row.append(node('td'));
    return row;
  });
  get('sheet-body').replaceChildren(...rows);
}
form.addEventListener('input', update);
form.addEventListener('submit', event => { event.preventDefault(); update(); window.print(); });
get('sample').addEventListener('click', () => {
  form.elements.namedItem('title').value = 'Community repair workshop';
  form.elements.namedItem('date').value = '2027-01-16';
  form.elements.namedItem('location').value = 'Northside community hall';
  form.elements.namedItem('organization').checked = true;
  form.elements.namedItem('arrival').checked = false;
  form.elements.namedItem('rows').value = '18';
  update();
});
update();
