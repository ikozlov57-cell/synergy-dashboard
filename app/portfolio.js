'use strict';

const marketView = { year: '2025', segment: 0 };
const archive = RESEARCH_ARCHIVE;
const registry = { tab: 'Реестр', view: 'Карточки', filters: {}, date: 'all', dateFrom: '', dateTo: '', riceFrom: '', riceTo: '', riceSort: 'asc' };
const slideLink = page => '<a target="_blank" rel="noopener" title="Слайды Рынок образования · страница '+page+'" href="app/reference/education-market.pdf#page='+page+'">Слайд '+page+' ↗</a>';
const growthLabel = value => (value > 0 ? '+' : '') + N(value) + '%';
const growthCell = value => '<span class="'+(value < 0 ? 'negative' : '')+'">'+growthLabel(value)+'</span>';
const periodLabel = () => marketView.year === '2026' ? 'Прогноз 2026' : 'Итоги 2025';
const slidePage = () => marketView.year === '2026' ? 2 : 1;
const periodSwitch = () => '<div class="switches" aria-label="Год">'+['2025','2026'].map((year,i)=>btn(i?'2026 · прогноз':'2025 · итоги','annual-year',year,year===marketView.year?'on':'')).join('')+'</div>';
function segmentButtons() {
  const segments = PRIVATE_EDUCATION.segments;
  const year = marketView.year;
  const largest = Math.max(...segments.map(s=>s.years[year].volume));
  return '<div class="segment-bars">'+segments.map((s,i)=>({s,i})).sort((a,b)=>b.s.years[year].volume-a.s.years[year].volume).map(({s,i})=>{
    const v=s.years[year];
    return '<button data-act="annual-segment" data-val="'+i+'" aria-pressed="'+(marketView.segment===i)+'"><span class="segment-label">'+E(s.name)+'</span><span class="segment-value">'+N(v.volume)+'</span><span class="segment-growth">'+growthCell(v.growth)+'</span><span class="ruler"><i style="width:'+(v.volume/largest*100)+'%"></i></span></button>';
  }).join('')+'</div>';
}
function segmentDetail(){
  const s = PRIVATE_EDUCATION.segments[marketView.segment], period=s.years[marketView.year];
  const parts=period.parts.map(([name,vol,growth])=>[E(name),N(vol),growthCell(growth)]);
  return '<article id="annual-detail"><small>'+periodLabel()+' · состав сегмента</small><h2>'+E(s.name)+'</h2><p class="segment-intro"><b>'+N(period.volume)+' млрд ₽</b> · '+N(period.volume/PRIVATE_EDUCATION.years[marketView.year].volume*100)+'% частного рынка</p>'+
    table(['Подсегмент','млрд ₽','За год'],parts)+
    (marketView.segment===1?btn('Квартальные данные EdTech →','page','EdTech'):'')+'</article>';
}
function annualCompetitors() {
  const rows=segmentPlayers(marketView.segment);
  return '<article id="annual-companies"><small>Карта конкурентов · 2025</small><h2>'+E(PRIVATE_EDUCATION.segments[marketView.segment].name)+' · десять компаний</h2>'+
    table(['Компания','Выручка','За год'],rows.map(r=>[E(r.name),E(r.revenueText),r.growthValue==null?'—':growthCell(r.growthValue)]))+
    '<p class="small">Указана выручка компании целиком. Компания может входить в несколько сегментов. Для компаний без подтверждённой годовой выручки указано «Не раскрыто».</p></article>';
}
function fullMarket() {
  const year=marketView.year, totals=PRIVATE_EDUCATION.years[year], ed=PRIVATE_EDUCATION.segments[1].years[year];
  return hero('Частное','образование','Россия · годовой обзор рынка')+periodSwitch()+
    '<div class="stats">'+card('Объём частного рынка',N(totals.volume)+' <small>млрд ₽</small>',periodLabel()+' · '+growthLabel(totals.growth)+' за год','',true)+
    card('Доля Синергии',totals.share,'Оценка по доступной выручке · '+periodLabel(),'')+
    card('EdTech в составе рынка',N(ed.volume)+' <small>млрд ₽</small>',N(100*ed.volume/totals.volume)+'% частного рынка · '+periodLabel(),btn('Квартальный обзор EdTech →','page','EdTech'))+'</div>'+
    (year==='2026'?'<p class="note">Сценарий презентации на 2026 год: I полугодие + II полугодие 2025 года × 1,15. Доля и объём показаны как прогноз.</p>':'')+
    '<h2>Структура рынка</h2><div class="split market-explorer">'+panel('Семь сегментов','<small>Выберите строку · объём в млрд ₽ и изменение за год</small>'+segmentButtons())+
    segmentDetail()+'</div><h2>Конкуренты выбранного сегмента</h2>'+annualCompetitors()+
    '<h2>Банк гипотез</h2>'+portfolioKpis()+'<p>'+btn('Открыть реестр','registry-tab','Реестр')+' '+btn('Распределение гипотез','registry-tab','Аналитика')+' '+btn('Топ-15 и дорожная карта','registry-tab','План')+'</p>';
}

const dimensions = {
  block: ['Блок анализа',{'HR / оргструктура':'Кадры и структура','IT / продукт':'Технологии и продукт','CRM и аналитика':'Работа с клиентами и аналитика'}],
  effort: ['Объём работ',{XS:'Минимальный (XS)',S:'Малый (S)',M:'Средний (M)',L:'Большой (L)',XL:'Очень большой (XL)'}],
  segment: ['Сегмент',{any:'Универсальный',school:'Школа',spo:'Среднее профессиональное',vo:'Высшее образование и наука',dpo:'Дополнительное профессиональное',corporate:'Обучение компаний',language:'Языки'}]
};
function dimValue(h,key){
  return key==='comp'?h.comp:(archive.fields[h.id]||{})[key];
}
function dimLabel(key,value){
  if(key==='comp' && archive.sources[value]){
    const s=archive.sources[value];return s.name+' · '+s.doc;
  }
  return dimensions[key]?.[1][value]||value||'Не указано';
}
function resetRegistry(){registry.filters={};registry.date='all';registry.dateFrom='';registry.dateTo='';registry.riceFrom='';registry.riceTo='';registry.riceSort='asc';q=focus=priority=''}
function filterRegistry(key,value){
  resetRegistry(); registry.tab='Реестр';
  if(key==='priority')priority=value;
  else if(key)registry.filters[key]=value;
  jump('Банк гипотез');
}
function portfolioKpis(){
  const ideas=D.ideas;
  const kpis=[
    ['Гипотезы',ideas.length,'registry-tab','Реестр'],
    ['Новые · 7 дней',ideas.filter(isNewHypothesis).length,'registry-date','new'],
    ['Высокий приоритет',ideas.filter(h=>h.priority==='Высокий').length,'registry-slice','priority|Высокий'],
    ['Средний приоритет',ideas.filter(h=>h.priority==='Средний').length,'registry-slice','priority|Средний'],
    ['Средний RICE',N(ideas.reduce((sum,h)=>sum+riceScore(h).score,0)/Math.max(1,ideas.length),0),'registry-tab','Реестр'],
    ['Быстрые внедрения',ideas.filter(h=>['S','XS'].includes(dimValue(h,'effort'))).length,'registry-slice','quick|1'],
    ['Источники разбора',new Set(ideas.map(h=>h.comp)).size,'registry-tab','Источники']
  ];
  return '<div class="kpi-strip">'+kpis.map(([name,v,action,val])=>'<button data-act="'+action+'" data-val="'+E(val)+'"><strong>'+v+'</strong>'+name+'</button>').join('')+'</div>';
}
function resources(h){
  const scores=hypothesisResourceScores(h);
  return '<div class="resource-list">'+[['Специалисты','talent'],['Бюджет','budget'],['Время','time_score'],['Риск','risk_score']].map(([label,key])=>{
    const v=scores[key];return '<div><span>'+label+'</span><meter min="0" max="10" value="'+v+'" aria-label="'+label+'"></meter><b>'+E(v)+'</b></div>';
  }).join('')+'</div>';
}
function originalFields(h){
  const a=archive.fields[h.id];
  if(!a)return '<section class="original-fields"><h3>Ресурсы гипотезы · шкала 1–10</h3><div class="fields">'+
    field('Ресурсы и риск · шкала 1–10',resources(h))+
    field('Основание оценки','Расчёт по объёму и длительности испытания, описанным в самой гипотезе.')+
    '</div></section>';
  return '<section class="original-fields"><h3>Исходная оценка проекта</h3><div class="fields">'+
    field('Блок и объём работ',E(dimLabel('block',a.block))+' · '+E(dimLabel('effort',a.effort)))+
    field('Сегмент, аудитория и формат',['segment','audience','format'].map(k=>E(dimLabel(k,a[k]))).join(' · '))+
    field('Ресурсы и риск · шкала 1–10',resources(h))+field('Основание гипотезы',E(a.why))+
    field('Ожидаемый эффект в исходном разборе',E(a.effect))+field('Риски внедрения',E(a.risks))+'</div></section>';
}
function registryDateMatches(h){
  if(registry.date==='all')return true;
  if(registry.date==='new')return isNewHypothesis(h);
  const formed=h.formed||h.revised||'';
  const today=isoToday();
  if(registry.date==='today')return formed===today;
  if(registry.date==='7'||registry.date==='30'){
    if(!formed)return false;
    const cutoff=new Date(today+'T12:00:00');cutoff.setDate(cutoff.getDate()-(registry.date==='7'?6:29));
    return new Date(formed+'T12:00:00')>=cutoff;
  }
  if(registry.date==='range'){
    if(registry.dateFrom&&formed<registry.dateFrom)return false;
    if(registry.dateTo&&formed>registry.dateTo)return false;
    return true;
  }
  return true;
}
function registryMatches(){
  const term=q.trim().toLocaleLowerCase('ru');
  return D.ideas.filter(h=>{
    const a=archive.fields[h.id]||{};
    if(!registryDateMatches(h))return false;
    const rScore=riceScore(h).score;
    if(registry.riceFrom!==''&&rScore<Number(registry.riceFrom))return false;
    if(registry.riceTo!==''&&rScore>Number(registry.riceTo))return false;
    if(focus&&!h.focus.includes(+focus)||priority&&h.priority!==priority)return false;
    for(const [key,value] of Object.entries(registry.filters)){
      if(!value)continue;
      if(key==='quick'){if(!['XS','S'].includes(a.effort))return false}
      else if(dimValue(h,key)!==value)return false;
    }
    return !term||[h.id,h.title,h.step,h.metric,h.review,a.hypothesis,a.why,a.effect,a.risks,dimLabel('comp',h.comp)].join(' ').toLocaleLowerCase('ru').includes(term);
  });
}
function selection(label,key,options,current){
  return '<label>'+E(label)+'<select data-registry-filter="'+key+'"><option value="">Все</option>'+options.map(([val,text])=>'<option value="'+E(val)+'" '+(String(current)===String(val)?'selected':'')+'>'+E(text)+'</option>').join('')+'</select></label>';
}
function registryControls(){
  const selectors=Object.entries(dimensions).map(([key,[label]])=>{
    const values=[...new Set(D.ideas.map(h=>dimValue(h,key)).filter(Boolean))].sort((a,b)=>dimLabel(key,a).localeCompare(dimLabel(key,b),'ru'));
    return selection(label,key,values.map(v=>[v,dimLabel(key,v)]),registry.filters[key]);
  });
  const dateOptions=[['all','Все даты'],['new','Только новые · NEW'],['today','Сформированы сегодня'],['7','За 7 дней'],['30','За 30 дней'],['range','Выбрать период']];
  const dateRange=registry.date==='range'?'<div class="registry-date-range"><label>С даты<input type="date" data-registry-date="from" value="'+E(registry.dateFrom)+'"></label><label>По дату<input type="date" data-registry-date="to" value="'+E(registry.dateTo)+'"></label></div>':'';
  const riceActive=registry.riceFrom!==''||registry.riceTo!=='';
  const riceSortOptions=[['asc','RICE: от меньшего к большему'],['desc','RICE: от большего к меньшему'],['default','Сначала новые']];
  const riceControls='<section class="registry-rice" aria-label="Фильтр и сортировка RICE"><div class="registry-rice-title"><b>Приоритизация RICE</b><small>Отберите диапазон или измените порядок карточек</small></div><div class="registry-rice-fields"><label>Значение от<input type="number" min="0" step="10" inputmode="decimal" data-registry-rice="from" value="'+E(registry.riceFrom)+'" placeholder="0"></label><label>Значение до<input type="number" min="0" step="10" inputmode="decimal" data-registry-rice="to" value="'+E(registry.riceTo)+'" placeholder="∞"></label><label>Порядок карточек<select data-registry-rice-sort>'+riceSortOptions.map(([val,text])=>'<option value="'+val+'" '+(registry.riceSort===val?'selected':'')+'>'+text+'</option>').join('')+'</select></label></div></section>';
  return '<div class="registry-toolbar"><input type="search" id="iq" aria-label="Поиск гипотез" placeholder="Название, номер, эффект или риск" value="'+E(q)+'">'+
    btn('Сбросить фильтры','registry-reset','')+'<span class="push"></span>'+['Карточки','Таблица'].map(v=>btn(v,'registry-view',v,registry.view===v?'on':'')).join('')+'</div>'+
    '<div class="registry-selects">'+selection('Приоритет','priority',['Высокий','Средний','Низкий'].map(v=>[v,v]),priority)+
    selection('Дата гипотезы','date',dateOptions,registry.date)+
    selection('Стратегический фокус','focus',D.focus.map((v,i)=>[i+1,F(i+1)+' · '+v]),focus)+selectors.join('')+'</div>'+dateRange+riceControls+
    (riceActive?'<p class="small">Фильтр RICE: '+(registry.riceFrom!==''?'от '+E(registry.riceFrom)+' ':'')+(registry.riceTo!==''?'до '+E(registry.riceTo)+' ':'')+'· сортировка: '+(registry.riceSort==='asc'?'по возрастанию':registry.riceSort==='desc'?'по убыванию':'сначала новые')+'.</p>':'')+
    (registry.filters.quick?'<p class="small">Выбраны быстрые внедрения · минимальный или малый объём работ.</p>':'')+
    (registry.date==='new'?'<p class="small">Показаны только новые гипотезы со значком NEW. Новизна определяется по дате формирования и полю new_until.</p>':'');
}
function registryResults(){
  const a=registryMatches().slice().sort((x,y)=>{
    const rx=riceScore(x).score,ry=riceScore(y).score;
    if(registry.riceSort==='asc'&&rx!==ry)return rx-ry;
    if(registry.riceSort==='desc'&&rx!==ry)return ry-rx;
    return (isNewHypothesis(y)?1:0)-(isNewHypothesis(x)?1:0)||
      (y.formed||'').localeCompare(x.formed||'')||
      x.id.localeCompare(y.id);
  }),count='<p aria-live="polite">Показано '+a.length+' из '+D.ideas.length+(registry.riceSort==='asc'?', RICE по возрастанию':registry.riceSort==='desc'?', RICE по убыванию':'')+'</p>';
  if(!a.length)return count+'<p class="note">Совпадений нет. Измените условия поиска или сбросьте фильтры.</p>';
  if(registry.view==='Карточки')return count+a.map(ideaCard).join('');
  return count+table(['Гипотеза','Сформирована','Блок и источник','Приоритет','RICE','Объём работ','Ресурсы · из 10'],a.map(h=>[
    btn(h.id+' · '+h.title,'open-registry-idea',h.id)+newBadge(h),date(h.formed),E(dimLabel('block',dimValue(h,'block')))+'<br><small>'+E(archive.sources[h.comp]?.name||'')+'</small>',
    priorityMark(h.priority),'<b>'+riceFormat(h)+'</b><br><small>'+E(riceDetail(h))+'</small>',E(dimLabel('effort',dimValue(h,'effort'))),resources(h)
  ]));
}
function distribution(key,heading){
  const data=new Map();
  D.ideas.forEach(h=>{const v=key==='priority'?h.priority:dimValue(h,key);if(v)data.set(v,(data.get(v)||0)+1)});
  const max=Math.max(...data.values());
  const bars=[...data].sort((a,b)=>b[1]-a[1]).map(([v,n])=>{
    const label=key==='priority'?v:dimLabel(key,v);
    return '<button data-act="registry-slice" data-val="'+E(key+'|'+v)+'"><span>'+E(label)+'</span><b>'+n+'</b><i style="width:'+100*n/max+'%"></i></button>';
  }).join('');
  return panel(heading,'<div class="dist-bars">'+bars+'</div>');
}
function priorityMatrix(){
  const efforts=['XS','S','M','L','XL'];
  return panel('Приоритет и объём работ',table(['Приоритет',...efforts],['Высокий','Средний','Низкий'].map(p=>[p,...efforts.map(e=>{
    const count=D.ideas.filter(h=>h.priority===p&&dimValue(h,'effort')===e).length;
    return count?btn(String(count),'matrix-slice',p+'|'+e):'—';
  })])));
}
function archiveAnalytics(){return portfolioKpis()+'<div class="grid analysis-grid">'+distribution('block','Блоки анализа')+distribution('effort','Объём работ')+priorityMatrix()+distribution('comp','Источники по числу гипотез')+'</div>'}
function registrySources(){
  if(typeof reportRegistrySources==='function')return reportRegistrySources();
  return '<div class="grid">'+Object.entries(archive.sources).map(([id,s])=>{
    const ideas=D.ideas.filter(h=>h.comp===id);
    return '<article><small>'+E(s.name)+'</small><h3>'+E(s.doc)+'</h3><p class="small">Высокий приоритет · '+ideas.filter(h=>h.priority==='Высокий').length+'</p>'+
      btn('Гипотезы · '+ideas.length,'registry-slice','comp|'+id)+' <a target="_blank" rel="noopener" href="archive/Sinergia_Dashboard.html#'+id+'">Разбор ↗</a></article>';
  }).join('')+'</div>';
}
function registryPlan(){
  function entry(id){
    const h=ideaBy(id);if(!h)return '';
    return btn(id+' · '+h.title,'idea',id.slice(2),'plan-item');
  }
  return '<h2>Топ-15 для стратегической сессии</h2><p class="small">Подборка ранней версии. Каждая строка открывает актуальную рабочую карточку.</p>'+
    '<ol class="top-list">'+archive.top.map(id=>'<li>'+entry(id)+'</li>').join('')+'</ol><h2>Дорожная карта на 18 месяцев</h2><p class="small">Сроки из исходного плана. Статус исполнения указан в карточке гипотезы.</p><div class="grid">'+
    archive.road.map((ids,i)=>panel(['III–IV кварталы 2026','I–II кварталы 2027','III–IV кварталы 2027'][i],ids.map(entry).join(''))).join('')+'</div>';
}
function workingRegistry(){
  const tabs=['Реестр','Аналитика','План','Источники'];
  const body=registry.tab==='Аналитика'?archiveAnalytics():registry.tab==='План'?registryPlan():registry.tab==='Источники'?registrySources():registryControls()+'<div id="results">'+registryResults()+'</div>';
  return hero('Банк','гипотез','Конкурентный анализ · выгрузка в Word')+'<div class="registry-actions">'+
    btn('Word · все гипотезы','export-hypotheses','all','export-btn')+' '+
    btn('Word · только новые','export-hypotheses','new','export-btn new')+'</div>'+
    '<div class="switches">'+tabs.map(t=>btn(t==='План'?'Топ-15 и план':t,'registry-tab',t,registry.tab===t?'on':'')).join('')+'</div>'+body;
}

let comparisonMode='Частный рынок';
function competitionPage(){
  const tabs='<div class="switches">'+['Частный рынок','EdTech','Бизнес-образование'].map((v,i)=>btn(['Частный рынок · 2025','EdTech · топ-30 за квартал','Бизнес-образование'][i],'competition-mode',v,comparisonMode===v?'on':'')).join('')+'</div>';
  if(comparisonMode==='Бизнес-образование')return tabs+businessProfiles();
  if(comparisonMode==='EdTech')return tabs+competitors()+quarterProfiles();
  return tabs+hero('Карта','конкурентов','Частное образование России · 2025')+
    '<p class="note">70 карточек в семи сегментах. В каждом — пять компаний из презентации и пять похожих конкурентов. Выручка дополнена открытой отчётностью юрлиц; группы, работающие в нескольких направлениях, могут повторяться.</p>'+
    '<label>Сегмент<select id="annual-company-segment">'+PRIVATE_EDUCATION.segments.map((s,i)=>'<option value="'+i+'" '+(i===marketView.segment?'selected':'')+'>'+E(s.name)+'</option>').join('')+'</select></label>'+annualCompetitors()+annualProfiles();
}
document.addEventListener('change',ev=>{
  const t=ev.target;
  if(t.id==='annual-company-segment'){marketView.segment=+t.value;render();return}
  if(t.dataset.registryDate){registry[t.dataset.registryDate==='from'?'dateFrom':'dateTo']=t.value;render();return}
  if(t.hasAttribute('data-registry-rice')){registry[t.dataset.registryRice==='from'?'riceFrom':'riceTo']=t.value;render();return}
  if(t.hasAttribute('data-registry-rice-sort')){registry.riceSort=t.value;render();return}
  const key=t.dataset.registryFilter;
  if(!key)return;
  if(key==='focus')focus=t.value;
  else if(key==='priority')priority=t.value;
  else if(key==='date')registry.date=t.value;
  else registry.filters[key]=t.value;
  render();
});
document.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-act]');if(!b)return;
  const action=b.dataset.act,v=b.dataset.val;
  switch(action){
    case 'annual-year':
      marketView.year=v;render();break;
    case 'annual-segment':
      marketView.segment=+v;render();
      if(matchMedia('(max-width:780px)').matches)document.getElementById('annual-detail')?.scrollIntoView();
      break;
    case 'competition-mode':
      comparisonMode=v;jump('Конкуренты');break;
    case 'registry-tab':
      if(page!=='Банк гипотез')resetRegistry();
      registry.tab=v;jump('Банк гипотез');break;
    case 'registry-slice':{
      const [key,value]=v.split('|');filterRegistry(key,value);break;
    }
    case 'registry-date':
      resetRegistry();registry.tab='Реестр';registry.date=v;jump('Банк гипотез');break;
    case 'matrix-slice':{
      const [p,e]=v.split('|');resetRegistry();priority=p;registry.filters.effort=e;registry.tab='Реестр';jump('Банк гипотез');break;
    }
    case 'registry-reset':
      resetRegistry();render();break;
    case 'registry-view':
      registry.view=v;render();break;
    case 'open-registry-idea':{
      registry.view='Карточки';render();const item=document.getElementById(v);
      if(item){item.open=true;item.scrollIntoView()}break;
    }
  }
});
