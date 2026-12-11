// ===== CONFIG: edit these =====
const CONFIG={email:'you@example.com'};
// Your projects for the More work collection. n=name, d=one line, t=tags (used for filters), c=accent colour, l=link
const PROJECTS=[
 {n:'Pulse',d:'Server-driven UI: a Flutter renderer, a backend and a visual CMS.',t:['Flutter','Backend','CMS'],c:'#4cc9f0',l:''},
 
 {n:'MediRem',d:'Medicine reminder app.',t:['Flutter','Mobile app'],c:'#22c1c3',l:''},
 {n:'Mohur',d:'Personal finance and expense tracking app.',t:['Flutter','Finance'],c:'#f7b733',l:''},
 {n:'CampusConnect',d:'Campus-only social app for students, built with a team.',t:['Flutter','Social','Team project'],c:'#8e2de2',l:''},
 {n:'MotionFlow',d:'Flutter animation and UI component package.',t:['Flutter','Package','Animation'],c:'#ff6a88',l:''},
 
 
 
];
// Paste each demo’s full HTML into `html` (inside the backticks), or set `src` to a hosted URL.
const DEMOS={medirem:{html:``,src:''},mohur:{html:``,src:''}};
// ==============================
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let cur='a',AC,os=[],on=false,counted=false;
const CH={a:[110,164.8,261.6,392],b:[87.3,130.8,220,329.6],c:[130.8,196,329.6,493.9],d:[110,164.8,220,329.6],e:[98,146.8,246.9,370],f:[116.5,174.6,277.2,415.3],g:[98,147,196,293.7]};
function chord(){if(AC)os.forEach((o,i)=>o.frequency.setTargetAtTime(CH[cur][i],AC.currentTime,1.3))}
$('#snd').onclick=e=>{on=!on;if(on&&!AC){AC=new(window.AudioContext||window.webkitAudioContext)();const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=900;const g=AC.createGain();g.gain.value=.07;f.connect(g);g.connect(AC.destination);os=CH.a.map((x,i)=>{const o=AC.createOscillator();o.type='triangle';o.detune.value=(i-1.5)*6;o.frequency.value=CH[cur][i];o.connect(f);o.start();return o})}
 if(AC)on?AC.resume():AC.suspend();e.currentTarget.textContent=on?'Sound on':'Sound off'};
// real demos replace the mock screens
$$('.dev[data-demo]').forEach(d=>{const c=DEMOS[d.dataset.demo];if(c&&(c.html||c.src)){const f=document.createElement('iframe');f.title=d.dataset.demo+' demo';f.setAttribute('sandbox','allow-scripts allow-same-origin allow-forms');c.html?f.srcdoc=c.html:f.src=c.src;d.querySelector('.scr').replaceChildren(f)}});
// scenes
const S=$$('.s');
$('#dots').innerHTML=S.map((s,i)=>`<button aria-label="${s.dataset.t}" title="${s.dataset.t}"></button>`).join('');
const D=$$('#dots button');D.forEach((b,i)=>b.onclick=()=>S[i].scrollIntoView({behavior:'smooth'}));
function count(){const el=$('#n');let v=0;const t=setInterval(()=>{v+=612;if(v>=18240){v=18240;clearInterval(t)}el.textContent=v.toLocaleString('en-IN')},40)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const s=e.target;s.classList.add('in');document.body.style.background=s.dataset.bg;cur=s.dataset.c;chord();setPal(cur);D.forEach((b,i)=>b.classList.toggle('on',S[i]===s));if(cur==='c'&&!counted){counted=true;count()}}}),{rootMargin:'-45% 0px -45% 0px'});
S.forEach(s=>io.observe(s));
// live generative backdrop (WebGL, no files needed)
const PAL={a:[[.04,.06,.13],[.16,.2,.5],[.45,.25,.85]],b:[[.02,.15,.17],[.05,.5,.48],[.3,.85,.75]],c:[[.16,.1,.02],[.55,.36,.05],[.95,.65,.15]],d:[[.06,.04,.14],[.3,.12,.5],[.95,.3,.6]],e:[[.08,.04,.18],[.3,.15,.65],[.75,.4,.95]],f:[[.18,.04,.1],[.55,.12,.3],[1,.55,.35]],g:[[.03,.07,.12],[.08,.25,.4],[.3,.6,.9]]};
let tp=PAL.a.flat(),cp=tp.slice(),mx=.5,my=.5,tx=.5,ty=.5;const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function setPal(k){tp=PAL[k].flat()}
const cv=$('#gl'),gl=cv.getContext('webgl');
if(gl){const FS=`precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;uniform vec3 a,b,c;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,s=.5;for(int i=0;i<4;i++){v+=s*n(p);p*=2.;s*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=(gl_FragCoord.xy-.5*r)/r.y;p+=(m-.5)*.2;float tt=t*.07;
vec2 q=vec2(fbm(p*1.6+tt),fbm(p*1.6-tt+5.2));vec2 w=vec2(fbm(p*1.6+q*2.+tt*1.3+1.7),fbm(p*1.6+q*2.-tt+8.3));float f=fbm(p*1.4+w*2.);
vec3 col=mix(a,b,clamp(f*1.6,0.,1.));col=mix(col,c,clamp(length(q)*.9,0.,1.)*.65);col*=.72+.5*f;col*=1.-1.1*dot(uv-.5,uv-.5);gl_FragColor=vec4(col,1.);}`;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
 const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const lc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lc);gl.vertexAttribPointer(lc,2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(pr,n),ur=U('r'),ut=U('t'),um=U('m'),ua=U('a'),ub=U('b'),uc=U('c');
 const rz=()=>{cv.width=Math.max(2,innerWidth*.5);cv.height=Math.max(2,innerHeight*.5);gl.viewport(0,0,cv.width,cv.height)};rz();addEventListener('resize',rz);
 const frame=ms=>{for(let i=0;i<9;i++)cp[i]+=(tp[i]-cp[i])*.04;mx+=(tx-mx)*.05;my+=(ty-my)*.05;gl.uniform2f(ur,cv.width,cv.height);gl.uniform1f(ut,ms/1000);gl.uniform2f(um,mx,my);gl.uniform3f(ua,cp[0],cp[1],cp[2]);gl.uniform3f(ub,cp[3],cp[4],cp[5]);gl.uniform3f(uc,cp[6],cp[7],cp[8]);gl.drawArrays(gl.TRIANGLES,0,3);if(!RM)requestAnimationFrame(frame)};requestAnimationFrame(frame)}
// depth: ghost type and floating fragments move at different speeds
const spot=$('#spot');let ticking=false;
function par(){ticking=false;S.forEach(s=>{const p=s.getBoundingClientRect().top/innerHeight;s.style.setProperty('--gx',(p*-14)+'vw');s.querySelectorAll('.fl').forEach(f=>{const d=+f.dataset.d;f.style.transform=`translate3d(${(mx-.5)*d*-60}px,${p*d*-90+(my-.5)*d*-40}px,0)`})})}
const req=()=>{if(!ticking){ticking=true;requestAnimationFrame(par)}};
addEventListener('scroll',req,{passive:true});
addEventListener('pointermove',e=>{tx=e.clientX/innerWidth;ty=1-e.clientY/innerHeight;spot.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;req()});par();
// More work collection: cards and filters
$('#chips').innerHTML=['All',...new Set(PROJECTS.flatMap(p=>p.t))].map((t,i)=>`<button class="chip${i?'':' on'}" data-t="${t}">${t}</button>`).join('');
$('#pg').innerHTML=PROJECTS.map((p,i)=>`<${p.l?'a':'div'} class="card" style="--c:${p.c};--i:${i}"${p.l?` href="${p.l}" target="_blank" rel="noopener"`:''} data-t="${p.t.join('|')}"><h3>${p.n}</h3><p>${p.d}</p><div class="tags">${p.t.map(x=>`<span>${x}</span>`).join('')}</div></${p.l?'a':'div'}>`).join('');
$('#chips').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;$$('.chip').forEach(c=>c.classList.toggle('on',c===b));$$('.card').forEach(c=>{const ok=b.dataset.t==='All'||c.dataset.t.split('|').includes(b.dataset.t);c.classList.toggle('hide',!ok);if(ok)c.hidden=false;else setTimeout(()=>{if(c.classList.contains('hide'))c.hidden=true},260)})};
$$('.mt').forEach(a=>a.href='mailto:'+CONFIG.email+'?subject='+encodeURIComponent('Hello Vir'));
// craft: headline letters react to the pointer
const h=$('#h');h.innerHTML=h.textContent.split(' ').map(w=>`<span style="white-space:nowrap">${[...w].map(c=>`<span>${c}</span>`).join('')}</span>`).join(' ');
const L=$$('#h span span');
addEventListener('pointermove',e=>{L.forEach(s=>{const r=s.getBoundingClientRect(),d=Math.hypot(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2)),k=Math.max(0,1-d/150);s.style.transform=`translateY(${-k*16}px) scale(${1+k*.2})`;s.style.color=k>.4?'#9fb4ff':''})});
// craft: phones tilt toward the pointer
$$('.s').forEach(s=>{const t=s.querySelector('.tw');if(!t)return;s.addEventListener('pointermove',e=>{const r=s.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform=`perspective(1000px) rotateY(${x*10}deg) rotateX(${-y*8}deg)`});s.addEventListener('pointerleave',()=>t.style.transform='')});
// interactions
$$('.lk').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
const FX=[[{transform:'translateY(0)'},{transform:'translateY(-60px)'},{transform:'translateY(0)'}],[{transform:'rotate(0)'},{transform:'rotate(360deg)'}],[{transform:'scale(1)'},{transform:'scale(1.6)'},{transform:'scale(1)'}],[{transform:'translateX(-90px)'},{transform:'translateX(90px)'}]];
$$('.fx').forEach(b=>b.onclick=()=>$('#bx').animate(FX[+b.dataset.f],{duration:800,easing:'cubic-bezier(.34,1.56,.64,1)'}));
// ripple on buttons
$$('.cta').forEach(b=>b.addEventListener('click',e=>{const r=b.getBoundingClientRect(),z=Math.max(r.width,r.height),i=document.createElement('i');i.style.cssText=`width:${z}px;height:${z}px;left:${e.clientX-r.left-z/2}px;top:${e.clientY-r.top-z/2}px`;b.appendChild(i);setTimeout(()=>i.remove(),700)}));
// contact links
const mail=(sub,body)=>`mailto:${CONFIG.email}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`;
$('#m1').onclick=e=>{e.preventDefault();location.href=mail('Flutter role','Hi Vir, I’d like to talk about a role.\n\nCompany:\nRole:\nLink:')};
$('#m2').onclick=e=>{e.preventDefault();location.href=mail('App project','Hi Vir, I have an app idea.\n\nWhat it does:\nWho it’s for:\nTarget date:')};
