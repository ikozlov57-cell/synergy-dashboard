'use strict';

/*
 * Оценка ресурсов гипотезы по её собственному описанию.
 * Шкала 1–10 повторяет логику исходных карточек: специалисты, бюджет и время
 * растут вместе с объёмом работ (XS=1, S=3, M=5, L=7, XL=9), риск складывается
 * из регуляторных, партнёрских и рыночных факторов.
 */
const HYP_RESOURCE_BASE = {XS: 1, S: 3, M: 5, L: 7, XL: 9};
const HYP_XL = /платформ|интеграц|портфел|все канал|несколько команд|12\+|единый/;
const HYP_LARGE = /внедр|запустить|десять|пять канал|два рынк|две программ|нескольк|команд|город|направлен/;
const HYP_SMALL = /один|одна|одну|две группы|лендинг|30 дн|14 дн|страниц/;
const HYP_SHORT = /14 дн|две недел|2 недел|7 дн|неделю/;
const HYP_MONTH = /30 дн|месяц|4 недел/;
const HYP_QUARTER = /8 недел|60 дн|90 дн|квартал|три месяц/;
const HYP_PAID = /реклам|бюджет|платн|видео|лендинг|закупк|внешн|интеграц|подряд|агент/;
const HYP_TEAM = /партн|нескольк|команд|десять|пять канал|два рынк/;
const HYP_REGULATORY = /регулятор|закон|лиценз|персональн|152-фз|приватн|комплаенс/;
const HYP_DEPENDENCY = /зависим|поставщик|партн|внешн|подряд/;

function hypResourceText(h) {
  return [h.step, h.metric, h.sample, h.group, h.direction, h.owner]
    .map(value => String(value ?? ''))
    .join(' ')
    .toLowerCase()
    .replace(/ё/g, 'е');
}
function hypResourceEffort(h) {
  const explicit = String(h.effort || '').toUpperCase();
  if (HYP_RESOURCE_BASE[explicit]) return explicit;
  const text = hypResourceText(h);
  if (HYP_XL.test(text)) return 'XL';
  if (HYP_LARGE.test(text)) return 'L';
  if (HYP_SMALL.test(text)) return 'S';
  return 'M';
}
function estimateHypothesisResources(h) {
  const text = hypResourceText(h);
  const base = HYP_RESOURCE_BASE[hypResourceEffort(h)];
  let talent = base + (HYP_TEAM.test(text) ? 1 : 0);
  let budget = base + (HYP_PAID.test(text) ? 1 : 0);
  const time = HYP_SHORT.test(text) ? 3 : HYP_MONTH.test(text) ? 5 : HYP_QUARTER.test(text) ? 7 : base;
  let risk = 3;
  if (HYP_REGULATORY.test(text)) risk += 2;
  if (HYP_DEPENDENCY.test(text)) risk += 1;
  if (['agent', 'daily-agent', 'report-agent'].includes(String(h.evidence || ''))) risk += 1;
  if (h.priority === 'Высокий') risk += 1;
  const clamp = value => Math.max(1, Math.min(10, value));
  return {talent: clamp(talent), budget: clamp(budget), time_score: clamp(time), risk_score: clamp(risk)};
}
function hypothesisResourceScores(h) {
  const fields = (typeof RESEARCH_ARCHIVE === 'object' && RESEARCH_ARCHIVE && RESEARCH_ARCHIVE.fields && RESEARCH_ARCHIVE.fields[h.id]) || {};
  const estimate = estimateHypothesisResources(h);
  const pick = key => {
    if (h[key] != null && h[key] !== '' && Number.isFinite(Number(h[key]))) return Number(h[key]);
    if (fields[key] != null && fields[key] !== '' && Number.isFinite(Number(fields[key]))) return Number(fields[key]);
    return estimate[key];
  };
  return {talent: pick('talent'), budget: pick('budget'), time_score: pick('time_score'), risk_score: pick('risk_score')};
}
