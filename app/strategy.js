'use strict';

const strategyView={iso:'ARE',region:'Все регионы',mapMode:'risk'};
const treatyNames={
 JAM:'Jamaica',IDN:'Indonesia',MYS:'Malaysia',AUT:'Austria',CHL:'Chile',TZA:'United Republic of Tanzania',UGA:'Uganda',ARE:'United Arab Emirates',MLT:'Malta',CAF:'Central African Republic',IRN:'Iran (Islamic Republic of)',USA:'United States of America',THA:'Thailand',CMR:'Cameroon',ZAF:'South Africa',ARG:'Argentina',VEN:'Venezuela (Bolivarian Republic of)',DZA:'Algeria',CIV:"Côte d'Ivoire",COL:'Colombia',LBN:'Lebanon',UZB:'Uzbekistan',ETH:'Ethiopia',SAU:'Saudi Arabia',TUR:'Türkiye',BFA:'Burkina Faso',SYR:'Syrian Arab Republic',BGD:'Bangladesh',CHN:'China',EGY:'Egypt',IND:'India',BRA:'Brazil',KEN:'Kenya',GIN:'Guinea',COD:'Democratic Republic of the Congo',OMN:'Oman',ZMB:'Zambia',LSO:'Lesotho',GBR:'United Kingdom of Great Britain and Northern Ireland',TKM:'Turkmenistan',KAZ:'Kazakhstan',SGP:'Singapore',LKA:'Sri Lanka',TJK:'Tajikistan',MMR:'Myanmar'
};
const localChecks={
 TUR:['Закон о высшем образовании № 2547','Совет по качеству высшего образования публикует текст закона. До объявления совместного курса уточнить у партнёра порядок согласования программы и выдачи документа.','https://www.yokak.gov.tr/documents/mevzuatlar/1.5.2547.pdf'],
 ARE:['Дубай: разрешение на образовательные услуги','KHDA публикует порядок получения разрешения для организации высшего образования. Для нового формата сверить площадку и перечень программ с действующим разрешением.','https://web.khda.gov.ae/en/Services/Higher-Education-Parent-Services/Higher-Education-Parent-Services-1'],
 IND:['Открытие иностранного кампуса','Правила UGC предусматривают предварительное одобрение открытия и работы зарубежного кампуса. Уточнить режим именно для выбранной модели.','https://www.ugc.gov.in/e-book/UGC_Regulation/files/basic-html/page586.html'],
 MYS:['Аккредитация совместной программы','Реестр MQR показывает аккредитованную малайзийскую квалификацию; для двойного диплома отдельно проверить зарубежную часть и место обучения.','https://www2.mqa.gov.my/Mqr/English/ecarianakr.cfm'],
 KEN:['Перечень одобренных программ','Комиссия по университетскому образованию публикует перечень одобренных программ. Сверить наименование и вуз-партнёр.','https://www.cue.or.ke/index.php?Itemid=253&catid=13&id=22%3Aapproved-academic-programmes&option=com_content&view=article'],
 BRA:['Проверка партнёра и программы','Министерство образования называет e-MEC официальной базой вузов и курсов высшего образования. Проверить обе записи перед переговорами о наборе.','https://www.gov.br/mec/pt-br/politica-regulacao-supervisao-educacao-superior/cadastro-nacional-de-cursos-e-ies'],
 KAZ:['Лицензия на образовательную деятельность','Государственный портал публикует порядок получения лицензии для высшего и послевузовского образования. Сверить роль местного партнёра с условиями услуги.','https://www.gov.kz/services/3278?lang=ru'],
 ZMB:['Регистрация в высшем образовании','Управление высшего образования ведёт реестр учреждений и аккредитованных программ. Для школьного кружка из стратегии отдельно проверить правила школы.','https://online.hea.org.zm/uploads/1793221138844-131701801.pdf']
};
const opportunities={
 JAM:'Дистанционная консультация позволяет оценить интерес семей до организации поездки.',IDN:'Совместный модуль открывает доступ к аудитории вуза без отдельной площадки.',MYS:'Один вуз-партнёр может стать точкой проверки продукта и регионального набора.',AUT:'Студенческое объединение даёт возможность проверить узкую языковую нишу.',CHL:'Вечернее расписание позволяет обратиться к работающим специалистам.',TZA:'На базе колледжа можно проверить прикладную программу на реальной учебной группе.',UGA:'Цифровой практикум можно провести с местным наставником и материалами для самостоятельной работы.',ARE:'Опора на действующий кампус упрощает знакомство абитуриента с программами и преподавателями.',MLT:'Совмещение языка и деловой задачи позволяет испытать интенсив с местным учебным партнёром.',CAF:'Материалы для самостоятельного изучения снижают зависимость первой группы от постоянной связи.',IRN:'Предварительная языковая подготовка может связать местную консультацию с программами в России и ОАЭ.',USA:'Партнёрский модуль позволяет оценить спрос перед инвестиционным решением.',THA:'Открытый урок даёт франчайзи и семьям возможность испытать содержание программы.',CMR:'Сравнение двух языковых версий даёт основание для выбора аудитории.',ZAF:'Совместная летняя школа с Лесото позволяет проверить межстрановой формат.',ARG:'Профессиональное сообщество может дать первых слушателей для курса на испанском.',VEN:'Предварительный курс позволяет проверить готовность поступающих к обучению на русском.',DZA:'Отраслевой русский язык связывает подготовку с техническими специальностями.',CIV:'Короткий корпоративный практикум можно предварительно согласовать с заказчиком.',COL:'Совместное преподавание позволяет проверить интерес без открытия филиала.',LBN:'Дубайский кампус даёт конкретное продолжение вводному бизнес-модулю.',UZB:'Можно сравнить интерес к двум зарубежным маршрутам в одной консультационной кампании.',ETH:'Технический факультет может дать предметную задачу и учебную группу.',SAU:'Языковая программа позволяет начать взаимодействие до разработки траектории 2+2.',TUR:'У языкового модуля есть варианты продолжения в форме летней школы или совместного сертификата.',BFA:'Дистанционный формат помогает оценить интерес преподавателей до очных расходов.',SYR:'Языковая диагностика позволяет оценить уровень потенциальной группы.',BGD:'Единый подготовительный курс можно испытать сразу для двух вариантов поступления.',CHN:'Языковая школа создаёт короткий путь к проверке спроса на академический обмен.',EGY:'Консультация по документам проверяет готовность абитуриентов к следующему шагу.',IND:'Языковой центр может стать каналом подготовки будущих студентов.',BRA:'Бизнес-миссия даёт площадку для проверки запроса компаний на совместный модуль.',KEN:'Практикум с вузом может стать первым этапом программы по цифровому предпринимательству.',GIN:'Техническая тематика позволяет связать языковой курс с целью поступления.',COD:'Локальный наставник может поддержать первую дистанционную группу.',OMN:'Языковой интенсив даёт площадку для первых совместных занятий с колледжем.',ZMB:'Пробный школьный кружок позволяет оценить спрос родителей до годовой программы.',LSO:'Учебный обмен можно начать с совместного онлайн-занятия и перезачёта отдельного модуля.',GBR:'Проверенный академический партнёр позволяет изучить спрос на дистанционное продолжение.',TKM:'Отраслевая консультация даёт возможность проверить ожидания от практики в Дубае.',KAZ:'Открытое занятие с принимающим кампусом позволяет показать содержание практики.',SGP:'Региональная группа даёт возможность разделить организационные расходы с малайзийским партнёром.',LKA:'Вебинар с координатором в Малайзии позволяет проверить канал набора.',TJK:'Языковая диагностика помогает предложить подходящую подготовку до поступления.',MMR:'Разбор профессиональной задачи помогает уточнить, какое обучение нужно работодателю.'
};
const stratRef=n=>'<a href="app/reference/expansion-strategy.pdf#page='+n+'" target="_blank" rel="noopener">Стратегия · слайд '+n+' ↗</a>';
const countryBy=id=>STRATEGY_COUNTRIES.find(c=>c.iso===id);
const periodsRU={January:'январь',February:'февраль',March:'март',April:'апрель',May:'май',June:'июнь',July:'июль',August:'август',September:'сентябрь',October:'октябрь',November:'ноябрь',December:'декабрь'};
function treatyRecord(c){
 const record=source('unesco-parties'),data=record.data, norm=v=>v.replace(/[’‘]/g,"'").trim().toLowerCase();
 const found=data?.names?.some(n=>norm(n)===norm(treatyNames[c.iso]));
 const period=(data?.period||'').replace(/[A-Za-z]+/,w=>periodsRU[w]||w);
 return {found,period,link:L(record.url,'Перечень ЮНЕСКО'),available:!!data?.names?.length};
}
function countryRisk(c){return localChecks[c.iso]?'local':treatyRecord(c).found?'global':'pending'}
const spendingData=()=>window.EDUCATION_SPENDING?.countries||{};
const spendingFor=c=>spendingData()[c.iso]||{};
const spendingValue=c=>{const s=spendingFor(c);return typeof s.value==='number'?s.value:null};
const spendingLabel=c=>{const s=spendingFor(c);return s.value==null?'нет данных':N(s.value,1)+'% ВВП · '+s.year};
const spendingColor=value=>value==null?'#4a4a52':value<3?'#9f3542':value<4?'#c25a4d':value<5?'#c8923f':value<6?'#5aa477':'#398ca5';
function spendingMedian(){
 const values=STRATEGY_COUNTRIES.map(spendingValue).filter(v=>v!=null).sort((a,b)=>a-b);
 if(!values.length)return null;
 const middle=Math.floor(values.length/2);
 return values.length%2?values[middle]:(values[middle-1]+values[middle])/2;
}
function spendingIndicator(c){
 const s=spendingFor(c),median=spendingMedian(),sourceUrl=window.EDUCATION_SPENDING?.source_url||'https://data.worldbank.org/indicator/SE.XPD.TOTL.GD.ZS';
 if(s.value==null)return '<p><b>Расходы на образование.</b> Всемирный банк не публикует сопоставимое значение для этой страны. Оценку не подставляем: нужна национальная статистика. '+L(sourceUrl,'World Bank')+'</p>';
 const diff=median==null?null:s.value-median;
 const series=(s.series||[]).slice(-6);
 const min=Math.min(...series.map(([,v])=>v)),max=Math.max(...series.map(([,v])=>v));
 const bars=series.map(([year,value])=>'<span title="'+year+' · '+N(value,2)+'% ВВП" style="height:'+(max===min?50:12+88*(value-min)/(max-min))+'%"></span>').join('');
 return '<div class="spending-panel"><div><small>Государственные расходы на образование</small><strong>'+N(s.value,1)+'% <span>ВВП</span></strong><span>'+(s.year||'—')+' · World Bank</span></div>'+
   '<div class="spending-bars" aria-label="Динамика расходов на образование">'+bars+'</div></div>'+
   '<p class="small">'+(diff==null?'Сравнение с медианой недоступно.':(diff>=0?'Выше':'Ниже')+' медианы по странам стратегии на '+N(Math.abs(diff),1)+' п.п. (медиана '+N(median,1)+'% ВВП).')+' '+L(sourceUrl,'World Bank · SE.XPD.TOTL.GD.ZS')+'</p>';
}
function enrollmentFor(c){return source('wb-enrol').data?.countries?.[c.iso]}
function indicatorFor(key,c){return window.EDUCATION_INDICATORS?.indicators?.[key]?.countries?.[c.iso]||null}
function indicatorSourceUrl(key){return window.EDUCATION_INDICATORS?.indicators?.[key]?.source_url||''}
function enrollmentValues(){return STRATEGY_COUNTRIES.map(c=>indicatorFor('tertiaryGer',c)).filter(x=>typeof x?.value==='number').map(x=>x.value)}
function enrollmentMedian(){
 const values=enrollmentValues().sort((a,b)=>a-b),middle=Math.floor(values.length/2);
 return values.length?(values.length%2?values[middle]:(values[middle-1]+values[middle])/2):null;
}
function primaryOutOfSchoolSummary(){
 const values=STRATEGY_COUNTRIES.map(c=>indicatorFor('primaryOutOfSchool',c)).filter(x=>typeof x?.value==='number').map(x=>x.value).sort((a,b)=>a-b),middle=Math.floor(values.length/2);
 return {values,median:values.length?(values.length%2?values[middle]:(values[middle-1]+values[middle])/2):null};
}
function marketIndicator(c){
 const data=indicatorFor('tertiaryGer',c)||enrollmentFor(c);
 if(!data)return '<p>По выбранному показателю Всемирного банка числовое наблюдение не найдено.</p>';
 return '<p>Валовой охват высшим образованием — <b>'+N(data.value)+'%</b> ('+data.year+' г.). '+L('https://data.worldbank.org/indicator/SE.TER.ENRR?locations='+data.code,'Всемирный банк')+'</p>'+
 '<small>Численность студентов всех возрастов относительно населения соответствующей возрастной группы. Значение может превышать 100%.</small>';
}
function countryNews(c){
 const text=x=>((x.title||'')+' '+(x.source||'')).toLocaleLowerCase('ru');
 const name=c.name.toLocaleLowerCase('ru');
 const regional={
  Америка:/америк|латин|кариб|бразил|мексик|аргентин|чили|колумб|перу|ямайк|венecу|венесу|эквадор|боливи|парагвай|уругвай/i,
  Азия:/ази|китай|инди|индонез|малайз|сингапур|таиланд|вьетнам|коре|япон|казах|узбек|туркмен|таджик|бангладеш|шри-ланк|мьянм|оман|саудов|турц/i,
  Европа:/европ|австри|мальт|великобритан|британ|герман|франц|итали|испан|португал|польш|чехи|словац|венгр|румын|болгар|грец/i,
  Африка:/африк|кения|уганд|танзан|замби|лесото|гине|конго|кот-д|камерун|эфиоп|алжир|египет|маррок|нигер|сенегал|гана|юар/i
 };
 const specific=D.feed.filter(x=>text(x).includes(name));
 const region=regional[c.region]?D.feed.filter(x=>regional[c.region].test(text(x))):[];
 const global=D.feed.filter(x=>/edtech|образовани|университет|вуз|школ|студент|рынок|инвест|ии|ai/.test(text(x)));
 const seen=new Set(),items=[];
 for(const x of [...specific,...region,...global]){
  const key=x.url||x.title;
  if(!key||seen.has(key))continue;
  seen.add(key);items.push(x);
  if(items.length>=4)break;
 }
 return items;
}
const countryDetails=c=>(typeof STRATEGY_DETAILS!=='undefined'&&STRATEGY_DETAILS[c.iso])||{};
function countryHypotheses(c,reg=false){
 const d=countryDetails(c),angles=reg?d.regAngles:d.angles;
 if(Array.isArray(angles)&&angles.length===3){
  const labels=reg?['Допуск и модель входа','Документ и признание','Договор, данные и оплата']:['Спрос и продукт','Партнёрский канал','Следующий шаг'];
  const metrics=reg?['Письменное подтверждение допуска и перечень разрешений','Подтверждённый статус программы, документа и полномочий сторон','Согласованный договор, правила данных, оплаты и возврата']:['Квалифицированные заявки, завершение и переход к следующему шагу','Заявки партнёра, срок до первой группы и стоимость контакта','Подтверждённые намерения, бюджет или запрос на продолжение'];
  const horizon=reg?['14–21 день','до 30 дней','до 21 дня']:['14 дней','30 дней','30–45 дней'];
  return angles.map((text,i)=>({label:labels[i],text,metric:metrics[i],when:horizon[i]}));
 }
 return [{label:reg?'Регуляторная проверка':'Спрос и канал',text:reg?c.risk:c.hyp,metric:reg?'Письменное заключение и перечень разрешений':'Заявки → оплаты на одной посадочной странице',when:'14 дней'}];
}
function countryProjects(c){
 const d=countryDetails(c),projects=d.projects;
 if(Array.isArray(projects)&&projects.length===3){
  const formats=['Быстрый пилот','Партнёрский запуск','Следующий этап'];
  const audiences=['Первая целевая группа выбранной страны','Аудитория местного образовательного партнёра','Кандидаты, подтвердившие следующий шаг'];
  const checks=['Проверить содержательный спрос до затрат на постоянную площадку.','Согласовать роли, результат программы и канал набора.','Получить оплату, бюджет или письменное намерение до масштабирования.'];
  return projects.map((name,i)=>({name,format:formats[i],audience:audiences[i],check:checks[i]}));
 }
 return [{name:c.project,format:'Быстрый пилот',audience:'Первая группа в стране или онлайн',check:'Проверить спрос до затрат на площадку.'}];
}
function countryPartners(c){
 const peers=(typeof WORLD_PEERS!=='undefined'&&WORLD_PEERS[c.iso])||[];
 if(!peers.length)return '<p class="muted">Партнёры для этой страны в справочнике не зафиксированы. Добавить местный вуз или колледж в проверку.</p>';
 return '<div class="partner-grid">'+peers.map(([name,note,url])=>'<div><b>'+E(name)+'</b><p>'+E(note)+'</p>'+L(url,'Сайт партнёра')+'</div>').join('')+'</div>';
}
function regulatoryChecklist(c){
 const local=localChecks[c.iso],t=treatyRecord(c),d=countryDetails(c);
 const items=[
  ['Страновой регуляторный инсайт',d.regInsight||'Модель входа требует отдельной проверки у национального регулятора и местного партнёра.'],
  ['Юрлицо и разрешение',local?local[0]+'. '+local[1]:'Уточнить, нужна ли местная лицензия, аккредитация площадки или достаточно партнёрской модели.'],
  ['Программа и квалификация',t.found?'Проверить, как конкретная программа и документ соотносятся с участием страны в Глобальной конвенции.':'Проверить признание документа и требования местного регулятора: страна не указана в доступном перечне ЮНЕСКО.'],
  ['Признание документа',t.available?(t.found?'Есть запись в перечне ЮНЕСКО; это не отменяет проверку конкретного диплома и профессии.':'Записи в перечне нет; до запуска нужна отдельная консультация с регулятором.'):'Перечень ЮНЕСКО сейчас недоступен; использовать последний сохранённый срез и национальный источник.'],
  ['Данные, реклама и оплата','Проверить передачу персональных данных, правила рекламы образовательных услуг, валюту расчётов и возвраты.'],
  ['Договор с партнёром','Зафиксировать роли сторон, право на набор, выдачу документа, использование бренда и ответственность за качество.']
 ];
 return '<div class="reg-checklist">'+items.map(([title,text])=>'<div><b>'+E(title)+'</b><p>'+E(text)+'</p></div>').join('')+'</div>';
}
function regulatorySummary(){
 const indicatorMedian=key=>{const values=STRATEGY_COUNTRIES.map(c=>indicatorFor(key,c)).filter(x=>typeof x?.value==='number').map(x=>x.value).sort((a,b)=>a-b),middle=Math.floor(values.length/2);return values.length?(values.length%2?values[middle]:(values[middle-1]+values[middle])/2):null};
 const gerMedian=indicatorMedian('tertiaryGer')??enrollmentMedian(),nerMedian=indicatorMedian('primaryNer'),out=primaryOutOfSchoolSummary();
 return '<div class="reg-summary">'+
  card('Страны в контуре',STRATEGY_COUNTRIES.length,'Стратегия экспансии и географический перечень','')+
  card('Расходы на образование',spendingMedian()==null?'—':N(spendingMedian(),1)+'%','Медиана · % ВВП · World Bank',L(window.EDUCATION_SPENDING?.source_url,'Источник'))+
  card('Валовой охват · GER',gerMedian==null?'—':N(gerMedian,1)+'%','Медиана охвата высшим образованием',L(indicatorSourceUrl('tertiaryGer')||'https://data.worldbank.org/indicator/SE.TER.ENRR','World Bank'),true)+
  card('Чистый охват · NER',nerMedian==null?'—':N(nerMedian,1)+'%','Медиана охвата начальным образованием',L(indicatorSourceUrl('primaryNer'),'World Bank'))+
  card('Дети вне школы',out.median==null?'—':N(out.median,1)+'%','Медианная доля младшего школьного возраста',L(indicatorSourceUrl('primaryOutOfSchool'),'World Bank'))+
 '</div>';
}
function spendingComparison(){
 const rows=STRATEGY_COUNTRIES.map(c=>({c,v:spendingValue(c)})).filter(x=>x.v!=null).sort((a,b)=>b.v-a.v);
 if(!rows.length)return '';
 const top=rows.slice(0,5),bottom=rows.slice(-5).reverse();
 const list=items=>table(['Страна','% ВВП','Год'],items.map(x=>[btn(x.c.name,'strategy-pick',x.c.iso),N(x.v,1),String(spendingFor(x.c).year||'—')+(x.c.iso===strategyView.iso?' · выбрана':'')]));
 return panel('Расходы на образование · сравнение','<div class="split">'+panel('Максимальные значения',list(top))+panel('Минимальные значения',list(bottom))+'</div><p class="small">Последнее доступное наблюдение World Bank по каждой стране. Разные годы и методики могут влиять на сравнение; отсутствующие значения не оцениваются.</p>');
}
function mapModeSwitch(){
 return '<div class="switches map-mode"><span class="small">Слой карты:</span>'+btn('Регуляторный статус','strategy-map','risk',strategyView.mapMode==='risk'?'on':'')+btn('Расходы на образование · % ВВП','strategy-map','spending',strategyView.mapMode==='spending'?'on':'')+'</div>';
}
function countryChooser(){
 const groups=['Все регионы',...new Set(STRATEGY_COUNTRIES.map(c=>c.region))];
 return '<div class="country-choice"><label>Регион<select id="strategy-region">'+groups.map(x=>opt(x,strategyView.region)).join('')+'</select></label>'+
 '<label>Страна<select id="strategy-country">'+STRATEGY_COUNTRIES.filter(c=>strategyView.region==='Все регионы'||strategyView.region===c.region).sort((a,b)=>a.name.localeCompare(b.name,'ru')).map(c=>'<option value="'+c.iso+'" '+(c.iso===strategyView.iso?'selected':'')+'>'+E(c.name)+'</option>').join('')+'</select></label></div>';
}
function countryCard(c,reg){
 const t=treatyRecord(c),local=localChecks[c.iso],d=countryDetails(c);
 const signal=t.available?(t.found?'Страна указана среди участников Глобальной конвенции о признании квалификаций высшего образования.':'В опубликованном перечне участников Глобальной конвенции страна не указана.'):'Перечень участников сейчас недоступен.';
 const legal='<div class="legal-note"><h3>Признание и разрешения</h3><p>'+signal+' '+(t.period?'Срез перечня: '+E(t.period)+'. ':'')+t.link+'</p>'+
 '<p class="small">Участие в конвенции не заменяет проверку конкретного диплома или разрешения на работу площадки.</p>'+
 (local?'<p><b>'+E(local[0])+'.</b> '+E(local[1])+' '+L(local[2],'Национальный источник')+sourceStatus(local[2])+'</p>':'<p><b>Следующая проверка.</b> '+E(c.risk)+'</p>')+'</div>';
 const projects=countryProjects(c),hypotheses=countryHypotheses(c,reg),news=countryNews(c);
 const insightText=reg?(d.regInsight||c.risk):(d.insight||opportunities[c.iso]);
 const insights='<div class="brief-grid">'+briefBox(reg?'Регуляторный рыночный инсайт':'Рыночный инсайт',insightText,'opportunity')+
 briefBox('Контекст стратегии',c.context,'hypothesis')+briefBox('Риск перед запуском',c.risk,'risk')+
 briefBox(reg?'Модель входа для проверки':'Первый проект',projects[0]?.name||c.project,'launch')+'</div>';
 const hypothesisHtml='<div class="country-hypotheses">'+hypotheses.map(x=>'<article class="country-hyp"><small>'+E(x.label)+'</small><b>'+E(x.text)+'</b><div class="fields">'+field('Что измеряем',E(x.metric))+field('Горизонт',E(x.when))+'</div></article>').join('')+'</div>';
 const projectHtml='<div class="country-projects">'+projects.map(x=>'<article class="country-project"><small>'+E(x.format)+'</small><h3>'+E(x.name)+'</h3><p>'+E(x.audience)+'</p><p class="small">'+E(x.check)+'</p></article>').join('')+'</div>';
 const newsHtml=news.length?feedList(news):'<p class="muted">В текущей ленте нет публикаций по стране и региону. Добавьте местный источник в мониторинг.</p>';
 const hypothesesTitle=reg?'Регуляторные гипотезы для проверки':'Гипотезы международного проекта';
 const hypothesesNote=reg?'Три отдельные проверки допуска, документа и договорной модели. Они не дублируют коммерческие гипотезы раздела «Международные проекты».':'Три гипотезы сформированы под стратегию именно этой страны. Это планы проверки, а не подтверждённые факты рынка.';
 const launchBlock=reg?'':'<h2>Возможные проекты для запуска</h2>'+projectHtml;
 return '<article class="country-card" id="country-card"><small>'+E(c.region)+' · '+E(c.scope)+'</small><h2>'+E(c.name)+'</h2><p>'+E(c.context)+'</p>'+
 '<div class="country-data-grid"><div>'+spendingIndicator(c)+'</div><div>'+marketIndicator(c)+'</div></div>'+
 '<p class="small">'+c.pages.map(stratRef).join(' · ')+'</p>'+
 (reg?legal+regulatoryChecklist(c):'')+insights+
 '<h2>'+hypothesesTitle+'</h2><p class="small">'+hypothesesNote+'</p>'+hypothesisHtml+launchBlock+
 '<h2>Партнёры для входа</h2>'+countryPartners(c)+
 '<h2>Новости рынка образования</h2><p class="small">Страновой фокус, региональные сигналы и общие рыночные публикации. Если страновых новостей мало, показаны релевантные сигналы из текущей ленты.</p>'+newsHtml+
 '<p>'+btn(reg?'Международный проект →':'На карте регулирования →','strategy-cross',reg?'Международные проекты':'Регулирование')+'</p></article>';
}
function chooseStrategy(iso){
 const c=countryBy(iso);if(!c)return;
 strategyView.iso=iso;
 if(strategyView.region!=='Все регионы'&&strategyView.region!==c.region)strategyView.region='Все регионы';
 render();
}
function worldRiskMap(){
 const colors={local:'#f17880',global:'#79c6be',pending:'#c5a066'};
 const riskName={local:'национальная проверка',global:'есть запись ЮНЕСКО',pending:'нужна местная проверка'};
 const colorFor=c=>strategyView.mapMode==='spending'?spendingColor(spendingValue(c)):colors[countryRisk(c)];
 const tooltip=c=>E(c.name)+' · '+E(spendingLabel(c))+' · '+E(riskName[countryRisk(c)]);
 const svgPaths=Object.entries(WORLD_OUTLINES).map(([iso,d])=>{
   const c=countryBy(iso),visible=c&&(strategyView.region==='Все регионы'||strategyView.region===c.region);
   return '<path d="'+d+'" fill="'+(visible?colorFor(c):'#303237')+'" stroke="'+(iso===strategyView.iso?'#fff':'#101014')+'" stroke-width="'+(iso===strategyView.iso?'1.8':'.5')+'" '+(visible?'data-country="'+iso+'"':'')+'>'+(visible?'<title>'+tooltip(c)+'</title>':'')+'</path>';
 }).join('');
 const dots={MLT:[14.38,35.9],SGP:[103.82,1.35],LSO:[28.24,-29.6],JAM:[-77.3,18.1],LBN:[35.8,33.85]};
 const markers=Object.entries(dots).filter(([id])=>strategyView.region==='Все регионы'||countryBy(id).region===strategyView.region).map(([id,[x,y]])=>{const c=countryBy(id);return '<circle data-country="'+id+'" cx="'+(x+180)*2.5+'" cy="'+(82-y)*2.5+'" r="3.7" fill="'+colorFor(c)+'" stroke="#fff"><title>'+tooltip(c)+'</title></circle>'}).join('');
 const legend=strategyView.mapMode==='spending'
  ? [['&lt; 3% ВВП','#9f3542'],['3–4%','#c25a4d'],['4–5%','#c8923f'],['5–6%','#5aa477'],['&gt; 6%','#398ca5'],['Нет данных','#4a4a52']]
  : [['Национальный источник','#f17880'],['Есть запись ЮНЕСКО','#79c6be'],['Нужна местная проверка','#c5a066']];
 return mapModeSwitch()+'<div class="geo-box"><svg viewBox="0 0 900 354" role="img" aria-label="'+(strategyView.mapMode==='spending'?'Карта расходов на образование в процентах ВВП':'Карта регуляторных сигналов')+'">'+svgPaths+markers+'</svg><div class="geo-legend">'+legend.map(([label,color])=>'<span style="--dot:'+color+'">'+label+'</span>').join('')+'</div></div><p class="small">Наведите на страну: в подсказке показаны расходы на образование, год наблюдения и регуляторный статус. Данные World Bank; отсутствующие значения не оцениваются.</p>';
}
function countryScreen(reg){
 const c=countryBy(strategyView.iso);
 const head=reg?hero('Регуляторные','сигналы','Страны стратегии · проверка перед запуском'):hero('Международные','проекты','Стратегия экспансии · география и продукты');
 const domestic=reg?'<details><summary>Россия · правила приёма</summary><p>'+E(lawNote)+' '+L(official,'Официальное разъяснение')+'</p></details>':'';
 const lead=reg?'45 стран стратегии. Для каждой страны: отдельный регуляторный рыночный инсайт, чек-лист, три регуляторные гипотезы, партнёры и новости. Сводка показывает расходы на образование, валовой и чистый охват, а также долю детей вне школы по открытым данным World Bank; в каждом случае используется последнее доступное наблюдение. Коммерческие гипотезы и проекты запуска вынесены во вкладку «Международные проекты».':'45 стран стратегии. Для каждой страны: отдельный рыночный инсайт, гипотезы под её стратегию входа, проекты запуска, партнёры и новости рынка. Регуляторные гипотезы и чек-листы вынесены во вкладку «Регулирование».';
 return head+'<p class="position-lead">'+lead+'</p>'+
 (reg?regulatorySummary():'')+countryChooser()+(reg?worldRiskMap()+spendingComparison():'')+countryCard(c,reg)+domestic;
}
document.addEventListener('change',e=>{
 if(e.target.id==='strategy-country')chooseStrategy(e.target.value);
 if(e.target.id==='strategy-region'){
   strategyView.region=e.target.value;
   if(strategyView.region!=='Все регионы'&&countryBy(strategyView.iso).region!==strategyView.region)
     strategyView.iso=STRATEGY_COUNTRIES.find(c=>c.region===strategyView.region).iso;
   render();
 }
});
document.addEventListener('click',e=>{
 const shape=e.target.closest('[data-country]');if(shape)chooseStrategy(shape.dataset.country);
 const b=e.target.closest('[data-act="strategy-cross"]');if(b)jump(b.dataset.val);
 const mode=e.target.closest('[data-act="strategy-map"]');if(mode){strategyView.mapMode=mode.dataset.val;render();return}
 const pick=e.target.closest('[data-act="strategy-pick"]');if(pick){chooseStrategy(pick.dataset.val);return}
});
