/* Gemeinsame Abzeichen-Grafik für alle Fächer: Medaillen und Pokale */
(function(){
let uid=0;
const F='system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function hex(c){c=c.replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');return [0,2,4].map(i=>parseInt(c.substr(i,2),16))}
function mix(c,t,a){const x=hex(c),y=hex(t);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*a).toString(16).padStart(2,'0')).join('')}
const D=(c,a)=>mix(c,'#000000',a);
function fit(t,max,fs,min,k){k=k||.6;const w=t.length*fs*k;if(w<=max)return {fs,a:''};const f=Math.max(min,Math.floor(max/(t.length*k)));
 return {fs:f,a:t.length*f*k>max?` textLength="${max}" lengthAdjust="spacingAndGlyphs"`:''}}
const METAL={
 gold:['#fff6c4','#f6cd4c','#c58a12','#7a4d05','#4a2f04'],
 silver:['#ffffff','#d7dee6','#9aa7b4','#56616d','#232b34'],
 off:['#64748b','#475569','#334155','#1e293b','#94a3b8']};
function grads(id,m,on){return `
<linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${m[0]}"/><stop offset=".35" stop-color="${m[1]}"/><stop offset=".7" stop-color="${m[2]}"/><stop offset="1" stop-color="${m[3]}"/></linearGradient>
<linearGradient id="${id}n" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${m[0]}"/><stop offset=".5" stop-color="${m[1]}"/><stop offset="1" stop-color="${m[2]}"/></linearGradient>
<radialGradient id="${id}f" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="${on?m[0]:'#334155'}"/><stop offset=".6" stop-color="${on?m[1]:'#273449'}"/><stop offset="1" stop-color="${on?m[2]:'#1e293b'}"/></radialGradient>
<linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`}
function laurel(cx,cy,R,side,col){let s='';for(let i=0;i<6;i++){const a=(162+i*16)*Math.PI/180,x=cx+side*R*Math.sin(a),y=cy-R*Math.cos(a),rot=side*(a*180/Math.PI+60);
 s+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3.2" ry="7.5" transform="rotate(${rot.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${col}"/>`}return s}

function medalSVG(o,id,on,metal,rib,kind){
 const m=METAL[on?metal:'off'],ink=on?m[4]:'#94a3b8',soft=on?m[3]:'#64748b',r1=on?rib:'#334155',r2=D(r1,.3);
 const T=fit(o.title||'',112,19,11),N=fit(o.name||'Name fehlt',104,13,9),date=(o.date?'am '+o.date:''),Dt=fit(date,82,11,8);
 let beads='';for(let i=0;i<36;i++){const a=i/36*2*Math.PI;beads+=`<circle cx="${(110+80*Math.sin(a)).toFixed(1)}" cy="${(190-80*Math.cos(a)).toFixed(1)}" r="2.2" fill="${on?m[0]:'#475569'}" opacity=".8"/>`}
 return `<defs>${grads(id,m,on)}<clipPath id="${id}c"><circle cx="110" cy="190" r="86"/></clipPath>
<linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${r2}"/><stop offset=".5" stop-color="${r1}"/><stop offset="1" stop-color="${r2}"/></linearGradient></defs>
<path d="M44 0 H88 L128 124 L104 132Z" fill="url(#${id}r)"/><path d="M176 0 H132 L92 124 L116 132Z" fill="url(#${id}r)"/>
<path d="M63 0 L111 128 M157 0 L109 128" stroke="${on?'rgba(255,255,255,.55)':'rgba(255,255,255,.08)'}" stroke-width="4"/>
<rect x="88" y="98" width="44" height="16" rx="4" fill="url(#${id}m)" stroke="${m[3]}" stroke-width="1.5"/>
<circle cx="110" cy="122" r="9" fill="none" stroke="url(#${id}m)" stroke-width="5"/>
<circle cx="110" cy="190" r="88" fill="url(#${id}m)" stroke="${m[3]}" stroke-width="2"/>
${beads}
<circle cx="110" cy="190" r="73" fill="url(#${id}n)"/>
<circle cx="110" cy="190" r="66" fill="url(#${id}f)" stroke="${m[3]}" stroke-width="1.5"/>
${laurel(110,190,58,1,on?m[2]:'#334155')}${laurel(110,190,58,-1,on?m[2]:'#334155')}
<g clip-path="url(#${id}c)">${on?`<rect class="shine" x="-40" y="90" width="34" height="200" fill="url(#${id}s)"/>`:''}</g>
<text x="110" y="${on?152:164}" text-anchor="middle" font-size="${on?16:20}" fill="${m[3]}">${on?(kind==='game'?'★ ★':'★'):'🔒'}</text>
<text x="110" y="${on?180:196}" text-anchor="middle" font-family='${F}' font-weight="800" font-size="${T.fs}" fill="${ink}"${T.a}>${esc(o.title)}</text>
${on?`<path d="M74 190 H146" stroke="${m[3]}" stroke-width="2" stroke-linecap="round"/>
<text x="110" y="210" text-anchor="middle" font-family='${F}' font-weight="700" font-size="${N.fs}" fill="${ink}"${N.a}>${esc(o.name||'Name fehlt')}</text>
<text x="110" y="227" text-anchor="middle" font-family='${F}' font-size="${Dt.fs}" fill="${soft}"${Dt.a}>${esc(date)}</text>`
 :`<text x="110" y="218" text-anchor="middle" font-family='${F}' font-size="12" fill="${soft}">noch offen</text>`}
<text x="110" y="296" text-anchor="middle" font-family='${F}' font-size="11" font-weight="600" fill="${on?'#cbd5e1':'#64748b'}">${esc(o.sub||'')}</text>`}

function trophySVG(o,id,on){
 const m=METAL[on?'gold':'off'],ink=on?m[4]:'#94a3b8',soft=on?m[3]:'#64748b';
 const T=fit(o.title||'',100,17,10),N=fit(o.name||'Name fehlt',84,12,8),date=(o.date?'am '+o.date:'')+(o.grade?' · Note '+o.grade:''),Dt=fit(date,84,10,7);
 const cup='M46 22 H174 V40 C174 104 148 140 110 146 C72 140 46 104 46 40Z';
 return `<defs>${grads(id,m,on)}<clipPath id="${id}c"><path d="${cup}"/></clipPath>
<linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${on?'#3b2a1a':'#1e293b'}"/><stop offset="1" stop-color="${on?'#1c130b':'#0f172a'}"/></linearGradient></defs>
<path d="M48 36 C14 36 14 92 62 108" fill="none" stroke="url(#${id}m)" stroke-width="10" stroke-linecap="round"/>
<path d="M172 36 C206 36 206 92 158 108" fill="none" stroke="url(#${id}m)" stroke-width="10" stroke-linecap="round"/>
<path d="${cup}" fill="url(#${id}m)" stroke="${m[3]}" stroke-width="2"/>
<rect x="40" y="14" width="140" height="14" rx="5" fill="url(#${id}n)" stroke="${m[3]}" stroke-width="1.5"/>
<path d="M96 146 H124 L120 178 H100Z" fill="url(#${id}m)" stroke="${m[3]}" stroke-width="1.5"/>
<ellipse cx="110" cy="182" rx="30" ry="8" fill="url(#${id}n)" stroke="${m[3]}" stroke-width="1.5"/>
<path d="M78 192 H142 L148 206 H72Z" fill="url(#${id}m)" stroke="${m[3]}" stroke-width="1.5"/>
<rect x="56" y="206" width="108" height="78" rx="6" fill="url(#${id}w)" stroke="${on?'#5a3f22':'#334155'}" stroke-width="2"/>
<rect x="66" y="216" width="88" height="58" rx="4" fill="url(#${id}f)" stroke="${m[3]}" stroke-width="1.2"/>
<g clip-path="url(#${id}c)">${on?`<path d="M62 30 C60 80 72 112 92 132" stroke="#fff" stroke-opacity=".45" stroke-width="8" fill="none" stroke-linecap="round"/><rect class="shine" x="-40" y="10" width="34" height="150" fill="url(#${id}s)"/>`:''}</g>
<text x="110" y="${on?58:76}" text-anchor="middle" font-size="${on?15:22}" fill="${m[3]}">${on?'★ ★ ★':'🔒'}</text>
<text x="110" y="${on?86:104}" text-anchor="middle" font-family='${F}' font-weight="800" font-size="${T.fs}" fill="${ink}"${T.a}>${esc(o.title)}</text>
<text x="110" y="${on?106:122}" text-anchor="middle" font-family='${F}' font-size="10" font-weight="600" fill="${soft}">${esc(o.sub||'')}</text>
${on?`<text x="110" y="240" text-anchor="middle" font-family='${F}' font-weight="700" font-size="${N.fs}" fill="${ink}"${N.a}>${esc(o.name||'Name fehlt')}</text>
<text x="110" y="258" text-anchor="middle" font-family='${F}' font-size="${Dt.fs}" fill="${soft}"${Dt.a}>${esc(date)}</text>`
 :`<text x="110" y="250" text-anchor="middle" font-family='${F}' font-size="12" fill="${soft}">noch offen</text>`}`}

window.MEDAL=function(o){
 const id='md'+(++uid),sub=o.sub||'',on=!!o.on;
 const kind=o.kind||(/Prüfung/.test(sub)?'exam':/Spiel/.test(sub)?'game':'topic');
 const label=`${kind==='exam'?'Pokal':'Medaille'} ${o.title}${on?(o.name?' für '+o.name:'')+(o.date?' am '+o.date:''):', noch offen'}`;
 const inner=kind==='exam'?trophySVG(o,id,on):medalSVG(o,id,on,kind==='game'?'silver':'gold',o.color||'#0284c7',kind);
 return `<svg class="medal mk-${kind}${on?' on':' off'}" viewBox="0 0 220 300" role="img" aria-label="${esc(label)}">${inner}</svg>`};

const st=document.createElement('style');
st.textContent=`.medal{overflow:visible}.medal.off{opacity:1!important;filter:none}
.medal.on{filter:drop-shadow(0 8px 16px rgba(0,0,0,.5))}
.medal .shine{transform-box:fill-box;animation:mdshine 3s ease-in-out 1 .3s both}
.medals button:hover .medal.on,.medals button:focus-visible .medal.on{transform:translateY(-4px) rotate(-2deg);transition:transform .2s}
.bslot .medal.on{animation:mdpop .6s cubic-bezier(.2,1.6,.4,1) both}
dialog .medal .shine{animation:mdshine 2.4s ease-in-out infinite .4s}
@keyframes mdshine{0%{transform:translateX(0) skewX(-20deg)}60%,100%{transform:translateX(900%) skewX(-20deg)}}
@keyframes mdpop{0%{transform:scale(.4);opacity:0}100%{transform:scale(1);opacity:1}}
@media (prefers-reduced-motion:reduce){.bslot .medal.on{animation:none}.medal .shine{display:none}}`;
document.head.appendChild(st);
})();
