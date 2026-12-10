'use strict';

/*
 * Дополнительные конкуренты для карточек раздела «Конкуренты».
 * В каждом сегменте к пяти компаниям презентации добавлены пять похожих игроков.
 * Выручка указывается только там, где есть подтверждённая годовая оценка.
 * Для остальных компаний карточка честно показывает «Не раскрыто».
 * Источники годовой выручки: обзор частного рынка, Smart Ranking и открытая
 * бухгалтерская отчётность (руИНН / ФНС). Показатели юрлица могут отличаться
 * от выручки всей группы.
 */
window.EXTRA_COMPANIES = {
  'x0-rosnou': {
    name: 'Российский новый университет',
    aliases: ['РосНОУ', 'Российский новый университет'],
    products: 'Высшее образование по экономике, юриспруденции, психологии, IT и гуманитарным направлениям.',
    productsUrl: 'https://www.rosnou.ru/',
    coverage: ['Отчётность юрлица · руИНН', 'https://ruinn.ru/company/7709469701']
  },
  'x0-mpsu': {
    name: 'Московский психолого-социальный университет',
    aliases: ['МПСУ', 'Московский психолого-социальный университет'],
    products: 'Психология, педагогика, социальная работа, юриспруденция и экономика.',
    productsUrl: 'https://mpsu.ru/',
    coverage: ['Отчётность юрлица · руИНН', 'https://ruinn.ru/company/7725353052']
  },
  'x0-spbume': {
    name: 'Санкт-Петербургский университет технологий управления и экономики',
    aliases: ['СПбУТУиЭ', 'Санкт-Петербургский университет технологий управления и экономики'],
    products: 'Экономика, менеджмент, юриспруденция, туризм и информационные технологии.',
    productsUrl: 'https://spbume.ru/',
    coverage: ['Отчётность юрлица · руИНН', 'https://ruinn.ru/company/7826001459']
  },
  'x0-mgu': {
    name: 'Московский гуманитарный университет',
    aliases: ['МосГУ', 'Московский гуманитарный университет'],
    products: 'Высшее образование в области психологии, экономики, права, рекламы и социальной работы.',
    productsUrl: 'https://ruinn.ru/company/7720490619',
    coverage: ['Отчётность юрлица · руИНН', 'https://ruinn.ru/company/7720490619']
  },
  'x0-umc': {
    name: 'Университет мировых цивилизаций имени В. В. Жириновского',
    aliases: ['УМЦ', 'Университет мировых цивилизаций'],
    products: 'Высшее образование по международным отношениям, юриспруденции, экономике и психологии.',
    productsUrl: 'https://ruinn.ru/company/7708113420',
    coverage: ['Отчётность юрлица · руИНН', 'https://ruinn.ru/company/7708113420']
  },
  'x1-tochka': {
    name: 'Точка знаний',
    aliases: ['Точка знаний', 'Онлайн-школа Точка знаний'],
    products: 'Онлайн-подготовка к ЕГЭ и ОГЭ, курсы по школьным предметам и профориентация.',
    productsUrl: 'https://ruinn.ru/company/2311347344',
    coverage: ['Отчётность юрлица · руИНН', 'https://ruinn.ru/company/2311347344']
  },
  'x2-pentaschool': {
    name: 'Pentaschool',
    aliases: ['Pentaschool', 'Пентаскул'],
    products: 'Онлайн-курсы по дизайну, психологии, маркетингу и современным творческим профессиям.',
    productsUrl: 'https://pentaschool.ru/',
    coverage: ['Каталог онлайн-школы', 'https://pentaschool.ru/']
  },
  'x2-msp': {
    name: 'Международная школа профессий',
    aliases: ['Международная школа профессий', 'МШП'],
    products: 'Практические онлайн- и офлайн-курсы по маркетингу, дизайну, психологии и IT.',
    productsUrl: 'https://www.moi-universitet.ru/',
    coverage: ['Каталог школы', 'https://www.moi-universitet.ru/']
  },
  'x2-mercibo': {
    name: 'Мерсибо',
    aliases: ['Мерсибо', 'Mersibo'],
    products: 'Развивающие и коррекционные игры для дошкольников, логопедов и педагогов.',
    productsUrl: 'https://mersibo.ru/',
    coverage: ['Отчётность юрлица · руИНН', 'https://ruinn.ru/company/7715964045']
  },
  'x2-obrazovarium': {
    name: 'Образовариум',
    aliases: ['Образовариум', 'Obrazovarium'],
    products: 'Цифровые образовательные продукты и развивающие программы для дошкольников.',
    productsUrl: 'https://ruinn.ru/company/7714939705',
    coverage: ['Отчётность юрлица · руИНН', 'https://ruinn.ru/company/7714939705']
  },
  'x3-letovo': {
    name: 'Летово',
    aliases: ['Летово', 'Школа Летово'],
    products: 'Частная школа-пансион для учеников 7–11 классов с международной программой и стипендиями.',
    productsUrl: 'https://letovo.ru/',
    coverage: ['Официальный сайт школы', 'https://letovo.ru/']
  },
  'x3-novaya': {
    name: 'Новая школа',
    aliases: ['Новая школа', 'Частная школа Новая школа'],
    products: 'Частная школа полного дня в Москве с углублёнными предметами и проектной работой.',
    productsUrl: 'https://home.n.school/',
    coverage: ['Отчётность юрлица · руИНН', 'https://ruinn.ru/company/7728217594']
  },
  'x3-european': {
    name: 'Европейская гимназия',
    aliases: ['Европейская гимназия', 'European Gymnasium'],
    products: 'Частная школа и гимназия с международными образовательными программами.',
    productsUrl: 'https://www.eurogym.ru/',
    coverage: ['Отчётность юрлица · руИНН', 'https://ruinn.ru/company/7701107636']
  },
  'x3-bit': {
    name: 'Онлайн-школа БИТ',
    aliases: ['БИТ', 'Мобильная цифровая школа БИТ'],
    products: 'Онлайн-школа с обучением по школьной программе, подготовкой к экзаменам и цифровой платформой.',
    productsUrl: 'https://ruinn.ru/company/9715320693',
    coverage: ['Отчётность юрлица · руИНН', 'https://ruinn.ru/company/9715320693']
  },
  'x5-sunschool': {
    name: 'Sun School',
    aliases: ['Sun School', 'Сан Скул'],
    products: 'Сеть частных детских садов и начальных школ с билингвальной средой и программами развития.',
    productsUrl: 'https://sunschool.ru/',
    coverage: ['Официальный сайт сети', 'https://sunschool.ru/']
  },
  'x5-poliglotiki': {
    name: 'Полиглотики',
    aliases: ['Полиглотики', 'Polyglotiki'],
    products: 'Сеть языковых детских центров и дошкольных программ.',
    productsUrl: 'https://polyglotiki.ru/',
    coverage: ['Официальный сайт сети', 'https://polyglotiki.ru/']
  },
  'x6-mkik': {
    name: 'Международный колледж искусств и коммуникаций',
    aliases: ['МКИК', 'Международный колледж искусств и коммуникаций'],
    products: 'Колледж дизайна, рекламы, журналистики, психологии и лингвистики.',
    productsUrl: 'https://mkik.ru/',
    coverage: ['Отчётность юрлица · руИНН', 'https://ruinn.ru/company/7719435211']
  },
  'x6-tsaritsyno': {
    name: 'Московский колледж управления, гостиничного бизнеса и информационных технологий «Царицыно»',
    aliases: ['Колледж Царицыно', 'Московский колледж управления, гостиничного бизнеса и информационных технологий «Царицыно»'],
    products: 'Среднее профессиональное образование в сфере управления, сервиса и информационных технологий.',
    productsUrl: 'https://www.tsaritsyno-college.ru/',
    coverage: ['Официальный сайт колледжа', 'https://www.tsaritsyno-college.ru/']
  },
  'x6-54': {
    name: 'Колледж связи № 54 имени П. М. Вострухина',
    aliases: ['Колледж связи № 54', 'Колледж связи 54'],
    products: 'СПО по сетям связи, информационной безопасности, радиотехнике и IT.',
    productsUrl: 'https://college54.ru/',
    coverage: ['Официальный сайт колледжа', 'https://college54.ru/']
  },
  'x6-college11': {
    name: 'Колледж предпринимательства № 11',
    aliases: ['Колледж предпринимательства № 11', 'КП № 11'],
    products: 'СПО по предпринимательству, экономике, сервису, дизайну и информационным технологиям.',
    productsUrl: 'https://ruinn.ru/company/7743085712',
    coverage: ['Профиль колледжа · руИНН', 'https://ruinn.ru/company/7743085712']
  },
  'x6-kbt': {
    name: 'Московский колледж бизнес-технологий',
    aliases: ['Колледж бизнес-технологий', 'КБТ'],
    products: 'СПО в сфере бизнеса, финансов, торговли, права и цифровых технологий.',
    productsUrl: 'https://ruinn.ru/company/7708044657',
    coverage: ['Профиль колледжа · руИНН', 'https://ruinn.ru/company/7708044657']
  }
};

window.EXTRA_SEGMENT_PLAYERS = {
  0: [
    {id: 'x0-rosnou', name: 'Российский новый университет', revenueText: '1,32 млрд ₽', growthValue: 3.0, period: '2025 · выручка юрлица', ref: 'https://ruinn.ru/company/7709469701'},
    {id: 'x0-mpsu', name: 'Московский психолого-социальный университет', revenueText: '304,4 млн ₽', growthValue: 33.0, period: '2025 · выручка юрлица', ref: 'https://ruinn.ru/company/7725353052'},
    {id: 'x0-spbume', name: 'Санкт-Петербургский университет технологий управления и экономики', revenueText: '1,05 млрд ₽', growthValue: 11.0, period: '2025 · выручка юрлица', ref: 'https://ruinn.ru/company/7826001459'},
    {id: 'x0-mgu', name: 'Московский гуманитарный университет', revenueText: '742,0 млн ₽', growthValue: 3.0, period: '2025 · выручка юрлица', ref: 'https://ruinn.ru/company/7720490619'},
    {id: 'x0-umc', name: 'Университет мировых цивилизаций имени В. В. Жириновского', revenueText: '394,2 млн ₽', growthValue: 16.0, period: '2025 · выручка юрлица', ref: 'https://ruinn.ru/company/7708113420'}
  ],
  1: [
    {id: '3', name: 'Нетология', revenueText: '2,56 млрд ₽', growthValue: null, period: '2024 · выручка юрлица', ref: 'https://ruinn.ru/company/7726464125'},
    {id: '48', name: 'Академия Эдюсон', revenueText: '1,93 млрд ₽', growthValue: 18.27, period: '2025 · выручка юрлица', ref: 'https://b2b.house/company/OOO-EDYUSON_8260c793-4392-4c9a-a8ff-05d75b93539b/'},
    {id: '209', name: 'TutorPlace', revenueText: '1,42 млрд ₽', growthValue: 84.2, period: '2025 · оценка Smart Ranking', ref: 'https://smartranking.ru/ru/analytics/edtechs/tutorplace-dostupnaya-podpiska-uvelichila-vyruchku/'},
    {id: 'x1-tochka', name: 'Точка знаний', revenueText: '927,8 млн ₽', growthValue: 83.0, period: '2025 · выручка юрлица', ref: 'https://ruinn.ru/company/2311347344'},
    {id: 'x2-obrazovarium', name: 'Образовариум', revenueText: '29,9 млн ₽', growthValue: -21.0, period: '2025 · выручка юрлица', ref: 'https://ruinn.ru/company/7714939705'}
  ],
  2: [
    {id: '127', name: 'Ultimate Education', revenueText: '1,87 млрд ₽', growthValue: -24.2, period: '2025 · группа, МСФО', ref: 'https://www.akm.ru/news/ubytok_ultimate_education_za_2025_god_po_msfo_sostavil_179_951_mln_rub/'},
    {id: 'x2-pentaschool', name: 'Pentaschool', revenueText: 'Не раскрыто', growthValue: null, period: 'Сравнение профилей', ref: 'https://pentaschool.ru/'},
    {id: 'x2-msp', name: 'Международная школа профессий', revenueText: 'Не раскрыто', growthValue: null, period: 'Сравнение профилей', ref: 'https://www.moi-universitet.ru/'},
    {id: 'x1-tochka', name: 'Точка знаний', revenueText: '927,8 млн ₽', growthValue: 83.0, period: '2025 · выручка юрлица', ref: 'https://ruinn.ru/company/2311347344'},
    {id: 'x3-bit', name: 'Онлайн-школа БИТ', revenueText: '520,1 млн ₽', growthValue: 64.0, period: '2025 · выручка юрлица', ref: 'https://ruinn.ru/company/9715320693'}
  ],
  3: [
    {id: 'x3-letovo', name: 'Летово', revenueText: 'Не раскрыто', growthValue: null, period: 'Сопоставление программ', ref: 'https://letovo.ru/'},
    {id: 'x3-novaya', name: 'Новая школа', revenueText: '729,9 млн ₽', growthValue: 16.0, period: '2025 · выручка юрлица', ref: 'https://ruinn.ru/company/7728217594'},
    {id: 'x3-european', name: 'Европейская гимназия', revenueText: '466,3 млн ₽', growthValue: 13.0, period: '2025 · выручка юрлица', ref: 'https://ruinn.ru/company/7701107636'},
    {id: 'x1-tochka', name: 'Точка знаний', revenueText: '927,8 млн ₽', growthValue: 83.0, period: '2025 · выручка юрлица', ref: 'https://ruinn.ru/company/2311347344'},
    {id: 'x3-bit', name: 'Онлайн-школа БИТ', revenueText: '520,1 млн ₽', growthValue: 64.0, period: '2025 · выручка юрлица', ref: 'https://ruinn.ru/company/9715320693'}
  ],
  4: [
    {id: '228', name: 'Школково', revenueText: '1,17 млрд ₽', growthValue: null, period: '2025 · выручка юрлица', ref: 'https://xfirm.ru/company/7736263932'},
    {id: '211', name: 'Сотка', revenueText: '1,9 млрд ₽', growthValue: -3.0, period: '2025 · выручка юрлица', ref: 'https://xfirm.ru/company/1660338214'},
    {id: '212', name: 'ЕГЭLAND', revenueText: '1,76 млрд ₽', growthValue: 81.25, period: '2025 · выручка юрлица', ref: 'https://www.audit-it.ru/buh_otchet/checkxml.php?inn=3808272113&token=04e65&year=2025'},
    {id: 'x1-tochka', name: 'Точка знаний', revenueText: '927,8 млн ₽', growthValue: 83.0, period: '2025 · выручка юрлица', ref: 'https://ruinn.ru/company/2311347344'},
    {id: 'x3-bit', name: 'Онлайн-школа БИТ', revenueText: '520,1 млн ₽', growthValue: 64.0, period: '2025 · выручка юрлица', ref: 'https://ruinn.ru/company/9715320693'}
  ],
  5: [
    {id: '196', name: 'Академия Ukids', revenueText: '998,4 млн ₽', growthValue: -7.3, period: '2025 · выручка юрлица', ref: 'https://xfirm.ru/company/7707454940'},
    {id: 'x5-sunschool', name: 'Sun School', revenueText: 'Не раскрыто', growthValue: null, period: 'Сравнение профилей', ref: 'https://sunschool.ru/'},
    {id: 'x5-poliglotiki', name: 'Полиглотики', revenueText: 'Не раскрыто', growthValue: null, period: 'Сравнение профилей', ref: 'https://polyglotiki.ru/'},
    {id: 'x2-mercibo', name: 'Мерсибо', revenueText: '26,8 млн ₽', growthValue: -74.0, period: '2025 · выручка юрлица', ref: 'https://ruinn.ru/company/7715964045'},
    {id: 'x2-obrazovarium', name: 'Образовариум', revenueText: '29,9 млн ₽', growthValue: -21.0, period: '2025 · выручка юрлица', ref: 'https://ruinn.ru/company/7714939705'}
  ],
  6: [
    {id: 'x6-mkik', name: 'Международный колледж искусств и коммуникаций', revenueText: '160,7 млн ₽', growthValue: 2.0, period: '2025 · выручка юрлица', ref: 'https://ruinn.ru/company/7719435211'},
    {id: 'x6-tsaritsyno', name: 'Колледж «Царицыно»', revenueText: 'Не раскрыто', growthValue: null, period: 'Сопоставление программ', ref: 'https://www.tsaritsyno-college.ru/'},
    {id: 'x6-54', name: 'Колледж связи № 54', revenueText: 'Не раскрыто', growthValue: null, period: 'Сопоставление программ', ref: 'https://college54.ru/'},
    {id: 'x6-college11', name: 'Колледж предпринимательства № 11', revenueText: 'Не раскрыто', growthValue: null, period: 'Сопоставление программ', ref: 'https://ruinn.ru/company/7743085712'},
    {id: 'x6-kbt', name: 'Московский колледж бизнес-технологий', revenueText: 'Не раскрыто', growthValue: null, period: 'Сопоставление программ', ref: 'https://ruinn.ru/company/7708044657'}
  ]
};
