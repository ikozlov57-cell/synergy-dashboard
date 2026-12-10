'use strict';

if(window.EXTRA_COMPANIES&&typeof COMPANY_FILES==='object')Object.assign(COMPANY_FILES,window.EXTRA_COMPANIES);

function priorityMark(value){
  const level={'Высокий':['high','▲'],'Средний':['medium','◆'],'Низкий':['low','●']}[value];
  return level?'<span class="priority-level '+level[0]+'" title="Приоритет гипотезы"><i aria-hidden="true">'+level[1]+'</i>'+E(value)+'</span>':'';
}
const annualProfileIds=[
 ['262','260','a1','a2','261'],['124','154','9','232','5'],['a3','a4','a5','a6','a7'],
 ['a8','a9','a10','a11','a12'],['232','84','109','213','10'],['a8','a13','a14','a15','a16'],['88','a17','a18','a19','136']
];
const spReport='https://strategy.ru/media/uploads/2025/05/SP_Рынок_бизнес_образования.pdf';
const businessRefs={
 sk:'https://www.skolkovo.ru/corporate/', im:'https://imisp.ru/', ib:'https://ibda.ranepa.ru/', sy:'https://lpv.synergy.ru/mba-business',
 rating:'https://www.kommersant.ru/doc/8024445',imFinance:'https://sledi.ru/uchrezhdenie-dpo-biznes-shkola-imisp-7801078474/'
};
function businessMarket(){
 return '<section class="biz-panel"><small>Бизнес-образование в России · Strategy Partners</small><h2>Обучение руководителей</h2><p>Оценка рынка за 2024 год — <strong>28,7 млрд ₽</strong>. MBA занимали 24%, очные и гибридные программы ДПО — 54%, онлайн-ДПО — 22%. В майском исследовании 2025 года диапазон на 2025 год оценивался в 27–32 млрд ₽.</p>'+
 '<div class="biz-strip" aria-hidden="true"><i></i><i></i><i></i></div><p class="small">Аудитория и продукты пересекаются с ДПО и EdTech. Объём сегмента показан отдельно от суммы семи сегментов в презентации. '+L(spReport+'#page=22','Исследование и методика')+'</p>'+
 btn('Сравнить бизнес-школы','competition-mode','Бизнес-образование')+'</section>';
}
function businessPosition(){
 const mark=(id)=>{const p=COMPANY_FILES[id];return companyPoint('biz-'+id,p.name,'<p>'+E(p.products)+'</p>'+L(businessRefs.rating,'Рейтинг бизнес-школ'))};
 return '<h2>Бизнес-образование</h2><p class="small">Три конкурента из верхней группы Народного рейтинга бизнес-школ 2025 года. Группировка по месту внутри этой группы не применяется.</p>'+
 matrix(['Направление','Москва · бизнес-школа','Санкт-Петербург · бизнес-школа','Москва · институт при вузе'],[['Управленческие программы',mark('a20'),mark('a21'),mark('a22')]],['<div>'+companyPoint('biz-own','Синергия','<p>Программы MBA Школы бизнеса Синергия.</p>'+L(businessRefs.sy,'Школа бизнеса'),true)+'</div>']);
}
const seriesColors=['#fc7382','#73bfff','#82ddba','#d2a4ff','#f4bd6f','#9ca9ff','#dd9c70'];
const historyState={scope:'Организации · 2019–2024',unit:'млрд ₽'};
const financeHistory=[
 ['Частные школы',[38.1376,41.4242,52.0602,67.9746,78.4066,95.8909]],
 ['Частные организации СПО',[8.1666,10,13.4705,16.1492,20.2118,25.9406]],
 ['Частные вузы',[35.7208,41.8338,44.3396,50.6219,60.0825,62.6886]]
];
const histRefs=[
 ['2022','https://issek.hse.ru/mirror/pubs/share/557472415.pdf',[183,189,194]],
 ['2024','https://fgosvo.ru/uploadfiles/metod/Indicators_education_2024.pdf',[148,152,156]],
 ['2026','https://fgosvo.ru/uploadfiles/Library/indicators_education_2026.pdf',[192,196,200]]
];
function trendChart(years,series,percent){
 const totals=years.map((_,j)=>series.reduce((v,r)=>v+r[1][j],0));
 const bands=series.map(([name,vals])=>[name,vals.map((x,j)=>percent?x/totals[j]*100:x)]);
 const rawMax=Math.max(...bands.flatMap(r=>r[1])),step=rawMax>150?100:rawMax>60?25:10;
 const max=percent?100:Math.ceil(rawMax/step)*step;
 const X=i=>54+i*560/(years.length-1),Y=y=>210-y/max*175;
 const axes=[0,.25,.5,.75,1].map(f=>'<line x1="54" x2="614" y1="'+Y(f*max)+'" y2="'+Y(f*max)+'"/><text x="45" y="'+(Y(f*max)+4)+'" text-anchor="end">'+N(f*max)+'</text>').join('');
 const traces=bands.map(([name,vals],i)=>'<g stroke="'+seriesColors[i]+'"><polyline fill="none" stroke-width="3" points="'+vals.map((v,j)=>X(j)+','+Y(v)).join(' ')+'"/>'+vals.map((v,j)=>'<circle cx="'+X(j)+'" cy="'+Y(v)+'" r="4" fill="'+seriesColors[i]+'"><title>'+E(name)+' · '+years[j]+' · '+N(v,2)+(percent?'%':' млрд ₽')+'</title></circle>').join('')+'</g>').join('');
 return '<div class="hist-plot"><svg viewBox="0 0 655 246" role="img" aria-label="Динамика по годам, '+(percent?'доля в выбранной группе':'млрд рублей')+'"><g class="plot-axis">'+axes+years.map((y,i)=>'<text x="'+X(i)+'" y="237" text-anchor="middle">'+E(y)+'</text>').join('')+'</g>'+traces+'</svg></div>'+
 '<div class="history-legend">'+bands.map(([n],i)=>'<span style="--key:'+seriesColors[i]+'">'+E(n)+'</span>').join('')+'</div>'+
 '<details><summary>Числа по годам · '+(percent?'%':'млрд ₽')+'</summary>'+table(['Сегмент',...years],bands.map(([n,v])=>[E(n),...v.map(x=>N(x,2))]))+'</details>';
}
function marketHistory(){
 const years=[2019,2020,2021,2022,2023,2024],privateView=historyState.scope==='Сегменты · 2024–2026';
 const series=privateView?PRIVATE_EDUCATION.segments.map(s=>{const a=s.years['2025'];return [s.name,[a.volume/(1+a.growth/100),a.volume,s.years['2026'].volume]]}):financeHistory;
 const refs=histRefs.map(([yr,url,pages])=>'Выпуск '+yr+' · '+pages.map((p,i)=>L(url+'#page='+p,['школы','СПО','вузы'][i])).join(' / ')).join('<br>');
 const controls=(opts,key)=>opts.map(v=>btn(v,'hist-'+key,v,historyState[key]===v?'on':'')).join('');
 return '<section id="market-history"><h2>Как менялись объём и доли</h2><div class="switches">'+controls(['Организации · 2019–2024','Сегменты · 2024–2026'],'scope')+'</div><div class="switches">'+controls(['млрд ₽','Доля, %'],'unit')+'</div><p class="small">'+
 (privateView?'Семь сегментов презентации. 2024 год восстановлен по годовому темпу 2025-го, 2025 — итог, 2026 — сценарий.':'Поступления от образовательной деятельности частных организаций России по трём группам, в текущих ценах. В показатель входят средства из всех источников финансирования. Доли рассчитаны от суммы трёх групп за год.')+'</p>'+
 trendChart(privateView?['2024¹','2025','2026²']:years,series,historyState.unit==='Доля, %')+(privateView?'<p class="small">¹ Расчёт. ² Прогноз. '+slideLink(1)+' · '+slideLink(2)+'</p>':'<details><summary>Источники и границы ряда</summary><p>НИУ ВШЭ, «Индикаторы образования». В таблицах использованы строки «Частные организации / Объём средств — всего», колонки «Образовательная деятельность». Состав организаций и охват отличаются от отраслевого обзора из презентации.</p>'+refs+'</details>')+'</section>';
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act^="hist-"]');if(!b)return;
 historyState[b.dataset.act.slice(5)]=b.dataset.val;document.getElementById('market-history').outerHTML=marketHistory();
});
function dossier(id,name,revenue,growth,period,ref){
 const p=COMPANY_FILES[id]||{products:'См. профиль компании в рейтинге.',aliases:[name],productsUrl:ref};
 const back=p.annualFinance;
 if(back&&(revenue==='Не раскрыто'||id==='a20')){
  revenue=N(back[0],1)+' млн ₽';growth=back[1]==null?'Годовой темп не подтверждён':growthLabel(back[1]);period=back[2];ref=back[3];
 }else if(revenue==='Не раскрыто'){
  PRIVATE_EDUCATION.segments.forEach((s,i)=>s.players.forEach(([n,v,g],j)=>{
   if(annualProfileIds[i][j]===id&&revenue==='Не раскрыто'){revenue=N(v,3)+' млрд ₽';growth=growthLabel(g);period='2025 · годовая выручка по презентации';ref='app/reference/education-market.pdf#page=3'}
  }));
 }
 const press=D.sources.find(s=>s.kind==='company-news'&&s.companyKey===String(id));
 const recent=press?.data?.news||[];
 const updated=D.sources.find(s=>s.kind==='company-head'&&s.companyKey===String(id));
 const head=updated?.data?.head?[updated.data.head,'глава компании по Smart Ranking',updated.url]:p.head;
 const project=p.project&&{title:p.project[0],url:p.project[1]};
 const graph=recent.slice(0,2).map(x=>'<li>'+L(x.url,x.title)+'<small>'+E(x.publisher)+' · '+date(x.date)+'</small></li>').join('');
 const brandSearch='https://news.google.com/search?q='+encodeURIComponent('"'+(p.aliases?.[0]||name)+'"')+'&hl=ru&gl=RU&ceid=RU%3Aru';
 return '<article class="peer-card" data-profile="'+E(id)+'"><h3>'+E(name)+'</h3><div class="peer-fin"><strong>'+E(revenue)+'</strong><span>'+E(growth)+'</span></div><small>'+E(period)+' · '+(ref?.startsWith('app/')?slideLink(3):L(ref,'Источник'))+'</small>'+
 '<dl><dt>Руководитель</dt><dd>'+(head?L(head[2],head[0])+' <small>'+E(head[1])+'</small>':'Директор сети публично не подтверждён.')+'</dd><dt>Ключевые продукты</dt><dd>'+E(p.products)+'</dd><dt>Проекты и запуски</dt><dd>'+(project?L(project.url,project.title):'В проверенных материалах отдельный запуск пока не найден.')+'</dd></dl>'+
 '<h4>Последние публикации</h4>'+(graph?'<ul>'+graph+'</ul>':p.coverage?'<p><small>Публикация об организации</small>'+L(p.coverage[1],p.coverage[0])+'</p>':'<p class="small">Подтверждённая публикация в подборке отсутствует.</p>')+'<small>'+L(brandSearch,'Поиск свежих публикаций в СМИ')+'</small></article>';
}
function quarterProfiles(){
 const rows=companies().filter(x=>!seg||x.segment.split(',').map(s=>s.trim()).includes(seg));
 return '<h2>Карточки компаний EdTech</h2><div class="peer-grid">'+rows.map(r=>dossier(String(r.id),r.name,r.rev==null?'Не раскрыто':N(r.rev,1)+' млн ₽',r.growth==null?'Темп не раскрыт':growthLabel(r.growth),rank().period.split('/').pop()+' · год к году',r.ref)).join('')+'</div>';
}
function segmentPlayers(i){
 const base=PRIVATE_EDUCATION.segments[i].players.map(([name,v,g],j)=>({id:annualProfileIds[i][j],name,revenueText:N(v,3)+' млрд ₽',growthValue:g,growthText:growthLabel(g),period:'2025 · год к году',ref:'app/reference/education-market.pdf#page=3'}));
 const extra=(window.EXTRA_SEGMENT_PLAYERS?.[i]||[]).map(x=>({id:x.id,name:x.name,revenueText:x.revenueText,growthValue:x.growthValue,growthText:x.growthValue==null?'Темп не раскрыт':growthLabel(x.growthValue),period:x.period,ref:x.ref}));
 return base.concat(extra);
}
function annualProfiles(){
 const rows=segmentPlayers(marketView.segment);
 return '<h2>Карточки компаний сегмента</h2><p class="small">Пять компаний из презентации и пять похожих конкурентов. Выручка показывается только при наличии подтверждённой оценки; закрытые значения не рассчитываются. Для части компаний использована открытая отчётность юрлица.</p><div class="peer-grid">'+rows.map(r=>dossier(r.id,r.name,r.revenueText,r.growthText,r.period,r.ref)).join('')+'</div>';
}
function businessProfiles(){
 return hero('Конкуренты','в бизнес-образовании','Российские бизнес-школы')+'<div class="peer-grid">'+['a20','a21','a22'].map(id=>{
  if(id==='a21')return dossier(id,COMPANY_FILES[id].name,'260,6 млн ₽','+22,5%','2025 · выручка юрлица к 2024 году',businessRefs.imFinance);
  return dossier(id,COMPANY_FILES[id].name,'Отдельная выручка школы не выделена','', 'Сопоставление программ',businessRefs.rating);
 }).join('')+'</div>';
}

/* Smart Ranking: market history, 20 competitor cards and API/MCP-backed section */
const smartRanking=()=>window.SMART_RANKING||null;
const smartGrowth=value=>value==null?'—':(value>0?'+':'')+N(value,1)+'%';
const smartLogo=c=>{
 const src=c.logo_local||c.logo_url;
 if(src)return '<img class="sr-logo" src="'+E(src)+'" alt="'+E(c.name)+'" decoding="async">';
 return '<span class="sr-initials">'+E((c.name||'?').split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase())+'</span>';
};
const smartRatingChange=c=>{
 if(c.last_place==null)return '<span class="sr-badge">новый</span>';
 if(c.last_place>c.place)return '<span class="sr-badge up">▲ '+(c.last_place-c.place)+'</span>';
 if(c.last_place<c.place)return '<span class="sr-badge down">▼ '+(c.place-c.last_place)+'</span>';
 return '<span class="sr-badge">=</span>';
};
function smartRankingKpis(){
 const d=smartRanking(),companies=d?.current?.companies||[],own=companies.find(c=>c.id===19)||companies[0];
 const index=d?.index?.hero||{},disclosed=companies.filter(c=>c.revenue_mln!=null);
 const total=disclosed.reduce((sum,c)=>sum+(c.revenue_mln||0),0)/1000;
 const growth=disclosed.filter(c=>c.growth_pct!=null).map(c=>c.growth_pct).sort((a,b)=>a-b);
 const median=growth.length?growth[Math.floor(growth.length/2)]:null;
 return '<div class="stats">'+
  card('Рынок EdTech · 2026',N(172,1)+' <small>млрд ₽</small>','прогноз · сценарий Smart Ranking',L(d?.index_url||'https://edtechs.ru/indeks/','Smart Ranking · индекс'))+
  card('Топ-100 · III кв. 2026',N(index.volume||43.472,2)+' <small>млрд ₽</small>','+'+N(index.yoy||11.6,1)+'% год к году',L(d?.index_url||'https://edtechs.ru/indeks/','Индекс рынка'))+
  card('Синергия · III кв. 2026',N((own?.revenue_mln||0)/1000,2)+' <small>млрд ₽</small>','1 место · '+smartGrowth(own?.growth_pct),L(own?.profile_url||'','Профиль Smart Ranking'),true)+
  '</div><div class="sr-summary"><span><b>'+companies.length+'</b> компаний в топ-20</span><span>Раскрыта выручка у <b>'+disclosed.length+'</b></span><span>Сумма раскрытой выручки <b>'+N(total,2)+' млрд ₽</b></span><span>Медианный рост <b>'+smartGrowth(median)+'</b></span><span>Период <b>'+E(d?.period||'')+'</b></span></div>';
}
function smartRankingChart(){
 const d=smartRanking(),market=d?.market_history||[],top=d?.top100_history||[];
 const years=market.map(x=>x.year),max=200,width=980,height=360,left=62,right=18,topPad=26,bottom=55;
 const plotW=width-left-right,plotH=height-topPad-bottom;
 const X=i=>left+(years.length<2?0:i*plotW/(years.length-1));
 const Y=v=>topPad+plotH-(v/max)*plotH;
 const lineByYear=new Map(top.map(x=>[x.year,x]));
 const grid=[0,50,100,150,200].map(v=>'<line x1="'+left+'" x2="'+(width-right)+'" y1="'+Y(v)+'" y2="'+Y(v)+'"/><text x="'+(left-10)+'" y="'+(Y(v)+4)+'" text-anchor="end">'+v+'</text>').join('');
 const bars=market.map((m,i)=>{
  const value=m.volume_mln/1000,barW=Math.min(42,plotW/years.length*.58),x=X(i)-barW/2,y=Y(value),h=Y(0)-y;
  const label=[2016,2019,2021,2025,2026].includes(m.year)?'<text class="sr-bar-label" x="'+X(i)+'" y="'+(y-7)+'" text-anchor="middle">'+N(value,0)+'</text>':'';
  return '<g class="sr-bar'+(m.forecast?' forecast':'')+'"><rect x="'+x+'" y="'+y+'" width="'+barW+'" height="'+h+'" rx="3"><title>'+E(m.year+' · '+N(value,1)+' млрд ₽ · '+(m.forecast?'прогноз':'факт')+' · '+m.basis)+'</title></rect>'+label+'</g>';
 }).join('');
 const points=top.map(t=>{
  const i=years.indexOf(t.year);if(i<0)return '';
  return '<g class="sr-top-point"><circle cx="'+X(i)+'" cy="'+Y(t.revenue_mln/1000)+'" r="4.5"><title>'+E('Топ-100 · '+t.year+' · '+N(t.revenue_mln/1000,1)+' млрд ₽'+(t.forecast?' · прогноз':''))+'</title></circle></g>';
 }).join('');
 const polyline=top.map(t=>{const i=years.indexOf(t.year);return i<0?'':X(i)+','+Y(t.revenue_mln/1000)}).filter(Boolean).join(' ');
 const lastTop=top[top.length-1],lastIndex=years.indexOf(lastTop?.year);
 const lastLabel=lastTop&&lastIndex>=0?'<text class="sr-line-label" x="'+(X(lastIndex)+8)+'" y="'+(Y(lastTop.revenue_mln/1000)-8)+'" text-anchor="end">'+N(lastTop.revenue_mln/1000,0)+'</text>':'';
 return '<section class="sr-chart-block"><div class="sr-chart-head"><div><span class="kicker">10 лет роста</span><h2>Рынок EdTech: от 20,7 до 186 млрд ₽</h2><p class="small">Столбцы — широкий рынок образовательных технологий (BusinesStat и ранние оценки). Линия — выручка топ-100 Smart Ranking. 2026 год — прогноз. KPI выше — сценарий Smart Ranking для сегмента EdTech (172 млрд ₽), а не широкая оценка рынка.</p></div><div class="sr-legend"><span class="market">Широкий рынок</span><span class="top100">Топ-100 Smart Ranking</span></div></div>'+
  '<div class="sr-chart"><svg viewBox="0 0 '+width+' '+height+'" role="img" aria-label="Рост рынка EdTech за 2016–2026 годы"><g class="sr-axis">'+grid+years.map((year,i)=>'<text x="'+X(i)+'" y="'+(height-20)+'" text-anchor="middle">'+year+'</text>').join('')+'</g>'+bars+'<polyline class="sr-top-line" points="'+polyline+'"/>'+points+lastLabel+'</svg></div>'+
  '<div class="sr-chart-foot"><span>Источники: EduMarket, «Ведомости», TAdviser, BusinesStat; Smart Ranking. Ряды используют разные методики и показаны раздельно.</span><span>'+L(d?.sources?.businesstat_market||'https://businesstat.ru/news/edtech/','BusinesStat')+' · '+L(d?.index_url||'https://edtechs.ru/indeks/','Smart Ranking')+' · <a href="app/smart-ranking-history.csv" download>CSV ↗</a></span></div>'+
  '<details><summary>Числа по годам и методика</summary>'+table(['Год','Рынок, млрд ₽','Характер','Топ-100, млрд ₽','Основание'],market.map(m=>{const t=lineByYear.get(m.year);return [E(m.year),N(m.volume_mln/1000,1),m.forecast?'прогноз':'факт',t?N(t.revenue_mln/1000,1):'—',E(m.basis)]}))+'<p class="small">Рынок: 2016–2019 — оценки разных исследователей, 2020–2025 — BusinesStat, 2026 — прогноз при сохранении темпа +12%. Топ-100: публикации Smart Ranking; 2026 — сценарий 172 млрд ₽, использованный в дашборде. Закрытые значения не оцениваются.</p></details></section>';
}
function smartRankingCards(){
 const d=smartRanking(),companies=d?.current?.companies||[];
 const cards=companies.map(c=>{
  const own=c.id===19,activity=(c.activity||'').replace(/\r?\n/g,' · ').slice(0,190);
  const revenue=c.revenue_mln==null?'<strong>Не раскрыто</strong><span class="sr-badge">закрытые данные</span>':'<strong>'+N(c.revenue_mln/1000,2)+' млрд ₽</strong><span class="sr-growth '+(c.growth_pct>=0?'up':'down')+'">'+smartGrowth(c.growth_pct)+'</span>';
  return '<article class="sr-card'+(own?' own':'')+'"><div class="sr-head"><span class="sr-rank">'+String(c.place).padStart(2,'0')+'</span>'+smartLogo(c)+'<div><h3>'+E(c.name)+'</h3><small>'+E(c.segment)+'</small></div>'+smartRatingChange(c)+'</div>'+
   '<div class="sr-fin">'+revenue+'</div><p class="sr-activity">'+E(activity||'Описание деятельности в рейтинге не заполнено.')+'</p>'+
   '<dl><dt>Аудитория</dt><dd>'+E(c.audience||'—')+'</dd><dt>Тип</dt><dd>'+E(c.company_type||'—')+'</dd><dt>Основание</dt><dd>'+E(c.foundation_year||'—')+'</dd><dt>Руководитель</dt><dd>'+E(c.ceo||'—')+'</dd><dt>Владельцы</dt><dd>'+E((c.owners||'—').slice(0,150))+'</dd></dl>'+
   '<div class="sr-links">'+L(c.profile_url,'Профиль Smart Ranking')+' · '+L('https://news.google.com/search?q='+encodeURIComponent('"'+c.name.split(' (')[0]+'"')+'&hl=ru&gl=RU&ceid=RU%3Aru','Свежие публикации')+'</div></article>';
 }).join('');
 return '<section class="sr-competitors"><div class="sr-section-head"><div><span class="kicker">Конкурентный срез</span><h2>20 карточек конкурентов EdTech</h2><p class="small">III квартал 2026 · выручка за квартал, не годовая. Закрытые значения Smart Ranking не оцениваются.</p></div><div class="sr-section-actions">'+L(d?.index_url||'https://edtechs.ru/indeks/','Индекс Smart Ranking')+' · <a href="app/smart-ranking-history.csv" download>CSV ↗</a></div></div><div class="sr-grid">'+cards+'</div></section>';
}
function smartRankingEdtech(){
 if(!smartRanking())return edtechOverview();
 const d=smartRanking();
 return hero('Сегмент','EdTech','Россия · Smart Ranking · '+E(d.period||''))+
  '<p class="sr-lead">20 крупнейших компаний рынка онлайн-образования, 10-летняя динамика и квартальные финансовые показатели. Данные Smart Ranking обновляются автоматически через API, MCP и Telegram-бота.</p>'+
  '<p>' + btn('Запросы рынка →','page','Запросы рынка') + '</p>' +
  smartRankingKpis()+smartRankingChart()+smartRankingCards();
}
