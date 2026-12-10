'use strict';

/*
 * «Запросы рынка» — динамика поискового спроса в EdTech.
 * Данные: Индустриальный отчёт EdTech Q3 2026, Яндекс, Россия, июл–сен 2026.
 * Все цифры взяты из отчёта; визуализация не пересчитывает исходные значения.
 */
function queriesScreen() {
  const Q = window.MARKET_QUERIES || {};
  if (!Q.segments || !Q.segments.length) {
    return '<div class="kicker">Запросы рынка</div><h1>Данные <em>не загружены</em></h1><p>Не найден файл app/queries-data.js.</p>';
  }

  const qvol = value => {
    const number = Number(value) || 0;
    if (number >= 1000000) return N(number / 1000000, 2) + ' млн';
    if (number >= 1000) return N(number / 1000, 0) + ' тыс.';
    return N(number, 0);
  };
  const qpct = (value, digits = 1) => N(value, digits) + '%';
  const yoy = value => {
    if (value == null) return '';
    const number = Number(value);
    return '<span class="q-yoy ' + (number >= 0 ? 'up' : 'down') + '">' + (number > 0 ? '+' : '') + N(number, 1) + '%</span>';
  };
  const qbars = (items, options = {}) => {
    const max = options.max || Math.max(1, ...items.map(item => Number(item[1]) || 0));
    return '<div class="q-bars">' + items.map(item => {
      const value = Number(item[1]) || 0;
      const width = Math.max(0.6, Math.min(100, value / max * 100));
      const valueText = options.value ? options.value(item) : qvol(value);
      return '<div class="q-bar-row' + (options.highlight && options.highlight(item[0]) ? ' q-highlight' : '') + '">' +
        '<div class="q-bar-label">' + E(item[0]) + '</div>' +
        '<div class="q-bar-track"><i style="width:' + width.toFixed(2) + '%"></i></div>' +
        '<div class="q-bar-value">' + valueText + (item[2] != null ? yoy(item[2]) : '') + '</div>' +
        '</div>';
    }).join('') + '</div>';
  };
  const stack = (left, right, labels = ['Десктоп', 'Смартфон']) => '<div class="q-stack">' +
    '<div class="q-stack-track"><i class="left" style="width:' + left + '%"></i><i class="right" style="width:' + right + '%"></i></div>' +
    '<div class="q-stack-legend"><span>' + labels[0] + ' ' + qpct(left, 0) + '</span><span>' + labels[1] + ' ' + qpct(right, 0) + '</span></div>' +
    '</div>';
  const priorityClass = value => String(value || '').toLowerCase().includes('выс') ? 'high' : 'medium';

  let h = hero('Запросы', 'рынка', 'Динамика запросов в сегменте EdTech · Q3 2026');
  h += '<p class="queries-lead">Спрос на образование в поиске Яндекса: сегменты, категории, бренды, устройства и стоимость заявки. Это не выручка, а сигнал о том, что люди ищут до покупки.</p>';
  h += '<div class="q-source"><b>' + E(Q.meta.source) + '</b><span>' + E(Q.meta.provider) + ' · ' + E(Q.meta.period) + ' · ' + E(Q.meta.geography) + '</span><span>' + E(Q.meta.note) + '</span></div>';

  h += '<div class="stats q-kpis">' +
    card('Запросы за Q3 2026', N(Q.total / 1000000, 1) + ' <small>млн</small>', 'Июл–сен 2026 · Россия', '') +
    card('Высшее + СПО', '82,9%', '52,8% + 30,1% всего спроса', '') +
    card('Курсы', '6,83 <small>млн</small>', '5,4% запросов · самая широкая коммерческая ниша', '') +
    card('ДПО', '3,29 <small>млн</small>', '2,6% · 84% внутри форматов — онлайн', '') +
    card('CPA курсов', '1 648 <small>₽</small>', 'CR 1,3% · инвестиции +1%', '') +
    '</div>';

  h += '<div class="q-grid q-two">' +
    panel('Структура запросов по сегментам', '<p>Объём запросов за июл–сен 2026 и доля в общем спросе.</p>' +
      qbars(Q.segments.map(segment => [segment.name, segment.share, null]), {
        max: 100,
        value: item => qvol(Q.segments.find(segment => segment.name === item[0]).volume) + ' · ' + qpct(item[1])
      }) +
      table(['Сегмент', 'Запросы', 'Доля', 'Десктоп', 'Смартфон'], Q.segments.map(segment => [
        E(segment.name), qvol(segment.volume), qpct(segment.share), qpct(segment.desktop, 0), qpct(segment.mobile, 0)
      ])) +
      '<p class="small">Высшее образование и СПО — 82,9% запросов. Курсы, детское и ДПО — меньшие по объёму, но более узкие для коммерческих тестов.</p>') +
    panel('Устройства: где искать пользователя', '<p>Доля запросов по типам устройств внутри сегмента.</p>' +
      Q.segments.map(segment => '<div class="q-device"><div class="q-device-head"><b>' + E(segment.name) + '</b><span>' + qvol(segment.volume) + '</span></div>' + stack(segment.desktop, segment.mobile) + '</div>').join('') +
      '<p class="small">ДПО — единственный сегмент с перевесом смартфонов (51%). В остальных сегментах десктоп занимает 62–80%.</p>') +
    '</div>';

  h += '<div class="q-grid q-two">' +
    panel('Алиса AI: структура запросов', '<p>Запросы через кнопку «Алиса AI» в Поиске Яндекса, июл–сен 2026.</p>' + qbars(Q.alice.map(item => [item.name, item.share]), { max: 100, value: item => qpct(item[1], 0) }) + '<p class="small">53% — иностранные языки, по 18% — ДПО и детское обучение. Это отдельный канал с другой структурой спроса.</p>') +
    panel('Агрегаторы и поступление', '<p>Брендовые запросы агрегаторов и объём запросов вокруг поступления.</p>' + qbars(Q.aggregators.brands, { max: 400000 }) +
      table(['Категория', 'Запросы'], Q.aggregators.admission.map(item => [E(item[0]), qvol(item[1])])) +
      table(['Категория', 'Запросы'], Q.aggregators.ratings.map(item => [E(item[0]), qvol(item[1])])) +
      '<p class="small">Вузопедия — 367,5 тыс. (+11%), Поступи Онлайн — 219,5 тыс. (+40%). Поступление ВО — 5,69 млн запросов, СПО — 3,38 млн.</p>') +
    '</div>';

  h += '<h2>Курсы: спрос и бренды</h2><div class="q-grid q-two">' +
    panel('Топ-12 категорий', '<p>Запросы внутри категории «Курсы» за июл–сен 2026.</p>' + qbars(Q.courses.categories) + '<p class="small">Программирование, дизайн, психология и ИИ — четыре крупнейших направления. В ИИ 92% запросов — общие формулировки «курсы по ИИ», а не узкие специальности.</p>') +
    panel('Брендовый спрос', '<p>Запросы брендов в категории «Курсы» и изменение год к году.</p>' + qbars(Q.courses.brands) +
      '<div class="q-synergy"><b>Синергия в брендовом спросе</b>' + qbars(Q.courses.synergy, { highlight: name => name.includes('Синергия') }) + '</div>' +
      '<p class="small">Skillbox −45%, Яндекс.Практикум −34%, SkillFactory −70%, Udemy −68%. TutorPlace +27% — исключение. Категорийные запросы выигрывают у брендовых.</p>') +
    '</div>';

  h += '<div class="q-grid q-two">' +
    panel('Детское образование: категории', '<p>Объём запросов по направлениям внутри детского образования.</p>' + qbars(Q.children.categories) + '<p class="small">Онлайн-школа — 0,30 млн запросов; общее развитие — 5,08 млн, репетиторы — 2,05 млн, ЕГЭ/ОГЭ — 1,28 млн. Рост возможен за счёт соседних категорий.</p>') +
    panel('Детское образование: бренды', '<p>Запросы брендов и изменение год к году.</p>' + qbars(Q.children.brands) +
      '<div class="q-synergy"><b>Синергия онлайн школа</b>' + qbars(Q.children.synergy, { highlight: name => name.includes('Синергия') }) + '</div>' +
      '<p class="small">Умскул +43%, Школково +37%, Тетрика +50%, NeoFamily +76%, ИнтернетУрок +112%. Синергия онлайн школа +47%, но 13,7 тыс. против 960,6 тыс. у Умскул.</p>') +
    '</div>';

  h += '<h2>ДПО: спрос и форматы</h2><div class="q-grid q-two">' +
    panel('Категории ДПО', '<p>Запросы по направлениям ДПО.</p>' + qbars(Q.dpo.categories) + '<p class="small">Повышение квалификации, проф переподготовка и ДПО сопоставимы по объёму: 1,17 / 1,14 / 1,09 млн запросов.</p>') +
    panel('Онлайн и офлайн', '<p>Структура запросов по форматам ДПО.</p><div class="q-stack-big">' + stack(Q.dpo.onlineShare, 100 - Q.dpo.onlineShare, ['Онлайн', 'Офлайн']) + '</div>' +
      table(['Формат', 'Запросы'], [['Онлайн', qvol(Q.dpo.onlineTotal)], ['Офлайн', qvol(Q.dpo.offlineTotal)]]) +
      '<p class="small">84% запросов внутри форматов — онлайн. Офлайн остаётся небольшим, но устойчивым сегментом.</p>') +
    panel('Бренды ДПО', '<p>Запросы брендов ДПО и изменение год к году.</p>' + qbars(Q.dpo.brands) +
      '<div class="q-synergy"><b>Синергия в ДПО</b>' + qbars(Q.dpo.synergy, { highlight: name => name.includes('Синергия') }) + '</div>' +
      '<p class="small">Академия TOP — 261,9 тыс., МИП — 246,0 тыс. Академия Синергия — 5,3 тыс., Школа бизнеса Синергия — 2,4 тыс. Бренд почти не участвует в спросе.</p>') +
    panel('Экономика заявки', '<p>Performance-показатели Q3 2026.</p>' +
      table(['Сегмент', 'CPA', 'CR', 'Инвестиции'], [['ДПО', '2 804 ₽', '2,2%', '+29%'], ['Курсы', '1 648 ₽', '1,3%', '+1%'], ['Онлайн-школа', '7 234 ₽', '0,9%', '+22%']]) +
      '<p class="small">ДПО дешевле онлайн-школы по CPA и лучше по CR, но требует более длинной воронки и контента.</p>') +
    '</div>';

  h += '<h2>Высшее, СПО и языки</h2><div class="q-grid q-three">' +
    panel('Высшее: ступени', qbars(Q.higher.steps.slice(0, 6))) +
    panel('Высшее: форматы', qbars(Q.higher.formats)) +
    panel('Высшее: направления', qbars(Q.higher.directions.slice(0, 8))) +
    panel('СПО: направления', qbars(Q.spo.directions.slice(0, 8))) +
    panel('СПО: поступление', qbars(Q.spo.admission)) +
    panel('Языки: топ-10', qbars(Q.languages.top) + '<p class="small">' + E(Q.languages.note) + '</p>') +
    '</div>';
  h += '<p class="small">Срезы «ступени», «форматы», «направления» и «поступление» — разные разрезы отчёта; их суммы не требуется приводить к одному итогу.</p>';

  h += '<h2>Performance: стоимость и конверсия</h2>' +
    panel('Ключевые показатели по сегментам', '<p>Q3 2026 / Q3 2025. CPA — стоимость заявки, CR — конверсия в заявку, сети — доля кликов из сетей.</p>' +
      table(['Сегмент', 'Инвестиции', 'CPA', 'CR', 'Сети'], Q.performance.map(item => [
        E(item.segment),
        (item.investment > 0 ? '+' : '') + N(item.investment, 0) + '%',
        N(item.cpa, 0) + ' ₽',
        '<b class="' + (item.cr >= 2 ? 'ok' : 'warn') + '">' + N(item.cr, 1) + '%</b>',
        item.networks == null ? '—' : N(item.networks, 0) + '%'
      ])) +
      '<p class="small">Репетиторы: CPA 1 621 ₽ и CR 2,9%; онлайн-школа: CPA 7 234 ₽ и CR 0,9%; СПО: CPA 4 932 ₽ и CR 0,9%. Разница в экономике лида — кратная.</p>');

  h += '<div class="q-grid q-two">' +
    panel('Продвижение в мессенджерах', '<p>Средние показатели Q3 2026 и распределение инвестиций по местам показа.</p>' +
      table(['Сегмент', 'Инвестиции', 'CTR', 'CPC', 'Клики', 'Telegram / MAX / оба'], Q.messenger.map(item => [
        E(item.segment), item.investment, N(item.ctr, 1) + '%', N(item.cpc, 0) + ' ₽', item.clicks, N(item.telegram, 0) + ' / ' + N(item.max, 0) + ' / ' + N(item.both, 0)
      ])) +
      '<p class="small">В детском образовании 88% инвестиций в мессенджерах идёт в MAX, в высшем — 63% в Telegram. Каналы требуют раздельного теста.</p>') +
    panel('Что это значит для Синергии', '<div class="q-takeaways">' +
      '<div><b>Спрос</b><span>Высшее и СПО — ядро, но курсы, детское и ДПО дают более узкие и быстрые тесты.</span></div>' +
      '<div><b>Бренды</b><span>Крупные бренды курсов теряют запросы; Синергия почти не видна в брендовом спросе ДПО и детского.</span></div>' +
      '<div><b>Экономика</b><span>Репетиторы и ДПО дешевле онлайн-школы по CPA; дорогие лиды нужно оптимизировать до масштабирования.</span></div>' +
      '<div><b>Мобайл</b><span>ДПО — единственный сегмент с перевесом смартфонов; мобильный лендинг обязателен.</span></div>' +
      '</div>') +
    '</div>';

  h += '<h2>Ключевые выводы</h2><div class="q-findings">' + Q.findings.map((finding, index) =>
    '<article class="q-finding"><small>0' + (index + 1) + '</small><b>' + E(finding.title) + '</b><p>' + E(finding.text) + '</p></article>'
  ).join('') + '</div>';

  h += '<h2>Гипотезы для проверки</h2><p class="small">Семь проверяемых гипотез на основе структуры спроса и economics. Это не подтверждённые результаты, а план экспериментов.</p><div class="q-hyps">' +
    Q.hypotheses.map(hypothesis => '<article class="q-hyp"><div class="q-hyp-meta"><span class="q-hyp-id">' + E(hypothesis.id) + '</span><span class="q-priority ' + priorityClass(hypothesis.priority) + '">' + E(hypothesis.priority) + '</span><span>' + E(hypothesis.segment) + '</span></div><h3>' + E(hypothesis.title) + '</h3><p class="q-hyp-test">' + E(hypothesis.test) + '</p><div class="q-hyp-fields"><div><b>Метрика</b>' + E(hypothesis.metric) + '</div><div><b>Ожидание</b>' + E(hypothesis.effect) + '</div></div></article>').join('') +
    '</div>';

  h += '<p class="q-method"><b>Методика.</b> ' + E(Q.meta.note) + ' Источник: ' + E(Q.meta.source) + ', ' + E(Q.meta.provider) + ', ' + E(Q.meta.period) + ', ' + E(Q.meta.geography) + '. Закрытые финансовые показатели не оцениваются; запросы не равны выручке.</p>';
  return h;
}
