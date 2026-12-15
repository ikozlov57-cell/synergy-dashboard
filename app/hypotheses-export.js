'use strict';

/*
 * Выгрузка банка гипотез в настоящий .docx без внешних библиотек.
 * Файл собирается в браузере: XML частей документа упаковывается в ZIP
 * методом store. Таблица содержит все ключевые поля и дату гипотезы.
 */
const HYP_EXPORT_COLUMNS = [
  {title: '№', width: 260},
  {title: 'ID', width: 500},
  {title: 'Гипотеза', width: 1600},
  {title: 'Дата', width: 700},
  {title: 'Приоритет', width: 570},
  {title: 'RICE', width: 1050},
  {title: 'Блок · сегмент', width: 1250},
  {title: 'Аудитория и площадка', width: 1750},
  {title: 'Ресурсы', width: 1900},
  {title: 'Ответственный', width: 900},
  {title: 'Проверка · показатель', width: 2300},
  {title: 'Эффект · риски', width: 1800},
  {title: 'Источник', width: 750}
];

const hxPlainBrand = value => String(value ?? '').replace(/[«“"]Синерги([яиюеё])[»”"]/g, 'Синерги$1');
const hxEsc = value => hxPlainBrand(value).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'}[c]));

function hxRun(text, options = {}) {
  const size = options.size || 14;
  const bold = options.bold ? '<w:b/>' : '';
  const color = options.color ? '<w:color w:val="' + options.color + '"/>' : '';
  return '<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>' + bold + color + '<w:sz w:val="' + size + '"/><w:szCs w:val="' + size + '"/></w:rPr><w:t xml:space="preserve">' + hxEsc(text) + '</w:t></w:r>';
}
function hxParagraph(text, options = {}) {
  const spacing = options.after == null ? 60 : options.after;
  const align = options.align ? '<w:jc w:val="' + options.align + '"/>' : '';
  return '<w:p><w:pPr><w:spacing w:before="0" w:after="' + spacing + '" w:line="240" w:lineRule="auto"/>' + align + '</w:pPr>' + hxRun(text, options) + '</w:p>';
}
function hxCell(text, width, options = {}) {
  const fill = options.fill ? '<w:shd w:val="clear" w:color="auto" w:fill="' + options.fill + '"/>' : '';
  const lines = String(text ?? '—').split(/\r?\n/).filter(Boolean);
  const body = (lines.length ? lines : ['—']).map(line => '<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="220" w:lineRule="auto"/></w:pPr>' + hxRun(line, options) + '</w:p>').join('');
  return '<w:tc><w:tcPr><w:tcW w:w="' + width + '" w:type="dxa"/>' + fill + '<w:vAlign w:val="top"/></w:tcPr>' + body + '</w:tc>';
}
function hxRow(cells, header = false, index = 0) {
  const fill = header ? '202027' : index % 2 ? 'F4F4F7' : 'FFFFFF';
  const color = header ? 'FFFFFF' : '1A1A1D';
  const trPr = header ? '<w:trPr><w:cantSplit/><w:tblHeader/></w:trPr>' : '<w:trPr><w:cantSplit/></w:trPr>';
  return '<w:tr>' + trPr + cells.map((cell, i) => hxCell(cell, HYP_EXPORT_COLUMNS[i].width, {fill, color, bold: header, size: header ? 14 : 13})).join('') + '</w:tr>';
}
function hxTable(rows) {
  const grid = HYP_EXPORT_COLUMNS.map(c => '<w:gridCol w:w="' + c.width + '"/>').join('');
  const borders = '<w:tblBorders>' + ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(side => '<w:' + side + ' w:val="single" w:sz="4" w:space="0" w:color="C9C9D0"/>').join('') + '</w:tblBorders>';
  const header = hxRow(HYP_EXPORT_COLUMNS.map(c => c.title), true);
  const body = rows.map((r, i) => hxRow(r, false, i)).join('');
  return '<w:tbl><w:tblPr><w:tblW w:w="15180" w:type="dxa"/>' + borders + '<w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="45" w:type="dxa"/><w:left w:w="55" w:type="dxa"/><w:bottom w:w="45" w:type="dxa"/><w:right w:w="55" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>' + grid + '</w:tblGrid>' + header + body + '</w:tbl>';
}
function hxValue(value) {
  if (value == null || value === '') return '—';
  return String(value);
}
function hxMoney(value) {
  if (value == null || value === '') return '';
  const number = Number(String(value).replace(/[\s\u00a0]/g, '').replace(',', '.'));
  return Number.isFinite(number) ? N(number, 0) + ' ₽' : String(value);
}
function hxResources(h) {
  const scores = hypothesisResourceScores(h);
  return [['Специалисты', 'talent'], ['Бюджет', 'budget'], ['Время', 'time_score'], ['Риск', 'risk_score']]
    .map(([label, key]) => label + ': ' + scores[key] + '/10')
    .join('\n');
}
function hxRice(h) {
  const r = riceScore(h);
  return 'RICE: ' + riceFormat(h) + '\nR: ' + N(r.reach, 0) + '/кв.\nI: ' + N(r.impact, 2) + '\nC: ' + N(r.confidence * 100, 0) + '%\nE: ' + N(r.effort, 1) + ' чел.-мес.';
}
function hxHypothesisRows(list) {
  return list.map((h, i) => {
    const key = 'h' + h.id;
    const a = (typeof archive === 'object' && archive.fields && archive.fields[h.id]) || {};
    const owner = get(key + 'owner') || h.owner || '—';
    const money = hxMoney(get(key + 'money'));
    const effect = money || a.effect || '—';
    const risks = a.risks || '—';
    const focusText = (h.focus || []).map(n => F(n) + ' · ' + (D.focus[n - 1] || '')).join('; ');
    const blockParts = [dimLabel('block', dimValue(h, 'block')), dimLabel('segment', dimValue(h, 'segment')), focusText ? 'Фокусы: ' + focusText : ''].filter(v => v && v !== 'Не указано');
    const block = blockParts.length ? blockParts.join(' · ') : (h.group || '—');
    const audienceSite = h.sample || '—';
    const resources = hxResources(h);
    const source = [h.archive, h.url, h.reportFile].filter(Boolean).join(' · ');
    const check = [h.step, h.metric ? 'Показатель: ' + h.metric : '', a.why ? 'Основание: ' + a.why : '', h.review ? 'Пересмотр: ' + h.review : ''].filter(Boolean).join('\n');
    const effectRisks = ['Эффект: ' + effect, 'Риски: ' + risks, h.assessment ? 'Сверка: ' + h.assessment : ''].join('\n');
    return [
      String(i + 1),
      h.id,
      h.title + (isNewHypothesis(h) ? ' [NEW]' : ''),
      date(h.formed),
      h.priority || '—',
      hxRice(h),
      block,
      audienceSite,
      resources,
      owner,
      check,
      effectRisks,
      source || '—'
    ];
  });
}
function hxDocumentXml(title, subtitle, list) {
  const rows = hxHypothesisRows(list);
  const newCount = list.filter(isNewHypothesis).length;
  const body = hxParagraph(title, {size: 32, bold: true, after: 80, color: '111114'}) +
    hxParagraph(subtitle, {size: 18, after: 60, color: '55555F'}) +
    hxParagraph('Сформировано в дашборде Корпорация Синергия · Рынок образования · ' + date(new Date().toISOString().slice(0, 10)), {size: 16, after: 30, color: '77777F'}) +
    hxParagraph('Гипотез в выгрузке: ' + list.length + ' · из них новых: ' + newCount + '. Новизна определяется по дате формирования и полю new_until (окно 7 дней).', {size: 16, after: 180, color: '33333A'}) +
    hxTable(rows) +
    hxParagraph('RICE = Reach × Impact × Confidence / Effort. Reach — оценочный квартальный охват; Impact — шкала Intercom 0,25–3; Confidence — качество доступных оснований; Effort — человеко-месяцы. RICE используется для сравнительной приоритизации и не заменяет экспертное решение. Дата гипотезы — поле «Сформирована». Ответственный и оценка эффекта берутся из рабочей карточки, если они заполнены. Ресурсы показывают оценки 1–10 по специалистам, бюджету, времени и риску. Закрытые финансовые значения не оцениваются.', {size: 14, after: 0, color: '77777F'});
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
    '<w:body>' + body +
    '<w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:top="567" w:right="567" w:bottom="567" w:left="567" w:header="284" w:footer="284" w:gutter="0"/></w:sectPr>' +
    '</w:body></w:document>';
}
function hxStylesXml() {
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
    '<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="18"/><w:szCs w:val="18"/></w:rPr></w:rPrDefault>' +
    '<w:pPrDefault><w:pPr><w:spacing w:after="60" w:line="240" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>' +
    '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>' +
    '</w:styles>';
}
function hxContentTypes() {
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
    '<Default Extension="xml" ContentType="application/xml"/>' +
    '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
    '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>' +
    '</Types>';
}
function hxRootRels() {
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
    '</Relationships>';
}

const HX_CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();
function hxCrc32(bytes) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) c = HX_CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function hxU16(view, offset, value) { view.setUint16(offset, value, true); }
function hxU32(view, offset, value) { view.setUint32(offset, value, true); }
function hxZip(files) {
  const encoder = new TextEncoder();
  const now = new Date();
  const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | Math.floor(now.getSeconds() / 2);
  const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  const parts = [];
  const central = [];
  let offset = 0;
  files.forEach(file => {
    const name = encoder.encode(file.name);
    const data = typeof file.data === 'string' ? encoder.encode(file.data) : file.data;
    const crc = hxCrc32(data);
    const local = new Uint8Array(30 + name.length + data.length);
    const lv = new DataView(local.buffer);
    hxU32(lv, 0, 0x04034B50); hxU16(lv, 4, 20); hxU16(lv, 6, 0x0800); hxU16(lv, 8, 0);
    hxU16(lv, 10, dosTime); hxU16(lv, 12, dosDate); hxU32(lv, 14, crc);
    hxU32(lv, 18, data.length); hxU32(lv, 22, data.length); hxU16(lv, 26, name.length); hxU16(lv, 28, 0);
    local.set(name, 30); local.set(data, 30 + name.length);
    parts.push(local);
    const cent = new Uint8Array(46 + name.length);
    const cv = new DataView(cent.buffer);
    hxU32(cv, 0, 0x02014B50); hxU16(cv, 4, 20); hxU16(cv, 6, 20); hxU16(cv, 8, 0x0800); hxU16(cv, 10, 0);
    hxU16(cv, 12, dosTime); hxU16(cv, 14, dosDate); hxU32(cv, 16, crc);
    hxU32(cv, 20, data.length); hxU32(cv, 24, data.length); hxU16(cv, 28, name.length);
    hxU16(cv, 30, 0); hxU16(cv, 32, 0); hxU16(cv, 34, 0); hxU16(cv, 36, 0); hxU32(cv, 38, 0); hxU32(cv, 42, offset);
    cent.set(name, 46);
    central.push(cent);
    offset += local.length;
  });
  const centralSize = central.reduce((sum, item) => sum + item.length, 0);
  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  hxU32(ev, 0, 0x06054B50); hxU16(ev, 4, 0); hxU16(ev, 6, 0); hxU16(ev, 8, files.length); hxU16(ev, 10, files.length);
  hxU32(ev, 12, centralSize); hxU32(ev, 16, offset); hxU16(ev, 20, 0);
  const total = parts.concat(central, [end]);
  const output = new Uint8Array(total.reduce((sum, item) => sum + item.length, 0));
  let at = 0;
  total.forEach(item => { output.set(item, at); at += item.length; });
  return output;
}
function hxDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url; link.download = filename;
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
function exportHypotheses(onlyNew) {
  const source = (typeof D !== 'undefined' && D.ideas) ? D.ideas.slice() : [];
  const list = (onlyNew ? source.filter(isNewHypothesis) : source).sort((a, b) =>
    (isNewHypothesis(b) ? 1 : 0) - (isNewHypothesis(a) ? 1 : 0) ||
    (b.formed || '').localeCompare(a.formed || '') ||
    a.id.localeCompare(b.id)
  );
  if (!list.length) {
    alert(onlyNew ? 'Новых гипотез для выгрузки нет.' : 'Гипотез для выгрузки нет.');
    return;
  }
  const scope = onlyNew ? 'только новые гипотезы' : 'все гипотезы';
  const title = 'Банк гипотез · ' + (onlyNew ? 'только новые' : 'все гипотезы');
  const subtitle = 'Корпорация Синергия · рынок образования · ' + scope + ' · ' + date(((D && D.checked) || '').slice(0, 10));
  const files = [
    {name: '[Content_Types].xml', data: hxContentTypes()},
    {name: '_rels/.rels', data: hxRootRels()},
    {name: 'word/document.xml', data: hxDocumentXml(title, subtitle, list)},
    {name: 'word/styles.xml', data: hxStylesXml()}
  ];
  const blob = new Blob([hxZip(files)], {type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
  const suffix = onlyNew ? 'novye' : 'vse';
  hxDownload(blob, 'bank-gipotez-' + suffix + '-' + isoToday() + '.docx');
}

document.addEventListener('click', event => {
  const button = event.target.closest('[data-act="export-hypotheses"]');
  if (!button) return;
  exportHypotheses(button.dataset.val === 'new');
});
