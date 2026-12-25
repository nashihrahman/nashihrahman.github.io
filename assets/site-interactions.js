'use strict';

(function(){'use strict';const W=1366,H=768,html=document.documentElement,normal=document.getElementById('site-normal-css'),desktop=document.getElementById('site-desktop-css'),touch=matchMedia('(pointer: coarse) and (hover: none)');let active=false,lastKey='';function update(){const w=html.clientWidth||innerWidth,h=html.clientHeight||innerHeight;const wide=matchMedia('(min-width: 901px)').matches;const mobileUA=/Android.*Mobile|iPhone|iPod/i.test(navigator.userAgent);const phoneHint=w>screen.width*1.2||!mobileUA;active=touch.matches&&wide&&phoneHint;const z=Math.min(1,w/W),key=[active,w,h].join(':');if(key!==lastKey){lastKey=key;html.classList.toggle('desktop-overview',active);if(active){html.style.setProperty('--desktop-overview-zoom',String(z));html.style.setProperty('--desktop-overview-page-height',Math.floor(h/z)+'px');if(normal.media!=='not all')normal.media='not all';if(desktop.media!=='all')desktop.media='all';}else{if(normal.media!=='all')normal.media='all';if(desktop.media!=='not all')desktop.media='not all';html.style.removeProperty('--desktop-overview-zoom');html.style.removeProperty('--desktop-overview-page-height');}}}update();addEventListener('resize',update);touch.addEventListener?.('change',update);document.addEventListener('DOMContentLoaded',()=>{setTimeout(()=>{update();const menu=document.querySelector('.menu-toggle'),links=document.querySelector('.site-links');if(!menu||!links)return;const key='site-nav-open';function label(){menu.setAttribute('aria-label',menu.getAttribute('aria-expanded')==='true'?'Close navigation menu':'Open navigation menu');}function remember(){if(!active&&touch.matches){try{sessionStorage.setItem(key,menu.getAttribute('aria-expanded')==='true'?'1':'0');}catch{}}label();}if(!active&&touch.matches){try{if(sessionStorage.getItem(key)==='1'&&menu.getAttribute('aria-expanded')!=='true'){links.classList.add('menu-open');menu.setAttribute('aria-expanded','true');}}catch{}}label();menu.addEventListener('click',remember);document.addEventListener('keydown',e=>{if(e.key==='Escape')remember();});new MutationObserver(label).observe(menu,{attributes:true,attributeFilter:['aria-expanded']});},0);});})();
// Public-only progressive enhancement. No fetch, analytics, manager API, or user HTML insertion.
(() => {
 const root=document.documentElement, body=document.body;
 if(!body.classList.contains('public-site'))return;
 const q=s=>document.querySelector(s), qa=s=>Array.from(document.querySelectorAll(s));
 const theme=q('.theme-toggle'), menu=q('.menu-toggle'), links=q('#public-links');
 body.classList.add('public-enhanced');
 let dark=false;try{dark=localStorage.getItem('nr-public-theme')==='dark';}catch{}
 function paintTheme(){root.classList.toggle('public-dark',dark);if(theme){theme.setAttribute('aria-pressed',String(dark));theme.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');theme.textContent=dark?'☀':'◐';}}
 paintTheme();if(theme){theme.hidden=false;theme.addEventListener('click',()=>{dark=!dark;paintTheme();try{localStorage.setItem('nr-public-theme',dark?'dark':'light');}catch{}});}
 if(menu&&links){menu.hidden=false;function setOpen(open){links.classList.toggle('menu-open',open);menu.setAttribute('aria-expanded',String(open));}menu.addEventListener('click',()=>setOpen(menu.getAttribute('aria-expanded')!=='true'));links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setOpen(false);menu.focus();}});}
 const tools=q('.journal-tools'),search=q('#journal-search'),cat=q('#journal-category'),status=q('#journal-status'),clear=q('#journal-clear');
 if(tools&&search&&cat&&status){
  const cards=qa('#journal-results .entry').map(el=>({el,category:el.querySelector('.eyebrow')?.textContent.trim()||'',text:el.textContent.toLocaleLowerCase()}));
  for(const value of [...new Set(cards.map(c=>c.category).filter(Boolean))].sort((a,b)=>a.localeCompare(b))){const option=document.createElement('option');option.value=value;option.textContent=value;cat.append(option);}
  function filter(){let count=0;const term=search.value.trim().toLocaleLowerCase();for(const c of cards){const matches=(!cat.value||c.category===cat.value)&&(!term||c.text.includes(term));c.el.hidden=!matches;if(matches)count++;}status.textContent=count?`${count} of ${cards.length} ${cards.length===1?'note':'notes'} shown`:cards.length?'No notes match your search.':'No published notes yet.';}
  tools.hidden=false;search.addEventListener('input',filter);cat.addEventListener('change',filter);if(clear)clear.addEventListener('click',()=>{search.value='';cat.value='';filter();search.focus();});filter();
 }
 const choose=q('#concept-select'), slider=q('#concept-slider'), svg=q('#concept-svg'), note=q('#concept-note'), controls=q('.concept-controls');
 if(choose&&slider&&svg&&note&&controls){
  const descriptions={recognition:['Move through guest approach, reversible association and release. Position is illustrative, not a measure of affinity.','Host and guest schematic','Recognition cycle position'],assembly:['Separate building blocks form an ordered arrangement. This is not a molecular dynamics simulation.','Building block assembly schematic','Illustrative assembly stage'],synthesis:['Symbolic building blocks are brought together. No reaction mechanism or conditions are implied.','Joining building blocks schematic','Building block position'],transport:['A symbolic carrier binds an anion, crosses the bilayer and releases it. Charge balance, driving forces and kinetics are not represented.','Anion movement across a membrane schematic','Position across membrane']};
  const NS='http://www.w3.org/2000/svg';
  const elem=(tag,attrs={},text)=>{const el=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));if(text!==undefined)el.textContent=text;svg.append(el);return el;};
  // V0.7A.1: Fit the entire moving transport model above the actual homepage controls.
 // Keep relative molecular geometry and ambient particles unchanged. Only desktop home uses this fit.
 function transportFrame(start,rotation,distance,aspect){
  const height=Math.max(1,cv.clientHeight),canvasRect=cv.getBoundingClientRect(),controlRect=controls.getBoundingClientRect?.();
  const top=12/height,bottom=clamp(((controlRect&&controlRect.top>canvasRect.top?controlRect.top-canvasRect.top:height*.8)-16)/height,top+.1,.96);
  const left=.50,right=.97,target=.64,baseLift=48/height;
  // Bounds in normalized screen coordinates, including projected sphere radii.
  function bounds(scale){let l=Infinity,r=-Infinity,a=Infinity,b=-Infinity;for(let j=start*8;j<n*8;j+=8){if(D[j+7]<.02)continue;
   const x=D[j],y=D[j+1],z=D[j+2],rad=D[j+3],qx=scale*(rotation[0]*x+rotation[3]*y+rotation[6]*z),qy=scale*(rotation[1]*x+rotation[4]*y+rotation[7]*z),qz=scale*(rotation[2]*x+rotation[5]*y+rotation[8]*z),w=distance-qz;
   if(w<=1)return {l:-Infinity,r:Infinity,a:-Infinity,b:Infinity};
   const px=(1+3.17*qx/aspect/w+.38)/2,py=(1-3.17*qy/w)/2,ry=rad*scale*3.17/w/2,rx=ry/aspect;
   l=Math.min(l,px-rx);r=Math.max(r,px+rx);a=Math.min(a,py-ry);b=Math.max(b,py+ry);
  }return {l,r,a,b};}
  const fits=q=>q.l>=left&&q.r<=right&&q.b-q.a<=bottom-top;
  let scale=target,q=bounds(scale);if(!fits(q)){let lo=0,hi=target;for(let i=0;i<8;i++){const mid=(lo+hi)/2;if(fits(bounds(mid)))lo=mid;else hi=mid;}scale=lo;q=bounds(scale);}
  // Shift only when needed to keep the full carrier path inside the available space.
  const lift=clamp(baseLift,q.b-bottom,q.a-top);
  return {scale,lift:2*lift};
 }
 function draw(){const key=Object.hasOwn(descriptions,choose.value)?choose.value:'recognition';const n=Number(slider.value),f=Number.isFinite(n)?Math.min(1,Math.max(0,n/100)):0;svg.replaceChildren();const stroke='#427970',pale='#a9c9c1';const circle=(x,y,r,fill=pale)=>elem('circle',{cx:x,cy:y,r,fill,stroke,'stroke-width':2});const path=d=>elem('path',{d,stroke,fill:'none','stroke-width':3,'stroke-linecap':'round'});const text=(x,y,t)=>elem('text',{x,y,fill:'#142632','text-anchor':'middle','font-size':14,'font-weight':700},t);
   if(key==='recognition'){elem('path',{d:'M98 37 Q45 95 107 155 Q170 204 233 155 Q295 95 242 37',fill:'none',stroke,'stroke-width':9,'stroke-linecap':'round'});const progress=f<.4?f/.4:f<=.65?1:(1-f)/.35;const y=25+progress*95;if(progress>.85)elem('path',{d:`M105 118L170 ${y}L235 118`,fill:'none',stroke:'#729d98','stroke-dasharray':'4 5','stroke-width':2});circle(170,y,21);text(170,y+5,'Cl⁻');}
   else if(key==='assembly'){for(let i=0;i<12;i++){const a=i*2.4,x0=170+Math.cos(a)*(65+i%4*20),y0=100+Math.sin(a)*(45+i%3*14),x1=90+i%4*53,y1=47+Math.floor(i/4)*53,x=x0*(1-f)+x1*f,y=y0*(1-f)+y1*f;elem('rect',{x:x-16,y:y-13,width:32,height:26,rx:8,fill:i%2?'#729d98':pale,stroke,'stroke-width':1.5,transform:`rotate(${(1-f)*i*23} ${x} ${y})`});}}
   else if(key==='synthesis'){const dx=70*(1-f);path(`M${114-dx} 70l26-15 26 15v30l-26 15-26-15z M${174+dx} 100l26-15 26 15v30l-26 15-26-15z`);if(f>.8)path('M166 100h8');circle(140-dx,85,9);circle(200+dx,115,9);}
   else{for(let x=25;x<=315;x+=29){circle(x,65,8);circle(x,135,8);elem('path',{d:`M${x-3} 73v22m6-22v22M${x-3} 127v-22m6 22v-22`,fill:'none',stroke:'#729d98'});}const y=20+160*f;const cy=35+130*Math.min(1,Math.max(0,(f-.12)/.76));elem('path',{d:`M145 ${cy-14} Q139 ${cy+19} 170 ${cy+23} Q201 ${cy+19} 195 ${cy-14}`,stroke:'#263c39',fill:'none','stroke-width':5,'stroke-linecap':'round'});circle(170,y,12);text(170,y+5,'A−');}
   note.textContent=descriptions[key][0];svg.setAttribute('aria-label',descriptions[key][1]);slider.setAttribute('aria-label',descriptions[key][2]);
  }
  controls.hidden=false;choose.addEventListener('change',()=>{slider.value='35';draw();});slider.addEventListener('input',draw);draw();
 }
})();


// V0.5B/6A: adapted from the user-supplied Claude WebGL2 prototype.
// Idealized model coordinates, explicit chemical topology. No network or external runtime.
(() => {
 const cv=document.querySelector('#molecule-canvas');if(!cv||!document.body.classList.contains('public-site'))return;
 const art=cv.closest('.hero-art'), controls=art.querySelector('.molecule-controls'), cap=art.querySelector('.molecule-caption'), hero=cv.closest('.home-hero')||art;
 const $=s=>art.querySelector(s), btns=Array.from(art.querySelectorAll('[data-molecule]'));
 const cfg=art.dataset, advanced=cfg.mode==='explorer', allowed=advanced?[0,1,2,3]:[0,3], clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 const CAP=['Calix[4]pyrrole · four pyrrole N–H donors · conceptual chloride recognition.','Calix[4]arene · hypothetical lower-rim O–H···Cl⁻ association; not a verified complex.','Isophthalamide · two amide N–H donors · conceptual chloride recognition.','Anion carrier · schematic bilayer cutaway, not a pore. Charge compensation and kinetics are not modelled. Future research interest.'];
 const MAX=7500,D=new Float32Array(MAX*8);let K;
 const original={C:[.78,.14,.18],H:[.96,.96,.95],N:[.2,.35,.8],O:[.92,.63,.1],Cl:[.3,.62,.36],Na:[.55,.55,.78],d:[.84,.94,.89],hd:[.48,.72,.64],tl:[.3,.52,.49]};
 const conventional={...original,C:[.55,.58,.61],N:[.19,.31,.88],O:[.90,.13,.12],Cl:[.18,.76,.30]};
 // V0.7A.2: homepage-only slate-blue membrane palette; keep atom and explorer colours.
 const homeMembrane={hd:[143/255,168/255,174/255],tl:[111/255,135/255,142/255]};
 const pal=()=>{K={...(cfg.palette==='conventional'?conventional:original),...(!advanced?homeMembrane:{}),d:light()?[.12,.28,.3]:[.84,.94,.89]};};
 const light=()=>cfg.appearance==='light'||(cfg.appearance==='theme'&&!document.documentElement.classList.contains('public-dark'));
const VS=advanced?"#version 300 es\nlayout(location=0)in vec3 p;layout(location=1)in float r;layout(location=2)in vec4 c;\nuniform mat3 uR;uniform float uD,uAsp,uH,uOff,uLift,uLiftStart,uLiftEnd,uTransportStart,uTransportScale,uTransportLift;\nout vec4 vC;out float vR,vZ;\nconst float F=3.17,N=1.,FR=400.;\nvoid main(){float idx=float(gl_VertexID);float scale=idx>=uTransportStart?uTransportScale:1.;vec3 q=uR*(p*scale);q.z-=uD;float w=-q.z;\nfloat A=(FR+N)/(FR-N),B=2.*FR*N/(FR-N);\n// V0.6F: screen-space lift for the homepage recognition complex only.\nfloat lift=(idx>=uLiftStart&&idx<uLiftEnd)?uLift:0.;\nif(idx>=uTransportStart)lift+=uTransportLift;\ngl_Position=vec4(F*q.x/uAsp+uOff*w,F*q.y+lift*w,-A*q.z-B,w);\ngl_PointSize=max(1.,r*scale*F*uH/w);vC=c;vR=r*scale;vZ=q.z;}":"#version 300 es\nlayout(location=0)in vec3 p;layout(location=1)in float r;layout(location=2)in vec4 c;\nuniform mat3 uR;uniform float uD,uAsp,uH,uOff,uLift,uLiftStart,uLiftEnd,uTransportStart,uTransportScale,uTransportLift;\nlayout(location=3)in vec2 corner;out vec4 vC;out float vR,vZ;out vec2 vCorner;uniform vec2 uRes;uniform float uBaseIndex;\nconst float F=3.17,N=1.,FR=400.;\nvoid main(){float idx=float(gl_InstanceID)+uBaseIndex;float scale=idx>=uTransportStart?uTransportScale:1.;vec3 q=uR*(p*scale);q.z-=uD;float w=-q.z;\nfloat A=(FR+N)/(FR-N),B=2.*FR*N/(FR-N);\n// V0.6F: screen-space lift for the homepage recognition complex only.\nfloat lift=(idx>=uLiftStart&&idx<uLiftEnd)?uLift:0.;\nif(idx>=uTransportStart)lift+=uTransportLift;\ngl_Position=vec4(F*q.x/uAsp+uOff*w,F*q.y+lift*w,-A*q.z-B,w);\nfloat spriteSize=max(1.,r*scale*F*uH/w);vCorner=vec2(corner.x,-corner.y);gl_Position.xy+=corner*spriteSize/uRes*w;vC=c;vR=r*scale;vZ=q.z;}";
 const FS=advanced?"#version 300 es\nprecision highp float;\nin vec4 vC;in float vR,vZ;uniform vec2 uRes;uniform float uD,uNarrow,uLt;out vec4 o;\nconst float N=1.,FR=400.;\nvoid main(){vec2 c=gl_PointCoord*2.-1.;float d=length(c);if(d>1.)discard;\nfloat bl=clamp(abs(vZ+uD)/(uD*.6),0.,1.);bl=bl*bl;\nfloat edge=1.-smoothstep(.97-bl*.8,1.,d);\nfloat zz=sqrt(1.-d*d);vec3 n=vec3(c.x,-c.y,zz);\nvec3 L=normalize(vec3(-.45,.6,.65));float df=max(dot(n,L),0.);\nfloat sp=pow(max(dot(reflect(-L,n),vec3(0,0,1)),0.),36.);\nfloat rim=pow(1.-zz,3.);\nvec3 col=vC.rgb*(.3+.8*df)+sp*.35*(1.-bl)+rim*vec3(.2,.38,.36)*.5*(1.-uLt);col*=1.-.5*rim*uLt;\nfloat fx=gl_FragCoord.x/uRes.x;float fade=mix(.035+.965*smoothstep(.17,.57,fx),1.,uNarrow);\nfloat a=vC.a*edge*fade*(1.-.5*bl);if(a<.02)discard;\no=vec4(col*a,a);\nfloat ze=vZ+vR*zz;float A=(FR+N)/(FR-N),B=2.*FR*N/(FR-N);\ngl_FragDepth=((-A*ze-B)/(-ze))*.5+.5;}":"#version 300 es\nprecision highp float;\nin vec4 vC;in float vR,vZ;in vec2 vCorner;uniform float uAmbient;uniform vec2 uRes;uniform float uD,uNarrow,uLt;out vec4 o;\nconst float N=1.,FR=400.;\nvoid main(){vec2 c=vCorner;float d=length(c);float pixelEdge=max(fwidth(d),.001);if(d>1.)discard;\nfloat bl=clamp(abs(vZ+uD)/(uD*.6),0.,1.);bl=bl*bl*uAmbient;\nfloat aa=pixelEdge;float edge=1.-smoothstep(1.-max(aa,bl*.8),1.,d);\nfloat zz=sqrt(1.-d*d);vec3 n=vec3(c.x,-c.y,zz);\nvec3 L=normalize(vec3(-.45,.6,.65));float df=max(dot(n,L),0.);\nfloat sp=pow(max(dot(reflect(-L,n),vec3(0,0,1)),0.),36.);\nfloat rim=pow(1.-zz,3.);\nvec3 col=vC.rgb*(.3+.8*df)+sp*.35*(1.-bl)+rim*vec3(.2,.38,.36)*.5*(1.-uLt);col*=1.-.5*rim*uLt;\nfloat fx=gl_FragCoord.x/uRes.x;float fade=mix(.035+.965*smoothstep(.17,.57,fx),1.,uNarrow);\nfloat a=vC.a*edge*fade*(1.-.5*bl);if(a<.02)discard;\no=vec4(col*a,a);\nfloat ze=vZ+vR*zz;float A=(FR+N)/(FR-N),B=2.*FR*N/(FR-N);\ngl_FragDepth=((-A*ze-B)/(-ze))*.5+.5;}";

 // MODEL_START
const RD={C:.5,H:.3,N:.48,O:.46};
let SM=0;const RA=[1,3,.32],RB=[1,0,1.5];
let n=0;const P=(x,y,z,r,c,a)=>{if(n>=MAX||a<.01)return;const o=n++*8;D[o]=x;D[o+1]=y;D[o+2]=z;D[o+3]=r;D[o+4]=c[0];D[o+5]=c[1];D[o+6]=c[2];D[o+7]=a};
const ss=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
/* Idealized N,N′-dimethylisophthalamide model; coordinates are illustrative. */
const A=[],iHN=[],add=(e,x,y,z)=>A.push({e,p:[x,y-2.5,z]});
for(let k=0;k<6;k++){const a=(90+60*k)*Math.PI/180;add('C',1.4*Math.cos(a),1.4*Math.sin(a),0);if(k!=1&&k!=5)add('H',2.48*Math.cos(a),2.48*Math.sin(a),0)}
[-1,1].forEach(s=>{add('C',s*2.51,1.45,0);add('O',s*3.66,1.05,0);add('N',s*2.2,2.75,0);iHN.push(A.length);add('H',s*1.3,3.25,0);add('C',s*2.9,4.1,0);
[[-s*.71,.82,0],[s*.62,.05,.88],[s*.62,.05,-.88]].forEach(o=>add('H',s*2.9+o[0],4.1+o[1],o[2]))});
const B=[];const bond=(i,j,o=1)=>B.push([i,j,o]);
 // Benzene Kekule connectivity; substituted at the two meta positions.
 const ring=[0,2,3,5,7,9];for(let k=0;k<6;k++)bond(ring[k],ring[(k+1)%6],k%2?1:2);
 for(const [i,j] of [[0,1],[3,4],[5,6],[7,8]])bond(i,j);
 for(const [r,k] of [[2,10],[9,18]]){bond(r,k);bond(k,k+1,2);bond(k,k+2);bond(k+2,k+3);bond(k+2,k+4);for(let j=5;j<8;j++)bond(k+4,k+j);}

const GB=[0,2.65,0];
function rec(ox,oy,az,ay,al,b,dir,dist,t,ga){
 const ca=Math.cos(az),sa=Math.sin(az),cy=Math.cos(ay),sy=Math.sin(ay);
 const T=p=>{const x=p[0]*ca-p[1]*sa,y=p[0]*sa+p[1]*ca,z=p[2];return[x*cy+z*sy+ox,y+oy,-x*sy+z*cy]};
 const W=A.map(a=>T(a.p));
 A.forEach((a,i)=>P(W[i][0],W[i][1],W[i][2],RD[a.e]*RA[SM],K[a.e],al));
 B.forEach(([i,j])=>{for(let f=1;f<6&&RB[SM];f++){const u=f/6,e=A[u<.5?i:j].e;P(W[i][0]+(W[j][0]-W[i][0])*u,W[i][1]+(W[j][1]-W[i][1])*u,W[i][2]+(W[j][2]-W[i][2])*u,.14*RB[SM],K[e],al)}});
 const q=1-b,g=T([GB[0]+dir[0]*dist*q+Math.sin(t*1.3)*.5*q,GB[1]+dir[1]*dist*q+Math.cos(t*1.1)*.5*q,GB[2]+dir[2]*dist*q]);
 P(g[0],g[1],g[2],.95*(SM==1?1.7:1),K.Cl,al*ga);
 const h=ss((b-.85)/.15)*al*ga;
 if(h>.02)iHN.forEach(i=>[.25,.45,.65,.85].forEach(f=>P(W[i][0]+(g[0]-W[i][0])*f,W[i][1]+(g[1]-W[i][1])*f,W[i][2]+(g[2]-W[i][2])*f,.1,K.d,h*.9)));
}
const dn=(v)=>{const l=Math.hypot(...v);return v.map(x=>x/l)};
const dir=dn([.45,.72,.54]);
function S1(t,al){const s=t%16,b=s<6?ss(s/6):s<10?1:1-ss((s-10)/6);
 rec(0,0,.07*Math.sin(t*.7),.12*Math.sin(t*.5),al,b,dir,11,t,1)}
function S2(t,al){const s=t%30;let y=22,b=0,ga=1,fl=0;
 if(s<5){b=ss(s/5);ga=ss(s/1.5)}
 else if(s<7)b=1;
 else if(s<17){b=1;y=22-44*ss((s-7)/10);fl=ss((s-10)/4)}
 else if(s<22){y=-22;b=1-ss((s-17)/5);fl=1}
 else{y=-22+44*ss((s-22)/8);fl=1-ss((s-22)/8);ga=1-ss((s-22)/3)}
 // Enlarge the local carrier model (including its guest and contact markers), not the bilayer or translation path.
 const localScale=advanced?1:1.16,T=mtilt(-(.9+.2*Math.sin(t*.3))-Math.PI*fl,t*.14,0,y);
 drw(PY,p=>T(p.map(v=>v*localScale)),al,b,ga,t,13,localScale)}
/* Idealized octamethylcalix[4]pyrrole and parent calix[4]arene model coordinates. */
const vv=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],nm=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function mkm(kind){const A=[],iH=[],MP=[],X=[],Y=[],cad=(e,p)=>(A.push({e,p}),A.length-1);let gz;
 if(!kind){
  for(let k=0;k<4;k++){const f=k*Math.PI/2,r=[Math.cos(f),Math.sin(f),0],t=[-Math.sin(f),Math.cos(f),0],v=[-.574*r[0],-.574*r[1],.819],N=[2.34*r[0],2.34*r[1],0];
   const q=(u,w)=>[0,1,2].map(i=>N[i]+u*t[i]+w*v[i]);
   cad('N',q(0,0));iH.push(cad('H',q(0,1.01)));
   Y.push(cad('C',q(-1.09,-.83)));X.push(cad('C',q(1.09,-.83)));
   [-1,1].forEach(m=>{cad('C',q(m*.7,-2.15));cad('H',q(m*1.39,-2.98))});MP.push(q(2.47,-.23))}
  for(let k=0;k<4;k++){const m=MP[k];cad('C',m);const u1=nm(vv(A[X[k]].p,m)),u2=nm(vv(A[Y[(k+1)%4]].p,m)),bs=nm([0,1,2].map(i=>-(u1[i]+u2[i]))),pp=nm(cr(u1,u2));
   [1,-1].forEach(sg=>{const d=[0,1,2].map(i=>bs[i]*.577+sg*pp[i]*.816),c=[0,1,2].map(i=>m[i]+d[i]*1.54);cad('C',c);
    const e1=nm(cr(d,Math.abs(d[2])<.9?[0,0,1]:[1,0,0])),e2=cr(d,e1);
    [0,2.094,4.189].forEach(a=>cad('H',[0,1,2].map(i=>c[i]+d[i]*.364+1.028*(Math.cos(a)*e1[i]+Math.sin(a)*e2[i]))))})}
  A.forEach(a=>a.p[2]-=.9);gz=1.41;
 }else{
  const CL=[0,0,-3.72];
  for(let k=0;k<4;k++){const f=k*Math.PI/2,r=[Math.cos(f),Math.sin(f),0],t=[-Math.sin(f),Math.cos(f),0],w=[.596*r[0],.596*r[1],.803],P0=[2.55*r[0],2.55*r[1],0];
   const q=(u,v)=>[0,1,2].map(i=>P0[i]+u*t[i]+v*w[i]);
   cad('C',q(0,0));X.push(cad('C',q(1.21,.7)));Y.push(cad('C',q(-1.21,.7)));
   cad('C',q(1.21,2.1));cad('C',q(-1.21,2.1));cad('C',q(0,2.8));
   cad('H',q(2.15,2.64));cad('H',q(-2.15,2.64));cad('H',q(0,3.88));
   const o=q(0,-1.36),d=nm(vv(CL,o));cad('O',o);iH.push(cad('H',[0,1,2].map(i=>o[i]+.96*d[i])));MP.push(q(2.52,-.055))}
  for(let k=0;k<4;k++){const m=MP[k];cad('C',m);const u1=nm(vv(A[X[k]].p,m)),u2=nm(vv(A[Y[(k+1)%4]].p,m)),bs=nm([0,1,2].map(i=>-(u1[i]+u2[i]))),pp=nm(cr(u1,u2));
   [1,-1].forEach(sg=>cad('H',[0,1,2].map(i=>m[i]+1.09*(bs[i]*.577+sg*pp[i]*.816))))}
  A.forEach(a=>a.p[2]=-(a.p[2]-.6));gz=4.32;
 }
 const B=[];const bond=(i,j,o=1)=>B.push([i,j,o]);
 for(let k=0;k<4;k++){
  if(!kind){const a=k*8,m=32+k*9;bond(a,a+1);bond(a,a+2);bond(a,a+3);bond(a+2,a+4,2);bond(a+4,a+6);bond(a+6,a+3,2);bond(a+4,a+5);bond(a+6,a+7);bond(m,X[k]);bond(m,Y[(k+1)%4]);for(const j of [m+1,m+5]){bond(m,j);for(let h=1;h<=3;h++)bond(j,j+h);}}
  else{const a=k*11,m=44+k*3,ring=[a,a+1,a+3,a+5,a+4,a+2];for(let j=0;j<6;j++)bond(ring[j],ring[(j+1)%6],j%2?1:2);bond(a+3,a+6);bond(a+4,a+7);bond(a+5,a+8);bond(a,a+9);bond(a+9,a+10);bond(m,X[k]);bond(m,Y[(k+1)%4]);bond(m,m+1);bond(m,m+2);}
 }

 return{A,B,iH,gz}}
const PY=mkm(0),AR=mkm(1);
function mtilt(ty,sp,ox,oy){const cx=Math.cos(ty),sx=Math.sin(ty),c2=Math.cos(sp),s2=Math.sin(sp);
 return p=>{const y=p[1]*cx-p[2]*sx,z=p[1]*sx+p[2]*cx,x=p[0];return[x*c2+z*s2+ox,y+oy,-x*s2+z*c2]}}
function drw(M,T,al,b,ga,t,dist,localScale=1){const W=M.A.map(a=>T(a.p));
 M.A.forEach((a,i)=>P(W[i][0],W[i][1],W[i][2],RD[a.e]*RA[SM]*localScale,K[a.e],al));
 M.B.forEach(([i,j])=>{for(let f=1;f<6&&RB[SM];f++){const u=f/6,e=M.A[u<.5?i:j].e;P(W[i][0]+(W[j][0]-W[i][0])*u,W[i][1]+(W[j][1]-W[i][1])*u,W[i][2]+(W[j][2]-W[i][2])*u,.14*RB[SM]*localScale,K[e],al)}});
 const q=1-b,g=T([Math.sin(t*1.2)*.4*q,Math.cos(t)*.4*q,M.gz+dist*q]);
 P(g[0],g[1],g[2],.95*(SM==1?1.7:1)*localScale,K.Cl,al*ga);
 const h=ss((b-.85)/.15)*al*ga;
 if(h>.02)M.iH.forEach(i=>[.22,.42,.62,.82].forEach(f=>P(W[i][0]+(g[0]-W[i][0])*f,W[i][1]+(g[1]-W[i][1])*f,W[i][2]+(g[2]-W[i][2])*f,.1*localScale,K.d,h*.9)))}
function S3(M,t,al){const s=t%18,b=s<6?ss(s/6):s<11?1:1-ss((s-11)/7);drw(M,mtilt(-(.9+.25*Math.sin(t*.3)),t*.14,0,0),al,b,1,t,11)}
/* Conceptual cutaway of lipid bilayer; no preformed channel. Front rows omitted only for visibility. */
const L=[];for(let i=-6;i<=6;i++)for(let k=-4;k<=0;k++)for(const s of[1,-1]){L.push({x:i*5+(s>0?0:2.5),z:k*5+(i%2?1.2:-.6),s,ph:(i*2.17+k*3.11+s*.4)})}
function lip(t,al){for(const l of L){const jx=Math.sin(t*.7+l.ph)*.5,jz=Math.cos(t*.6+l.ph)*.5,y0=l.s*15.5;
 P(l.x+jx,y0,l.z+jz,.85,K.hd,al);
 for(const o of[-.9,.9])for(let k=0;k<7;k++)P(l.x+jx+o+Math.sin(k*.9+l.ph+t*.8)*.55,l.s*(13.2-k*2.05),l.z+jz+Math.cos(k*.8+l.ph)*.4,.95,K.tl,al*.65)}}
/* ambient solvent and ions, seeded */
let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
const AM=[];while(AM.length<34){const x=rn()*60-30,y=rn()*52-26,z=rn()*24-14;if(Math.hypot(x*.5,y)<9.5)continue;AM.push({x,y,z,k:AM.length%3,ph:rn()*6.28,sp:.15+rn()*.2})}
function amb(t,w){for(const a of AM){const al=Math.abs(a.y)<18?1-w:1;if(al<.02)continue;
 const x=a.x+Math.sin(t*a.sp+a.ph)*1.8,y=a.y+Math.cos(t*a.sp*.8+a.ph)*1.8,z=a.z+Math.sin(t*a.sp*.6+a.ph)*1.2;
 if(a.k==0)P(x,y,z,.9,K.Cl,al*.85);else if(a.k==1)P(x,y,z,.6,K.Na,al*.85);
 else{const r=t*.25+a.ph,c=Math.cos(r),s=Math.sin(r);P(x,y,z,.7,K.O,al*.9);for(const m of[-1,1])P(x+m*.76*c*1.2,y+m*.76*s*1.2+.5,z,.42,K.H,al*.9)}}}

 // MODEL_END
 let gl,pg,bf,uniforms;let raf=0,last=0,t=0,scene=0,W=[1,0,0,0],transition=null,manual=false,zoom=1;
 let yaw=0,pit=0,mx=0,my=0,dx=0,dy=0,drag=null,visible=!document.hidden,inView=true,ready=false,failed=false;
 const media=matchMedia('(prefers-reduced-motion: reduce)');let paused=media.matches;
 const speed=cfg.speed==='slow'?.65:cfg.speed==='fast'?1.3:1;
 const initial=Number(cfg.scene);scene=allowed.includes(initial)?initial:0;W=W.map((_,i)=>+(i===scene));t=paused?phaseTime(scene):0;SM=cfg.style==='space'?1:advanced&&cfg.style==='sticks'?2:0;
 const pbtn=$('.molecule-pause'),sty=$('.molecule-style'),reset=$('.molecule-reset'),stage=$('.molecule-stage'),status=$('.molecule-status'),scrub=$('.molecule-scrub');
 function phaseTime(i){return i===3?6:8;}
 function period(i){return i===3?30:i===2?16:18;}
 function stageName(){if(transition)return 'Changing scene';let s=t%period(scene);return scene===3?(s<5?'Binding':s<7?'Associated':s<17?'Translocation':s<22?'Release':'Carrier return'):(s<6?'Approach':s<(scene===2?10:11)?'Associated':'Release');}
 function syncUI(){btns.forEach(b=>b.setAttribute('aria-pressed',String(scene===Number(b.dataset.molecule))));cap.textContent=advanced?CAP[scene]:(scene===3?'Conceptual carrier-mediated anion transport · future research interest.':'Calix[4]pyrrole · conceptual chloride recognition.');pbtn.textContent=paused?'Play':'Pause';pbtn.setAttribute('aria-pressed',String(paused));sty.textContent='Style: '+['ball & stick','space-filling','sticks'][SM];if(stage)stage.textContent=stageName();}
 function choose(i,fromUser=true){if(!allowed.includes(i))return;if(fromUser)manual=true;if(i===scene&&!transition)return;if(running()){transition={from:W.findIndex(v=>v>.01),to:i,elapsed:0,weights:[...W]};}else{transition=null;W=W.map((_,k)=>+(k===i));t=phaseTime(i);}scene=i;syncUI();if(!running())draw();}
 function advance(dt){if(transition){const q=transition;q.elapsed+=dt;if(q.elapsed<.6){W=q.weights.map(v=>v*(1-q.elapsed/.6));return;}if(!q.switched){q.switched=true;t=0;}W=W.map((_,i)=>i===q.to?Math.min(1,(q.elapsed-.6)/.6):0);if(q.elapsed>=1.2){transition=null;W=W.map((_,i)=>+(i===scene));}return;}t+=dt*speed;if(cfg.auto==='yes'&&!manual&&t>=period(scene)){t=period(scene)-.001;choose(allowed[(allowed.indexOf(scene)+1)%allowed.length],false);}}

 function running(){return ready&&!paused&&visible&&inView&&!failed;}
 function stop(){if(raf){cancelAnimationFrame(raf);raf=0;}}
 function fallback(msg){stop();ready=false;art.classList.remove('molecule-ready');controls.hidden=true;cv.hidden=true;status.textContent=msg;status.hidden=false;}
 function compile(type,source){const h=gl.createShader(type);if(!h)throw Error('shader');gl.shaderSource(h,source);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)){gl.deleteShader(h);throw Error('shader compilation');}return h;}
 function init(){try{gl=cv.getContext('webgl2',{antialias:false,premultipliedAlpha:true,alpha:true,powerPreference:'low-power'});if(!gl)throw Error('WebGL2 unavailable');const vs=compile(gl.VERTEX_SHADER,VS),fs=compile(gl.FRAGMENT_SHADER,FS);pg=gl.createProgram();gl.attachShader(pg,vs);gl.attachShader(pg,fs);gl.linkProgram(pg);gl.deleteShader(vs);gl.deleteShader(fs);if(!gl.getProgramParameter(pg,gl.LINK_STATUS))throw Error('program link');gl.useProgram(pg);uniforms=Object.fromEntries(['uR','uD','uAsp','uH','uOff','uLift','uLiftStart','uLiftEnd','uTransportStart','uTransportScale','uTransportLift','uRes','uNarrow','uLt','uBaseIndex','uAmbient'].map(k=>[k,gl.getUniformLocation(pg,k)]));bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,D.byteLength,gl.DYNAMIC_DRAW);for(const [i,size,offset] of [[0,3,0],[1,1,12],[2,4,16]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,size,gl.FLOAT,false,32,offset);if(!advanced)gl.vertexAttribDivisor(i,1);}if(!advanced){const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(3);gl.vertexAttribPointer(3,2,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(3,0);gl.bindBuffer(gl.ARRAY_BUFFER,bf);}gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);failed=false;ready=true;cv.hidden=false;controls.hidden=false;art.classList.add('molecule-ready');status.hidden=true;pal();size();syncUI();draw();schedule();}catch(e){failed=true;fallback('Interactive 3D unavailable. Static conceptual illustration shown.');}}
 function qualityPlan(rectWidth,rectHeight,clientWidth,clientHeight,dpr,visualScale,coarse,limits){
 const sane=(n,f=1)=>Number.isFinite(n)&&n>0?n:f;
 const cw=sane(clientWidth),ch=sane(clientHeight),rw=sane(rectWidth,cw),rh=sane(rectHeight,ch);
 const density=sane(dpr)*sane(visualScale);
 // Preserve the old unzoomed backing resolution as a floor where the budget permits it.
 const base=Math.min(sane(dpr),limits.legacyCap||1.5);
 const scale=Math.max(base,Math.max(rw/cw,rh/ch)*density*1.10);
 const maxW=Math.min(4096,sane(limits.width,4096)),maxH=Math.min(4096,sane(limits.height,4096));
 const budget=coarse?6000000:8000000;
 const safe=Math.min(scale,maxW/cw,maxH/ch,Math.sqrt(budget/(cw*ch)));
 return {width:Math.max(1,Math.min(maxW,Math.floor(cw*safe))),height:Math.max(1,Math.min(maxH,Math.floor(ch*safe))),limited:safe+1e-6<scale};
}
 function size(){if(!ready||failed||gl.isContextLost())return;
  if(advanced){const r=Math.min(devicePixelRatio||1,innerWidth<900?1.25:1.5);const w=Math.max(1,Math.round(cv.clientWidth*r)),h=Math.max(1,Math.round(cv.clientHeight*r));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}gl.viewport(0,0,w,h);return;}
  const rect=cv.getBoundingClientRect();if(!rect.width||!rect.height)return;
  const max=gl.getParameter(gl.MAX_VIEWPORT_DIMS),rb=gl.getParameter(gl.MAX_RENDERBUFFER_SIZE);
  const plan=qualityPlan(rect.width,rect.height,cv.clientWidth,cv.clientHeight,window.devicePixelRatio,window.visualViewport?.scale||1,matchMedia('(any-pointer: coarse)').matches,{width:Math.min(max[0],rb),height:Math.min(max[1],rb),legacyCap:innerWidth<900?1.25:1.5});
  if(cv.width!==plan.width||cv.height!==plan.height){cv.width=plan.width;cv.height=plan.height;}
  gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight);
 }
 function drawQualitySprites(ambientCount){
  function pass(first,count,ambient){if(!count)return;gl.uniform1f(uniforms.uBaseIndex,first);gl.uniform1f(uniforms.uAmbient,ambient);for(const [i,size,offset] of [[0,3,0],[1,1,12],[2,4,16]])gl.vertexAttribPointer(i,size,gl.FLOAT,false,32,first*32+offset);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,count);}
  // Draw background particles first, then clear depth only so they cannot hide the scientific model.
  pass(0,ambientCount,1);gl.clear(gl.DEPTH_BUFFER_BIT);pass(ambientCount,n-ambientCount,0);
 }
 
 // V0.7A.1: Fit the entire moving transport model above the actual homepage controls.
 // Keep relative molecular geometry and ambient particles unchanged. Only desktop home uses this fit.
 function transportFrame(start,rotation,distance,aspect){
  const height=Math.max(1,cv.clientHeight),canvasRect=cv.getBoundingClientRect(),controlRect=controls.getBoundingClientRect?.();
  const top=12/height,bottom=clamp(((controlRect&&controlRect.top>canvasRect.top?controlRect.top-canvasRect.top:height*.8)-16)/height,top+.1,.96);
  const left=.50,right=.97,target=.64,baseLift=48/height;
  // Bounds in normalized screen coordinates, including projected sphere radii.
  function bounds(scale){let l=Infinity,r=-Infinity,a=Infinity,b=-Infinity;for(let j=start*8;j<n*8;j+=8){if(D[j+7]<.02)continue;
   const x=D[j],y=D[j+1],z=D[j+2],rad=D[j+3],qx=scale*(rotation[0]*x+rotation[3]*y+rotation[6]*z),qy=scale*(rotation[1]*x+rotation[4]*y+rotation[7]*z),qz=scale*(rotation[2]*x+rotation[5]*y+rotation[8]*z),w=distance-qz;
   if(w<=1)return {l:-Infinity,r:Infinity,a:-Infinity,b:Infinity};
   const px=(1+3.17*qx/aspect/w+.38)/2,py=(1-3.17*qy/w)/2,ry=rad*scale*3.17/w/2,rx=ry/aspect;
   l=Math.min(l,px-rx);r=Math.max(r,px+rx);a=Math.min(a,py-ry);b=Math.max(b,py+ry);
  }return {l,r,a,b};}
  const fits=q=>q.l>=left&&q.r<=right&&q.b-q.a<=bottom-top;
  let scale=target,q=bounds(scale);if(!fits(q)){let lo=0,hi=target;for(let i=0;i<8;i++){const mid=(lo+hi)/2;if(fits(bounds(mid)))lo=mid;else hi=mid;}scale=lo;q=bounds(scale);}
  // Shift only when needed to keep the full carrier path inside the available space.
  const lift=clamp(baseLift,q.b-bottom,q.a-top);
  return {scale,lift:2*lift};
 }
 function draw(){if(!ready||failed||gl.isContextLost())return;const w=W[3];n=0;amb(t,w);const ambientCount=n;const liftStart=n;if(W[0]>.01)S3(PY,t,W[0]);const liftEnd=n;if(W[1]>.01)S3(AR,t,W[1]);if(W[2]>.01)S1(t,W[2]);const transportStart=n;if(w>.01){lip(t,w);S2(t,w)}gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const ya=.25*Math.sin(t*.12)+mx*.32+dx,pa=.07*Math.sin(t*.09)+my*.18+dy;yaw+=running()?(ya-yaw)*.12:ya-yaw;pit+=running()?(pa-pit)*.12:pa-pit;const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);const rotation=[cy,sp*sy,-cp*sy,0,cp,sp,sy,-sp*cy,cp*cy];gl.uniformMatrix3fv(uniforms.uR,false,rotation);const asp=advanced?cv.width/cv.height:gl.drawingBufferWidth/Math.max(1,gl.drawingBufferHeight),fullHero=!advanced&&innerWidth>900;const distance=fullHero?(25+60*W[3]):(26+4*W[2]+66*W[3]);const fit=fullHero?Math.max(1,1.65/asp):Math.max(1,1.15/asp);const cameraDistance=distance*(1+.035*Math.sin(t*.17))*fit/zoom;gl.uniform1f(uniforms.uD,cameraDistance);gl.uniform1f(uniforms.uLt,light()?1:0);gl.uniform1f(uniforms.uAsp,asp);gl.uniform1f(uniforms.uH,advanced?cv.height:gl.drawingBufferHeight);gl.uniform1f(uniforms.uOff,fullHero?.38:0);gl.uniform1f(uniforms.uLift,fullHero&&liftEnd>liftStart?2*36/Math.max(1,cv.clientHeight):0);gl.uniform1f(uniforms.uLiftStart,liftStart);gl.uniform1f(uniforms.uLiftEnd,liftEnd);gl.uniform1f(uniforms.uTransportStart,transportStart);const frame=fullHero&&n>transportStart?transportFrame(transportStart,rotation,cameraDistance,asp):{scale:advanced?1:fullHero?.64:.55,lift:0};gl.uniform1f(uniforms.uTransportScale,frame.scale);gl.uniform1f(uniforms.uTransportLift,frame.lift);gl.uniform1f(uniforms.uNarrow,fullHero?0:1);gl.uniform2f(uniforms.uRes,advanced?cv.width:gl.drawingBufferWidth,advanced?cv.height:gl.drawingBufferHeight);gl.bufferSubData(gl.ARRAY_BUFFER,0,D.subarray(0,n*8));if(advanced)gl.drawArrays(gl.POINTS,0,n);else drawQualitySprites(ambientCount);const text=stageName();if(stage&&stage.textContent!==text)stage.textContent=text;if(scrub)scrub.value=String(Math.round(100*(t%period(scene))/period(scene)));}
 function loop(now){raf=0;if(!running())return;const elapsed=(now-last)/1000;if(elapsed>=1/32){last=now;const dt=Math.min(elapsed,.12);advance(dt);draw();}schedule(false);}
 function schedule(resetClock=true){if(!running()){stop();return;}if(!raf){if(resetClock)last=performance.now();raf=requestAnimationFrame(loop);}}
 function pause(v){paused=v;if(v){stop();if(transition)t=phaseTime(scene);transition=null;W=W.map((_,i)=>+(i===scene));}syncUI();draw();schedule();}
 btns.forEach(b=>b.addEventListener('click',()=>choose(Number(b.dataset.molecule))));sty.addEventListener('click',()=>{SM=(SM+1)%(advanced?3:2);syncUI();if(!running())draw();});pbtn.addEventListener('click',()=>pause(!paused));reset?.addEventListener('click',()=>{dx=dy=mx=my=yaw=pit=0;zoom=1;draw();});
 for(const [selector,factor] of [['.molecule-zoom-in',1.2],['.molecule-zoom-out',1/1.2]])$(selector)?.addEventListener('click',()=>{zoom=clamp(zoom*factor,.65,1.6);draw();});
 scrub?.addEventListener('input',()=>{const pos=Number(scrub.value);if(!Number.isFinite(pos))return;pause(true);t=clamp(pos,0,100)*.99999*period(scene)/100;draw();});
 cv.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId);});
 cv.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=cv.getBoundingClientRect();mx=clamp((e.clientX-r.left)/r.width-.5,-.5,.5);my=clamp((e.clientY-r.top)/r.height-.5,-.5,.5);if(drag&&drag.id===e.pointerId){dx+= (e.clientX-drag.x)*.006;dy=clamp(dy+(e.clientY-drag.y)*.006,-1.2,1.2);drag.x=e.clientX;drag.y=e.clientY;}if(!running()&&(!media.matches||drag))draw();});
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(ev,()=>drag=null);
 cv.addEventListener('pointerleave',()=>{mx=my=0;if(!running()&&!media.matches)draw();});

  if(!advanced){
   const fingers=new Set();let fingerDrag=null;
   const clearTouch=()=>{fingers.clear();fingerDrag=null;};
   document.addEventListener('pointerdown',e=>{
    if(e.pointerType!=='touch')return;
    fingers.add(e.pointerId);
    if(fingers.size!==1){fingerDrag=null;return;}
    if(e.target!==cv||!ready||failed||cv.hidden)return;
    const rect=cv.getBoundingClientRect();
    fingerDrag={id:e.pointerId,x:e.clientX,y:e.clientY,width:Math.max(1,rect.width),locked:false};
   },{capture:true,passive:true});
   document.addEventListener('pointermove',e=>{
    if(e.pointerType!=='touch'||!fingerDrag||fingerDrag.id!==e.pointerId||fingers.size!==1)return;
    const g=fingerDrag,deltaX=e.clientX-g.x,deltaY=e.clientY-g.y;
    if(!g.locked){
     const threshold=Math.max(5,g.width*.012);
     if(Math.max(Math.abs(deltaX),Math.abs(deltaY))<threshold)return;
     if(Math.abs(deltaY)>=Math.abs(deltaX)){fingerDrag=null;return;}
     g.locked=true;
    }
    const sensitivity=3/g.width;
    dx+=deltaX*sensitivity;dy=clamp(dy+deltaY*sensitivity,-1.2,1.2);
    g.x=e.clientX;g.y=e.clientY;if(!running())draw();
   },{capture:true,passive:true});
   const endTouch=e=>{if(e.pointerType!=='touch')return;fingers.delete(e.pointerId);if(fingerDrag?.id===e.pointerId)fingerDrag=null;};
   for(const event of ['pointerup','pointercancel'])document.addEventListener(event,endTouch,{capture:true,passive:true});
   cv.addEventListener('lostpointercapture',e=>{if(e.pointerType==='touch'&&fingerDrag?.id===e.pointerId)fingerDrag=null;});
   window.addEventListener('blur',clearTouch);
   document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTouch();});
  }

 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();failed=true;fallback('3D context lost. Static illustration shown while recovery is attempted.');});cv.addEventListener('webglcontextrestored',init);
 document.addEventListener('visibilitychange',()=>{visible=!document.hidden;schedule();});if(typeof IntersectionObserver==='function')new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;schedule();}).observe(hero);
 media.addEventListener?.('change',e=>{if(e.matches){t=phaseTime(scene);pause(true);}});
 if(advanced){window.addEventListener('resize',()=>{size();if(!running())draw();});}else{
  let qualityTimer=0;const refreshQuality=()=>{clearTimeout(qualityTimer);qualityTimer=setTimeout(()=>{if(!ready||failed||document.hidden)return;size();if(!running())draw();},120);};
  window.addEventListener('resize',refreshQuality,{passive:true});window.visualViewport?.addEventListener('resize',refreshQuality,{passive:true});
  if(typeof ResizeObserver==='function')new ResizeObserver(refreshQuality).observe(cv);
  // Desktop page zoom and moving between displays can change DPR.
  function watchDensity(){const m=matchMedia('(resolution: '+(window.devicePixelRatio||1)+'dppx)');m.addEventListener?.('change',()=>{refreshQuality();watchDensity();},{once:true});}watchDensity();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshQuality();});
 }
 document.querySelector('.theme-toggle')?.addEventListener('click',()=>{pal();if(!running())draw();});
 if(cfg.enabled==='no'){status.textContent='Static conceptual illustration · animation disabled by site settings.';status.hidden=false;return;}
 init();
})();

// Contact usability: only the approved visible address is copied, on explicit user action.
(() => {
 if(!document.body.classList.contains('public-site'))return;
 for(const row of document.querySelectorAll('.profile-email-row')){
  const address=row.querySelector('.profile-email span'),button=row.querySelector('.profile-email-copy'),feedback=row.querySelector('.profile-email-feedback');
  if(!address||!button||!feedback)continue;
  button.hidden=false;
  button.addEventListener('click',async()=>{
   if(button.disabled)return;
   button.disabled=true;feedback.textContent='';feedback.dataset.copyState='';
   try{
    if(!navigator.clipboard||typeof navigator.clipboard.writeText!=='function')throw Error('Clipboard unavailable');
    await navigator.clipboard.writeText(address.textContent);
    feedback.dataset.copyState='success';feedback.textContent='Copied!';
   }catch{
    feedback.dataset.copyState='failure';feedback.textContent='Could not copy. Select and copy the email address.';
   }finally{button.disabled=false;}
  });
 }
})();

// Cloudflare Web Analytics: only the real, HTTPS public website; never localhost or the manager.
(() => {
 if(typeof location==='undefined'||location.origin!=='https://nashihrahman.github.io')return;
 if(!document.body.classList.contains('public-site')||document.getElementById('nr-cloudflare-analytics'))return;
 const beacon=document.createElement('script');
 beacon.id='nr-cloudflare-analytics';
 beacon.type='module';
 beacon.src='https://static.cloudflareinsights.com/beacon.min.js';
 beacon.setAttribute('data-cf-beacon',JSON.stringify({token:'396de6216d1f49a9bb1f245d038f9f2d'}));
 document.head.appendChild(beacon);
})();
