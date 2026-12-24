'use strict';

/* Карты позиционирования: российский рынок (20 EdTech Smart Ranking + 5 вузов + 5 СПО)
 * и международный бенчмарк (20 зарубежных компаний + Синергия).
 * Выручка РФ — Smart Ranking, 2025; значок ≈ означает официальную оценку.
 * 5 вузов и 5 колледжей — топ-5 сегментов частного образования из обзора (слайд 3):
 * аудитория взята из мониторинга Минобрнауки/официальных данных или оценена (≈),
 * средний чек рассчитывается как выручка на студента.
 * Синергия: 190 тыс. студентов, средний чек 115 тыс. ₽ и выручка 16,1 млрд ₽ —
 * значения, переданные Корпорацией для сравнительной карты.
 * Зарубежная карта: 20 иностранных компаний по последней публичной годовой
 * отчётности в USD (пересчёт из BRL/GBP помечен ≈) и Синергия как ориентир
 * масштаба (пересчёт из ₽ в USD по курсу ЦБ РФ на 16.12.2026, помечен ≈).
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
  {id:'48',short:'Eduson',name:'Eduson',segment:'ДПО / B2B',revenue:2010,growth:20.43,students:40000,logo:'app/logos/smart-ranking/48.png',official:true,note:'Smart Ranking Data · 2025. База учащихся — ориентир.'},
  /* 5 конкурентов из сегмента высшего образования (слайд 3 обзора рынка).
   * Аудитория — мониторинг Минобрнауки 2025 (головной вуз + филиалы) или данные вуза;
   * средний чек рассчитывается как выручка / аудитория. */
  {id:'he-mfua',short:'МФЮА',name:'МФЮА',segment:'Высшее образование',revenue:4412,growth:7.6,students:33801,logo:'app/logos/position/mfua.png',source:'app/reference/education-market.pdf#page=3',sourceLabel:'Слайд 3 ↗',note:'Частное высшее образование · топ-5 сегмента по выручке 2025 (слайд 3). Аудитория — 33 801 студент головного вуза и филиалов по мониторингу Минобрнауки 2025; колледж при МФЮА в оценку не входит.'},
  {id:'he-mip',short:'МИП',name:'Московский институт психоанализа',segment:'Высшее образование',revenue:3495,growth:37.6,students:9918,logo:'app/logos/position/mip.png',source:'app/reference/education-market.pdf#page=3',sourceLabel:'Слайд 3 ↗',note:'Частное высшее образование · топ-5 сегмента по выручке 2025 (слайд 3). Аудитория — 9 918 студентов по мониторингу Минобрнауки 2025; с программами ДПО институт указывает 17 345 студентов и слушателей.'},
  {id:'he-ruk',short:'РУК',name:'Российский университет кооперации',segment:'Высшее образование',revenue:3326,growth:16.8,students:23226,logo:'app/logos/position/ruk.png',source:'app/reference/education-market.pdf#page=3',sourceLabel:'Слайд 3 ↗',note:'Частное высшее образование · топ-5 сегмента по выручке 2025 (слайд 3). Аудитория — 23 226 студентов головного вуза и филиалов по мониторингу Минобрнауки 2025.'},
  {id:'he-innopolis',short:'Иннополис',name:'Университет Иннополис',segment:'Высшее образование',revenue:3260,growth:6.8,students:1860,logo:'app/logos/position/innopolis.png',source:'app/reference/education-market.pdf#page=3',sourceLabel:'Слайд 3 ↗',note:'Частное высшее образование · топ-5 сегмента по выручке 2025 (слайд 3). Аудитория — 1 860 студентов по данным университета на 2025/26 учебный год; выручка включает ДПО и корпоративные программы.'},
  {id:'he-mmu',short:'ММУ',name:'Московский международный университет',segment:'Высшее образование',revenue:2726,growth:24.6,students:31532,mark:'ММУ',source:'app/reference/education-market.pdf#page=3',sourceLabel:'Слайд 3 ↗',note:'Частное высшее образование · топ-5 сегмента по выручке 2025 (слайд 3). Аудитория — 31 532 студента по мониторингу Минобрнауки 2025 (преимущественно заочная и очно-заочная формы).'},
  /* 5 конкурентов из сегмента СПО (колледжи). Аудитория — открытые данные или оценка (≈). */
  {id:'spo-ithub',short:'IThub Group',name:'IThub Group',segment:'СПО / колледжи',revenue:1540,growth:27.6,students:9000,audienceApprox:true,logo:'app/logos/position/ithub.png',source:'app/reference/education-market.pdf#page=3',sourceLabel:'Слайд 3 ↗',note:'СПО (колледжи) · топ-5 сегмента по выручке 2025 (слайд 3). Аудитория — оценка сети: более 9 000 студентов по данным Forbes (2026); выручка включает сеть и франшизу.'},
  {id:'spo-sodeistvie',short:'Содействие',name:'ХГК «Содействие»',segment:'СПО / колледжи',revenue:1222,growth:74.3,students:73,checkApprox:true,logo:'app/logos/position/sodeistvie.png',source:'app/reference/education-market.pdf#page=3',sourceLabel:'Слайд 3 ↗',note:'СПО (колледжи) · топ-5 сегмента по выручке 2025 (слайд 3). Аудитория — 73 студента по сведениям колледжа на 01.09.2025; выручка включает доходы вне образовательных программ, поэтому средний чек 16,7 млн ₽ условен.'},
  {id:'spo-mgok',short:'МГОК',name:'Московский городской открытый колледж',segment:'СПО / колледжи',revenue:694,growth:34.9,students:5534,audienceApprox:true,logo:'app/logos/position/mgok.png',source:'app/reference/education-market.pdf#page=3',sourceLabel:'Слайд 3 ↗',note:'СПО (колледжи) · топ-5 сегмента по выручке 2025 (слайд 3). Аудитория — оценка по справочнику EduNetwork: 5 534 учащихся; официального раскрытия нет.'},
  {id:'spo-kiu',short:'КИУ',name:'Колледж КИУ',segment:'СПО / колледжи',revenue:626,growth:52.7,students:1264,audienceApprox:true,logo:'app/logos/position/kiu.png',source:'app/reference/education-market.pdf#page=3',sourceLabel:'Слайд 3 ↗',note:'СПО (колледжи) · топ-5 сегмента по выручке 2025 (слайд 3). Аудитория — оценка по справочнику EduNetwork: 1 264 учащихся головного колледжа; у колледжа есть филиалы.'},
  {id:'spo-top',short:'Академия ТОП',name:'Колледж Академии ТОП',segment:'СПО / колледжи',revenue:531,growth:-1.9,students:12000,audienceApprox:true,logo:'app/logos/position/top-college.png',source:'app/reference/education-market.pdf#page=3',sourceLabel:'Слайд 3 ↗',note:'СПО (колледжи) · топ-5 сегмента по выручке 2025 (слайд 3). Аудитория — оценка сети: более 12 000 студентов TOP IT College по данным официального сайта; выручка может не охватывать всю сеть, поэтому чек — ориентир.'}
];

/* Курс ЦБ РФ для сопоставления Синергии с зарубежными компаниями в USD. */
const WORLD_FX_RUB_PER_USD = 83.3603;
const WORLD_FX_DATE = '16.12.2026';
const WORLD_SYNERGY = {
  id:'19',short:'Синергия',name:'Корпорация «Синергия»',segment:'Многопрофильное образование',
  revenue:+(16075 / WORLD_FX_RUB_PER_USD).toFixed(1),growth:26.31,students:190000,
  check:+(115000 / WORLD_FX_RUB_PER_USD).toFixed(1),revenueRub:16075,checkRub:115000,
  logo:'app/logos/smart-ranking/19.png',own:true,worldOwn:true,fx:true,
  source:'https://edtechs.ru/company/19/',
  note:'Ориентир масштаба: выручка 16,1 млрд ₽ и средний чек 115 тыс. ₽ пересчитаны в USD по курсу ЦБ РФ 83,3603 ₽/$ на ' + WORLD_FX_DATE + '. Выручка 2025 — Smart Ranking; 190 тыс. студентов — данные Корпорации.'
};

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
  {short:'Docebo',name:'Docebo',segment:'Корпоративный EdTech',revenue:230,growth:14,students:35000000,logo:'app/logos/position/docebo.png',source:'https://investors.docebo.com/financial-information/sec-filings/default.aspx',note:'2025, USD; пользователи клиентских LMS, не зачисленные студенты.'},
  WORLD_SYNERGY
];
window.WORLD_POSITION_PEERS = WORLD_POSITION_PEERS;
window.WORLD_FX = {rubPerUsd:WORLD_FX_RUB_PER_USD,date:WORLD_FX_DATE};

let compMapSize = 'students';
let activeCmTip = null;

const cmColors = {
  'Многопрофильное образование':'#f43147',
  'EdTech':'#58a6ff',
  'Детское образование':'#ffbd59',
  'Экзамены':'#bf8cff',
  'ДПО / B2B':'#54d6ac',
  'ДПО / IT':'#54d6ac',
  'СПО / колледжи':'#a3e635',
  'Платформа':'#62d8e7',
  'Высшее образование':'#f472b6',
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
const cmLink = (u, n) => {
  if (!u) return '';
  const label = cmEsc(n) + ' ↗';
  if (/^https?:\/\//i.test(u) && typeof L === 'function') return L(u, n);
  return '<a target="_blank" rel="noopener noreferrer" href="' + cmEsc(u) + '">' + label + '</a>';
};
const cmSourceText = (d, world) => d.sourceLabel
  ? d.sourceLabel.replace(/\s*↗$/, '') + ' · обзор рынка'
  : (d.source || 'https://edtechs.ru/rating/').replace(/^https?:\/\/(www\.)?/, '').split('/')[0];
const cmSourceLinkLabel = (d, world) => {
  if (d.sourceLabel) return d.sourceLabel.replace(/\s*↗$/, '');
  if (d.worldOwn) return 'Smart Ranking';
  return world ? 'Отчёт' : 'Smart Ranking';
};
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
  if (!Number.isFinite(v)) return 'Не раскрыто';
  if (v >= 1000000) return cmNum(v / 1000000, 1) + ' млн';
  if (v >= 100000) return cmNum(v / 1000, 0) + ' тыс.';
  if (v >= 1000) return cmNum(v / 1000, 1) + ' тыс.';
  return cmNum(v, 0);
};
const cmUnitCheck = (v, world) => {
  if (!Number.isFinite(v)) return 'Не раскрыто';
  return world
    ? (v >= 100 ? '$' + cmNum(v, 0) : '$' + cmNum(v, 2))
    : cmNum(v, 0) + ' ₽';
};
const cmAudienceText = d => (d.audienceApprox ? '≈ ' : '') + cmAudience(d.students);
const cmCheckText = (d, check, world) => {
  if (!Number.isFinite(check)) return 'Не раскрыто';
  const approx = (world && d.fx) || d.audienceApprox || d.checkApprox;
  return (approx ? '≈ ' : '') + cmUnitCheck(check, world);
};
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
const cmCheckOf = d => {
  if (Number.isFinite(d.check)) return d.check;
  if (Number.isFinite(d.students) && d.students > 0) return d.revenue * 1000000 / d.students;
  return null;
};
const cmTipHtml = (d, i, world, color, check) => {
  const source = cmSourceText(d, world);
  const rev = (world && d.fx ? '≈ ' : '') + cmMoney(d.revenue, world);
  const extra = d.estimate ? ' <small>≈ оценка</small>' : d.sourceLabel ? ' <small>сегмент · слайд 3</small>' : d.worldOwn ? ' <small>пересчёт в USD</small>' : '';
  return '<div class="cm-tip-head">' + cmLogoChip(d, color, '') +
    '<div><span class="cm-tip-rank">№' + (i + 1) + ' · ' + cmEsc(d.segment) + '</span><strong>' + cmEsc(d.name) + extra + '</strong></div></div>' +
    '<div class="cm-tip-grid">' +
      '<span><i>Выручка ' + (world ? '2025 / USD' : '2025') + '</i><b>' + rev + '</b></span>' +
      '<span><i>Рост год к году</i><b class="' + (d.growth < 0 ? 'neg' : 'pos') + '">' + cmGrowth(d.growth) + '</b></span>' +
      '<span><i>Аудитория</i><b>' + cmAudienceText(d) + '</b></span>' +
      '<span><i>' + (world ? 'Выручка на пользователя' : 'Средний чек') + '</i><b>' + cmCheckText(d, check, world) + '</b></span>' +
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
  const sizeOf = d => {
    const v = compMapSize === 'students' ? d.students : cmCheckOf(d);
    return Number.isFinite(v) && v > 0 ? v : null;
  };
  const sizes = data.map(sizeOf).filter(v => v != null);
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
  const UNKNOWN_R = 14;
  const radiusOf = v => 10 + Math.sqrt(Math.max(0, v) / maxSize) * 31;
  const segments = [...new Set(data.map(d => d.segment))];

  const layout = data.map((d, i) => {
    const tx = X(d.growth), ty = Y(d.revenue), sz = sizeOf(d), r = sz == null ? UNKNOWN_R : radiusOf(sz);
    return {d, i, tx, ty, r, x: tx, y: ty, color: cmColors[d.segment] || '#b79bff', check: checks[i], unknown: sz == null};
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

  const medRev = cmMedian(revenues), medGrowth = cmMedian(growths), medCheck = cmMedian(checks.filter(Number.isFinite));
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
    const {d, i, tx, ty, x, y, r, color, check, unknown} = p;
    const moved = Math.hypot(x - tx, y - ty) > 2;
    const own = !!d.own;
    const aria = d.name + ': выручка ' + (world && d.fx ? '≈ ' : '') + cmMoney(d.revenue, world) + ', рост ' + cmGrowth(d.growth) + ', аудитория ' + cmAudienceText(d) + ', средний чек ' + cmCheckText(d, check, world);
    return '<g class="cm-point' + (own ? ' own' : '') + (unknown ? ' unknown-size' : '') + '" data-cm="' + i + '" tabindex="0" role="button" aria-label="' + cmEsc(aria) + '">' +
      (moved ? '<line class="cm-leader" x1="' + tx + '" y1="' + ty + '" x2="' + x + '" y2="' + y + '"/><circle class="cm-anchor" cx="' + tx + '" cy="' + ty + '" r="2.5"/>' : '') +
      (own ? '<circle class="cm-own-ring" cx="' + x + '" cy="' + y + '" r="' + (r + 5.5) + '"/>' : '') +
      '<circle class="cm-bubble' + (unknown ? ' cm-bubble-unknown' : '') + '" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>' +
      '<circle class="cm-gloss' + (unknown ? ' cm-gloss-unknown' : '') + '" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#cm-shine-' + variant + ')"/>' +
      '<text class="cm-number" x="' + x + '" y="' + (y + 3.8) + '" text-anchor="middle">' + (i + 1) + '</text>' +
    '</g>';
  }).join('');

  const ownPoint = layout.find(p => p.d.own);
  let ownTag = '';
  if (ownPoint) {
    const tagW = world ? 204 : 184, tagH = 23;
    const ownRev = world ? '≈ ' + cmMoney(ownPoint.d.revenue, true) : cmMoney(ownPoint.d.revenue, false);
    let tagY = ownPoint.y - ownPoint.r - tagH - 8;
    if (tagY < T + 2) tagY = ownPoint.y + ownPoint.r + 9;
    const tagX = Math.max(L + tagW / 2 + 2, Math.min(W - R - tagW / 2 - 2, ownPoint.x));
    ownTag = '<g class="cm-own-tag" transform="translate(' + tagX + ' ' + tagY + ')" pointer-events="none">' +
      '<rect x="' + (-tagW / 2) + '" y="0" width="' + tagW + '" height="' + tagH + '" rx="11.5"/>' +
      '<text x="0" y="15.5" text-anchor="middle">Синергия · ' + cmEsc(ownRev) + '</text></g>';
  }

  const synergy = data.find(d => d.own);
  let ownBanner = '';
  if (synergy) {
    const ownKicker = world ? 'Синергия в международной карте · ориентир масштаба' : 'Синергия в сравнительной карте · №1 по выручке';
    const ownStrong = world
      ? '≈ ' + cmMoney(synergy.revenue, true) + ' <i>выручка 2025 (' + cmMoney(synergy.revenueRub, false) + ')</i> · ' + cmAudience(synergy.students) + ' <i>студентов</i> · ≈ ' + cmUnitCheck(synergy.check, true) + ' <i>средний чек (' + cmUnitCheck(synergy.checkRub, false) + ')</i>'
      : cmMoney(synergy.revenue, false) + ' <i>выручка 2025</i> · ' + cmAudience(synergy.students) + ' <i>студентов</i> · ' + cmUnitCheck(synergy.check, false) + ' <i>средний чек</i>';
    ownBanner = '<div class="cm-own-banner">' +
      '<span class="cm-own-logo"><img src="' + cmEsc(synergy.logo || 'app/logos/smart-ranking/19.png') + '" alt="Логотип Синергии"></span>' +
      '<div><span class="cm-own-kicker">' + ownKicker + '</span><strong>' + ownStrong + '</strong></div>' +
      '<span class="cm-own-growth">' + cmGrowth(synergy.growth) + '<i>год к году</i></span></div>';
  }

  const title = world ? '20 зарубежных компаний + Синергия: масштаб и динамика' : 'Россия: 20 лидеров EdTech';
  const explanation = world
    ? '20 иностранных компаний формируют международный бенчмарк; Синергия добавлена как ориентир масштаба. Выручка в USD: значения Синергии пересчитаны из ₽ по курсу ЦБ РФ 83,36 ₽/$ на 16.12.2026 и помечены ≈. По горизонтали — рост выручки, по вертикали — выручка в USD, размер круга — аудитория, цвет — профиль.'
    : '20 крупнейших EdTech-компаний Smart Ranking и ещё по 5 конкурентов из сегментов высшего образования и СПО (колледжи) по выручке 2025 года. По горизонтали — рост год к году, по вертикали — выручка, размер круга — аудитория, цвет — профиль: вузы выделены розовым, СПО — салатовым. ≈ у аудитории и среднего чека означает оценку; средний чек рассчитан как выручка на студента.';

  const countLabel = world ? 'компания: 20 зарубежных + Синергия' : 'компаний: 20 EdTech + 5 вузов + 5 СПО';
  const stats = [
    [String(data.length), countLabel],
    [cmMoney(totalRev, world), 'суммарная выручка'],
    [cmMoney(medRev, world), 'медианная выручка'],
    [cmGrowth(medGrowth), 'медианный рост'],
    [cmAudience(totalAud), 'аудитория суммарно'],
    [cmUnitCheck(medCheck, world), world ? 'медиана выручки на пользователя' : 'медианный средний чек']
  ].map(s => '<span><b>' + s[0] + '</b>' + s[1] + '</span>').join('');

  const key = layout.map(({d, i, color, unknown}) =>
    '<div class="cm-key-item' + (d.own ? ' own' : '') + (unknown ? ' unknown-size' : '') + '">' +
      '<span class="cm-key-num" style="--c:' + color + '">' + (i + 1) + '</span>' +
      cmLogoChip(d, color, '') +
      '<span class="cm-key-name">' + cmEsc(d.short) + '</span>' +
      '<span class="cm-key-val">' + (world && d.fx ? '≈ ' : '') + cmMoney(d.revenue, world) + '</span>' +
    '</div>').join('');

  const rows = layout.map(({d, i, color, check}) =>
    '<tr><td><div class="cm-co"><span class="cm-index" style="--c:' + color + '">' + (i + 1) + '</span>' +
      cmLogoChip(d, color, '') +
      '<span><b>' + cmEsc(d.name) + '</b>' +
        (d.estimate ? '<small>≈ официальная оценка Smart Ranking</small>' : '') +
        (d.sourceLabel ? '<small>топ-5 сегмента · слайд 3</small>' : '') +
        (d.audienceApprox ? '<small>аудитория — оценка</small>' : '') +
        (d.worldOwn ? '<small>данные Корпорации · 16,1 млрд ₽</small>' : '') +
      '</span></div></td>' +
      '<td>' + (world && d.fx ? '≈ ' : '') + cmMoney(d.revenue, world) + '</td>' +
      '<td class="' + (d.growth < 0 ? 'cm-neg' : 'cm-pos') + '">' + cmGrowth(d.growth) + '</td>' +
      '<td>' + cmAudienceText(d) + '</td>' +
      '<td>' + cmCheckText(d, check, world) + '</td>' +
      '<td>' + cmEsc(d.segment) + '</td>' +
      '<td>' + cmLink(d.source || 'https://edtechs.ru/rating/', cmSourceLinkLabel(d, world)) + '</td></tr>').join('');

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
      ? 'Источники: годовые отчёты и разделы Investor Relations 20 зарубежных компаний (2024–2025); данные Синергии — Smart Ranking и Корпорация. Выручка приведена в USD; для компаний из Бразилии и Великобритании и для Синергии — ориентировочный пересчёт (≈): Синергия пересчитана из ₽ по курсу ЦБ РФ 83,3603 ₽/$ на 16.12.2026. Аудитория — зачисленные студенты, зарегистрированные пользователи или слушатели; эти метрики не полностью сопоставимы.'
      : 'Источники: 20 компаний — Smart Ranking Data, рейтинг EdTech 2025 (≈ — официальная оценка Smart Ranking); 5 вузов и 5 колледжей — обзор частного рынка образования, слайд 3. Аудитория вузов: МФЮА, МИП, РУК, ММУ — мониторинг Минобрнауки 2025 (для МФЮА и РУК — головной вуз и филиалы), Иннополис — данные университета. Колледжи: «Содействие» — 73 студента по сведениям колледжа на 01.09.2025, выручка включает доходы вне обучения, поэтому средний чек условен; IThub, МГОК, КИУ и Академия ТОП — открытые оценки аудитории (≈). Аудитория 20 компаний Smart Ranking, кроме Синергии, — ориентир; средний чек рассчитан как выручка на студента.') +
    '</p></section>';
}

function hideCmTip() {
  activeCmTip = null;
  document.querySelectorAll('.cm-tip').forEach(n => n.remove());
}

function placeCmTip(el, tip) {
  const r = el.getBoundingClientRect();
  const z = parseFloat(getComputedStyle(document.body).zoom) || 1;
  const tw = tip.offsetWidth, th = tip.offsetHeight;
  const vw = innerWidth / z, vh = innerHeight / z;
  let left = r.left / z + r.width / z / 2 - tw / 2;
  left = Math.max(8, Math.min(vw - tw - 8, left));
  let top = r.top / z - th - 12;
  if (top < 8) top = Math.min(vh - th - 8, r.bottom / z + 12);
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
