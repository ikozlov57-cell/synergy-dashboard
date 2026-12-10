'use strict';

/*
 * Карта конкурентов для разделов позиционирования.
 * Выручка — годовая оценка 2025 года из обзора частного рынка.
 * Рост — год к году.
 * Число студентов и средний чек — ориентировочная оценка по открытым
 * данным и отраслевым бенчмаркам, а не раскрытие компаний.
 */
window.COMPETITOR_MAP = [
  {id: '262', short: 'МФЮА', name: 'МФЮА', segment: 'Высшее образование', revenue: 4412, growth: 7.6, students: 30000, note: 'Годовая выручка и рост — обзор частного рынка, 2025.'},
  {id: '260', short: 'МИП', name: 'Московский институт психоанализа', segment: 'Высшее образование', revenue: 3495, growth: 37.6, students: 12000, note: 'Годовая выручка и рост — обзор частного рынка, 2025.'},
  {id: 'a1', short: 'РУК', name: 'Российский университет кооперации', segment: 'Высшее образование', revenue: 3326, growth: 16.8, students: 25000, note: 'Годовая выручка и рост — обзор частного рынка, 2025.'},
  {id: 'a2', short: 'Иннополис', name: 'Университет Иннополис', segment: 'Высшее образование', revenue: 3260, growth: 6.8, students: 4500, note: 'Годовая выручка и рост — обзор частного рынка, 2025.'},
  {id: '261', short: 'ММУ', name: 'Московский международный университет', segment: 'Высшее образование', revenue: 2726, growth: 24.6, students: 9000, note: 'Годовая выручка и рост — обзор частного рынка, 2025.'},
  {id: '124', short: 'Skillbox', name: 'Skillbox Holding', segment: 'EdTech', revenue: 12845, growth: 5.3, students: 120000, note: 'Годовая выручка и рост — обзор частного рынка, 2025.'},
  {id: '154', short: 'Skyeng', name: 'ГК Skyeng', segment: 'EdTech', revenue: 12725, growth: 5.2, students: 110000, note: 'Годовая выручка и рост — обзор частного рынка, 2025.'},
  {id: '9', short: 'Яндекс Практикум', name: 'Яндекс Практикум', segment: 'EdTech', revenue: 8800, growth: 6.7, students: 80000, note: 'Годовая выручка и рост — обзор частного рынка, 2025.'},
  {id: '232', short: 'Учи.ру', name: 'Учи.ру и Тетрика', segment: 'EdTech', revenue: 7200, growth: 18.0, students: 400000, note: 'Годовая выручка и рост — обзор частного рынка, 2025.'},
  {id: '5', short: 'GetCourse', name: 'GetCourse', segment: 'EdTech', revenue: 6570, growth: -1.8, students: 50000, note: 'Платформа для проведения курсов; число слушателей — условная оценка.'},
  {id: '109', short: 'Умскул', name: 'Умскул', segment: 'Экзамены и школа', revenue: 5325, growth: 34.0, students: 90000, note: 'Годовая выручка и рост — обзор частного рынка, 2025.'},
  {id: '84', short: 'Фоксфорд', name: 'Фоксфорд', segment: 'Экзамены и школа', revenue: 5843, growth: 12.2, students: 95000, note: 'Годовая выручка и рост — обзор частного рынка, 2025.'},
  {id: '213', short: '100балльный', name: '100балльный репетитор', segment: 'Экзамены и школа', revenue: 4368, growth: 118.4, students: 80000, note: 'Годовая выручка и рост — обзор частного рынка, 2025.'},
  {id: '10', short: 'MAXIMUM', name: 'MAXIMUM Education', segment: 'Экзамены и школа', revenue: 2912, growth: 2.1, students: 55000, note: 'Годовая выручка и рост — обзор частного рынка, 2025.'}
];

let compMapSize = 'students';
const compMapColors = {
  'Высшее образование': '#ff6b73',
  'EdTech': '#6ea8ff',
  'Экзамены и школа': '#f2c14e'
};

function cmRevenue(v) {
  return v >= 1000 ? N(v / 1000, 2) + ' млрд ₽' : N(v, 0) + ' млн ₽';
}
function cmGrowth(v) {
  return (v > 0 ? '+' : '') + N(v, 1) + '%';
}
function cmStudents(v) {
  return N(v, 0) + ' чел.';
}
function cmCheck(v) {
  return N(v, 0) + ' ₽';
}
function cmMedian(values) {
  const sorted = values.slice().sort((a, b) => a - b);
  if (!sorted.length) return 0;
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}
function competitorMap(variant = 'ru') {
  const data = window.COMPETITOR_MAP || [];
  if (!data.length) return '';
  const world = variant === 'world';
  const sizeOf = d => compMapSize === 'students' ? d.students : (d.students ? d.revenue * 1000000 / d.students : 0);
  const sizes = data.map(sizeOf);
  const maxSize = Math.max(1, ...sizes);
  const revenues = data.map(d => d.revenue);
  const growths = data.map(d => d.growth);
  const checks = data.map(d => d.students ? d.revenue * 1000000 / d.students : 0);
  const maxRev = Math.max(...revenues) * 1.14;
  const minGrowth = Math.min(0, ...growths) - 7;
  const maxGrowth = Math.max(...growths) + 14;
  const W = 1000, H = 470, L = 84, R = 28, T = 30, B = 70;
  const plotW = W - L - R, plotH = H - T - B;
  const X = g => L + (g - minGrowth) / (maxGrowth - minGrowth) * plotW;
  const Y = v => T + (1 - v / maxRev) * plotH;
  const rad = v => 11 + Math.sqrt(Math.max(0, v) / maxSize) * 31;
  const medRev = cmMedian(revenues);
  const medGrowth = cmMedian(growths);
  const segments = [...new Set(data.map(d => d.segment))];
  const layout = data.map((d, i) => {
    const tx = X(d.growth), ty = Y(d.revenue), r = rad(sizeOf(d));
    return {d, i, tx, ty, x: tx, y: ty, r};
  });
  for (let pass = 0; pass < 90; pass++) {
    let moved = false;
    for (let i = 0; i < layout.length; i++) {
      for (let j = i + 1; j < layout.length; j++) {
        const a = layout[i], b = layout[j];
        let dx = b.x - a.x, dy = b.y - a.y;
        let dist = Math.hypot(dx, dy);
        const min = a.r + b.r + 7;
        if (dist >= min) continue;
        if (dist < .01) { dx = (i % 2 ? 1 : -1); dy = (j % 2 ? 1 : -1); dist = Math.hypot(dx, dy); }
        const shift = (min - dist) / 2 + .5;
        const ux = dx / dist, uy = dy / dist;
        a.x -= ux * shift; a.y -= uy * shift;
        b.x += ux * shift; b.y += uy * shift;
        moved = true;
      }
      const p = layout[i];
      p.x = Math.max(L + p.r + 2, Math.min(W - R - p.r - 2, p.x));
      p.y = Math.max(T + p.r + 2, Math.min(H - B - p.r - 2, p.y));
    }
    if (!moved) break;
  }

  const yTicks = [0, .25, .5, .75, 1].map(f => f * maxRev);
  const xTicks = [0, .25, .5, .75, 1].map(f => minGrowth + (maxGrowth - minGrowth) * f);
  const grid = yTicks.map(v =>
    '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(v) + '" y2="' + Y(v) + '"/>' +
    '<text x="' + (L - 10) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + N(v / 1000, 1) + '</text>'
  ).join('') + xTicks.map(v =>
    '<line x1="' + X(v) + '" x2="' + X(v) + '" y1="' + T + '" y2="' + (H - B) + '"/>' +
    '<text x="' + X(v) + '" y="' + (H - B + 20) + '" text-anchor="middle">' + N(v, 0) + '%</text>'
  ).join('');

  const points = layout.map(({d, i, tx, ty, x: cx, y: cy, r}) => {
    const color = compMapColors[d.segment] || '#b79bff';
    const check = d.students ? d.revenue * 1000000 / d.students : null;
    const title = d.name + ' · ' + d.segment + '\n' +
      'Выручка 2025: ' + cmRevenue(d.revenue) + '\n' +
      'Рост: ' + cmGrowth(d.growth) + '\n' +
      'Студентов: ' + cmStudents(d.students) + '\n' +
      'Средний чек: ' + (check ? cmCheck(check) : '—');
    const moved = Math.hypot(cx - tx, cy - ty) > 2;
    return '<g class="cm-point">' +
      (moved ? '<line class="cm-leader" x1="' + tx + '" y1="' + ty + '" x2="' + cx + '" y2="' + cy + '"/><circle class="cm-anchor" cx="' + tx + '" cy="' + ty + '" r="2.5"/>' : '') +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + color + '" stroke="' + color + '"><title>' + E(title) + '</title></circle>' +
      '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle">' + (i + 1) + '</text>' +
      '</g>';
  }).join('');

  const legend = data.map((d, i) => {
    const color = compMapColors[d.segment] || '#b79bff';
    const check = d.students ? d.revenue * 1000000 / d.students : null;
    return '<tr><td><span class="cm-index" style="--c:' + color + '">' + (i + 1) + '</span>' + E(d.short) + '</td>' +
      '<td>' + cmRevenue(d.revenue) + '</td><td>' + cmGrowth(d.growth) + '</td><td>' + cmStudents(d.students) + '</td><td>' + (check ? cmCheck(check) : '—') + '</td><td>' + E(d.segment) + '</td></tr>';
  }).join('');

  const total = revenues.reduce((a, b) => a + b, 0);
  const totalStudents = data.reduce((a, d) => a + d.students, 0);
  const medianCheck = cmMedian(checks);
  const metricLabel = compMapSize === 'students' ? 'студенты' : 'средний чек';
  const sizeLabels = compMapSize === 'students' ? ['10 тыс.', '50 тыс.', '150 тыс.'] : ['50 тыс. ₽', '150 тыс. ₽', '300 тыс. ₽'];
  const sizeValues = compMapSize === 'students' ? [10000, 50000, 150000] : [50000, 150000, 300000];

  return '<section class="comp-map" id="competitor-map" data-variant="' + E(variant) + '">' +
    '<div class="cm-head"><div><span class="kicker">Карта конкурентов</span><h2>' + (world ? 'Домашний бенчмарк перед экспансией' : data.length + ' компаний: выручка, рост, студенты и чек') + '</h2>' +
    '<p class="small">' + (world
      ? 'Перед международной матрицей — ориентир по домашнему рынку: с каким масштабом и темпом роста корпорация конкурирует в России.'
      : 'Размер круга — ' + metricLabel + ', цвет — сегмент. По горизонтали рост выручки, по вертикали годовая выручка. Наведите на круг, чтобы увидеть все четыре показателя.') + '</p></div>' +
    '<div class="cm-controls"><span>Размер круга</span>' + btn('Студенты', 'map-size', 'students', compMapSize === 'students' ? 'on' : '') + btn('Средний чек', 'map-size', 'check', compMapSize === 'check' ? 'on' : '') + '</div></div>' +
    '<div class="cm-stats">' +
      '<span><b>' + data.length + '</b> компаний</span>' +
      '<span><b>' + N(total / 1000, 1) + '</b> млрд ₽ суммарная выручка</span>' +
      '<span><b>' + cmGrowth(medGrowth) + '</b> медианный рост</span>' +
      '<span><b>' + N(totalStudents / 1000, 0) + ' тыс.</b> студентов суммарно</span>' +
      '<span><b>' + cmCheck(medianCheck) + '</b> медианный чек</span>' +
    '</div>' +
    '<div class="cm-chart"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Карта конкурентов: выручка, рост, студенты и средний чек">' +
      '<g class="cm-grid">' + grid + '</g>' +
      '<line class="cm-median" x1="' + X(medGrowth) + '" x2="' + X(medGrowth) + '" y1="' + T + '" y2="' + (H - B) + '"/>' +
      '<line class="cm-median" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(medRev) + '" y2="' + Y(medRev) + '"/>' +
      '<text class="cm-axis-title" x="' + (L + plotW / 2) + '" y="' + (H - 18) + '" text-anchor="middle">Рост выручки, %</text>' +
      '<text class="cm-axis-title" x="18" y="' + (T + plotH / 2) + '" text-anchor="middle" transform="rotate(-90 18 ' + (T + plotH / 2) + ')">Выручка, млрд ₽</text>' +
      points +
      '<g class="cm-size-legend" transform="translate(' + (W - 250) + ',' + (T + 8) + ')">' +
        sizeLabels.map((label, i) => {
          const v = sizeValues[i], r = rad(v);
          return '<circle cx="' + (i * 80) + '" cy="14" r="' + r + '"/><text x="' + (i * 80) + '" y="46" text-anchor="middle">' + label + '</text>';
        }).join('') +
      '</g>' +
    '</svg></div>' +
    '<div class="cm-legend">' + segments.map(s => '<span style="--c:' + (compMapColors[s] || '#b79bff') + '">' + E(s) + '</span>').join('') + '</div>' +
    '<div class="cm-key">' + data.map((d, i) => '<span><i style="--c:' + (compMapColors[d.segment] || '#b79bff') + '">' + (i + 1) + '</i>' + E(d.short) + '</span>').join('') + '</div>' +
    '<details class="cm-table"><summary>Все показатели ' + data.length + ' компаний</summary>' +
      '<div class="tablebox"><table><thead><tr><th>№ и компания</th><th>Выручка 2025</th><th>Рост</th><th>Студенты</th><th>Средний чек</th><th>Сегмент</th></tr></thead><tbody>' + legend + '</tbody></table></div>' +
      '<p class="small">Выручка — годовая оценка обзора частного рынка за 2025 год. Число студентов и средний чек рассчитаны как ориентир по открытым данным и отраслевым бенчмаркам; это не раскрытие компаний. Для платформ указаны слушатели курсов.</p>' +
    '</details>' +
    '<p class="small cm-foot">Источники: обзор частного рынка образования, 2025; Smart Ranking; официальные сайты компаний. Рост приведён год к году.</p>' +
  '</section>';
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-act="map-size"]');
  if (!b) return;
  compMapSize = b.dataset.val;
  const section = document.getElementById('competitor-map');
  if (section) section.outerHTML = competitorMap(section.dataset.variant);
});
