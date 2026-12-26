/* Gemeinsame Abzeichen-Grafik für alle Fächer */
(function(){
let uid=0;
const F='system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function hex(c){c=c.replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');return [0,2,4].map(i=>parseInt(c.substr(i,2),16))}
function mix(c,t,a){const x=hex(c),y=hex(t);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*a).toString(16).padStart(2,'0')).join('')}
const L=(c,a)=>mix(c,'#ffffff',a),D=(c,a)=>mix(c,'#000000',a);

function gear(cx,cy,R,r,n){let p='';for(let i=0;i<n;i++){const a=i/n*2*Math.PI,w=Math.PI/n;
 const pts=[[r,a-w*.62],[R,a-w*.38],[R,a+w*.38],[r,a+w*.62]];
 pts.forEach(([rr,aa],j)=>{p+=(i===0&&j===0?'M':'L')+(cx+rr*Math.sin(aa)).toFixed(1)+' '+(cy-rr*Math.cos(aa)).toFixed(1)})}
 return p+'Z'}
function star(cx,cy,R,r,n){let p='';for(let i=0;i<n*2;i++){const a=i/(n*2)*2*Math.PI,rr=i%2?r:R;p+=(i?'L':'M')+(cx+rr*Math.sin(a)).toFixed(1)+' '+(cy-rr*Math.cos(a)).toFixed(1)}return p+'Z'}
function laurel(cx,cy,R,side,col){let s='';for(let i=0;i<7;i++){const a=(200+i*20)*Math.PI/180*side,x=cx+R*Math.sin(a),y=cy-R*Math.cos(a),rot=(a*180/Math.PI)+(side>0?-35:35);
 s+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="5" ry="11" transform="rotate(${rot.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${col}"/>`}return s}
function fit(t,max,fs,min){const k=.62,w=t.length*fs*k;if(w<=max)return {fs,attr:''};const f=Math.max(min,Math.floor(max/(t.length*k)));
 return {fs:f,attr:t.length*f*k>max?` textLength="${max}" lengthAdjust="spacingAndGlyphs"`:''}}

window.MEDAL=function(o){
 const id='md'+(++uid),sub=o.sub||'',on=!!o.on;
 const kind=/Prüfung/.test(sub)?'exam':/Spiel/.test(sub)?'game':/Thema/.test(sub)?'topic':'extra';
 const icon=o.icon||{exam:'🏆',game:'🎮',topic:'📘',extra:'⭐'}[kind];
 let c=o.color||'#0ea5e9';if(kind==='exam')c='#d99a0b';
 if(!on)c='#475569';
 const c1=L(c,.45),c2=c,c3=D(c,.35),rib=on?c:'#334155';
 const face=on?`url(#${id}f)`:'#1e293b',ink=on?'#0f172a':'#94a3b8',soft=on?'#475569':'#64748b';
 let body;
 if(kind==='topic')body=`<path d="${gear(110,110,104,92,16)}" fill="url(#${id}m)" stroke="${c3}" stroke-width="2"/>`;
 else if(kind==='game')body=`<path d="${star(110,110,106,90,18)}" fill="url(#${id}m)" stroke="${c3}" stroke-width="4" stroke-linejoin="round"/>`;
 else if(kind==='exam')body=`${laurel(110,118,104,1,on?'#15803d':'#334155')}${laurel(110,118,104,-1,on?'#15803d':'#334155')}<path d="${star(110,110,102,88,12)}" fill="url(#${id}m)" stroke="${c3}" stroke-width="5" stroke-linejoin="round"/>`;
 else body=`<circle cx="110" cy="110" r="100" fill="url(#${id}m)" stroke="${c3}" stroke-width="2"/>`;
 const T=fit(o.title||'',138,22,13),N=fit(o.name||'Name fehlt',130,15,11);
 const date=(o.date?'am '+o.date:'')+(o.grade?' · Note '+o.grade:''),Dt=fit(date,108,12,9);
 const label=`Abzeichen ${o.title}${on?(o.name?' für '+o.name:'')+(o.date?' am '+o.date:''):', noch offen'}`;
 return `<svg class="medal mk-${kind}${on?' on':' off'}" viewBox="0 0 220 300" role="img" aria-label="${esc(label)}">
<defs>
<linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset=".45" stop-color="${c2}"/><stop offset=".55" stop-color="${on?L(c,.15):c2}"/><stop offset="1" stop-color="${c3}"/></linearGradient>
<radialGradient id="${id}f" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#eef2f6"/><stop offset="1" stop-color="#d5dde6"/></radialGradient>
<linearGradient id="${id}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${D(rib,.25)}"/><stop offset="1" stop-color="${rib}"/></linearGradient>
<linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<clipPath id="${id}c"><circle cx="110" cy="110" r="76"/></clipPath>
</defs>
<path d="M76 168 L50 286 L80 272 L98 298 L114 178Z" fill="url(#${id}r)"/><path d="M144 168 L170 286 L140 272 L122 298 L106 178Z" fill="url(#${id}r)"/>
<path d="M88 176 L68 272 M132 176 L152 272" stroke="${on?'rgba(255,255,255,.45)':'rgba(255,255,255,.08)'}" stroke-width="3"/>
${body}
<circle cx="110" cy="110" r="78" fill="${on?c3:'#0f172a'}"/>
<circle cx="110" cy="110" r="76" fill="${face}"/>
<circle cx="110" cy="110" r="69" fill="none" stroke="${on?c2:'#334155'}" stroke-width="1.5" stroke-dasharray="3 4"/>
<g clip-path="url(#${id}c)">${on?`<path d="M20 40 L200 40 L200 70 C150 90 70 60 20 95Z" fill="#fff" opacity=".35"/><rect class="shine" x="-60" y="20" width="40" height="190" fill="url(#${id}s)" transform="rotate(20 110 110)"/>`:''}</g>
<text x="110" y="62" text-anchor="middle" font-family='${F}' font-size="11" font-weight="600" fill="${soft}">${esc(sub)}</text>
<text x="110" y="${on?98:104}" text-anchor="middle" font-family='${F}' font-weight="800" font-size="${T.fs}" fill="${ink}"${T.attr}>${esc(o.title)}</text>
${on?`<path d="M62 110 H158" stroke="${c2}" stroke-width="2.5" stroke-linecap="round"/>
<text x="110" y="134" text-anchor="middle" font-family='${F}' font-weight="700" font-size="${N.fs}" fill="${ink}"${N.attr}>${esc(o.name||'Name fehlt')}</text>
<text x="110" y="154" text-anchor="middle" font-family='${F}' font-size="${Dt.fs}" fill="${soft}"${Dt.attr}>${esc(date)}</text>`
 :`<text x="110" y="134" text-anchor="middle" font-family='${F}' font-size="13" fill="${soft}">noch offen</text>`}
<circle cx="110" cy="22" r="21" fill="${on?c3:'#0f172a'}" stroke="${on?c1:'#334155'}" stroke-width="3"/>
<text x="110" y="30" text-anchor="middle" font-size="21" ${on?'':'opacity=".7"'}>${on?icon:'🔒'}</text>
</svg>`};

const st=document.createElement('style');
st.textContent=`.medal{overflow:visible}.medal.off{opacity:1!important;filter:none}
.medal.on{filter:drop-shadow(0 6px 14px rgba(0,0,0,.45))}
.medal .shine{animation:mdshine 3.2s ease-in-out 1 .3s both}
.medals button:hover .medal.on,.medals button:focus-visible .medal.on{transform:translateY(-4px) rotate(-2deg);transition:transform .2s}
.bslot .medal.on{animation:mdpop .6s cubic-bezier(.2,1.6,.4,1) both}
dialog .medal .shine{animation:mdshine 2.4s ease-in-out infinite .4s}
@keyframes mdshine{0%{transform:rotate(20deg) translateX(0)}60%,100%{transform:rotate(20deg) translateX(320px)}}
@keyframes mdpop{0%{transform:scale(.4);opacity:0}100%{transform:scale(1);opacity:1}}
@media (prefers-reduced-motion:reduce){.medal .shine,.bslot .medal.on{animation:none}.medal .shine{display:none}}`;
document.head.appendChild(st);
})();
