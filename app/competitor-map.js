'use strict';

/* Карты позиционирования: российский топ-20 Smart Ranking и 20 зарубежных игроков.
 * Выручка РФ — Smart Ranking, 2025; значок ≈ означает официальную оценку.
 * Для круга «студенты» используются открытые / ориентировочные базы учащихся.
 * Синергия: 190 тыс. студентов, средний чек 115 тыс. ₽ и выручка 16,1 млрд ₽ —
 * значения, переданные Корпорацией для сравнительной карты.
 * Зарубежная карта содержит только иностранные компании; выручка — последняя
 * публичная годовая отчётность в USD (пересчёт из BRL/GBP помечен ≈).
 */
window.COMPETITOR_MAP = [
  {id:'19',short:'Синергия',name:'Корпорация «Синергия»',segment:'Многопрофильное образование',revenue:16075,growth:26.31,students:190000,check:115000,logo:'app/logos/smart-ranking/19.png',own:true,official:true,source:'https://edtechs.ru/company/19/',note:'Выручка 2025 — Smart Ranking; 190 тыс. студентов и средний чек 115 тыс. ₽ — данные Корпорации.'},
  {id:'154',short:'Skyeng',name:'Группа компаний Skyeng',segment:'EdTech',revenue:10719,growth:-11.41,students:110000,logo:'app/logos/smart-ranking/154.png',estimate:true,note:'Smart Ranking Data · 2025. База учащихся — ориентир по открытым сообщениям.'},
  {id:'9',short:'Я.Практикум',name:'Яндекс Практикум',segment:'EdTech',revenue:8800,growth:6.67,students:80000,logo:'app/logos/smart-ranking/9.png',estimate:true,note:'Smart Ranking Data · 2025. База учащихся — ориентир.'},
  {id:'124',short:'Skillbox',name:'Skillbox Holding',segment:'EdTech',revenue:7577,growth:-37.89,students:991000,logo:'app/logos/smart-ranking/124.png',estimate:true,note:'Smart Ranking Data · 2025; число платных пользователей — публичный ориентир группы.'},
  {id:'232',short:'Учи.ру',name:'ГК Учи.ру и Тетрика',segment:'Детское образование',revenue:7200,growth:18.03,students:400000,logo:'app/logos/smart-ranking/232.png',estimate:true,note:'Smart Ranking Data · 2025. База учащихся — ориентир.'},
  {id:'5',short:'GetCourse',name:'GetCourse',segment:'Платформа',revenue:6291,growth:-1.69,students:50000,logo:'app/logos/smart-ranking/5.png',estimate:true,note:'Smart Ranking Data · 2025; для платформы показан ориентир по клиентской базе.'},
  {id:'84',short:'Фоксфорд',name:'Фоксфорд + Алгоритмика',segment:'Детское образование',revenue:5843,growth:12.17,students:95000,logo:'app/logos/smart-ranking/84.png',official:true,note:'Smart Ranking Data · 2025. База учащихся — ориентир.'},
  {id:'109',short:'Умскул',name:'Умскул',segment:'Экзамены',revenue:5325,growth:33.96,students:90000,logo:'app/logos/smart-ranking/109.png',estimate:true,note:'Smart Ranking Data · 2025. База учащихся — ориентир.'},
  {id:'11',short:'Актион',name:'Актион Университет',segment:'ДПО / B2B',revenue:5237,growth:15.66,students:60000,logo:'app/logos/smart-ranking/11.png',official:true,note:'Smart Ranking Data · 2025. База слушателей — ориентир.'},
  {id:'136',short:'TOP',name:'Компьютерная академия TOP',segment:'ДПО / IT',revenue:4858,growth:5.61,students:100000,logo:'app/logos/smart-ranking/136.png',estimate:true,note:'Smart Ranking Data · 2025. База учащихся — ориентир.'},
  {id:'213',short:'100Б',name:'100балльный репетитор',segment:'Экзамены',revenue:4368,growth:118.4,students:80000,logo:'app/logos/smart-ranking/213.png',official:true,note:'Smart Ranking Data · 2025. База учащихся — ориентир.'},
  {id:'7',short:'iSpring',name:'iSpring',segment:'ДПО / B2B',revenue:3894,growth:9.54,students:40000,logo:'app/logos/smart-ranking/7.png',official:true,note:'Smart Ranking Data · 2025. База пользователей — ориентир.'},
  {id:'10',short:'MAXIMUM',name:'MAXIMUM Education',segment:'Экзамены',revenue:2912,growth:2.14,students:55000,logo:'app/logos/smart-ranking/10.png',estimate:true,note:'Smart Ranking Data · 2025. База учащихся — ориентир.'},
  {id:'3',short:'Нетология',name:'Нетология',segment:'EdTech',revenue:2625,growth:-1.69,students:50000,logo:'app/logos/smart-ranking/3.png',estimate:true,note:'Smart Ranking Data · 2025. База учащихся — ориентир.'},
  {id:'127',short:'Ultimate',name:'Ultimate Education',segment:'EdTech',revenue:2438,growth:-9,students:30000,mark:'ULT',estimate:true,note:'Smart Ranking Data · 2025. База учащихся — ориентир.'},
  {id:'212',short:'ЕГЭland',name:'ЕГЭland',segment:'Экзамены',revenue:2155,growth:59.63,students:40000,logo:'app/logos/position/egeland.png',estimate:true,note:'Smart Ranking Data · 2025. База учащихся — ориентир.'},
  {id:'18',short:'Инфоурок',name:'Инфоурок',segment:'Детское образование',revenue:2151,growth:102.35,students:100000,logo:'app/logos/smart-ranking/18.png',official:true,note:'Smart Ranking Data · 2025. База учащихся — ориентир.'},
  {id:'228',short:'Школково',name:'Школково',segment:'Экзамены',revenue:2100,growth:32.08,students:35000,logo:'app/logos/smart-ranking/228.png',estimate:true,note:'Smart Ranking Data · 2025. База учащихся — ориентир.'},
  {id:'187',short:'Школа №1',name:'Онлайн-школа №1',segment:'Детское образование',revenue:2047,growth:37.38,students:35000,logo:'app/logos/smart-ranking/187.png',official:true,note:'Smart Ranking Data · 2025. База учащихся — ориентир.'},
  {id:'48',short:'Eduson',name:'Eduson',segment:'ДПО / B2B',revenue:2010,growth:20.43,students:40000,logo:'app/logos/smart-ranking/48.png',official:true,note:'Smart Ranking Data · 2025. База учащихся — ориентир.'}
];

const WORLD_POSITION_PEERS = [
  {short:'New Oriental',name:'New Oriental Education',segment:'EdTech',revenue:4918,growth:13,students:8100000,logo:'app/logos/position/new-oriental.png',source:'https://investor.neworiental.org/financial-information/annual-reports',note:'FY2025 (май), USD; число записей на образовательные услуги — ориентир.'},
  {short:'Pearson',name:'Pearson',segment:'Издатель / EdTech',revenue:4712,growth:4,students:18000000,logo:'app/logos/position/pearson.png',fx:true,source:'https://plc.pearson.com/en-GB/investors/results-reports-and-presentations',note:'2025, ориентировочный пересчёт из GBP в USD; цифровая аудитория — ориентир.'},
  {short:'Stride',name:'Stride',segment:'Школьное образование',revenue:2405,growth:17.9,students:234000,mark:'STR',source:'https://investors.stridelearning.com/financials/sec-filings/default.aspx',note:'FY2025 (июнь), USD; среднее зачисление учащихся.'},
  {short:'Adtalem',name:'Adtalem Global Education',segment:'Медицинское образование',revenue:1700,growth:8,students:95000,logo:'app/logos/position/adtalem.png',source:'https://investors.adtalem.com/financials/sec-filings/default.aspx',note:'FY2025 (июнь), USD; студентская база — ориентир.'},
  {short:'Graham',name:'Graham Holdings / Kaplan',segment:'Высшее образование',revenue:1700,growth:5,students:90000,logo:'app/logos/position/graham.png',source:'https://investor.ghco.com/financial-information/sec-filings/default.aspx',note:'Сегмент Kaplan, 2025, USD; аудитория — ориентир.'},
  {short:'Wiley',name:'John Wiley & Sons',segment:'Издатель / EdTech',revenue:1650,growth:-2,students:4000000,logo:'app/logos/position/wiley.png',source:'https://investors.wiley.com/financials/sec-filings/default.aspx',note:'FY2025 (апрель), USD; цифровая аудитория — ориентир.'},
  {short:'Laureate',name:'Laureate Education',segment:'Высшее образование',revenue:1600,growth:6,students:540000,mark:'LAU',source:'https://investors.laureate.net/financial-information/sec-filings/default.aspx',note:'2025, USD; студенты университетов сети.'},
  {short:'Cogna',name:'Cogna Educação',segment:'Высшее образование',revenue:1270,growth:7,students:1000000,logo:'app/logos/position/cogna.png',fx:true,source:'https://ri.cogna.com.br/en/',note:'2025, ориентировочный пересчёт из BRL в USD; студенческая база.'},
  {short:'SEI',name:'Strategic Education',segment:'Высшее образование',revenue:1268,growth:4,students:105000,mark:'SEI',source:'https://www.strategiceducation.com/investors/financials/',note:'2025, USD; студенты университетов.'},
  {short:'GCE',name:'Grand Canyon Education',segment:'Высшее образование',revenue:1106,growth:8,students:129000,logo:'app/logos/position/gce.png',source:'https://investors.gce.com/financial-information/sec-filings/default.aspx',note:'2025, USD; студенты партнёрских университетов.'},
  {short:'Duolingo',name:'Duolingo',segment:'Языки',revenue:1038,growth:40,students:130000000,logo:'app/logos/position/duolingo.png',source:'https://investor.duolingo.com/financials/sec-filings/default.aspx',note:'2025, USD; monthly active users, не зачисленные студенты.'},
  {short:'YDUQS',name:'YDUQS',segment:'Высшее образование',revenue:1000,growth:3,students:1378800,logo:'app/logos/position/yduqs.png',fx:true,source:'https://www.yduqs.com.br/relacao-com-investidores/',note:'2025, ориентировочный пересчёт из BRL в USD; студенческая база.'},
  {short:'2U',name:'2U / edX',segment:'Онлайн-высшее образование',revenue:808,growth:-14.6,students:89000000,logo:'app/logos/position/2u.png',source:'https://2u.com/newsroom/2u-successfully-completes-transaction/',note:'2024 — последний публичный год; 89 млн зарегистрированных пользователей edX, не зачисленные студенты.'},
  {short:'Udemy',name:'Udemy',segment:'EdTech',revenue:790,growth:0.4,students:84000000,logo:'app/logos/position/udemy.png',source:'https://investors.udemy.com/financials/sec-filings/default.aspx',note:'2025, USD; cumulative learners.'},
  {short:'Coursera',name:'Coursera',segment:'EdTech',revenue:758,growth:9,students:197300000,logo:'app/logos/position/coursera.png',source:'https://investor.coursera.com/financials/sec-filings/default.aspx',note:'2025, USD; registered learners.'},
  {short:'Perdoceo',name:'Perdoceo Education',segment:'Высшее образование',revenue:720,growth:6,students:95000,mark:'PRD',source:'https://www.perdoceoed.com/',note:'2025, USD; студенческая база — ориентир.'},
  {short:'Afya',name:'Afya',segment:'Медицинское образование',revenue:672,growth:12,students:86025,logo:'app/logos/position/afya.png',fx:true,source:'https://ir.afya.com.br/financial-information/sec-filings',note:'2025, ориентировочный пересчёт из BRL в USD; enrolled students.'},
  {short:'Vitru',name:'Vitru Educação',segment:'Высшее образование',revenue:410,growth:5.5,students:915400,logo:'app/logos/position/vitru.png',fx:true,source:'https://ri.vitru.com.br/en/',note:'2025, ориентировочный пересчёт из BRL в USD; студенческая база.'},
  {short:'Chegg',name:'Chegg',segment:'EdTech',revenue:377,growth:-39,students:3000000,logo:'app/logos/position/chegg.png',source:'https://investor.chegg.com/financials/sec-filings/default.aspx',note:'2025, USD; подписная аудитория — ориентир.'},
  {short:'Docebo',name:'Docebo',segment:'Корпоративный EdTech',revenue:230,growth:14,students:35000000,logo:'app/logos/position/docebo.png',source:'https://investors.docebo.com/financial-information/sec-filings/default.aspx',note:'2025, USD; пользователи клиентских LMS, не зачисленные студенты.'}
];
window.WORLD_POSITION_PEERS = WORLD_POSITION_PEERS;

let compMapSize = 'students';
let activeCmTip = null;

const cmColors = {
  'Многопрофильное образование':'#f43147',
  'EdTech':'#58a6ff',
  'Детское образование':'#ffbd59',
  'Экзамены':'#bf8cff',
  'ДПО / B2B':'#54d6ac',
  'ДПО / IT':'#54d6ac',
  'Платформа':'#62d8e7',
  'Высшее образование':'#f7788a',
  'Школьное образование':'#f2c14e',
  'Языки':'#9d8bff',
  'Издатель / EdTech':'#e9a5ff',
  'Медицинское образование':'#6ee7b7',
  'Корпоративный EdTech':'#62d8e7',
  'Онлайн-высшее образование':'#ffbd59'
};

const cmEsc = s => typeof E === 'function'
  ? E(s)
  : String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cmNum = (v, d = 1) => v == null || v === '' ? '—' : Number(v).toLocaleString('ru-RU', {maximumFractionDigits:d});
const cmLink = (u, n) => typeof L === 'function'
  ? L(u, n)
  : '<a target="_blank" rel="noopener noreferrer" href="' + cmEsc(u) + '">' + cmEsc(n) + ' ↗</a>';
const cmMoney = (v, world) => {
  if (world) return v >= 1000 ? cmNum(v / 1000, 1) + ' млрд $' : '$' + cmNum(v, 0) + ' млн';
  return v >= 1000 ? cmNum(v / 1000, 1) + ' млрд ₽' : cmNum(v, 0) + ' млн ₽';
};
const cmAxisMoney = (v, world) => {
  if (v === 0) return '0';
  if (v >= 1000) return cmNum(v / 1000, 1) + ' млрд';
  return cmNum(v, 0) + ' млн';
};
const cmGrowth = v => (v > 0 ? '+' : '') + cmNum(v, 1) + '%';
const cmAudience = v => {
  if (!Number.isFinite(v)) return '—';
  if (v >= 1000000) return cmNum(v / 1000000, 1) + ' млн';
  if (v >= 1000) return cmNum(v / 1000, 0) + ' тыс.';
  return cmNum(v, 0);
};
const cmUnitCheck = (v, world) => world
  ? (v >= 100 ? '$' + cmNum(v, 0) : '$' + cmNum(v, 2))
  : cmNum(v, 0) + ' ₽';
const cmMedian = values => {
  const s = values.slice().sort((a, b) => a - b), m = Math.floor(s.length / 2);
  return s.length ? (s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2) : 0;
};
const cmNiceStep = (span, target = 5) => {
  const raw = Math.max(span / target, 1e-6);
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const n = raw / p;
  const step = n <= 1 ? 1 : n <= 1.5 ? 1.5 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 3 ? 3 : n <= 4 ? 4 : n <= 5 ? 5 : n <= 6 ? 6 : n <= 8 ? 8 : 10;
  return step * p;
};
const cmNiceMax = v => {
  const p = Math.pow(10, Math.floor(Math.log10(Math.max(v, 1))));
  const n = v / p;
  const steps = [1, 1.2, 1.5, 1.8, 2, 2.5, 3, 4, 5, 6, 8, 10];
  return (steps.find(s => n <= s + 1e-9) || 10) * p;
};
const cmLogoChip = (d, color, alt = '') => {
  if (d.logo) return '<span class="cm-logo"><img src="' + cmEsc(d.logo) + '" alt="' + cmEsc(alt) + '" loading="lazy"></span>';
  const mark = d.mark || (d.short || '?').slice(0, 3).toUpperCase();
  return '<span class="cm-logo cm-logo-mark" style="--c:' + color + '">' + cmEsc(mark) + '</span>';
};
const cmCheckOf = d => d.check || d.revenue * 1000000 / Math.max(1, d.students);
const cmTipHtml = (d, i, world, color, check) => {
  const source = (d.source || 'https://edtechs.ru/rating/').replace(/^https?:\/\/(www\.)?/, '').split('/')[0];
  const rev = (world && d.fx ? '≈ ' : '') + cmMoney(d.revenue, world);
  return '<div class="cm-tip-head">' + cmLogoChip(d, color, '') +
    '<div><span class="cm-tip-rank">№' + (i + 1) + ' · ' + cmEsc(d.segment) + '</span><strong>' + cmEsc(d.name) +
    (d.estimate ? ' <small>≈ оценка</small>' : '') + '</strong></div></div>' +
    '<div class="cm-tip-grid">' +
      '<span><i>Выручка ' + (world ? '2025 / USD' : '2025') + '</i><b>' + rev + '</b></span>' +
      '<span><i>Рост год к году</i><b class="' + (d.growth < 0 ? 'neg' : 'pos') + '">' + cmGrowth(d.growth) + '</b></span>' +
      '<span><i>Аудитория</i><b>' + cmAudience(d.students) + '</b></span>' +
      '<span><i>' + (world ? 'Выручка на пользователя' : 'Средний чек') + '</i><b>' + cmUnitCheck(check, world) + '</b></span>' +
    '</div>' +
    '<p>' + cmEsc(d.note || '') + '</p>' +
    '<div class="cm-tip-foot">Источник: ' + cmEsc(source) + '</div>';
};

function competitorMap(variant = 'ru') {
  const world = variant === 'world';
  const data = world ? WORLD_POSITION_PEERS : (window.COMPETITOR_MAP || []);
  if (!data.length) return '';

  const W = 1180, H = 620, L = 86, R = 38, T = 58, B = 88;
  const plotW = W - L - R, plotH = H - T - B;
  const revenues = data.map(d => d.revenue);
  const growths = data.map(d => d.growth);
  const checks = data.map(cmCheckOf);
  const audience = data.map(d => Number.isFinite(d.students) ? d.students : 0);
  const sizeOf = d => compMapSize === 'students' ? Math.max(0, d.students || 0) : cmCheckOf(d);
  const sizes = data.map(sizeOf);
  const maxSize = Math.max(1, ...sizes);

  const gSpan = Math.max(1, Math.max(...growths) - Math.min(...growths));
  const gStep = cmNiceStep(gSpan * 1.16, 8);
  const minGrowth = Math.floor((Math.min(...growths) - gSpan * 0.04) / gStep) * gStep;
  const maxGrowth = Math.ceil((Math.max(...growths) + gSpan * 0.04) / gStep) * gStep;
  const maxRev = cmNiceMax(Math.max(...revenues) * 1.08);
  const gTicks = [];
  for (let v = minGrowth; v <= maxGrowth + gStep * 0.01; v += gStep) gTicks.push(Math.round(v * 100) / 100);
  const X = g => L + (g - minGrowth) / (maxGrowth - minGrowth) * plotW;
  const Y = v => T + (1 - v / maxRev) * plotH;
  const radiusOf = v => 10 + Math.sqrt(Math.max(0, v) / maxSize) * 31;
  const segments = [...new Set(data.map(d => d.segment))];

  const layout = data.map((d, i) => {
    const tx = X(d.growth), ty = Y(d.revenue), r = radiusOf(sizeOf(d));
    return {d, i, tx, ty, r, x: tx, y: ty, color: cmColors[d.segment] || '#b79bff', check: checks[i]};
  });

  /* Расталкиваем круги, сохраняя привязку к исходной точке через тонкую линию. */
  const pad = 9;
  const loX = L + pad, hiX = W - R - pad, loY = T + pad, hiY = H - B - pad;
  for (let pass = 0; pass < 190; pass++) {
    let moved = false;
    for (let i = 0; i < layout.length; i++) {
      for (let j = i + 1; j < layout.length; j++) {
        const a = layout[i], b = layout[j];
        let dx = b.x - a.x, dy = b.y - a.y;
        let dist = Math.hypot(dx, dy);
        const minDist = a.r + b.r + 11;
        if (dist >= minDist) continue;
        if (dist < 0.01) {
          dx = ((i * 7 + j * 13) % 11) - 5 || 1;
          dy = ((i * 5 + j * 3) % 11) - 5 || -1;
          dist = Math.hypot(dx, dy);
        }
        const shift = (minDist - dist) / 2 + 0.5;
        const ux = dx / dist, uy = dy / dist;
        a.x = Math.max(loX + a.r, Math.min(hiX - a.r, a.x - ux * shift));
        a.y = Math.max(loY + a.r, Math.min(hiY - a.r, a.y - uy * shift));
        b.x = Math.max(loX + b.r, Math.min(hiX - b.r, b.x + ux * shift));
        b.y = Math.max(loY + b.r, Math.min(hiY - b.r, b.y + uy * shift));
        moved = true;
      }
    }
    if (!moved && pass > 8) break;
  }

  const medRev = cmMedian(revenues), medGrowth = cmMedian(growths), medCheck = cmMedian(checks);
  const totalRev = revenues.reduce((a, b) => a + b, 0);
  const totalAud = audience.reduce((a, b) => a + b, 0);
  const bg = world ? ['#172b4d', '#0c101e', '#080a12'] : ['#351a25', '#15101a', '#0a0a10'];
  const accent = world ? '#58a6ff' : '#f43147';
  const glowA = world ? '#58a6ff' : '#f43147';
  const glowB = world ? '#9d8bff' : '#ffbd59';

  const yGrid = [0, 0.25, 0.5, 0.75, 1].map(f => {
    const v = maxRev * f, y = Y(v);
    return '<line class="' + (f === 0 ? 'cm-axis-line' : '') + '" x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '"/>' +
      '<text x="' + (L - 11) + '" y="' + (y + 3.5) + '" text-anchor="end">' + cmAxisMoney(v, world) + '</text>';
  }).join('');
  const xGrid = gTicks.map(v => {
    const x = X(v);
    return '<line class="' + (v === 0 ? 'cm-axis-line' : '') + '" x1="' + x + '" x2="' + x + '" y1="' + T + '" y2="' + (H - B) + '"/>' +
      '<text x="' + x + '" y="' + (H - B + 22) + '" text-anchor="middle">' + (v > 0 ? '+' : '') + cmNum(v, 0) + '%</text>';
  }).join('');

  const points = layout.map(p => {
    const {d, i, tx, ty, x, y, r, color} = p;
    const moved = Math.hypot(x - tx, y - ty) > 2;
    const own = !!d.own;
    const aria = d.name + ': выручка ' + cmMoney(d.revenue, world) + ', рост ' + cmGrowth(d.growth) + ', аудитория ' + cmAudience(d.students);
    return '<g class="cm-point' + (own ? ' own' : '') + '" data-cm="' + i + '" tabindex="0" role="button" aria-label="' + cmEsc(aria) + '">' +
      (moved ? '<line class="cm-leader" x1="' + tx + '" y1="' + ty + '" x2="' + x + '" y2="' + y + '"/><circle class="cm-anchor" cx="' + tx + '" cy="' + ty + '" r="2.5"/>' : '') +
      (own ? '<circle class="cm-own-ring" cx="' + x + '" cy="' + y + '" r="' + (r + 5.5) + '"/>' : '') +
      '<circle class="cm-bubble" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>' +
      '<circle class="cm-gloss" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#cm-shine-' + variant + ')"/>' +
      '<text class="cm-number" x="' + x + '" y="' + (y + 3.8) + '" text-anchor="middle">' + (i + 1) + '</text>' +
    '</g>';
  }).join('');

  const ownPoint = layout.find(p => p.d.own);
  let ownTag = '';
  if (ownPoint) {
    const tagW = 184, tagH = 23;
    let tagY = ownPoint.y - ownPoint.r - tagH - 8;
    if (tagY < T + 2) tagY = ownPoint.y + ownPoint.r + 9;
    const tagX = Math.max(L + tagW / 2 + 2, Math.min(W - R - tagW / 2 - 2, ownPoint.x));
    ownTag = '<g class="cm-own-tag" transform="translate(' + tagX + ' ' + tagY + ')" pointer-events="none">' +
      '<rect x="' + (-tagW / 2) + '" y="0" width="' + tagW + '" height="' + tagH + '" rx="11.5"/>' +
      '<text x="0" y="15.5" text-anchor="middle">Синергия · ' + cmEsc(cmMoney(ownPoint.d.revenue, false)) + '</text></g>';
  }

  const synergy = data.find(d => d.own);
  const ownBanner = synergy ? '<div class="cm-own-banner">' +
    '<span class="cm-own-logo"><img src="' + cmEsc(synergy.logo || 'app/logos/smart-ranking/19.png') + '" alt="Логотип Синергии"></span>' +
    '<div><span class="cm-own-kicker">Синергия в сравнительной карте · №1 по выручке</span>' +
    '<strong>' + cmMoney(synergy.revenue, false) + ' <i>выручка 2025</i> · ' + cmAudience(synergy.students) + ' <i>студентов</i> · ' + cmUnitCheck(synergy.check, false) + ' <i>средний чек</i></strong></div>' +
    '<span class="cm-own-growth">' + cmGrowth(synergy.growth) + '<i>год к году</i></span></div>' : '';

  const title = world ? '20 зарубежных компаний: масштаб и динамика' : 'Топ-20 России: выручка, рост и аудитория';
  const explanation = world
    ? 'Только иностранные компании: российские организации в выборку не включены. По горизонтали — рост выручки, по вертикали — выручка в USD, размер круга — аудитория, цвет — профиль. Методика аудитории различается и указана в карточке.'
    : '20 крупнейших компаний российского рынка образования по выручке 2025 года. По горизонтали — рост год к году, по вертикали — выручка, размер круга — студенты или пользователи, цвет — профиль. Наведите на круг, чтобы открыть детали.';

  const stats = [
    [String(data.length), 'компаний в выборке'],
    [cmMoney(totalRev, world), 'суммарная выручка'],
    [cmMoney(medRev, world), 'медианная выручка'],
    [cmGrowth(medGrowth), 'медианный рост'],
    [cmAudience(totalAud), 'аудитория суммарно'],
    [cmUnitCheck(medCheck, world), world ? 'медиана выручки на пользователя' : 'медианный средний чек']
  ].map(s => '<span><b>' + s[0] + '</b>' + s[1] + '</span>').join('');

  const key = layout.map(({d, i, color}) =>
    '<div class="cm-key-item' + (d.own ? ' own' : '') + '">' +
      '<span class="cm-key-num" style="--c:' + color + '">' + (i + 1) + '</span>' +
      cmLogoChip(d, color, '') +
      '<span class="cm-key-name">' + cmEsc(d.short) + '</span>' +
      '<span class="cm-key-val">' + (world && d.fx ? '≈ ' : '') + cmMoney(d.revenue, world) + '</span>' +
    '</div>').join('');

  const rows = layout.map(({d, i, color, check}) =>
    '<tr><td><div class="cm-co"><span class="cm-index" style="--c:' + color + '">' + (i + 1) + '</span>' +
      cmLogoChip(d, color, '') +
      '<span><b>' + cmEsc(d.name) + '</b>' + (d.estimate ? '<small>≈ официальная оценка Smart Ranking</small>' : '') + '</span></div></td>' +
      '<td>' + (world && d.fx ? '≈ ' : '') + cmMoney(d.revenue, world) + '</td>' +
      '<td class="' + (d.growth < 0 ? 'cm-neg' : 'cm-pos') + '">' + cmGrowth(d.growth) + '</td>' +
      '<td>' + cmAudience(d.students) + '</td>' +
      '<td>' + cmUnitCheck(check, world) + '</td>' +
      '<td>' + cmEsc(d.segment) + '</td>' +
      '<td>' + cmLink(d.source || 'https://edtechs.ru/rating/', world ? 'Отчёт ↗' : 'Smart Ranking ↗') + '</td></tr>').join('');

  const legend = segments.map(s => '<span style="--c:' + (cmColors[s] || '#b79bff') + '">' + cmEsc(s) + '</span>').join('');

  return '<section class="comp-map ' + (world ? 'world-map' : 'ru-map') + '" id="competitor-map" data-variant="' + cmEsc(variant) + '">' +
    '<div class="cm-head"><div><span class="cm-kicker">Позиционирование · сравнительная карта</span><h2>' + cmEsc(title) + '</h2>' +
    '<p class="small">' + cmEsc(explanation) + '</p></div>' +
    '<div class="cm-controls" role="group" aria-label="Размер круга"><span>Размер круга</span>' +
      '<button type="button" class="' + (compMapSize === 'students' ? 'on' : '') + '" data-act="map-size" data-val="students" aria-pressed="' + (compMapSize === 'students') + '">Аудитория</button>' +
      '<button type="button" class="' + (compMapSize === 'check' ? 'on' : '') + '" data-act="map-size" data-val="check" aria-pressed="' + (compMapSize === 'check') + '">' + (world ? 'Выручка на пользователя' : 'Средний чек') + '</button>' +
    '</div></div>' +
    ownBanner +
    '<div class="cm-stats">' + stats + '</div>' +
    '<div class="cm-chart"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + cmEsc(title) + '">' +
      '<defs>' +
        '<radialGradient id="cm-bg-' + variant + '" cx="84%" cy="0%" r="96%"><stop offset="0" stop-color="' + bg[0] + '"/><stop offset=".55" stop-color="' + bg[1] + '"/><stop offset="1" stop-color="' + bg[2] + '"/></radialGradient>' +
        '<radialGradient id="cm-shine-' + variant + '" cx="34%" cy="24%" r="78%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
      '</defs>' +
      '<rect width="' + W + '" height="' + H + '" fill="url(#cm-bg-' + variant + ')"/>' +
      '<circle cx="' + (W * .8) + '" cy="' + (T + 40) + '" r="230" fill="' + glowA + '" opacity=".055"/>' +
      '<circle cx="' + (W * .16) + '" cy="' + (H - B - 25) + '" r="190" fill="' + glowB + '" opacity=".045"/>' +
      '<g class="cm-grid">' + yGrid + xGrid + '</g>' +
      '<line class="cm-median" x1="' + X(medGrowth) + '" x2="' + X(medGrowth) + '" y1="' + T + '" y2="' + (H - B) + '"/>' +
      '<line class="cm-median" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(medRev) + '" y2="' + Y(medRev) + '"/>' +
      '<text class="cm-axis-title" x="' + (L + plotW / 2) + '" y="' + (H - 24) + '" text-anchor="middle">Рост выручки, % год к году</text>' +
      '<text class="cm-axis-title" x="24" y="' + (T + plotH / 2) + '" text-anchor="middle" transform="rotate(-90 24 ' + (T + plotH / 2) + ')">Выручка 2025, ' + (world ? 'млрд USD' : 'млрд ₽') + '</text>' +
      points + ownTag +
    '</svg></div>' +
    '<div class="cm-legend">' + legend + '</div>' +
    '<div class="cm-key" aria-label="Компании на карте">' + key + '</div>' +
    '<details class="cm-table"><summary>Все показатели ' + data.length + ' компаний · таблица и источники</summary><div class="tablebox"><table><thead><tr>' +
      '<th>№ и компания</th><th>Выручка ' + (world ? '(USD)' : '2025') + '</th><th>Рост</th><th>Аудитория</th><th>' + (world ? 'На пользователя' : 'Средний чек') + '</th><th>Профиль</th><th>Источник</th>' +
    '</tr></thead><tbody>' + rows + '</tbody></table></div></details>' +
    '<p class="small cm-foot">' + (world
      ? 'Источники: годовые отчёты и разделы Investor Relations перечисленных компаний (2024–2025). Выручка приведена в USD; для компаний из Бразилии и Великобритании — ориентировочный пересчёт (≈). Аудитория — зачисленные студенты, зарегистрированные пользователи или слушатели; эти метрики не полностью сопоставимы.'
      : 'Источник выручки и роста: Smart Ranking Data, рейтинг EdTech 2025. ≈ — официальная оценка Smart Ranking. Аудитория, кроме Синергии, — ориентир; средний чек рассчитан как выручка на студента.') +
    '</p></section>';
}

function hideCmTip() {
  activeCmTip = null;
  document.querySelectorAll('.cm-tip').forEach(n => n.remove());
}

function placeCmTip(el, tip) {
  const r = el.getBoundingClientRect();
  const tw = tip.offsetWidth, th = tip.offsetHeight;
  let left = r.left + r.width / 2 - tw / 2;
  left = Math.max(8, Math.min(innerWidth - tw - 8, left));
  let top = r.top - th - 12;
  if (top < 8) top = Math.min(innerHeight - th - 8, r.bottom + 12);
  tip.style.left = left + 'px';
  tip.style.top = Math.max(8, top) + 'px';
}

function showCmTip(el) {
  const map = el.closest && el.closest('.comp-map');
  if (!map) return;
  if (activeCmTip === el && document.querySelector('.cm-tip')) return;
  const variant = map.dataset.variant || 'ru';
  const world = variant === 'world';
  const data = world ? WORLD_POSITION_PEERS : (window.COMPETITOR_MAP || []);
  const idx = Number(el.dataset.cm);
  const d = data[idx];
  if (!d) return;
  hideCmTip();
  const tip = document.createElement('div');
  tip.className = 'cm-tip';
  tip.innerHTML = cmTipHtml(d, idx, world, cmColors[d.segment] || '#b79bff', cmCheckOf(d));
  document.body.append(tip);
  placeCmTip(el, tip);
  activeCmTip = el;
}

document.addEventListener('pointerover', e => {
  const el = e.target.closest && e.target.closest('.cm-point');
  if (el) showCmTip(el);
});
document.addEventListener('pointerout', e => {
  const el = e.target.closest && e.target.closest('.cm-point');
  if (el && !el.contains(e.relatedTarget) && activeCmTip === el) hideCmTip();
});
document.addEventListener('focusin', e => {
  const el = e.target.closest && e.target.closest('.cm-point');
  if (el) showCmTip(el);
});
document.addEventListener('focusout', e => {
  const el = e.target.closest && e.target.closest('.cm-point');
  if (el && activeCmTip === el) hideCmTip();
});
document.addEventListener('click', e => {
  const sizeBtn = e.target.closest && e.target.closest('[data-act="map-size"]');
  if (sizeBtn) {
    compMapSize = sizeBtn.dataset.val;
    hideCmTip();
    document.querySelectorAll('.comp-map').forEach(section => {
      const variant = section.dataset.variant || 'ru';
      const html = competitorMap(variant);
      if (html) section.outerHTML = html;
    });
    return;
  }
  const el = e.target.closest && e.target.closest('.cm-point');
  if (el) showCmTip(el);
  else if (!(e.target.closest && e.target.closest('.cm-tip'))) hideCmTip();
});
window.addEventListener('scroll', hideCmTip, {passive: true});
window.addEventListener('resize', hideCmTip);
