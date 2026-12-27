/* Lernmodule – XP, Level und Tages-Serie. Gespeichert nur im Browser (localStorage „lm-game“). */
(function(){
const K='lm-game';
const LV=[0,100,250,450,700,1000,1400,1900,2500,3200,4000,4900,5900,7000,8200];
const NAMES=['Neuling','Späne-Kehrer','Anreißer','Feiler','Körner','Bohrer','Schrauber','Gewindeschneider','Dreher','Fräser','Schweißer','Werkstatt-Ass','Profi','Vorarbeiter','Meister'];
const day=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function get(){try{return Object.assign({xp:0,streak:0,last:'',best:0},JSON.parse(localStorage.getItem(K)||'{}'))}catch(e){return {xp:0,streak:0,last:'',best:0}}}
function save(g){try{localStorage.setItem(K,JSON.stringify(g))}catch(e){}}
function level(xp){let i=0;while(i+1<LV.length&&xp>=LV[i+1])i++;
 const extra=i===LV.length-1?Math.floor((xp-LV[i])/1500):0,lvl=i+1+extra,base=i===LV.length-1?LV[i]+extra*1500:LV[i],next=i===LV.length-1?base+1500:LV[i+1];
 return {lvl,name:NAMES[Math.min(i,NAMES.length-1)],cur:xp-base,need:next-base,pct:Math.round((xp-base)/(next-base)*100)}}
function streakNow(g){if(!g.last)return 0;const t=day(),y=day(new Date(Date.now()-864e5));return (g.last===t||g.last===y)?g.streak:0}
let tq=null,box=null;
function toast(txt,cls){try{if(!box){box=document.createElement('div');box.className='xp-toast';box.setAttribute('role','status');box.setAttribute('aria-live','polite');document.body.appendChild(box)}
 box.className='xp-toast'+(cls?' '+cls:'');box.textContent=txt;requestAnimationFrame(()=>box.classList.add('on'));clearTimeout(tq);tq=setTimeout(()=>box.classList.remove('on'),1600)}catch(e){}}
function add(n,why){const g=get(),before=level(g.xp).lvl,t=day();
 if(g.last!==t){g.streak=streakNow(g)+1;g.last=t;g.best=Math.max(g.best||0,g.streak)}
 g.xp+=n;save(g);const L=level(g.xp);
 if(L.lvl>before)toast('Level '+L.lvl+' · '+L.name+'!','lvl');else toast('⚡ +'+n+' XP'+(why?' · '+why:''));
 document.dispatchEvent(new CustomEvent('lm-xp',{detail:g}))}
function badge(k){if(/^quiz-/.test(k))add(50,'Medaille');else if(k==='pruefung')add(200,'Pokal');else if(/^spiel-/.test(k))add(30,'Abzeichen');else if(/^tb-/.test(k))add(40,'Abzeichen');else add(20)}
function visit(o){try{localStorage.setItem('lm-last',JSON.stringify(Object.assign({t:Date.now()},o)))}catch(e){}}
function last(){try{return JSON.parse(localStorage.getItem('lm-last')||'null')}catch(e){return null}}
window.GAME={get,add,badge,level,streak:()=>streakNow(get()),visit,last};

/* Zuletzt geöffnetes Thema merken (Fachseiten) */
const fach=document.body&&document.body.dataset.fach;
function track(){const S=window.LM_S;if(!S||!S[fach])return;const id=location.hash.slice(1),t=(S[fach].top||[]).find(x=>x[0]===id);
 if(t)visit({f:fach,id,title:t[1],s:S[fach].s,ft:S[fach].t})}
if(fach&&fach!=='hub'){window.addEventListener('hashchange',track);window.addEventListener('load',track)}
})();
