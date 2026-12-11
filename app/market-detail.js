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
 const width=940,height=390,left=76,right=28,top=38,bottom=82,plotW=width-left-right,plotH=height-top-bottom;
 const X=i=>left+(years.length<2?plotW/2:i*plotW/(years.length-1)),Y=y=>top+plotH-y/max*plotH;
 const axes=[0,.25,.5,.75,1].map(f=>'<line x1="'+left+'" x2="'+(width-right)+'" y1="'+Y(f*max)+'" y2="'+Y(f*max)+'"/><text x="'+(left-12)+'" y="'+(Y(f*max)+4)+'" text-anchor="end">'+N(f*max,percent?0:1)+(percent?'%':'')+'</text>').join('');
 const vertical=years.map((y,i)=>'<line class="plot-year-line" x1="'+X(i)+'" x2="'+X(i)+'" y1="'+top+'" y2="'+(top+plotH)+'"/>').join('');
 const traces=bands.map(([name,vals],i)=>'<g class="history-trace" stroke="'+seriesColors[i]+'"><polyline fill="none" stroke-width="4" points="'+vals.map((v,j)=>X(j)+','+Y(v)).join(' ')+'"/>'+vals.map((v,j)=>'<circle cx="'+X(j)+'" cy="'+Y(v)+'" r="6" fill="'+seriesColors[i]+'"><title>'+E(name)+' · '+years[j]+' · '+N(v,2)+(percent?'%':' млрд ₽')+'</title></circle><text class="plot-value" x="'+X(j)+'" y="'+(Y(v)-11)+'" text-anchor="middle">'+N(v,1)+(percent?'%':'')+'</text>').join('')+'</g>').join('');
 return '<div class="hist-plot"><svg viewBox="0 0 '+width+' '+height+'" role="img" aria-label="Динамика по годам, '+(percent?'доля в выбранной группе':'млрд рублей')+'"><g class="plot-axis">'+axes+vertical+years.map((y,i)=>'<text class="plot-year" x="'+X(i)+'" y="'+(height-43)+'" text-anchor="middle">'+E(y)+'</text>').join('')+'</g>'+traces+'</svg></div>'+
 '<div class="history-legend">'+bands.map(([n],i)=>'<span style="--key:'+seriesColors[i]+'">'+E(n)+'</span>').join('')+'</div>'+
 '<details><summary>Числа по годам · '+(percent?'%':'млрд ₽')+'</summary>'+table(['Сегмент',...years],bands.map(([n,v])=>[E(n),...v.map(x=>N(x,2)+(percent?'%':''))]))+'</details>';
}
function marketHistory(){
 const years=[2019,2020,2021,2022,2023,2024],privateView=historyState.scope==='Сегменты · 2024–2026';
 const series=privateView?PRIVATE_EDUCATION.segments.map(s=>{const a=s.years['2025'];return [s.name,[a.volume/(1+a.growth/100),a.volume,s.years['2026'].volume]]}):financeHistory;
 const refs=histRefs.map(([yr,url,pages])=>'Выпуск '+yr+' · '+pages.map((p,i)=>L(url+'#page='+p,['школы','СПО','вузы'][i])).join(' / ')).join('<br>');
 const controls=(opts,key)=>opts.map(v=>btn(v,'hist-'+key,v,historyState[key]===v?'on':'')).join('');
 return '<section id="market-history" class="market-history-redesign"><div class="history-title"><div><span class="kicker">Динамика рынка</span><h2>Как менялись объём и доли</h2></div><p>Сначала выберите набор данных, затем переключите показатель: денежный объём или долю каждой линии в сумме выбранных групп.</p></div><div class="history-controls"><div><small>1 · Что сравниваем</small><div class="switches">'+controls(['Организации · 2019–2024','Сегменты · 2024–2026'],'scope')+'</div></div><div><small>2 · В каких единицах</small><div class="switches">'+controls(['млрд ₽','Доля, %'],'unit')+'</div></div></div><div class="history-reading"><b>Как читать график</b><span>'+(
 privateView?'Каждая цветная линия — один из семи рынков образования. 2024 — расчётная база, 2025 — итог, 2026 — сценарий.':'Каждая цветная линия — отдельная группа частных образовательных организаций. Значения подписаны у точек; доля считается только внутри суммы трёх показанных групп.')+'</span></div><p class="small">'+
 (privateView?'Семь сегментов презентации. 2024 год восстановлен по годовому темпу 2025-го, 2025 — итог, 2026 — сценарий.':'Поступления от образовательной деятельности частных организаций России по трём группам, в текущих ценах. В показатель входят средства из всех источников финансирования.')+'</p>'+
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
 return '<h2>Карточки компаний EdTech</h2><div class="peer-grid">'+rows.map(r=>dossier(String(r.id),r.name,r.rev==null?'Не раскрыто':(r.estimate?'≈ ':'')+N(r.rev,1)+' млн ₽',r.growth==null?'Темп не раскрыт':growthLabel(r.growth),(r.live_period||rank().period.split('/').pop())+' · год к году'+(r.estimate?' · оценка Smart Ranking':''),r.ref)).join('')+'</div>';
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
 const index=d?.index?.hero||{},liveSummary=d?.live?.summary_all||d?.live?.summary||{},disclosed=companies.filter(c=>c.revenue_mln!=null),estimated=companies.filter(c=>c.estimate);
 const indexVolume=Number(index.volume??43.472),indexGrowth=Number(index.yoy??11.6);
 const liveTotal=liveSummary.total_revenue?liveSummary.total_revenue/1_000_000_000:null,liveGrowth=liveSummary.total_growth_pct??null;
 const top20Total=disclosed.reduce((sum,c)=>sum+(c.revenue_mln||0),0)/1000;
 const growth=disclosed.filter(c=>c.growth_pct!=null).map(c=>c.growth_pct).sort((a,b)=>a-b);
 const median=growth.length?growth[Math.floor(growth.length/2)]:null;
 return '<div class="stats">'+
  card('Рынок EdTech · 2026',N(172,1)+' <small>млрд ₽</small>','прогноз · сценарий Smart Ranking',L(d?.index_url||'https://edtechs.ru/indeks/','Smart Ranking · индекс'))+
  card('Топ-100 · III кв. 2026',N(indexVolume,2)+' <small>млрд ₽</small>','+'+N(indexGrowth,1)+'% год к году',L(d?.index_url||'https://edtechs.ru/indeks/','Индекс Smart Ranking'))+
  card('Синергия · III кв. 2026',N((own?.revenue_mln||0)/1000,2)+' <small>млрд ₽</small>','1 место · '+smartGrowth(own?.growth_pct),L(own?.profile_url||'','Профиль Smart Ranking'),true)+
  '</div><div class="sr-summary"><span><b>'+companies.length+'</b> компаний в топ-20</span><span>Выручка или оценка у <b>'+disclosed.length+'</b></span><span>Официальных оценок <b>'+estimated.length+'</b></span><span>Сумма топ-20 <b>'+N(top20Total,2)+' млрд ₽</b></span><span>Медианный рост <b>'+smartGrowth(median)+'</b></span><span>Период <b>'+E(d?.period||'')+'</b></span>'+(liveTotal!=null?'<span>Рейтинг EdTech: <b>'+N(liveSummary.companies_count||0,0)+'</b> компании · <b>'+N(liveTotal,2)+' млрд ₽</b>'+(liveGrowth!=null?' · '+smartGrowth(liveGrowth):'')+'</span>':'')+'</div>';
}
function smartRankingChart(){
 const d=smartRanking(),market=d?.market_history||[],top=d?.top100_history||[];
 const years=market.map(x=>x.year),max=200,width=980,height=380,left=62,right=18,topPad=26,bottom=78;
 const plotW=width-left-right,plotH=height-topPad-bottom;
 const X=i=>left+(years.length<2?0:i*plotW/(years.length-1));
 const Y=v=>topPad+plotH-(v/max)*plotH;
 const lineByYear=new Map(top.map(x=>[x.year,x]));
 const growthAt=i=>i>0&&market[i-1].volume_mln>0?(market[i].volume_mln/market[i-1].volume_mln-1)*100:null;
 const grid=[0,50,100,150,200].map(v=>'<line x1="'+left+'" x2="'+(width-right)+'" y1="'+Y(v)+'" y2="'+Y(v)+'"/><text x="'+(left-10)+'" y="'+(Y(v)+4)+'" text-anchor="end">'+v+'</text>').join('');
 const bars=market.map((m,i)=>{
  const value=m.volume_mln/1000,barW=Math.min(42,plotW/years.length*.58),x=X(i)-barW/2,y=Y(value),h=Y(0)-y,g=growthAt(i);
  const label=[2016,2019,2021,2025,2026].includes(m.year)?'<text class="sr-bar-label" x="'+X(i)+'" y="'+(y-7)+'" text-anchor="middle">'+N(value,0)+'</text>':'';
  const growth='<text class="sr-bar-growth'+(g!=null&&g<0?' down':'')+'" x="'+X(i)+'" y="'+(height-8)+'" text-anchor="middle">'+(g==null?'—':(g>0?'+':'')+N(g,1)+'%')+'</text>';
  return '<g class="sr-bar'+(m.forecast?' forecast':'')+'"><rect x="'+x+'" y="'+y+'" width="'+barW+'" height="'+h+'" rx="3"><title>'+E(m.year+' · '+N(value,1)+' млрд ₽ · '+(m.forecast?'прогноз':'факт')+(g==null?'':' · год к году '+N(g,1)+'%')+' · '+m.basis)+'</title></rect>'+label+'</g>'+growth;
 }).join('');
 const points=top.map(t=>{
  const i=years.indexOf(t.year);if(i<0)return '';
  return '<g class="sr-top-point"><circle cx="'+X(i)+'" cy="'+Y(t.revenue_mln/1000)+'" r="4.5"><title>'+E('Топ-100 · '+t.year+' · '+N(t.revenue_mln/1000,1)+' млрд ₽'+(t.forecast?' · прогноз':''))+'</title></circle></g>';
 }).join('');
 const polyline=top.map(t=>{const i=years.indexOf(t.year);return i<0?'':X(i)+','+Y(t.revenue_mln/1000)}).filter(Boolean).join(' ');
 const lastTop=top[top.length-1],lastIndex=years.indexOf(lastTop?.year);
 const lastLabel=lastTop&&lastIndex>=0?'<text class="sr-line-label" x="'+(X(lastIndex)+8)+'" y="'+(Y(lastTop.revenue_mln/1000)-8)+'" text-anchor="end">'+N(lastTop.revenue_mln/1000,0)+'</text>':'';
 return '<section class="sr-chart-block"><div class="sr-chart-head"><div><span class="kicker">10 лет роста</span><h2>Рынок EdTech: от 20,7 до 186 млрд ₽</h2><p class="small">Столбцы — широкий рынок образовательных технологий (BusinesStat и ранние оценки). Под каждым столбиком — годовой темп к предыдущему году. Линия — выручка топ-100 Smart Ranking. 2026 год — прогноз. KPI выше — сценарий Smart Ranking для сегмента EdTech (172 млрд ₽), а не широкая оценка рынка.</p></div><div class="sr-legend"><span class="market">Широкий рынок</span><span class="top100">Топ-100 Smart Ranking</span></div></div>'+
  '<div class="sr-chart"><svg viewBox="0 0 '+width+' '+height+'" role="img" aria-label="Рост рынка EdTech за 2016–2026 годы и годовой темп"><g class="sr-axis">'+grid+years.map((year,i)=>'<text x="'+X(i)+'" y="'+(height-40)+'" text-anchor="middle">'+year+'</text>').join('')+'</g>'+bars+'<polyline class="sr-top-line" points="'+polyline+'"/>'+points+lastLabel+'</svg></div>'+
  '<div class="sr-chart-foot"><span>Источники: EduMarket, «Ведомости», TAdviser, BusinesStat; Smart Ranking. Ряды используют разные методики и показаны раздельно. Годовой темп рассчитан по соседним столбцам.</span><span>'+L(d?.sources?.businesstat_market||'https://businesstat.ru/news/edtech/','BusinesStat')+' · '+L(d?.index_url||'https://edtechs.ru/indeks/','Smart Ranking')+' · <a href="app/smart-ranking-history.csv" download>CSV ↗</a></span></div>'+
  '<details><summary>Числа по годам и методика</summary>'+table(['Год','Рынок, млрд ₽','Год к году','Характер','Топ-100, млрд ₽','Основание'],market.map((m,i)=>{const t=lineByYear.get(m.year),g=growthAt(i);return [E(m.year),N(m.volume_mln/1000,1),g==null?'—':(g>0?'+':'')+N(g,1)+'%',m.forecast?'прогноз':'факт',t?N(t.revenue_mln/1000,1):'—',E(m.basis)]}))+'<p class="small">Рынок: 2016–2019 — оценки разных исследователей, 2020–2025 — BusinesStat, 2026 — прогноз при сохранении темпа +12%. Топ-100: публикации Smart Ranking; 2026 — сценарий 172 млрд ₽, использованный в дашборде. Суммы с пометкой «оценка» — официальные оценки Smart Ranking; закрытые значения не достраиваются.</p></details></section>';
}
function smartRankingCards(){
 const d=smartRanking(),companies=d?.current?.companies||[],period=E(d?.period||'3 кв. 2026');
 const cards=companies.map(c=>{
  const own=c.id===19,activity=(c.activity||'').replace(/\r?\n/g,' · ').slice(0,190);
  const estimate=c.estimate?'<span class="sr-badge">оценка Smart Ranking</span>':'';
  const revenue=c.revenue_mln==null?'<strong>Не раскрыто</strong><span class="sr-badge">закрытые данные</span>':'<strong>'+(c.estimate?'≈ ':'')+N(c.revenue_mln/1000,2)+' млрд ₽</strong><span class="sr-growth '+(c.growth_pct>=0?'up':'down')+'">'+smartGrowth(c.growth_pct)+'</span>'+estimate;
  return '<article class="sr-card'+(own?' own':'')+'"><div class="sr-head"><span class="sr-rank">'+String(c.place).padStart(2,'0')+'</span>'+smartLogo(c)+'<div><h3>'+E(c.name)+'</h3><small>'+E(c.segment)+'</small></div>'+smartRatingChange(c)+'</div>'+
   '<div class="sr-fin">'+revenue+'</div><p class="sr-activity">'+E(activity||'Описание деятельности в рейтинге не заполнено.')+'</p>'+
   '<dl><dt>Аудитория</dt><dd>'+E(c.audience||'—')+'</dd><dt>Тип</dt><dd>'+E(c.company_type||'—')+'</dd><dt>Основание</dt><dd>'+E(c.foundation_year||'—')+'</dd><dt>Руководитель</dt><dd>'+E(c.ceo||'—')+'</dd><dt>Владельцы</dt><dd>'+E((c.owners||'—').slice(0,150))+'</dd></dl>'+
   '<div class="sr-links">'+L(c.profile_url,'Профиль Smart Ranking')+' · '+L('https://smartranking.ru/ru/data/api/','Smart Ranking Data API')+' · '+L('https://news.google.com/search?q='+encodeURIComponent('"'+c.name.split(' (')[0]+'"')+'&hl=ru&gl=RU&ceid=RU%3Aru','Свежие публикации')+'</div></article>';
 }).join('');
 return '<section class="sr-competitors"><div class="sr-section-head"><div><span class="kicker">Конкурентный срез</span><h2>20 карточек конкурентов EdTech</h2><p class="small">'+period+' · выручка за квартал, не годовая. «Оценка Smart Ranking» — официальная оценка подписки (is_estimate), ручные допущения не используются.</p></div><div class="sr-section-actions">'+L(d?.live?.source||'https://smartranking.ru/ru/data/api/','Smart Ranking Data API')+' · '+L(d?.index_url||'https://edtechs.ru/indeks/','Индекс Smart Ranking')+' · <a href="app/smart-ranking-history.csv" download>CSV ↗</a></div></div><div class="sr-grid">'+cards+'</div></section>';
}
function top100Structure(t){
 const rows=(t||[]).slice(1).filter(r=>r?.[0]&&!String(r[0]).startsWith('в т.ч.')).map(r=>({name:String(r[0]),value:numberCell(r[1]),share:numberCell(r[2]),growth:String(r[3]||'')})).filter(r=>r.value!=null&&r.value>0);
 if(!rows.length)return '';
 const colors=['#ff7786','#78bdf1','#80d2b7','#d2a4ff','#f4bd6f','#9ca9ff','#777781'];
 const reportTotal=rows.reduce((s,r)=>s+r.value,0);
 const indexTotal=Number(smartRanking()?.index?.hero?.volume||0)*1000;
 if(indexTotal>reportTotal+1)rows.push({name:'Прочее / не разнесено',value:indexTotal-reportTotal,share:(indexTotal-reportTotal)/indexTotal*100,growth:'расчёт',residual:true});
 const total=rows.reduce((s,r)=>s+r.value,0);
 const bar=rows.map((r,i)=>'<i style="width:'+r.share+'%;background:'+colors[i%colors.length]+'" title="'+E(r.name+' · '+N(r.value,0)+' млн ₽ · '+N(r.share,1)+'% · '+r.growth)+'"><span>'+N(r.share,1)+'%</span></i>').join('');
 const legend=rows.map((r,i)=>'<span style="--key:'+colors[i%colors.length]+'"><b>'+E(r.name)+'</b> '+N(r.value,0)+' млн ₽ · '+E(r.growth)+'</span>').join('');
 return '<div class="structure-chart"><div class="structure-head"><span>III кв. 2026 · '+N(total,0)+' млн ₽</span><span>доля топ-100</span></div><div class="structure-bar" role="img" aria-label="Структура выручки топ-100 EdTech по сегментам">'+bar+'</div><div class="structure-legend">'+legend+'</div><p class="small">«Прочее / не разнесено» — расчётная разница между итогом топ-100 и суммой строк отчёта; не является оценкой отдельного сегмента. В таблице ниже сохранены подстроки «в т.ч.» для детального разбора.</p></div>';
}
let edtechSegmentFocus=-1;
function edtechSegmentHistory(){
 const s=(typeof PRIVATE_EDUCATION!=='undefined'?PRIVATE_EDUCATION.segments:[]).find(x=>x.name==='EdTech');
 if(!s?.years?.['2025']?.parts||!s?.years?.['2026']?.parts)return '';
 const base=s.years['2025'],next=s.years['2026'],names=base.parts.map(p=>p[0]);
 const y24=base.parts.map(([,v,g])=>g==null||g<=-100?null:v/(1+g/100));
 const growth23=(123/94-1)*100,growth24=11.2,total24=y24.reduce((a,b)=>a+(b||0),0),total23=total24/(1+growth24/100);
 const y23=y24.map(v=>v==null?null:v*total23/total24);
 const years=[
  {label:'2023¹',values:y23,forecast:false,growth:growth23,approx:true},
  {label:'2024¹',values:y24,forecast:false,growth:growth24},
  {label:'2025',values:base.parts.map(p=>p[1]),forecast:false,growth:base.growth},
  {label:'2026²',values:next.parts.map(p=>p[1]),forecast:true,growth:next.growth}
 ];
 const colors=['#ff6577','#56b7ff','#45d1a7','#b98cff','#ffbd59','#7b8cff'];
 const focus=Number.isInteger(edtechSegmentFocus)&&edtechSegmentFocus>=0&&edtechSegmentFocus<names.length?edtechSegmentFocus:-1;
 const shown=focus>=0?[focus]:names.map((_,i)=>i),shownTotals=years.map(y=>shown.reduce((sum,j)=>sum+(y.values[j]||0),0));
 const rawMax=Math.max(...shownTotals),gridStep=focus<0?50:rawMax>60?20:rawMax>30?10:5,max=Math.max(gridStep,Math.ceil(rawMax/gridStep)*gridStep);
 const width=1040,height=500,left=68,right=30,topPad=50,bottom=118,plotW=width-left-right,plotH=height-topPad-bottom;
 const X=i=>left+(i+.5)*plotW/years.length,Y=v=>topPad+plotH-(v/max)*plotH,barW=Math.min(144,plotW/years.length*.58);
 const grid=[0,.25,.5,.75,1].map(f=>{const v=max*f;return '<line x1="'+left+'" x2="'+(width-right)+'" y1="'+Y(v)+'" y2="'+Y(v)+'"/><text x="'+(left-12)+'" y="'+(Y(v)+4)+'" text-anchor="end">'+N(v,1)+'</text>';}).join('');
 const defs='<defs><filter id="segmentGlow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#000" flood-opacity=".35"/></filter></defs>';
 const bars=years.map((year,i)=>{
  let acc=0;const marketTotal=year.values.reduce((a,b)=>a+(b||0),0),shownTotal=shownTotals[i];
  const stacks=shown.map(j=>{const name=names[j],v=year.values[j]||0;if(!v)return '';const y=Y(acc+v),h=Y(acc)-Y(acc+v);acc+=v;return '<rect class="segment-stack" data-act="segment-history" data-val="'+j+'" x="'+(X(i)-barW/2)+'" y="'+y+'" width="'+barW+'" height="'+h+'" rx="3" fill="'+colors[j%colors.length]+'"><title>'+E(name+' · '+year.label+' · '+N(v,1)+' млрд ₽ · '+N(v/marketTotal*100,1)+'%. Нажмите, чтобы сравнить только этот сегмент.')+'</title></rect>';}).join('');
  const selectedGrowth=focus<0?year.growth:i===0?growth23:i===1?growth24:i===2?base.parts[focus][2]:next.parts[focus][2],growthClass=selectedGrowth<0?' down':'',growthPrefix=i===0?'≈':'';
  const growthLabel='рост: '+growthPrefix+(selectedGrowth>0?'+':'')+N(selectedGrowth,1)+'%';
  return '<g class="segment-bar'+(year.forecast?' forecast':'')+'" filter="url(#segmentGlow)">'+stacks+'</g><g class="segment-labels"><text class="segment-total" x="'+X(i)+'" y="'+(Y(shownTotal)-13)+'" text-anchor="middle">'+N(shownTotal,1)+' млрд ₽</text><rect class="segment-year-pill" x="'+(X(i)-54)+'" y="'+(height-91)+'" width="108" height="29" rx="14"/><text class="segment-year" x="'+X(i)+'" y="'+(height-71)+'" text-anchor="middle">'+year.label+'</text><text class="segment-growth'+growthClass+'" x="'+X(i)+'" y="'+(height-38)+'" text-anchor="middle">'+E(growthLabel)+'</text></g>';
 }).join('');
 const legend='<button type="button" class="segment-legend-reset'+(focus<0?' is-selected':'')+'" data-act="segment-history" data-val="-1">Все сегменты</button>'+names.map((name,j)=>'<button type="button" class="segment-legend-item'+(focus===j?' is-selected':'')+'" data-act="segment-history" data-val="'+j+'" style="--key:'+colors[j%colors.length]+'">'+E(name)+'</button>').join('');
 const rows=names.map((name,j)=>[E(name),...years.map(y=>y.values[j]==null?'—':N(y.values[j],1)),N(y24[j]/total24*100,1)+'%']);
 const note=focus>=0?'<b>Выбран сегмент:</b> '+E(names[focus])+'. Столбцы перестроены от общей оси, подписи роста относятся к выбранному сегменту. Нажмите «Все сегменты», чтобы вернуть структуру рынка.':'<b>Как читать:</b> нажмите на цветную часть столбца или название сегмента, чтобы оставить только её и сравнить значения по годам.';
 return '<section class="edtech-segment-history"><div class="sr-chart-head"><div><span class="kicker">Структура и годы</span><h2>Выручка EdTech по сегментам · 2023–2026</h2><p class="small">Цветные части показывают состав рынка, подпись над столбцом — общий объём, подпись под годом — рост к предыдущему году. 2023 и 2024 — расчётный ретроспективный ряд; 2026 — сценарий.</p></div><div class="sr-legend segment-filter" aria-label="Выбор сегмента">'+legend+'</div></div><div class="segment-chart-note">'+note+'</div><div class="sr-chart segment-history-chart'+(focus>=0?' is-focused':'')+'"><svg viewBox="0 0 '+width+' '+height+'" role="img" aria-label="Выручка EdTech по сегментам за 2023–2026 годы">'+defs+'<g class="sr-axis">'+grid+'</g>'+bars+'</svg></div><details><summary>Числа по сегментам и методика расчёта</summary>'+table(['Сегмент','2023¹, млрд ₽','2024¹, млрд ₽','2025, млрд ₽','2026², млрд ₽','Доля 2024'],rows)+'<p class="small">¹ Расчётный ряд: 2024 восстановлен по темпам подсегментов 2025 года, 2023 — из общего темпа рынка 2024 (+11,2%) с сохранением структуры 2024. Рост 2023 ≈+30,9% — ориентир по оценке BusinesStat: 123 млрд ₽ в 2023 году против 94 млрд ₽ в 2022-м; для отдельных цветных сегментов он показан приблизительно. Это не официальная детализация Strategy Partners. ² Прогноз Strategy Partners / сценарий Smart Ranking.</p></details><div class="sr-chart-foot"><span>Источники: Strategy Partners; Smart Ranking; BusinesStat. Расчётные значения явно помечены.</span><span>'+L('app/reference/education-market.pdf#page=3','Презентация · сегменты EdTech')+' · '+L('https://edtechs.ru/indeks/','Индекс EdTech')+' · '+L('https://businesstat.ru/news/edtech/','Оценка BusinesStat')+'</span></div></section>';
}
function marketDriversBarriers(){
 const refs={
  market:['https://smartranking.ru/ru/analytics/edtechs/edtech-rynok-vyros-v-2025-godu-na-12/','Smart Ranking · итоги EdTech 2025'],
  child:['https://edtechs.ru/analitika-i-intervyu/detskij-segment-edtech-zamedlilsya/','Smart Ranking · детский EdTech'],
  home:['https://edtechs.ru/analitika-i-intervyu/domashnee-obuchenie-vpervye-stalo-samym-bystrorastushchim-segmentom-na-edtech-rynke/','Smart Ranking · домашнее обучение'],
  api:['https://smartranking.ru/ru/data/api/','Smart Ranking Data'],
  index:['https://edtechs.ru/indeks/','Индекс EdTech'],
  ai:['https://www.holoniq.com/notes/ai-in-education-this-quarter---q32026','HolonIQ · ИИ в образовании'], 
  law:['https://obrnadzor.gov.ru/gosudarstvennye-uslugi/licenzirovanie-obrazovatelnoj-deyatelnosti/','Рособрнадзор · лицензирование'],
  data:['https://rkn.gov.ru/personal-data/','Роскомнадзор · персональные данные'],
  report:['app/reference/education-market.pdf#page=3','Strategy Partners · структура рынка']
 };
 const drivers=[
  {title:'Онлайн-проникновение и цифровые привычки',lead:'Онлайн стал привычным каналом обучения, а не временной заменой офлайн.',detail:'Гибридные занятия, мобильный доступ и короткие модули снижают географические ограничения и позволяют быстрее проверять новые программы. Для бизнеса это даёт повторные продажи существующей базе, расширение регионального охвата и возможность собирать продукты из модулей. Главный риск — воспринимать сам формат как преимущество: пользователю важны удобство, поддержка и измеримый результат.',actions:['Доля повторных продаж и мобильных пользователей','Конверсия регионов вне Москвы и Санкт-Петербурга','Стоимость запуска одного нового модуля'],links:[refs.market,refs.report]},
  {title:'Дефицит кадров и переобучение',lead:'Работодателям нужны быстрые программы под конкретные роли и производственные задачи.',detail:'Спрос поддерживают нехватка специалистов, изменение профессий и внедрение ИИ. Наиболее устойчивы программы, где работодатель участвует в проектировании, предоставляет кейсы и подтверждает применимость навыков. Для Синергии это возможность развивать корпоративные академии, модульное ДПО и связки «обучение — оценка — трудоустройство».',actions:['Доля B2B-контрактов с повторным заказом','Время от заявки работодателя до запуска потока','Доля выпускников, применивших навык на работе'],links:[refs.market,refs.index]},
  {title:'Государственная повестка и инфраструктура',lead:'Цифровые компетенции и образовательная инфраструктура поддерживают спрос, но требуют соответствия правилам.',detail:'Национальные проекты, цифровизация школ, требования к квалификации и грантовые механизмы создают новые сценарии закупок и партнёрств. Эффект неодинаков по сегментам: школьные продукты сильнее зависят от интеграций и безопасности, ДПО — от документов и требований заказчика. Возможность состоит в продуктах, которые заранее учитывают лицензирование, отчётность и защиту данных.',actions:['Число программ, готовых к B2G/B2B-закупке','Срок юридической и ИБ-проверки','Доля продуктов с подтверждаемым документом'],links:[refs.law,refs.data]},
  {title:'Детское образование и подготовка к экзаменам',lead:'Семьи платят за понятную цель: экзамен, поступление, олимпиаду или закрытие пробела.',detail:'Детское образование остаётся крупнейшим подсегментом EdTech, но темпы внутри него различаются. Лучше удерживаются продукты с диагностикой уровня, регулярной обратной связью родителю и видимым прогрессом ученика. Рост не следует считать автоматическим: сезонность, высокая конкуренция и перегрузка семей требуют точной продуктовой упаковки.',actions:['Прогресс ученика между диагностическими срезами','Удержание семьи после первого учебного периода','Стоимость привлечения по экзамену и возрасту'],links:[refs.child,refs.home]},
  {title:'ИИ и автоматизация обучения',lead:'ИИ ускоряет производство контента и обратную связь, но ценность появляется только внутри учебного процесса.',detail:'Практические сценарии — проверка заданий, адаптивные подсказки, поиск по материалам курса и помощь преподавателю. Экономический эффект возникает, если снижается время ответа или растёт доходимость без ухудшения качества. Нужны контроль источников, право преподавателя исправить ответ и отдельные правила для персональных данных.',actions:['Время ответа студенту до и после внедрения','Доля исправленных преподавателем ответов ИИ','Изменение доходимости и NPS'],links:[refs.ai,refs.data]}
 ];
 const barriers=[
  {title:'Высокая стоимость привлечения',lead:'Рост рекламных ставок делает модель зависимой от бренда, рекомендаций и повторных продаж.',detail:'Если продукт окупается только при постоянном притоке платного трафика, любое ухудшение конверсии быстро снижает маржу. Крупные игроки компенсируют это узнаваемостью, кросс-продажами и собственной аудиторией. Для управления барьером важно считать CAC по каналу и продукту вместе с возвратами, рассрочками и стоимостью сопровождения.',actions:['CAC и срок окупаемости по каждому каналу','Доля органики, рекомендаций и повторных продаж','Маржинальность после возвратов и рассрочек'],links:[refs.market,refs.api]},
  {title:'Регуляторные и лицензионные ограничения',lead:'Лицензирование, реклама и документы об образовании могут изменить сроки и экономику запуска.',detail:'Риск особенно высок, когда маркетинговые обещания, формат программы и выдаваемый документ не согласованы между собой. Дополнительные требования возникают при работе с детьми и государственными заказчиками. Проверку лицензии, договора, рекламы, оферты и обработки данных нужно включать в продуктовый процесс до начала продаж.',actions:['Число замечаний до запуска продаж','Срок согласования программы и рекламы','Доля продуктов с назначенным владельцем compliance'],links:[refs.law,refs.data]},
  {title:'Давление на маржинальность',lead:'Скидки, рассрочки, преподаватели и поддержка могут расти быстрее выручки.',detail:'Рост рынка не гарантирует рост прибыли. Удлинение рассрочек повышает кассовый разрыв, а масштабирование сопровождения увеличивает переменные расходы. Следует разделять продукты по валовой марже, нагрузке на преподавателя и стоимости завершившего обучение студента, а не оценивать их только по выручке.',actions:['Валовая маржа по продукту и когорте','Стоимость одного завершившего обучение','Доля просрочек и возвратов по рассрочке'],links:[refs.market,refs.report]},
  {title:'Закрытость и несопоставимость данных',lead:'Разные периоды, методики и оценки затрудняют прямое сравнение компаний и сегментов.',detail:'Квартальная выручка, годовые итоги, данные юрлиц и оценки рынка нельзя складывать без проверки границ. Часть компаний не раскрывает показатели; Smart Ranking помечает отдельные значения как оценочные. В дашборде важно сохранять период, источник и статус оценки, а решения принимать по диапазону, а не по ложной точности.',actions:['Доля показателей с периодом и первоисточником','Число ручных оценок без подтверждения','Разрыв между квартальным и годовым рядом'],links:[refs.api,refs.index]},
  {title:'Удержание и доказательство результата',lead:'Без видимого результата растут отток, возвраты и стоимость следующей продажи.',detail:'Продажа курса — только начало экономики когорты. На удержание влияют стартовая диагностика, темп программы, качество обратной связи, работа наставника и связь задания с целью студента. Для карьерных программ важны прозрачная методика трудоустройства и разделение результатов обучения от внешних факторов рынка труда.',actions:['Доходимость и активность по неделям','Возвраты и причины ухода по когорте','Измеримый учебный или карьерный результат'],links:[refs.market,refs.child]}
 ];
 const card=(x,i,kind)=>'<details class="force-card '+kind+'"><summary><span class="force-num">0'+(i+1)+'</span><span class="force-heading"><b>'+E(x.title)+'</b><small>'+E(x.lead)+'</small></span><span class="force-open">Подробнее</span></summary><div class="force-body"><p>'+E(x.detail)+'</p><h4>Что отслеживать</h4><ul>'+x.actions.map(v=>'<li>'+E(v)+'</li>').join('')+'</ul><h4>Похожие публикации и источники</h4><div class="force-links">'+x.links.map(v=>L(v[0],v[1])).join(' · ')+'</div></div></details>';
 return '<section class="market-forces"><div class="sr-chart-head"><div><span class="kicker">Рынок · интерпретация</span><h2>Драйверы и барьеры рынка</h2><p class="small">Нажмите на карточку, чтобы раскрыть подробное объяснение, показатели для мониторинга и похожие публикации. Количественные выводы сверяйте по указанным источникам.</p></div></div><h3 class="force-title">Драйверы рынка</h3><div class="force-grid">'+drivers.map((x,i)=>card(x,i,'driver')).join('')+'</div><h3 class="force-title">Барьеры рынка</h3><div class="force-grid">'+barriers.map((x,i)=>card(x,i,'barrier')).join('')+'</div><p class="small">Основания: Smart Ranking Data, Strategy Partners, регуляторные источники и публикации дашборда. Карточки — аналитическая интерпретация, а не финансовый прогноз.</p></section>';
}
function smartRankingEdtech(){
 if(!smartRanking())return edtechOverview();
 const d=smartRanking();
 return hero('Сегмент','EdTech','Россия · Smart Ranking · '+E(d.period||''))+
  '<p class="sr-lead">20 крупнейших компаний рынка онлайн-образования, 10-летняя динамика и квартальные финансовые показатели. Данные Smart Ranking обновляются автоматически через API, MCP и Telegram-бота.</p>'+
  '<p>' + btn('Запросы рынка →','page','Запросы рынка') + '</p>' +
  smartRankingKpis()+smartRankingChart()+smartRankingCards();
}
