'use strict';

const positionFacts = new Map();
let activePoint = null;
let tipTimer;
function companyPoint(id, name, facts, own=false){
  positionFacts.set(id,{name,facts});
  return '<button type="button" class="company-point '+(own?'our-point':'')+'" data-point="'+E(id)+'" aria-expanded="false">'+E(name)+'</button>';
}
function closePoint(){
  clearTimeout(tipTimer);
  if(activePoint){activePoint.setAttribute('aria-expanded','false');activePoint.removeAttribute('aria-describedby')}
  activePoint=null;document.getElementById('position-tip')?.remove();
}
function delayClose(){clearTimeout(tipTimer);tipTimer=setTimeout(closePoint,180)}
function showPoint(button){
  clearTimeout(tipTimer);
  if(activePoint===button && document.getElementById('position-tip'))return;
  closePoint();
  const item=positionFacts.get(button.dataset.point);
  if(!item)return;
  activePoint=button;
  const tip=document.createElement('aside');
  tip.id='position-tip';tip.setAttribute('aria-label','Сведения о компании');tip.innerHTML='<strong>'+E(item.name)+'</strong>'+item.facts;
  document.body.append(tip);button.setAttribute('aria-expanded','true');button.setAttribute('aria-describedby',tip.id);
  const z=parseFloat(getComputedStyle(document.body).zoom)||1;
  const a=button.getBoundingClientRect(),bw=tip.offsetWidth,bh=tip.offsetHeight,padding=8;
  const vw=innerWidth/z,vh=innerHeight/z,left=a.left/z,topEdge=a.top/z,bottomEdge=a.bottom/z;
  const top=bottomEdge+bh+padding<vh?bottomEdge+3:Math.max(padding,topEdge-bh-3);
  tip.style.top=top+'px';tip.style.left=Math.max(padding,Math.min(vw-bw-padding,left))+'px';
  tip.addEventListener('pointerenter',()=>clearTimeout(tipTimer));tip.addEventListener('pointerleave',delayClose);
}
document.addEventListener('pointerover',e=>{const b=e.target.closest('[data-point]');if(b && e.pointerType!=='touch')showPoint(b)});
document.addEventListener('pointerout',e=>{if(e.target.closest('[data-point]')&&!e.relatedTarget?.closest?.('[data-point],#position-tip'))delayClose()});
document.addEventListener('focusin',e=>{const b=e.target.closest('[data-point]');if(b)showPoint(b);else if(!e.target.closest('#position-tip'))closePoint()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-point]');if(b)showPoint(b);else if(!e.target.closest('#position-tip'))closePoint()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePoint();if(e.key==='ArrowDown'&&activePoint===e.target){const a=document.querySelector('#position-tip a');if(a){e.preventDefault();a.focus()}}});
window.addEventListener('resize',closePoint);
window.addEventListener('scroll',closePoint,{passive:true});
function matrix(headers,rows,labels=[]){
  return '<div class="matrix-scroll"><table class="position-matrix"><thead><tr>'+headers.map(x=>'<th scope="col">'+E(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map((r,i)=>'<tr><th scope="row">'+E(r[0])+(labels[i]||'')+'</th>'+r.slice(1).map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
const tipHelp='<p class="map-hint">Наведите на название или коснитесь его, чтобы открыть данные и источник. С клавиатуры — Tab, затем ↓ для перехода к ссылке.</p>';
function russiaPosition(){
  const s=PRIVATE_EDUCATION.segments,labels=[];
  const rows=s.map((segment,i)=>{
    const cells=[[],[],[]];
    [...segment.players].sort((a,b)=>b[1]-a[1]).forEach(([name,vol,growth],j)=>{
      const notes='<p>'+E(segment.name)+' · карта конкурентов за 2025 год</p>'+row('Выручка компании',N(vol,3)+' млрд ₽')+
        row('Изменение за год',growthLabel(growth))+'<p>'+slideLink(3)+'</p>';
      cells[j===0?0:j<3?1:2].push(companyPoint('ru-'+i+'-'+j,name,notes));
    });
    const presence={
      0:['https://synergy.ru/about','Университет Синергия'],
      1:['https://edtechs.ru/company/19/','Карточка Smart Ranking'],
      3:['https://synergy.ru/school','Университетская гимназия'],
      4:['https://synergy.ru/school','Подготовка к ОГЭ и ЕГЭ'],
      6:['https://synergy.ru/abiturientam/priemnaya_komissiya/v2','Колледж Синергия']
    };
    if(presence[i]){
      const range=PRIVATE_EDUCATION.years['2025'].volume;
      const note='<p>'+E(segment.name)+' · присутствие подтверждено каталогом программ или рейтингом EdTech.</p>'+
        row('Оценка масштаба за 2025 год',N(range*.0172,1)+'–'+N(range*.0177,1)+' млрд ₽')+
        '<p>Расчёт по доле Синергии 1,72–1,77% в частном рынке. Это ориентир по всей корпорации; выручка по данному сегменту не раскрыта.</p>'+
        slideLink(1)+' · '+L(...presence[i]);
      labels[i]='<div>'+companyPoint('ru-own-'+i,'Синергия',note,true)+'</div>';
    }
    return [segment.name,...cells.map(c=>c.join(' '))];
  });
  return hero('Позиционирование','в России','30 компаний · EdTech, вузы и СПО · 2025')+competitorMap('ru')+
    '<p class="position-lead">На карте — 20 лидеров EdTech, 5 конкурентов из сегмента высшего образования и 5 из СПО (колледжи). Ниже — детализация пересечений Синергии с конкурентами по сегментам частного образования.</p>'+
    tipHelp+matrix(['Сегмент','1-е место в выборке','2–3-е места','4–5-е места'],rows,labels)+
    '<p class="small">Компании упорядочены по годовой выручке внутри каждого сегмента. Место относится к пяти компаниям из презентации. Диапазон по Синергии рассчитан из оценки её доли. Выручка относится ко всей компании; названия могут повторяться в нескольких сегментах. '+slideLink(3)+'</p>'+businessPosition();
}

const worldOfferings=[
 ['ОАЭ','Бакалавриат','Синергия','Бизнес, гостиничный менеджмент и информационные системы в дубайском филиале.','https://web.khda.gov.ae/en/Education-Directory/Higher-Education/Higher-Education-Details?CenterID=502970'],
 ['ОАЭ','Магистратура','Синергия','Экономика, гостиничный менеджмент и прикладная информатика в каталоге регулятора Дубая.','https://web.khda.gov.ae/en/Education-Directory/Higher-Education/Higher-Education-Details?CenterID=502970'],
 ['ОАЭ','MBA','Синергия','Executive MBA «Стратегия и лидерство» в каталоге KHDA.','https://web.khda.gov.ae/en/Education-Directory/Higher-Education/Higher-Education-Details?CenterID=502970'],
 ['ОАЭ','Бакалавриат','Middlesex University','Программа международного бизнеса в Дубае сочетает управленческие дисциплины и практические проекты.','https://www.mdx.ac.ae/courses/course-list/course-detail/ba-honours-international-business'],
 ['ОАЭ','MBA','Middlesex University','Кампус в Дубае указывает очный дневной формат MBA среди программ набора.','https://www.mdx.ac.ae/news/april-and-september-2026-intakes-now-open'],
 ['ОАЭ','Бакалавриат','Amity University','Бакалаврские программы дубайского кампуса представлены в открытом справочнике KHDA.','https://web.khda.gov.ae/en/education-directory/Higher-Education/Higher-Education-Details?CenterID=737'],
 ['Малайзия','Бакалавриат','Monash University','Программа бизнеса и коммерции в малайзийском кампусе.','https://www.monash.edu.my/study/undergraduate/business/bachelor-business-commerce'],
 ['Малайзия','Магистратура','Monash University','Магистратура международного бизнеса предназначена для выпускников и специалистов в начале карьеры.','https://www.monash.edu.my/study/postgraduate-and-research/business/master-international-business'],
 ['Малайзия','Бакалавриат','Heriot-Watt University','Очная программа делового администрирования в Малайзии.','https://www.hw.ac.uk/malaysia/study/undergraduate/bachelor-business-administration-hons'],
 ['Малайзия','MBA','Heriot-Watt University','Очная программа MBA Эдинбургской школы бизнеса на малайзийском кампусе.','https://www.hw.ac.uk/malaysia/study/postgraduate/master-business-administration-mba'],
 ['Китай','Бакалавриат','University of Nottingham','Бизнес-школа в Нинбо предлагает программы бакалавриата для работы в международной среде.','https://www.nottingham.edu.cn/en/business/programmes/undergraduate-courses/undergraduate-courses.aspx'],
 ['Китай','Магистратура','University of Nottingham','Магистерская программа по международному бизнесу в Нинбо.','https://www.nottingham.edu.cn/en/Study-with-us/Postgraduate-taught/Courses/Prospectus.aspx?id=20aff045-bf56-40b2-a45b-311bac5034c9&language=en-GB'],
 ['Узбекистан','Бакалавриат','Amity University','Бакалавриат по деловому администрированию в Ташкенте.','https://amity.uz/en/pages/programme/107']
];
let peerRegion='Все регионы',peerCountry='Все страны';
function globalPosition(){
  const regions=[...new Set(STRATEGY_COUNTRIES.map(c=>c.region))];
  const eligible=STRATEGY_COUNTRIES.filter(c=>peerRegion==='Все регионы'||c.region===peerRegion).sort((a,b)=>a.name.localeCompare(b.name,'ru'));
  const selected=eligible.filter(c=>peerCountry==='Все страны'||c.iso===peerCountry);
  const filters='<div class="country-choice"><label>Регион<select id="world-region">'+['Все регионы',...regions].map(r=>opt(r,peerRegion)).join('')+'</select></label><label>Страна<select id="world-country">'+opt('Все страны',peerCountry)+eligible.map(c=>'<option value="'+c.iso+'" '+(peerCountry===c.iso?'selected':'')+'>'+E(c.name)+'</option>').join('')+'</select></label></div>';
  const labels=[],rows=selected.map((c,index)=>{
    const groups=(WORLD_PEERS[c.iso]||[]).map(([name,note,url])=>[companyPoint(c.iso+'-'+name,name,'<p>'+E(c.name)+' · '+E(note)+'</p>'+L(url,'Источник'))]);
    const groupsSafe=groups.length?groups:[[]];
    const offers=new Map();
    for(const [country,level,name,detail,url] of worldOfferings){
      if(country!==c.name)continue;
      if(!offers.has(name))offers.set(name,[]);
      offers.get(name).push('<p><b>'+E(level)+'</b> · '+E(detail)+' '+L(url,'Источник')+'</p>');
    }
    for(const [name,notes] of offers){
      const point=companyPoint(c.iso+'-'+name,name,notes.join(''),name==='Синергия');
      if(name==='Синергия')labels[index]='<div>'+point+'</div>';
      else groupsSafe[0].push(point);
    }
    if(!labels[index])labels[index]='<div class="planned">'+companyPoint(c.iso+'-strategy','Синергия','<p><b>Рынок стратегии · '+E(c.scope)+'</b></p><p>'+E(c.context)+'</p><p>Предложение для проверки: '+E(c.project)+'</p>'+c.pages.map(stratRef).join(' · '),true)+'</div>';
    return [c.name,...groupsSafe.map(g=>g.join(' '))];
  });
  return hero('Международное','позиционирование','20 зарубежных игроков + Синергия · '+STRATEGY_COUNTRIES.length+' рынков')+competitorMap('world')+
    '<p class="position-lead">На карте — 20 иностранных образовательных компаний и Синергия как ориентир масштаба; ниже — матрица по '+STRATEGY_COUNTRIES.length+' рынкам стратегии: у кого абитуриент может получить высшее или управленческое образование. Красная метка Синергии в Дубае открывает действующие программы, контурная метка на остальных рынках — планы из стратегии.</p>'+
    '<p class="small">Выручка на карте показана в USD для сопоставимости; пересчёт Синергии выполнен по курсу 83,3603 ₽/$ на 16.12.2026 и помечен ≈. «Аудитория» зависит от раскрытия компании: это могут быть зачисленные студенты, зарегистрированные слушатели или пользователи платформы — точная методика указана по наведению и в таблице источников.</p>'+
    filters+'<p class="small">Показано рынков: '+rows.length+' из '+STRATEGY_COUNTRIES.length+'. Колонки отражают два основания для сравнения. Бизнес-школа может входить в состав университета.</p>'+tipHelp+
    matrix(['Рынок','Университеты и институты','Бизнес-школы и программы управления'],rows,labels)+
    btn('Международные проекты →','page','Международные проекты');
}
document.addEventListener('change',e=>{
 if(e.target.id==='world-region'){peerRegion=e.target.value;peerCountry='Все страны';render()}
 if(e.target.id==='world-country'){peerCountry=e.target.value;render()}
});
