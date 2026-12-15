'use strict';
/*
 * Нормализованный RICE для единого сравнения гипотез в банке.
 * Формула Intercom: Reach × Impact × Confidence / Effort.
 * Reach — ожидаемый охват за квартал (не финансовый прогноз), Impact —
 * шкала Intercom, Confidence — качество доступного основания, Effort —
 * суммарные человеко-месяцы. Значения рассчитываются одинаково для всех
 * исходных и автоматически добавленных карточек.
 */
const RICE_IMPACT={Высокий:3,Средний:1,Низкий:.5};
const RICE_AUDIENCE_REACH={any:1000,b2c:900,children:700,teens:600,b2b:450,b2g:250};
const RICE_SEGMENT_FACTOR={any:1,school:.75,spo:.55,vo:.65,dpo:.7,corporate:.5,language:.45};
const RICE_EFFORT_MONTHS={XS:.5,S:.5,M:1,L:3,XL:6};
function riceArchive(h){return typeof archive==='object'&&archive.fields?archive.fields[h.id]||{}:{}}
function riceEffort(h){
 const a=riceArchive(h),label=a.effort||h.effort;
 if(RICE_EFFORT_MONTHS[label])return RICE_EFFORT_MONTHS[label];
 const time=Number(hypothesisResourceScores(h).time_score)||5;
 return time<=3?.5:time<=5?1:time<=7?3:6;
}
function riceReach(h){
 const a=riceArchive(h),audience=a.audience||h.audience||'any',segment=a.segment||h.segment||'any';
 const base=RICE_AUDIENCE_REACH[audience]||RICE_AUDIENCE_REACH.any;
 const factor=RICE_SEGMENT_FACTOR[segment]||1;
 const focusBonus=Math.min(.2,Math.max(0,((h.focus||[]).length-1)*.05));
 return Math.round(base*factor*(1+focusBonus));
}
function riceConfidence(h){
 const a=riceArchive(h),hasArchive=Object.keys(a).length>0,signals=(h.signals||[]).length;
 if(hasArchive&&h.archive)return .8;
 if(signals>=2&&h.url)return .8;
 if(signals||h.reportFile||h.url)return .65;
 return .5;
}
function riceScore(h){
 const estimated={reach:riceReach(h),impact:RICE_IMPACT[h.priority]||1,confidence:riceConfidence(h),effort:riceEffort(h)};
 const reach=Number(h.rice_reach)>0?Number(h.rice_reach):estimated.reach;
 const impact=Number(h.rice_impact)>0?Number(h.rice_impact):estimated.impact;
 const confidence=Number(h.rice_confidence)>0?Number(h.rice_confidence):estimated.confidence;
 const effort=Number(h.rice_effort)>0?Number(h.rice_effort):estimated.effort;
 return {reach,impact,confidence,effort,score:reach*impact*confidence/effort};
}
function riceFormat(h){const r=riceScore(h);return N(r.score,0)}
function riceDetail(h){
 const r=riceScore(h);
 return 'R '+N(r.reach,0)+'/кв. · I '+N(r.impact,2)+' · C '+N(r.confidence*100,0)+'% · E '+N(r.effort,1)+' чел.-мес.';
}
