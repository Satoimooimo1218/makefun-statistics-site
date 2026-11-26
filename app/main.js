// NIPPON IN NUMBERS — the app: four views over Japan's official statistics.
// Overview (headline cards, top prefectures, population pyramid), a
// searchable and sortable table of all 47 prefectures, two trend charts,
// and a two-prefecture comparison. All charts are drawn by hand on canvas.

import { PREFECTURES, HEADLINES, POPULATION_TREND, AGING_TREND, PYRAMID, SOURCES } from './data.js';

const prefs = PREFECTURES.map(([name, region, popK, area]) => ({
  name, region, popK, area,
  density: Math.round((popK * 1000) / area),
}));
const totalPopK = prefs.reduce((s, p) => s + p.popK, 0);
for (const p of prefs) p.share = (p.popK / totalPopK) * 100;

const fmt = (n) => n.toLocaleString('en-US');
const $ = (id) => document.getElementById(id);

// Tabs. ?view= in the URL picks the opening view (the screenshots use it).
const params = new URLSearchParams(location.search);
function showView(name) {
  document.querySelectorAll('.tabs button').forEach((b) => b.classList.toggle('active', b.dataset.view === name));
  document.querySelectorAll('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${name}`));
}
document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => showView(b.dataset.view)));

// Overview: headline cards.
$('headline-cards').innerHTML = HEADLINES.map((h) => `
  <div class="card"><div class="v">${h.value}</div><div class="l">${h.label}</div><div class="n">${h.note}</div></div>`).join('');

// Overview: top 8 prefectures by population as bars.
const top = [...prefs].sort((a, b) => b.popK - a.popK).slice(0, 8);
$('top-bars').innerHTML = top.map((p) => `
  <div class="row"><span class="name">${p.name}</span>
  <span class="track"><span class="fill" style="display:block;width:${(p.popK / top[0].popK) * 100}%"></span></span>
  <span class="val">${(p.popK / 1000).toFixed(2)} M</span></div>`).join('');

// A small canvas line chart with axes.
function lineChart(canvas, series, { color, unit, minY = 0 }) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height, padL = 52, padB = 28, padT = 12, padR = 10;
  const xs = series.map((d) => d[0]), ys = series.map((d) => d[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const maxY = Math.ceil(Math.max(...ys) * 1.1);
  const X = (x) => padL + ((x - minX) / (maxX - minX)) * (W - padL - padR);
  const Y = (y) => H - padB - ((y - minY) / (maxY - minY)) * (H - padB - padT);
  ctx.clearRect(0, 0, W, H);
  ctx.strokeStyle = '#ddd6c6'; ctx.fillStyle = '#5c6b7a'; ctx.font = '12px system-ui';
  for (let i = 0; i <= 4; i++) {
    const y = minY + ((maxY - minY) * i) / 4;
    ctx.beginPath(); ctx.moveTo(padL, Y(y)); ctx.lineTo(W - padR, Y(y)); ctx.stroke();
    ctx.textAlign = 'right'; ctx.fillText(`${Math.round(y)}${unit}`, padL - 6, Y(y) + 4);
  }
  ctx.textAlign = 'center';
  for (const [x] of series) if (x % 20 === 0 || x === maxX) ctx.fillText(String(x), X(x), H - 8);
  ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.beginPath();
  series.forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))));
  ctx.stroke();
  ctx.fillStyle = color;
  for (const [x, y] of series) { ctx.beginPath(); ctx.arc(X(x), Y(y), 3, 0, Math.PI * 2); ctx.fill(); }
  const [lx, ly] = series[series.length - 1];
  ctx.textAlign = 'right'; ctx.font = '700 14px system-ui';
  ctx.fillText(`${ly}${unit}`, X(lx) - 4, Y(ly) - 10);
}

// Population pyramid: male bars left, female bars right.
function pyramid(canvas) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const mid = W / 2, top = 14, rowH = (H - top - 22) / PYRAMID.length;
  const maxV = 4.2;
  ctx.clearRect(0, 0, W, H);
  ctx.font = '12px system-ui';
  PYRAMID.forEach(([band, m, f], i) => {
    const y = top + i * rowH;
    ctx.fillStyle = '#1f5fa8';
    ctx.fillRect(mid - (m / maxV) * (mid - 70), y + 2, (m / maxV) * (mid - 70), rowH - 5);
    ctx.fillStyle = '#bc2f3c';
    ctx.fillRect(mid, y + 2, (f / maxV) * (mid - 70), rowH - 5);
    ctx.fillStyle = '#1c2733'; ctx.textAlign = 'center';
    ctx.fillText(band, mid, y + rowH - 4);
    ctx.fillStyle = '#5c6b7a';
    ctx.textAlign = 'right'; ctx.fillText(`${m}%`, mid - (m / maxV) * (mid - 70) - 6, y + rowH - 4);
    ctx.textAlign = 'left'; ctx.fillText(`${f}%`, mid + (f / maxV) * (mid - 70) + 6, y + rowH - 4);
  });
  ctx.fillStyle = '#1f5fa8'; ctx.textAlign = 'left'; ctx.fillText('Men', 8, H - 4);
  ctx.fillStyle = '#bc2f3c'; ctx.textAlign = 'right'; ctx.fillText('Women', W - 8, H - 4);
}

// Prefecture table with search and sort.
function renderTable() {
  const q = $('search').value.trim().toLowerCase();
  const sort = $('sort').value;
  let rows = prefs.filter((p) => !q || p.name.toLowerCase().includes(q) || p.region.toLowerCase().includes(q));
  const by = { pop: (a, b) => b.popK - a.popK, density: (a, b) => b.density - a.density, area: (a, b) => b.area - a.area, name: (a, b) => a.name.localeCompare(b.name) };
  rows = [...rows].sort(by[sort]);
  document.querySelector('#pref-table tbody').innerHTML = rows.map((p, i) => `
    <tr><td>${i + 1}</td><td><strong>${p.name}</strong></td><td>${p.region}</td>
    <td>${fmt(p.popK * 1000)}</td><td>${fmt(p.area)}</td><td>${fmt(p.density)}</td><td>${p.share.toFixed(1)}%</td></tr>`).join('');
  $('table-note').textContent = `${rows.length} of 47 prefectures · total ${fmt(totalPopK * 1000)} people (2020 Census). Tokyo alone is ${prefs.find((p) => p.name === 'Tokyo').share.toFixed(1)}% of the country.`;
}
$('search').addEventListener('input', renderTable);
$('sort').addEventListener('change', renderTable);

// Compare view.
function fillSelect(sel, value) {
  sel.innerHTML = prefs.map((p) => `<option ${p.name === value ? 'selected' : ''}>${p.name}</option>`).join('');
}
function renderCompare() {
  const a = prefs.find((p) => p.name === $('cmp-a').value);
  const b = prefs.find((p) => p.name === $('cmp-b').value);
  const card = (p, other) => `
    <div class="cmp"><h3>${p.name}</h3><div class="region">${p.region} region</div>
    <dl>
      <dt>Population (2020)</dt><dd>${fmt(p.popK * 1000)}</dd>
      <dt>Share of Japan</dt><dd>${p.share.toFixed(2)}%</dd>
      <dt>Area</dt><dd>${fmt(p.area)} km²</dd>
      <dt>Density</dt><dd>${fmt(p.density)} / km²</dd>
      <dt>Population vs ${other.name}</dt><dd>${(p.popK / other.popK).toFixed(2)}×</dd>
    </dl>
    <div class="bar" style="width:${Math.max(4, (p.popK / Math.max(a.popK, b.popK)) * 100)}%"></div></div>`;
  $('compare-grid').innerHTML = card(a, b) + card(b, a);
}
fillSelect($('cmp-a'), params.get('a') || 'Tokyo');
fillSelect($('cmp-b'), params.get('b') || 'Wakayama');
$('cmp-a').addEventListener('change', renderCompare);
$('cmp-b').addEventListener('change', renderCompare);

$('sources').textContent = SOURCES;
renderTable();
renderCompare();
pyramid($('pyramid'));
lineChart($('trend-pop'), POPULATION_TREND, { color: '#1f5fa8', unit: ' M' });
lineChart($('trend-aging'), AGING_TREND, { color: '#bc2f3c', unit: '%' });
showView(params.get('view') || 'overview');
