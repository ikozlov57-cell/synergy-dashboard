'use strict';
let D=window.MARKET;
const main=document.querySelector('main'),nav=document.querySelector('nav');
const brandPlain=x=>String(x??'').replace(/[«“"]Синерги([яиюеё])[»”"]/g,'Синерги$1');
const E=x=>brandPlain(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L=(u,n)=>/^https?:\/\//i.test(u||'')?'<a target="_blank" rel="noopener noreferrer" title="'+E(n)+'" href="'+E(u)+'">'+E(n)+' ↗</a>':'';
const N=(v,d=1)=>v==null||v===''?'—':Number(v).toLocaleString('ru-RU',{maximumFractionDigits:d});
const date=v=>v?new Date(v.length===10?v+'T12:00:00':v).toLocaleDateString('ru-RU'):'-';
const dateTime=v=>{if(!v)return '—';const dateOnly=String(v).length===10;const d=new Date(dateOnly?v+'T12:00:00':v);if(Number.isNaN(+d))return date(v);return d.toLocaleDateString('ru-RU')+(dateOnly?'':', '+d.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'}))};
const isoToday=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const isNewHypothesis=h=>{const today=isoToday();if(h.new_until)return h.new_until>=today;if(h.new===true)return true;if(h.formed){const formed=new Date(h.formed+'T12:00:00'),cutoff=new Date();cutoff.setDate(cutoff.getDate()-7);return formed>=cutoff}return false};
const newBadge=h=>isNewHypothesis(h)?' <span class="new-badge" title="Добавлена за последние 7 дней">NEW</span>':'';
const row=(a,b)=>'<div class="row"><span>'+a+'</span><b>'+b+'</b></div>';
const field=(a,b)=>'<div class="field"><b>'+a+'</b>'+b+'</div>';
const table=(heads,rows)=>'<div class="tablebox"><table><thead><tr>'+heads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const panel=(t,body)=>'<article><h2 class="paneltitle">'+t+'</h2>'+body+'</article>';
const card=(t,v,n,link,hot=false)=>'<article class="stat '+(hot?'hot':'')+'"><b>'+t+'</b><strong>'+v+'</strong><small>'+n+'</small>'+link+'</article>';
const F=n=>'F-'+String(n).padStart(2,'0');
const opt=(x,v)=>'<option value="'+E(x)+'" '+(String(x)===String(v)?'selected':'')+'>'+E(x)+'</option>';
const btn=(text,action,val,cls='')=>'<button class="'+cls+'" data-act="'+action+'" data-val="'+E(val)+'">'+E(text)+'</button>';
const U=()=>D.urls;
const official='https://xn--90aivcdt6dxbc.xn--p1ai/articles/news/vstupili-v-silu-novye-pravila-postupleniya-v-vuzy-dlya-pobediteley-olimpiad/';
let page='Обзор',focus='',q='',priority='',seg='',srcGroup='',onlyBad=false,feedQ='',topN=40;
const sections=['Обзор','Россия · позиционирование','Мир · позиционирование','EdTech','Доли EdTech','Запросы рынка','Банк гипотез','Конкуренты','Регулирование','Международные проекты','Фокусы','Запуск продуктов','Школа и экзамены','Прямое продвижение','Повторные продажи','Приём и удержание','Факультеты','Технологии и навыки','Мониторинг','Источники'];
{const requestedTab=new URLSearchParams(location.search).get('tab');if(requestedTab==='queries')page='Запросы рынка';else if(requestedTab&&sections.includes(requestedTab))page=requestedTab;}
let saved={};try{saved=JSON.parse(localStorage.getItem('synergy-management-v1')||'{}')}catch{}
function persist(){try{localStorage.setItem('synergy-management-v1',JSON.stringify(saved))}catch{alert('Браузер не разрешил сохранить изменения.')}}
const get=(k,f='')=>saved[k]??f;
function input(k,label,type='text'){return '<label>'+E(label)+'<input type="'+type+'" '+(type==='number'?'step="any" ':'')+'data-store="'+E(k)+'" value="'+E(get(k))+'" placeholder="Нет данных"></label>'}
function choose(k,label,values){return '<label>'+label+'<select data-store="'+E(k)+'">'+values.map(x=>opt(x,get(k,values[0]))).join('')+'</select></label>'}
const source=k=>D.sources.find(x=>x.kind===k)||{};
function sourceStatus(url){
 const record=D.sources.find(s=>s.url===url);
 if(!record)return '';
 const label=record.ok?'Источник доступен · '+date(record.success):
   'Автоматическая проверка не удалась · '+dateTime(record.checked)+(record.success?' · последнее успешное обновление '+dateTime(record.success):'');
 return '<small class="source-status">'+E(label)+'</small>';
}
const rank=()=>source('rank').data||{rows:[],period:''};
function report(){const p=rank().period.split('/').pop()||'';const m=p.match(/(\d) кв\. (\d{4})/);const token=m?['','I','II','III','IV'][+m[1]]+' кв. '+m[2]:'?';return Object.values(D.reports||{}).find(r=>r.tables.some(t=>t[0]?.includes(token+', млн руб.')))}
function numberCell(v){return Number(String(v).replace(/[\s\u00a0]/g,'').replace(',','.').replace('%',''))}
function companies(){const rr=rank(), rep=report(), t=rep?.tables.find(t=>t[0]?.[0]==='Место')||[], live=window.SMART_RANKING?.current?.companies||[],liveById=new Map(live.map(c=>[String(c.id),c]));return rr.rows.map(r=>{
 const hit=t.slice(1).find(x=>Number(x[0])===r.place && r.name.toLowerCase().includes(x[1].replace(/\*+/g,'').split(' ')[0].toLowerCase())),l=liveById.get(String(r.id));
 const extra=D.supplement?.[rr.period.split('/').pop()+'|'+r.id]||{}, rev=l?.revenue_mln??(hit?numberCell(hit[2]):r.revenue)??extra.revenue_mln, growth=l?.growth_pct??(hit?numberCell(hit[3]):r.growth)??extra.growth_pct,base=rr.history?.values?.[r.id]??extra.revenue_five_years_ago_mln;
 return {...r,extra,rev,growth,base,cagr:base>0&&rev>0?(Math.pow(rev/base,.2)-1)*100:null,ref:l?.revenue_source||(hit?rep.url:r.profile),estimate:!!l?.estimate,live_period:l?.revenue_period||window.SMART_RANKING?.current?.period||'',live_source:l?.revenue_source||''};
})}
const ideaBy=id=>D.ideas.find(x=>x.id===id);
const goIdea=n=>btn('Открыть H-'+String(n).padStart(3,'0'),'idea',n);
const lawNote='Для перечневых олимпиад с 2026/27 учебного года изменились льготы победителей и призёров. Проверьте памятки для поступающих.';
function hero(first,last,small){return '<div class="kicker">'+small+'</div><h1>'+first+' <em>'+last+'</em></h1>'}
function edtechOverview(){
 if(window.SMART_RANKING&&typeof smartRankingEdtech==='function')return smartRankingEdtech();
 const idx=source('index').data||{},rows=companies(),us=rows.find(x=>x.id===19),period=rank().period.split('/').pop(),comp=idx.period===period&&us?.growth!=null&&idx.growth!=null,delta=comp?Number(us.growth)-idx.growth:null;
 let h=hero('Сегмент','EdTech','Россия · квартальная выручка крупнейших компаний');
 h+='<div class="stats">'+card('Выручка топ-100 EdTech',N(idx.volume,2)+' <small>млрд ₽</small>',E(idx.period||'Период недоступен'),L('https://edtechs.ru/indeks/','Индекс рынка'))+card('Синергия в рейтинге EdTech',N(us?.rev,0)+' <small>млн ₽</small>',E(period)+' · место в рейтинге '+(us?.place||'—'),L(us?.ref,'Источник'),true)+card('Разница в темпах роста',N(delta)+' <small>процентного пункта</small>',comp?'Синергия '+N(us.growth)+'% · первая сотня '+N(idx.growth)+'%':'Нужны данные за один период',L('https://edtechs.ru/indeks/','Рынок')+' · '+L(us?.ref,'Компания'))+'</div>';
 h+='<h2>Позиция корпорации</h2><div class="split">'+panel('Лидеры по выручке','<small>'+E(period)+' · млн ₽</small><div class="bars">'+rows.slice(0,5).map(r=>'<div>'+row(E(r.name.split(' (')[0]),N(r.rev))+'<div class="bar"><i style="width:'+(r.rev?Math.min(100,r.rev/Math.max(1,...rows.map(x=>x.rev||0))*100):0)+'%"></i></div></div>').join('')+'</div><p>'+btn('Топ-30 EdTech →','competition-mode','EdTech')+'</p>')+panel('Вопросы к решению','<div class="note">'+(comp?'Темп роста корпорации '+(delta<0?'ниже':'не ниже')+' совокупного темпа первой сотни. Сопоставьте продажи по направлениям с динамикой соответствующего сегмента.':'Для сравнения нужны показатели за один период.')+'</div>'+row('Проверить удержание студентов',goIdea(14))+row('Проверить повторные продажи',goIdea(55))+row('Уточнить правила приёма',btn('Подробнее','page','Регулирование')) )+'</div>';
 h+='<p>'+btn('Запросы рынка →','page','Запросы рынка')+'</p>';
 return h;
}
function weeklyDecisions(){
 const cutoff=new Date(D.checked);cutoff.setUTCDate(cutoff.getUTCDate()-6);
 const signals=D.feed.filter(x=>x.date>=cutoff.toISOString().slice(0,10)&&x.date<=D.checked.slice(0,10)).filter(x=>/поступ|удерж|инвест|учеб|учени|компан|регуля|обучен|экзамен|интеллект/i.test(x.title)).slice(0,5);
 const h='<h2>Пять сигналов за неделю</h2>'+feedList(signals,true);
 const priorityWeight=p=>p==='Высокий'?2:p==='Средний'?1:0;
 const ideaDate=i=>i.formed||i.revised||i.signals[0]?.date||'';
 const actions=D.ideas.slice().sort((a,b)=>
   (isNewHypothesis(b)?1:0)-(isNewHypothesis(a)?1:0)||
   ideaDate(b).localeCompare(ideaDate(a))||
   priorityWeight(b.priority)-priorityWeight(a.priority)
 ).slice(0,15);
 const fresh=D.ideas.filter(isNewHypothesis).length;
 return h+'<h2>Действия для рассмотрения</h2>'+
   '<p class="small">Сначала показаны новые гипотезы со значком NEW. В банке гипотез доступен фильтр по дате и режим «Только новые».</p>'+
   '<p>'+btn('Только новые · '+fresh,'registry-date','new')+' '+btn('Открыть банк гипотез','page','Банк гипотез')+'</p>'+
   actions.map(ideaCard).join('')
}
function feedList(items,decisions=false){return items.map(x=>'<article style="margin:7px 0"><small>'+date(x.date)+' · '+E(x.source)+'</small><p>'+L(x.url,ruTitle(x))+'</p>'+(decisions?'<div class="fields">'+input('s'+x.url+'owner','Ответственный')+input('s'+x.url+'due','Срок решения','date')+input('s'+x.url+'rub','Оценка эффекта, ₽','number')+choose('s'+x.url+'status','Реакция',['На рассмотрении','Назначено','В работе','Завершено','Отклонено'])+'</div>':'')+'</article>').join('')||'<p class="muted">За выбранный период публикаций нет.</p>'}
function ruTitle(x){const known={'ai-in-education-this-quarter---q32026':'Применение ИИ в образовании за III квартал 2026 года','education-funding-q3-2026-venture-pulls-back-buyers-lean-in':'Инвестиции и приобретения в образовании за III квартал 2026 года','2026-nordic-baltic-edtech-50':'50 образовательных компаний Северной Европы и Балтии'};return /[А-Яа-яЁё]/.test(x.title)?x.title:known[x.url.split('/').pop()]||('Исследование · '+x.source+' · '+date(x.date))}
function hypothesisEssence(h){
 const a=(typeof RESEARCH_ARCHIVE==='object'&&RESEARCH_ARCHIVE&&RESEARCH_ARCHIVE.fields&&RESEARCH_ARCHIVE.fields[h.id])||{};
 const clean=v=>String(v??'').replace(/\s+/g,' ').trim();
 const dot=v=>{v=clean(v);return v?(/[.!?…]$/.test(v)?v:v+'.'):'';};
 const lower=v=>{v=clean(v);return /^[А-ЯЁ][а-яё]/.test(v)?v[0].toLowerCase()+v.slice(1):v;};
 const upper=v=>{v=clean(v);return v?v[0].toUpperCase()+v.slice(1):v;};
 const baseTitle=clean(h.title).split(/\s+·\s+/)[0];
 const review=clean(h.review).replace(/\.?\s*Сигнал:.*$/,'');
 const parts=[];
 parts.push('Суть гипотезы: '+lower(dot(a.hypothesis||baseTitle)));
 if(a.why)parts.push('Почему это может сработать: '+lower(dot(a.why)));
 else if(review)parts.push('Почему это важно: '+upper(dot(review)));
 if(a.effect)parts.push('Ожидаемый эффект: '+lower(dot(a.effect)));
 if(h.step)parts.push('Как проверяем: '+upper(dot(h.step)));
 if(h.metric)parts.push('Что измеряем: '+lower(dot(h.metric)));
 if(h.sample)parts.push('Аудитория и площадка испытания: '+lower(dot(h.sample)));
 return parts.join(' ');
}
function ideaCard(h){const id=h.id,k='h'+id,reportEvidence=h.reportFile?'<p class="report-evidence"><b>Новый отчёт.</b> '+E(h.reportTitle||h.archive)+(h.sourcePages?.length?' · страницы '+E(h.sourcePages.join(', ')):'')+' · <a target="_blank" rel="noopener" href="'+E(h.reportFile)+'">Открыть PDF ↗</a></p>':'';
return '<details id="'+id+'"><summary><small>'+id+'</small>'+E(h.title)+' '+priorityMark(h.priority)+' <span class="rice-badge" title="'+E(riceDetail(h))+'">RICE '+riceFormat(h)+'</span>'+newBadge(h)+' <span class="formed">Сформирована '+date(h.formed)+'</span></summary><div class="essence-card"><b>Суть гипотезы</b><p>'+E(hypothesisEssence(h))+'</p></div><div class="fields">'+field('Оценка RICE',riceFormat(h)+'<small>'+E(riceDetail(h))+'</small>')+field('Как проверить',E(h.step))+field('Аудитория и площадка',E(h.sample))+field('Показатель и срок',E(h.direction[0].toUpperCase()+h.direction.slice(1)+' · '+h.metric)+'. Сравнить с исходным замером за 14 дней.')+field('Что изменили после обзора рынка',E(h.review)+' '+L(h.url,'Основание пересмотра'))+field('Итог автоматической сверки',E(h.assessment))+field('Рекомендуемый ответственный',E(h.owner))+field('Дата изменения карточки и приоритет',date(h.revised)+' · '+h.priority)+'</div>'+reportEvidence+originalFields(h)+'<div>'+h.focus.map(n=>btn(F(n)+' · '+D.focus[n-1],'focus',n)).join(' ')+'</div><p><small>Источник · </small>'+(h.reportFile?'<a target="_blank" rel="noopener" href="'+E(h.reportFile)+'">'+E(h.archive)+' ↗</a>':'<a target="_blank" rel="noopener" href="archive/Sinergia_Dashboard.html#'+E(h.comp)+'">'+E(h.archive)+' ↗</a>')+'</p>'+(h.signals?.length?'<b>Публикации по теме для проверки</b>'+h.signals.map(x=>'<div><small>'+date(x.date)+'</small> '+L(x.url,ruTitle(x))+'</div>').join(''):'<p class="muted">Новых публикаций по теме не найдено.</p>')+'<div class="fields">'+choose(k+'status','Статус',['Назначено','Идёт проверка','Расширить','Отклонить','Завершено'])+input(k+'owner','Назначенный ответственный')+input(k+'due','Срок','date')+input(k+'money','Эффект, ₽','number')+input(k+'result','Результат проверки')+'</div></details>'}
function compInfo(r){const revenue=r.rev==null?'Не раскрыто':N(r.rev)+(r.estimate?' <span class="tag">оценка Smart Ranking</span>':'')+(r.live_period?' <small>'+E(r.live_period)+'</small>':'');return '<div class="fields">'+field('Направления',E(r.segment))+field('Продукты',E(r.activity||r.segment))+(r.extra.students!=null?field('Число студентов',N(r.extra.students,0)):'')+(r.extra.visits_month!=null?field('Посещения сайта · '+E(r.extra.audience_period),N(r.extra.visits_month,0)):'')+(r.extra.url?field('Дополнительные показатели',L(r.extra.url,'Лицензированная выгрузка')):'')+field('Выручка, млн ₽',revenue)+field('Изменение за год',N(r.growth)+(r.growth==null?'':'%'))+field('Среднегодовой рост за пять лет',N(r.cagr)+(r.cagr==null?'':'%'))+'</div>'+L(r.profile,'Карточка Smart Ranking')+' · '+L(r.ref,'Источник выручки')+(D.sites[r.id]?' · '+L('https://'+D.sites[r.id],'Сайт компании'):'')}
function competitors(){const all=companies(),matches=all.filter(x=>!seg||x.segment.split(',').map(s=>s.trim()).includes(seg)),dots=matches.filter(r=>r.cagr!=null);
 const maxY=Math.max(1,...dots.map(r=>r.rev))*1.12,xmin=Math.min(0,...dots.map(r=>r.cagr))-5,xmax=Math.max(5,...dots.map(r=>r.cagr))+6;
 const cols=['#ff343f','#7bb9ff','#88dab6','#eab562','#c4a3ff','#e689b1'],tags=[...new Set(all.map(r=>r.segment.split(',')[0]))];
 return hero('Конкуренты','EdTech','Россия · рейтинг Smart Ranking · '+E(rank().period))+'<div class="controls"><select id="seg" aria-label="Сегмент"><option value="">Все сегменты</option>'+[...new Set(all.flatMap(r=>r.segment.split(',').map(x=>x.trim())))].sort().map(x=>opt(x,seg)).join('')+'</select></div>'+panel('Выручка и среднегодовой рост','<p>Выручка за квартал, млн ₽</p><div class="plot">'+[0,.5,1].map(f=>'<span class="axis" style="bottom:'+f*100+'%;right:101%">'+N(maxY*f,0)+'</span>').join('')+[0,.5,1].map(f=>'<span class="axis" style="left:'+f*100+'%;top:101%">'+N(xmin+(xmax-xmin)*f,0)+'%</span>').join('')+dots.map(r=>'<button class="point" data-act="company" data-val="'+r.id+'" title="'+E(r.name+' · '+N(r.rev)+' млн ₽ · за год '+N(r.growth)+'% · '+r.segment)+'" style="left:'+((r.cagr-xmin)/(xmax-xmin)*100)+'%;bottom:'+(r.rev/maxY*100)+'%;background:'+cols[tags.indexOf(r.segment.split(',')[0])%cols.length]+'"></button>').join('')+'</div><p style="text-align:center;margin-top:24px">Среднегодовой рост за пять лет, %</p>'+tags.map((t,i)=>'<span class="tag" style="border-left:3px solid '+cols[i%cols.length]+'">'+E(t)+'</span>').join('')+'<p class="muted">На карте '+dots.length+' из '+matches.length+' компаний с двумя сопоставимыми кварталами. Цвет обозначает первое направление в рейтинге. Изменения состава групп могут влиять на сравнение.</p>'+L(rank().history?.url,'Данные для расчёта'))+'<h2>'+matches.length+' компаний в выборке</h2>'+matches.map(r=>'<details id="co'+r.id+'"><summary><small>'+r.place+'</small>'+E(r.name)+' <span class="tag">'+(r.rev!=null?N(r.rev)+' млн ₽':'Выручка не раскрыта')+'</span></summary>'+compInfo(r)+input('co'+r.id,'Следующее действие')+'</details>').join('')}
function markets(){const rep=report(),t=rep?.tables.find(t=>t[0]?.[0]==='Сегмент')||[];
return hero('Доли','EdTech','Структура, динамика и факторы российского рынка')+panel('Частный рынок образования России',btn('Структура семи сегментов и прогноз','page','Обзор')+' · '+slideLink(1)+' · '+slideLink(2))+'<h2>Сегмент EdTech · квартальные данные</h2>'+(t.length?panel('Структура выручки топ-100 EdTech',top100Structure(t)+table(t[0].map(E),t.slice(1).map(r=>r.map(E)))+L(rep.url,'Smart Ranking · квартальный отчёт')):'<p>Для текущего квартала разбивка по сегментам не опубликована.</p>')+'<h2>Сравнение с конкурентами</h2><p>'+btn('Карта России','page','Россия · позиционирование')+' '+btn('Международная карта','page','Мир · позиционирование')+'</p>'}
function forecast(){return directionScreen('Технологии и навыки')+panel('Что уже предлагают конкуренты',row('Skillbox · несколько программ для разных задач',L(U().skill,'Каталог'))+row('Нетология · вводный курс по нейросетям',L(U().net,'Программа'))+row('Яндекс Практикум · бесплатный курс для начинающих',L(U().ya,'Описание'))+'<small>Открытый каталог подтверждает наличие предложения. Численность пользователей и интенсивность внедрения требуют отдельного замера.</small>')+D.forecastRows.map(([name,body,product,id],i)=>'<details><summary><small>'+(['Тренд','Навык','Технология'][i<8?0:i<16?1:2])+'</small>'+name+'</summary><p>'+body+'</p>'+field('Применение в Синергии',product)+field('Конкурентный контекст',([8,10,12,15].includes(i)?'Проверить глубину учебных заданий на фоне открытых программ трёх компаний выше.':'Для Skillbox, Нетологии и Яндекс Практикума сопоставимые сведения об использовании именно этого решения не подтверждены.'))+'<p>'+goIdea(+id)+' · '+L(ideaBy('H-'+String(id).padStart(3,'0')).url,'Источник контекста')+'</p></details>').join('')}
function monitoring(){const filtered=D.feed.filter(x=>(x.title+' '+x.source).toLowerCase().includes(feedQ.toLowerCase()));return hero('Мониторинг','рынка','Публикации по дате выхода')+'<input id="feedq" value="'+E(feedQ)+'" placeholder="Источник или тема" aria-label="Поиск публикаций"><p class="muted">Найдено '+filtered.length+'</p>'+feedList(filtered.slice(0,topN))+(filtered.length>topN?btn('Показать ещё','more',''):'')}
function sources(){const ok=D.sources.filter(x=>x.ok),today=new Date().toISOString().slice(0,10),late=D.ideas.filter(h=>get('h'+h.id+'due')&&get('h'+h.id+'due')<today&&!['Завершено','Отклонить'].includes(get('h'+h.id+'status')));let rows=D.sources.filter(s=>(!srcGroup||s.group===srcGroup)&&(!onlyBad||!s.ok));return hero('Источники','и качество','Журнал обновлений')+'<div class="stats">'+card('Получен ответ с данными',ok.length+' / '+D.sources.length,'Дата обновления · '+dateTime(D.checked),'')+card('Публикации в ленте',D.feed.length,'Повторы удалены по ссылке','')+card('Просроченные решения',late.length,'По введённым срокам','')+'</div><p>Публичные рейтинги, официальные документы, исследования и мнения каналов показаны раздельно. При ошибке сохраняется последний успешный результат. Для СПАРК и Similarweb проверяется доступность справочной страницы; показатели по подписке требуют лицензированного набора данных.</p><div class="controls"><select id="srcgroup" aria-label="Группа источников"><option value="">Все группы</option>'+[...new Set(D.sources.map(s=>s.group))].map(x=>opt(x,srcGroup)).join('')+'</select>'+btn(onlyBad?'Показать все':'Только ошибки','bad','')+'</div>'+table(['Источник','Группа','Результат проверки','Последний успех','Изменение содержимого'],rows.map(s=>[L(s.url,s.name),E(s.group),s.ok?'<span class="ok">Получено</span>':'<span class="warn" title="'+E(s.error)+'">Недоступно · '+E((s.error||'').match(/\b[45]\d\d\b/)?.[0]||'нет данных')+'</span>',dateTime(s.success),date(s.changed)]))+'<h2>Полнота реестра</h2>'+row('Без назначенного владельца',D.ideas.filter(h=>!get('h'+h.id+'owner')).length)+row('Без оценки эффекта в рублях',D.ideas.filter(h=>get('h'+h.id+'money')==='').length)+row('Повторяющиеся названия',D.ideas.length-new Set(D.ideas.map(h=>h.title.toLowerCase())).size)+row('Без следующего действия',D.ideas.filter(h=>!h.step).length)+row('Гипотезы без зафиксированного результата',D.ideas.filter(h=>!get('h'+h.id+'result')).length)}
const screens={'Россия · позиционирование':russiaPosition,'Мир · позиционирование':globalPosition,'Обзор':()=>fullMarket()+weeklyDecisions(),'EdTech':edtechOverview,'Запросы рынка':queriesScreen,'Доли EdTech':()=>markets()+businessMarket()+marketHistory()+edtechSegmentHistory()+marketDriversBarriers(),'Конкуренты':competitionPage,'Банк гипотез':workingRegistry,'Фокусы':colorfulFocuses,'Международные проекты':()=>countryScreen(false),'Технологии и навыки':forecast,'Регулирование':()=>countryScreen(true),'Мониторинг':monitoring,'Источники':sources};
function render(){closePoint();positionFacts.clear();nav.innerHTML=sections.map(p=>btn(p,'page',p,p===page?'on':'')).join('');document.querySelector('#stamp').textContent='Дата обновления · '+dateTime(D.checked);main.innerHTML=screens[page]?screens[page]():directionScreen(page);main.setAttribute('aria-busy','false')}
function jump(p){page=p;try{const u=new URL(location.href);if(p==='Запросы рынка')u.searchParams.set('tab','queries');else u.searchParams.delete('tab');history.replaceState(null,'',u)}catch{}render();window.scrollTo(0,0);nav.querySelector('.on')?.scrollIntoView({block:'nearest',inline:'nearest'})}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(!b)return;const v=b.dataset.val;switch(b.dataset.act){case 'page':jump(v);break;case 'focus':resetRegistry();registry.tab='Реестр';focus=v;jump('Банк гипотез');break;case 'idea':resetRegistry();registry.tab='Реестр';registry.view='Карточки';jump('Банк гипотез');const detail=document.getElementById('H-'+String(v).padStart(3,'0'));if(detail){detail.open=true;detail.scrollIntoView()}break;case 'company':const co=document.getElementById('co'+v);co.open=true;co.scrollIntoView();break;case 'segment-history':edtechSegmentFocus=Number(v);render();document.querySelector('.edtech-segment-history')?.scrollIntoView({block:'start'});break;case 'more':topN+=40;render();break;case 'bad':onlyBad=!onlyBad;render()}});
main.addEventListener('change',ev=>{const t=ev.target;if(t.dataset.store){saved[t.dataset.store]=t.value;persist();const open=[...main.querySelectorAll('details')].map((el,i)=>el.open?{id:el.id,i}:null).filter(Boolean);render();open.forEach(({id,i})=>{const el=id?document.getElementById(id):main.querySelectorAll('details')[i];if(el)el.open=true});return}
switch(t.id){case 'focus':focus=t.value;break;case 'priority':priority=t.value;break;case 'seg':seg=t.value;break;case 'srcgroup':srcGroup=t.value;break;default:return}render()});
main.addEventListener('input',ev=>{const t=ev.target;if(t.id==='iq'){q=t.value;document.getElementById('results').innerHTML=registryResults()}if(t.id==='feedq'){feedQ=t.value;topN=40;render();const e=document.getElementById('feedq');e.focus();e.setSelectionRange(e.value.length,e.value.length)}});
const navBack=document.getElementById('nav-back'),navNext=document.getElementById('nav-next');
function updateNavArrows(){navBack.disabled=nav.scrollLeft<=1;navNext.disabled=nav.scrollLeft+nav.clientWidth>=nav.scrollWidth-1}
navBack.addEventListener('click',()=>nav.scrollBy({left:-nav.clientWidth*.75}));
navNext.addEventListener('click',()=>nav.scrollBy({left:nav.clientWidth*.75}));
nav.addEventListener('scroll',updateNavArrows,{passive:true});
new ResizeObserver(updateNavArrows).observe(nav);
if(/[?&]static=1/.test(location.search)){
  var strip=document.querySelector('.nav-strip'); if(strip) strip.style.display='none';
  document.querySelector('#stamp').textContent='Статическая копия · '+date(D.checked);
  main.innerHTML=sections.map(function(p){closePoint();positionFacts.clear();return '<section class="static-section"><h2 class="static-title">'+p+'</h2>'+(screens[p]?screens[p]():directionScreen(p))+'</section>'}).join('');
}else{
  render();
}
// Локальный файл можно читать тегом script как при открытии из папки, так и через веб-сервер.
setInterval(()=>{if(document.hidden||main.contains(document.activeElement)&&['INPUT','SELECT'].includes(document.activeElement.tagName))return;const el=document.createElement('script');el.src='app/market.js?v='+Date.now();el.onload=()=>{el.remove();if(window.MARKET.checked!==D.checked){D=window.MARKET;render()}};el.onerror=()=>el.remove();document.body.append(el)},60000);
