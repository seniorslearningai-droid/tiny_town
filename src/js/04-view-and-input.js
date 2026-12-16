/* during a month step the heavy recount (power, rail, maps, zones, panels) runs once at the end instead of after every change; lots still merge straight away */
let dirtyT=0,INTICK=0,DIRTYQ=0;function dirty(){WV++;INDC.clear();fixLots();if(INTICK){DIRTYQ=1;return}if(typeof UV==='number')UV++;roadAxes();utilities();railNet();maps();portsScan();utilities();ui()} /* utilities again once the zones are found, so power and water zones count straight away (on load too) */

/* ---------- camera & input ---------- */
let W=0,H=0,dpr=1,S=20,ox=0,oy=0,hover=null,drag=null,insp=-1;
/* 3D camera: the map is tilted and turned; ox,oy is where the map's centre sits on screen */
const TILT=.58,SCR=[1,0,0,1,0,0];let ZK=.9;
let ANG=Math.PI/6,ANGT=ANG,DPR=1,GM=[1,0,0,1,0,0],GMA=[GM],CURM=null,BOXES=[],BBM=null;
function setG(m){GM=m;GMA=[m]}
function setM(c,m){CURM=m;c.setTransform(DPR*m[0],DPR*m[1],DPR*m[2],DPR*m[3],DPR*m[4],DPR*m[5])}
function viewM(){const co=Math.cos(ANG),si=Math.sin(ANG),C1=COLS*S/2,C2=ROWS*S/2;return [co,TILT*si,-si,TILT*co,ox-co*C1+si*C2,oy-TILT*(si*C1+co*C2)]}
const P=(x,y,z=0)=>[GM[0]*x+GM[2]*y+GM[4],GM[1]*x+GM[3]*y+GM[5]-z*ZK];
function unP(mx,my){const [a,b,c2,d,e,f]=GM,det=a*d-b*c2,X=mx-e,Y=my-f;return [(d*X-c2*Y)/det,(a*Y-b*X)/det]}
function rotateView(d){ANGT+=d*Math.PI/2}
let VIEWR=null; /* a view to bring back once the map has its size */
function restoreView(){const v=VIEWR;VIEWR=null;ANG=ANGT=v.ang;fit();S=clamp(S0*v.z,S0*.8,90);setG(viewM());const p=P(clamp(v.cx,-5,COLS+5)*S,clamp(v.cy,-5,ROWS+5)*S);ox+=W/2-p[0];oy+=H/2-p[1];if(!!v.flat!==FLATV)toggleFlat()}
function fit(){const co=Math.abs(Math.cos(ANGT)),si=Math.abs(Math.sin(ANGT));S0=Math.min(W/(COLS*co+ROWS*si),H/(TILT*(COLS*si+ROWS*co)+1.2))*.96;S=S0;ZT=0;ox=W/2;oy=H/2+S*.5}
let MPOS=null; /* where the map's top-left corner was on the page */
/* the map moved on the page without changing size (something above it got taller or shorter): move the view the other way so the city stays still on the screen */
function keepPlace(){const r=wrap.getBoundingClientRect();if(Math.abs(r.width-W)>.5||Math.abs(r.height-H)>.5)return;if(MPOS){ox-=r.left-MPOS[0];oy-=r.top-MPOS[1]}MPOS=[r.left,r.top]}
const ro=new ResizeObserver(()=>{const r=wrap.getBoundingClientRect(),W0=W,H0=H,t0=MPOS;MPOS=[r.left,r.top];if(r.width<2||r.height<2)return;dpr=devicePixelRatio||1;W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;
 if(!(W0>0&&H0>0&&S>1&&S0)){fit();return}const s0=S,x0=ox,y0=oy,z0=ZT;fit();S=Math.max(s0,S0*.8);ZT=z0;ox=x0+(W-W0)/2;oy=y0+(H-H0)/2;
 /* only the top edge moved (the header above got taller or shorter): keep the city still on the screen instead of re-centring it */
 if(t0&&W===W0&&Math.abs(r.bottom-(t0[1]+H0))<1){ox=x0;oy=y0-(r.top-t0[1])}});
ro.observe(wrap);
let ZT=0,ZX=0,ZY=0;function zoomAt(f,mx,my){ZT=clamp(clamp((ZT||S)*f,S*.5,S*2),S0*.8,90);ZX=mx;ZY=my}
function zoomStep(dt){if(!ZT)return;const r=ZT/S;if(Math.abs(r-1)<.003){zoomNow(ZT/S,ZX,ZY);ZT=0;return}zoomNow(Math.pow(r,Math.min(.5,dt/80)),ZX,ZY)}
let ZLAST=0;function zoomNow(f,mx,my){ZLAST=performance.now();const ns=clamp(S*f,S0*.8,90);setG(viewM());const w=unP(mx,my),wx=w[0]/S,wy=w[1]/S;S=ns;setG(viewM());const p=P(wx*S,wy*S);ox+=mx-p[0];oy+=my-p[1]}
$('#zIn').onclick=()=>zoomAt(1.5625,W/2,H/2);$('#zOut').onclick=()=>zoomAt(.64,W/2,H/2);$('#zFit').onclick=fit;$('#rL').onclick=()=>rotateView(-1);$('#zFlat').onclick=toggleFlat;$('#rR').onclick=()=>rotateView(1);
const tileAt=e=>{const r=cv.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;setG(viewM());
 for(let L=MAXE;L>=0;L--){const w=unP(mx,my+L*S*EHK*ZK),x=Math.floor(w[0]/S),y=Math.floor(w[1]/S),i=T(x,y);if(!L||i>=0&&elev[i]===L)return {x,y}}};
cv.addEventListener('contextmenu',e=>e.preventDefault());
let padT=0,WB=0,WBt=0;
/* a pinch (or Ctrl + wheel) over the panels would zoom the whole page out, shrinking everything: only the map zooms */
addEventListener('wheel',e=>{if(e.ctrlKey&&e.target!==cv)e.preventDefault()},{passive:false});
cv.addEventListener('wheel',e=>{e.preventDefault();const r=cv.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top,now=performance.now();
 if(e.ctrlKey){ZT=0;zoomNow(Math.exp(-clamp(e.deltaY,-25,25)*.01),mx,my);return} // pinch on a touchpad (and Ctrl + wheel)
 const k=e.deltaMode===1?24:e.deltaMode===2?400:1,dx=e.deltaX*k,dy=e.deltaY*k;
 const wheel=e.deltaMode!==0||(dx===0&&Math.abs(dy)>=50&&Number.isInteger(dy)&&now-padT>400); // a mouse wheel clicks in big whole steps
 if(wheel){if(now-WBt>300)WB=ZT||S;WBt=now;zoomAt(dy<0?1.12:.89,mx,my);return}
 /* a fast two-finger swipe can start with a step that looks like a wheel click: when the swipe goes on, undo that zoom */
 if(WB&&now-WBt<300){ZT=WB;ZX=mx;ZY=my}WB=0;
 padT=now;ox-=dx;oy-=dy},{passive:false});
// holding Ctrl (Cmd on a Mac) works like the Look tool: drag to move the map, click to look at a tile
let CTRL=false;const setCtrl=v=>{if(CTRL===v)return;CTRL=v;cv.style.cursor=v?(drag?.m==='pan'?'grabbing':'grab'):''};
addEventListener('keydown',e=>{if(e.key==='Control'||e.key==='Meta')setCtrl(true)});addEventListener('keyup',e=>{if(e.key==='Control'||e.key==='Meta')setCtrl(false)});addEventListener('blur',()=>setCtrl(false));
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);const t=tileAt(e);hover=t;const look=e.ctrlKey||e.metaKey;setCtrl(look);
 if(e.button===1||e.button===2||tool==='inspect'||look&&e.button===0){drag={m:'pan',x:e.clientX,y:e.clientY,mv:0,t,look};if(look)cv.style.cursor='grabbing';return}
 if(e.button!==0)return;
 if(tool==='road'||tool==='bridge'||tool==='avenue'||tool==='highway'||tool==='rail'||tool==='pline')drag={m:'line',a:t,b:t};
 else if(tool==='bulldoze')drag={m:'rect',a:t,b:t};
 else if(Z[tool])drag={m:!Z[tool].port&&!Z[tool].park&&kind[T(t.x,t.y)]===1?'along':'rect',a:t,b:t};
 else if(B[tool]){const s=B[tool].s;beginAction();place(tool,t.x-((s-1)>>1),t.y-((s-1)>>1));endAction()}});
/* a press that ended where the map never heard about it (released outside, or the browser took the pointer): drop it so nothing keeps building */
function dropDrag(){if(drag&&drag.m==='paint')endAction();drag=null}
cv.addEventListener('pointercancel',dropDrag);
cv.addEventListener('pointermove',e=>{const t=tileAt(e);hover=t;setCtrl(e.ctrlKey||e.metaKey);if(!drag)return;if(e.pointerType==='mouse'&&e.buttons===0){dropDrag();return}
 if(drag.m==='pan'){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;ox+=dx;oy+=dy;drag.x=e.clientX;drag.y=e.clientY;drag.mv+=Math.abs(dx)+Math.abs(dy)}
 else if(drag.m==='paint'){let {x,y}=drag.last;while(x!==t.x||y!==t.y){if(Math.abs(t.x-x)>=Math.abs(t.y-y))x+=Math.sign(t.x-x);else y+=Math.sign(t.y-y);paint(T(x,y))}drag.last=t}
 else if(drag.m==='rect'||drag.m==='line'||drag.m==='along')drag.b=t});
cv.addEventListener('pointerup',e=>{if(!drag)return;try{ /* whatever happens while building, the press always ends here */
 if(CTRL)cv.style.cursor='grab';
 if(drag.m==='pan'&&drag.mv<6&&(tool==='inspect'||drag.look)&&e.button===0){const i=T(drag.t.x,drag.t.y);if(i>=0)showInspect(i)}
 if(drag.m==='rect'){beginAction();if(tool==='bulldoze')dozeRect(drag.a,drag.b);else if(Z[tool].park)parkRect(drag.a,drag.b);else if(Z[tool].port)portRect(drag.a,drag.b,Z[tool].port);else zoneRect(drag.a,drag.b,Z[tool].z,Z[tool].den||0);endAction()}
 if(drag.m==='line'){beginAction();buildLine(drag.a,drag.b);endAction()}
 if(drag.m==='along'){beginAction();zoneCells(alongCells(drag.a,drag.b,Z[tool].den||0),Z[tool].z,Z[tool].den||0);endAction()}
 if(drag.m==='paint')endAction()}finally{drag=null}});
cv.addEventListener('pointerleave',()=>{if(!drag)hover=null});
const PANK={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1],a:[1,0],d:[-1,0],w:[0,1],s:[0,-1]},HELD=new Set();
let ZKEY=0;addEventListener('keyup',e=>{if(ZKEY&&'+=-_'.includes(e.key)){ZKEY=0;ZT=0}HELD.delete(e.key.length===1?e.key.toLowerCase():e.key)});addEventListener('blur',()=>{HELD.clear();if(ZKEY){ZKEY=0;ZT=0}});
addEventListener('keydown',e=>{const typing=e.target.tagName==='TEXTAREA'||e.target.tagName==='INPUT'&&!/^(range|checkbox|radio|button|file)$/.test(e.target.type);if(e.target.tagName==='INPUT'&&e.target.type==='range'&&e.key.startsWith('Arrow'))return;if(typing&&e.key!=='Escape')return;const k=e.key,kk=k.length===1?k.toLowerCase():k;
 if(PANK[kk]&&!e.ctrlKey&&!e.metaKey&&!e.altKey){HELD.add(kk);e.preventDefault();return}
 if(!e.ctrlKey&&!e.metaKey&&(k==='+'||k==='='||k==='-'||k==='_')){e.preventDefault();const f=k==='+'||k==='='?1.44:1/1.44;if(e.repeat){ZKEY=1;ZT=clamp(S*Math.pow(f,.35),S0*.8,90);ZX=W/2;ZY=H/2}else{ZKEY=0;zoomAt(f,W/2,H/2)}return}
 if(!e.ctrlKey&&!e.metaKey&&(k==='0'||k==='Home')){fit();return}
 if(k===' '){setSpeed(st.speed?0:1);e.preventDefault()}else if(k==='Escape'){if(!$('#nameDlg').hidden){if(!$('#nNo').hidden)$('#nNo').click() /* same as Cancel: back to the city being played; the very first window has no Cancel */}else if(!$('#advH').hidden){$('#advH').hidden=true}else if(!$('#cities').hidden){$('#cities').hidden=true}else if(!$('#modal').hidden){$('#modal').hidden=true}else if(drag&&drag.m!=='pan'){if(drag.m==='paint'){endAction();undo(true)}drag=null;toast('Cancelled.')}else if(tool!=='inspect')selectTool('inspect');else closeInspect()}
 else if(!e.ctrlKey&&!e.metaKey&&(k==='f'||k==='F'))toggleFS();
 else if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&(k==='l'||k==='L'))selectTool('inspect');
 else if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&(k==='b'||k==='B'))selectTool('bulldoze');
 else if(!e.ctrlKey&&!e.metaKey&&'qQeE'.includes(k))rotateView(k.toLowerCase()==='q'?-1:1);
 else if(!e.ctrlKey&&!e.metaKey&&'fF'.includes(k))toggleFlat();
 else if((e.ctrlKey||e.metaKey)&&k.toLowerCase()==='z'){e.preventDefault();if(drag?.m==='paint'){endAction();drag=null}undo()}});

/* ---------- inspect ---------- */
function closeInspect(){insp=-1;$('#inspect').hidden=true}
function showInspect(i){insp=i;const el=$('#inspect');el.hidden=false;const z=zt[i];let title,sub='';
 if(kind[i]===4){const b=blds[bid[i]];title=B[b.t].n;sub=b.t==='park'?(['A brand new park.','Flower gardens have been planted.','Gardens and a running track.','Gardens, running track, fountain and play corner.'][b.stage||0]+(b.pier?' Has a pier!':'')):b.t==='station'?(b.active?`Trains running! They take up to ${Math.round(Math.min(.95,b.rail||.5)*100)}% of car trips off the roads near this station (strongest nearby, fading out about ${b.reach||33} squares away; more connected stations reach further). Longer lines take more.`:'Needs a railway to a second station.'):b.pow===false?'No power!':''}
 else if(kind[i]===3&&charred[i]){
  title='Burned-out lot';
  sub='No tax income. Cleanup has '+charred[i]+' month'+(charred[i]===1?'':'s')+' left before development can resume.'
 }
 else if(kind[i]===3){const a=anc[i],n=lw[a]*lh[a];title=(ULT(i)?(z===1?'Supertall apartment tower':'Supertall office tower'):ZN[z][den[i]?1:0])+(lv[i]?(lv[i]===4?' · landmark':` · level ${lv[i]}`):' · empty lot')+(n>1?` · ${lw[a]}×${lh[a]} lot`:'');
  sub=fire[i]?'On fire!':aban[i]?(aban[i]>=24?'Crumbling and abandoned. It will collapse unless the area improves.':'Abandoned. Nobody lives or works here.'):M.rd[i]>5?'Too far from a road (more than 5 tiles).':!pow[i]?'No power.':!wat[i]?'No water.':
   z===1&&lv[i]?`${Math.round(popOf(i)*lotA(i))} residents${fam[i]?', a family home':''}`:z===3&&tech[i]?`Clean tech industry, ${Math.round(jobsOf(i)*lotA(i))} jobs`:lv[i]?`${Math.round(jobsOf(i)*lotA(i))} jobs`+(z===3?(den[i]?'. Factories make lots of smog.':'. Hires workers with little schooling.'):''):(WHY[whyNot(i)]||'Waiting to grow.');
  if(z===2&&lv[i]&&!aban[i]&&M.edu[i]<(den[i]?55:15))sub+=' Needs more education nearby to grow (build a school).'}
 else if(kind[i]===6){title='Park zone';sub=M.rd[i]>3?'Too far from a road. Parks need a road within 3 tiles.':'The parks department will build something fun here when the city can afford it.'}
 else if(kind[i]===5){const C=PCOMP[PCI[i]];title=(PNAME[pz[i]][C?C.stage:0]);sub=C?portHint(C):''}
 else title=kind[i]===1&&xr[i]?(den[i]===2?'Railway bridge over highway':den[i]?'Avenue level crossing':'Level crossing'):kind[i]===1?(den[i]===2?(ter[i]?'Highway bridge':'Highway'):den[i]?(ter[i]?'Avenue bridge':'Avenue'):ter[i]?'Bridge':'Road'):kind[i]===2?(ter[i]?'Rail bridge':'Railway'):ter[i]?'River':tree[i]?'Woods':'Open land';
 if(kind[i]===4){const b=blds[bid[i]];if(b&&b.pk)title+=' · park zone';if(b&&b.born!=null)sub+=` ${b.pk?'Built by the parks department':'Opened'} in ${1900+Math.floor(b.born/12)}.`}
 if(!ter[i]&&(!kind[i]||kind[i]===6)&&age[i]>=12)sub+=` Undisturbed for ${Math.floor(age[i]/12)} year${age[i]>=24?'s':''}.`;
 if(kind[i]===3&&lv[i]){const a=anc[i];sub+=her[a]?' Heritage landmark: the city looks after it, so it will never be torn down.':` Built in ${1900+Math.floor(bt[a]/12)}. Expected lifespan is about ${Math.round(lifeY(a))} years. Strong demand can bring denser development after ${DENSE_WAIT/12} years.`}
 el.innerHTML=`<button class="x" aria-label="Close">×</button><canvas class="ipic" width="520" height="280" aria-hidden="true"></canvas><h3></h3><p class="hint" style="margin:0 0 6px"></p>`+
  (kind[i]===3&&zt[i]===1&&lv[i]&&!aban[i]?meter('Happiness',M.hap[i],'#f5c518',Math.round(M.hap[i])+'/100')+resLine(i):'')+(prot[i]?'<p class="hint" style="color:var(--bad)">Protest on this street!</p>':'')+(litter[i]>1?'<p class="hint" style="color:var(--bad)">Litter on the ground.</p>':'')+(graf[i]?'<p class="hint" style="color:var(--bad)">Graffiti on the walls.</p>':'')+
  meter('Land value',M.lval[i],'#3fb85c')+meter('Crime',M.crime[i],'#e5484d')+meter('Pollution',M.pol[i],'#8a6d4f')+
  meter('Fun',M.fun[i],'#ff6b4a')+meter('Education',M.edu[i],'#7a5cd6')+meter('Police',M.police[i],'#3d8bfd')+meter('Fire safety',M.fire[i],'#f08a24')+meter('Health',M.health[i],'#2bb3a3');
 if(!ter[i]){const parts=lvParts(i).slice(1).filter(p=>Math.abs(p[1])>=1).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,5);
  if(parts.length){const w=document.createElement('div');w.className='chips';const h=document.createElement('p');h.className='hint';h.style.margin='8px 0 0';h.textContent='Land value comes from:';
   for(const [n,v] of parts){const s=document.createElement('span');s.className='chip '+(v>0?'good':'bad');s.style.background='var(--bg)';s.textContent=`${n} ${v>0?'+':'−'}${Math.round(Math.abs(v))}`;w.append(s)}el.append(h,w)}}
 el.querySelector('h3').textContent=title;el.querySelector('p').textContent=sub;el.querySelector('.x').onclick=closeInspect}

/* ---------- drawing helpers ---------- */
let LIT=null,NIGHT=false;
/* Sprites are drawn in flat map coordinates. Each 3D box remembers itself, and anything drawn on its front band
   (windows, doors, awnings) lands on its visible walls, anything on its top band lands on the roof, and anything
   above it (spires, signs) stands on the roof. Billboards (trees, people, chimneys) stand upright on the ground. */
function auto(x,y){if(BBM)return [BBM];
 for(let k=BOXES.length-1;k>=0;k--){const b=BOXES[k];if(x<b.x-.5||x>b.x+b.w+.5)continue;const fy=b.y+b.d,ty=fy-b.h;
  if(y>=ty-.5&&y<=fy+.5)return b.fm||(b.fm=faceMs(b));
  if(y>=b.y-b.h-.5&&y<ty)return b.rm||(b.rm=[[GM[0],GM[1],GM[2],GM[3],GM[4]+GM[2]*b.h,GM[5]+GM[3]*b.h-b.h*ZK]]);
  if(y<b.y-b.h&&y>b.y-b.h-Math.max(b.h,b.d)*2){if(!b.am){const p=P(b.x+b.w/2,b.y+b.d/2,b.h);b.am=[[1,0,0,1,p[0]-(b.x+b.w/2),p[1]-(b.y-b.h+b.d/2)]]}return b.am}}
 return GMA}
function faceMs(b){const r=[];
 for(const [x1,y1,x2,y2,nx,ny] of [[b.x,b.y,b.x+b.w,b.y,0,-1],[b.x+b.w,b.y,b.x+b.w,b.y+b.d,1,0],[b.x+b.w,b.y+b.d,b.x,b.y+b.d,0,1],[b.x,b.y+b.d,b.x,b.y,-1,0]]){
  if(GM[1]*nx+GM[3]*ny<=.001)continue;let A=P(x1,y1),Q=P(x2,y2);if(A[0]>Q[0])[A,Q]=[Q,A];
  const a=(Q[0]-A[0])/b.w,bb=(Q[1]-A[1])/b.w;r.push([a,bb,0,ZK,A[0]-b.x*a,A[1]-b.x*bb-(b.y+b.d)*ZK])}
 return r.length?r:GMA}
function prim(c,x,y,fn){const ms=auto(x,y);if(ms.length===1){if(ms[0]!==CURM)setM(c,ms[0]);fn()}else for(const m of ms){setM(c,m);fn()}}
function A(c,x,y){const m=auto(x,y)[0];if(m!==CURM)setM(c,m)}
function bb(c,x,y){const p=P(x,y);BBM=[1,0,0,1,p[0]-x,p[1]-y];setM(c,BBM)}
function withBB(c,x,y,fn){const pv=BBM;bb(c,x,y);fn();BBM=pv;setM(c,pv||GM)}
function spr(c,fn){BOXES=[];BBM=null;TINT=null;setM(c,GM);fn();BOXES=[];BBM=null;TINT=null;setM(c,GM)}
function scr(c,fn){const pv=BBM;BBM=SCR;setM(c,SCR);fn();BBM=pv;setM(c,pv||GM)}
const Rc=(c,x,y,w,h,f)=>{c.fillStyle=f;prim(c,x+w/2,y+h/2,()=>c.fillRect(x,y,w,h))};
const Ci=(c,x,y,r,f)=>{c.fillStyle=f;prim(c,x,y,()=>{c.beginPath();c.arc(x,y,Math.max(.5,r),0,7);c.fill()})};
const RR=(c,x,y,w,h,r,f)=>{c.fillStyle=f;prim(c,x+w/2,y+h/2,()=>{c.beginPath();c.roundRect(x,y,w,h,Math.max(0,r));c.fill()})};
const SHD=new Map();function shade(col,k){if(col[0]!=="#")return col;const key=col+k;let r=SHD.get(key);if(r)return r;let h=col.slice(1);if(h.length===3)h=[...h].map(q=>q+q).join('');
 const n=parseInt(h,16),f=v=>Math.round(clamp(k<0?v*(1+k):v+(255-v)*k,0,255));r=`rgb(${f(n>>16)},${f((n>>8)&255)},${f(n&255)})`;if(SHD.size>20000)SHD.clear();SHD.set(key,r);return r}
let TINT=null;const ZTN=[null,'#2fae55','#2f7df0','#e8b81c'],MIXC=new Map();
function mix(col,tc,a){if(!tc||!col||col[0]!=='#')return col||'#999999';const k=col+tc+a;let r=MIXC.get(k);if(r)return r;
 const hx=h=>{h=h.slice(1);if(h.length===3)h=[...h].map(q=>q+q).join('');const n=parseInt(h,16);return [n>>16,(n>>8)&255,n&255]},A=hx(col),B2=hx(tc);
 r='#'+A.map((v,i)=>Math.round(v*(1-a)+B2[i]*a).toString(16).padStart(2,'0')).join('');if(MIXC.size>20000)MIXC.clear();MIXC.set(k,r);return r}
function poly(c,p,f){c.fillStyle=f;c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let k=1;k<p.length;k++)c.lineTo(p[k][0],p[k][1]);c.closePath();c.fill()}
const SIDES=(x,y,w,d)=>[[x,y,x+w,y,0,-1],[x+w,y,x+w,y+d,1,0],[x+w,y+d,x,y+d,0,1],[x,y+d,x,y,-1,0]];
/* inside heavy industry, every big box and tank gets dressed up: siding, high windows, hazard stripes, ladders, vents, weld rings and railings */
let IHD=0;
function box3(c,x,y,w,d,z0,h,top,side,sh=1){box3o(c,x,y,w,d,z0,h,top,side,sh);if(IHD!==1&&IHD!==3)return;const m0=CURM;try{box3x(c,x,y,w,d,z0,h)}finally{if(m0)setM(c,m0)}}
function box3x(c,x,y,w,d,z0,h){if(IHD===1&&w>=S*.22&&d>=S*.12&&h>=S*.14&&z0<S*.05){IHD=2;try{hvyBox(c,x,y,w,d,z0,h)}finally{IHD=1}}else if(IHD===3&&w>=S*.2&&d>=S*.14&&h>=S*.14&&z0<S*.05){IHD=2;try{techBox(c,x,y,w,d,z0,h)}finally{IHD=3}}}
/* tech campus buildings: a crisp roof rim, rooftop cooling units with fans, solar panels and an antenna, glass mullions, a lit entrance with a canopy and a company logo */
function techBox(c,x,y,w,d,z0,h){const sd=((x*7+y*13)|0)&1023,top=z0+h,e2=S*.015,pc2='#eef1f4',ps2='#c9ced3';box3o(c,x,y,w,e2,top,e2,pc2,ps2,0);box3o(c,x,y,e2,d,top,e2,pc2,ps2,0);box3o(c,x+w-e2,y,e2,d,top,e2,pc2,ps2,0);box3o(c,x,y+d-e2,w,e2,top,e2,pc2,ps2,0);
 faceDo(c,x,y,w,d,()=>{const fy=y+d-z0;c.fillStyle='rgba(255,255,255,.28)';const n=Math.max(2,Math.round(w/(S*.09)));for(let k=1;k<n;k++)c.fillRect(x+w*k/n,fy-h,Math.max(.5,S*.007),h);
  const ex=x+w*(.35+.3*((sd>>2)&1)),ew=Math.min(S*.16,w*.3),eh=Math.min(S*.14,h*.5);c.fillStyle='#2b3a4a';c.fillRect(ex,fy-eh,ew,eh);c.fillStyle='rgba(255,233,168,.85)';c.fillRect(ex+ew*.12,fy-eh*.8,ew*.76,eh*.8);c.fillStyle='#ffffff';c.fillRect(ex-ew*.15,fy-eh-S*.02,ew*1.3,S*.02);
  if(h>S*.3){const cols=['#3d8bfd','#1fb5b0','#7a5cd6','#e5484d','#3fb85c','#f28c28'],cc=cols[sd%cols.length],lx=x+w*.08,ly=fy-h*.92,ls=Math.min(S*.09,h*.1);c.fillStyle=cc;c.beginPath();c.arc(lx+ls/2,ly+ls/2,ls/2,0,7);c.fill();c.fillStyle='#ffffff';c.beginPath();c.arc(lx+ls/2,ly+ls/2,ls/4,0,7);c.fill();c.fillStyle=cc;c.fillRect(lx+ls*1.2,ly+ls*.25,Math.min(w*.3,S*.3),ls*.5)}});
 const big=w*d>S*S*.12;for(let k=0;k<(big?2:1);k++){const ux=x+w*(.15+k*.35),uy=y+d*.2;box3o(c,ux,uy,S*.12,S*.1,top,S*.05,'#dfe3e7','#aeb5bc',0);const fp=P(ux+S*.06,uy+S*.05,top+S*.05);scr(c,()=>{c.fillStyle='#4a4e57';c.beginPath();c.ellipse(fp[0],fp[1],S*.035,S*.02,0,0,7);c.fill();const an=Date.now()/120+k;c.strokeStyle='#c9ced3';c.lineWidth=Math.max(.6,S*.008);c.beginPath();c.moveTo(fp[0]+Math.cos(an)*S*.03,fp[1]+Math.sin(an)*S*.017);c.lineTo(fp[0]-Math.cos(an)*S*.03,fp[1]-Math.sin(an)*S*.017);c.stroke()})}
 if(w>S*.4&&d>S*.3){const n=Math.min(4,Math.floor(w/(S*.16)));for(let k=0;k<n;k++)box3o(c,x+w*.15+k*S*.15,y+d*.55,S*.12,Math.min(d*.3,S*.16),top+S*.01,S*.012,'#2b4c86','#1d3560',0)}
 if(h>S*.6){const ap=x+w*.85,aq=y+d*.25;seg(c,P(ap,aq,top),P(ap,aq,top+S*.35),'#9aa3ab',Math.max(.8,S*.015));if(((Date.now()/700)|0)%2)sdot(c,P(ap,aq,top+S*.37),Math.max(1.2,S*.025),'#ff3b30')}}
/* tech campus grounds along the front edges: a path with lamps, a company sign and flags, bike racks, benches, flower beds and staff walking */
function techYard(c,a,x,y,W,H,S,t){const fy=y+H-S*.11,fx=x+W-S*.11,lw2=Math.max(.8,S*.015);Rc(c,x+S*.1,fy-S*.04,W-S*.2,S*.08,'#e9e4da');Rc(c,fx-S*.04,y+S*.1,S*.08,H-S*.2,'#e9e4da');
 const nl=Math.max(2,Math.round(W/S));for(let k=0;k<nl;k++)uLamp(c,x+S*.25+k*(W-S*.5)/Math.max(1,nl-1),fy+S*.06,S,t);const nr=Math.max(2,Math.round(H/S));for(let k=0;k<nr;k++)uLamp(c,fx+S*.06,y+S*.25+k*(H-S*.5)/Math.max(1,nr-1),S,t);
 for(let k=0;k<Math.max(2,Math.round(W/S*1.2));k++){const bx=x+S*.4+k*S*.85;if(bx>x+W-S*.6)break;RR(c,bx,fy-S*.17,S*.3,S*.08,S*.03,'#6fbf4f');for(let q=0;q<4;q++)sdot(c,P(bx+S*.04+q*S*.07,fy-S*.13,S*.02),Math.max(1,S*.02),['#e5484d','#f5c518','#ffffff','#c86bd6'][(q+k)%4])}
 const sx=x+W-S*.55,sy=y+H-S*.3;box3(c,sx,sy,S*.34,S*.06,0,S*.14,'#f2f4f6','#c9ced3',0);faceDo(c,sx,sy,S*.34,S*.06,()=>{const cc=['#3d8bfd','#1fb5b0','#7a5cd6','#e5484d','#3fb85c'][a%5];c.fillStyle=cc;c.beginPath();c.arc(sx+S*.07,sy+S*.06-S*.07,S*.035,0,7);c.fill();c.fillRect(sx+S*.13,sy+S*.06-S*.09,S*.17,S*.025);c.fillStyle='#8a939c';c.fillRect(sx+S*.13,sy+S*.06-S*.055,S*.12,S*.015)});
 for(let k=0;k<3;k++){const px=x+W-S*.9+k*S*.1,py=y+H-S*.25,h=S*.55,b=P(px,py,h),col=['#3d8bfd','#e5484d','#3fb85c'][(a+k)%3];seg(c,P(px,py,0),b,'#c9ced3',lw2);scr(c,()=>{const wv=Math.sin(t*3+k)*S*.02;c.fillStyle=col;c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[0]+S*.14,b[1]+S*.02+wv);c.lineTo(b[0]+S*.14,b[1]+S*.1+wv);c.lineTo(b[0],b[1]+S*.08);c.fill()})}
 const rx=x+S*.2,ry=y+H-S*.32;for(let k=0;k<4;k++){const px=rx+k*S*.07;seg(c,P(px,ry,0),P(px,ry,S*.06),'#555',lw2);if(hh(a+k,730)<.7)scr(c,()=>{const p=P(px,ry+S*.03,S*.04);c.strokeStyle=['#e5484d','#3d8bfd','#2b2f36','#3fb85c'][(a+k)%4];c.lineWidth=lw2;c.beginPath();c.arc(p[0]-S*.03,p[1],S*.025,0,7);c.arc(p[0]+S*.03,p[1],S*.025,0,7);c.stroke()})}
 uBench(c,x+W*.5,fy-S*.06,S);uBench(c,fx-S*.06,y+H*.5,S);
 const np=Math.max(3,Math.round((W+H)/S));for(let k=0;k<np;k++){const sp=.03+hh(a+k,731)*.03,u=(t*sp+hh(a+k,732))%1,L=W+H-S*.4,dd=u*L*(k%2?1:-1),d2=((dd%L)+L)%L;let px,py;if(d2<W-S*.2){px=x+S*.1+d2;py=fy}else{px=fx;py=y+H-S*.1-(d2-(W-S*.2))}
  const b=P(px,py,0),col=['#2b2f36','#3d8bfd','#ffffff','#7a5cd6','#e5484d','#8a939c'][(a+k)%6];scr(c,()=>{c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(b[0],b[1],S*.03,S*.015,0,0,7);c.fill();c.fillStyle=col;c.fillRect(b[0]-S*.02,b[1]-S*.1,S*.04,S*.08);c.fillStyle='#e8b88a';c.beginPath();c.arc(b[0],b[1]-S*.12,S*.022,0,7);c.fill()})}}

// Pixels per tile. Skip decorative paths entirely in the overview and flat map.
// Two zoom-out clicks from the maximum give 90 × .64² = 36.864 px.
const DETAIL_ZOOM=36,FINE_ZOOM=66;
function closeFacade(c,x,y,w,d,z,h){
 const base=y+d-z,top=base-h,trim=Math.min(S*.023,h*.075);
 c.save();
 for(const m of faceMs({x,y,w,d})){
  if(Math.abs(m[0])*w<9)continue;
  setM(c,m);
  // Recessed foundation, fascia and the shadow immediately below the eaves.
  c.fillStyle='rgba(21,29,42,.21)';
  c.fillRect(x,base-2*trim,w,2*trim);
  c.fillRect(x,top+trim,w,trim*1.35);
  c.fillStyle='rgba(255,250,232,.48)';
  c.fillRect(x,top,w,trim);
  c.fillRect(x+trim,top,trim*.65,h);
  if(S<FINE_ZOOM)continue;
  if(h>S*.48&&w>S*.35){
   // Short rainwater outlet and fasteners at the foot of the downpipe.
   c.fillStyle='rgba(41,51,60,.52)';
   c.fillRect(x+w-4*trim,base-2.2*trim,2.5*trim,trim);
   c.fillStyle='rgba(255,255,250,.66)';
   c.fillRect(x+w-4*trim,base-2.2*trim,trim*.4,trim)
  }
  const pipe=x+w-trim*2.6;
  c.fillStyle='rgba(30,44,60,.42)';c.fillRect(pipe,top,trim,h);
  c.fillStyle='rgba(239,245,250,.66)';c.fillRect(pipe,top,trim*.42,h);
  c.fillStyle='rgba(33,41,50,.55)';
  for(let j=top+trim*4;j<base-trim;j+=S*.28)c.fillRect(pipe-trim*.35,j,trim*1.7,trim*.42);
  // Panel joints on taller buildings, behind the glass.
  if(h>S*.6){
   c.fillStyle='rgba(12,34,54,.12)';
   const bays=Math.min(14,Math.ceil(w/(S*.27)));
   for(let k=1;k<bays;k++)c.fillRect(x+w*k/bays,top+2*trim,.8,h-3*trim)
  }
 }
 c.restore();CURM=SCR
}
function roofTrim(c,x,y,w,d,z){
 const edge=Math.min(w,d)*.065;
 c.save();setM(c,roofM(z));
 c.lineWidth=Math.max(.7,S*.012);c.strokeStyle='rgba(23,39,52,.25)';
 c.strokeRect(x+edge,y+edge,w-edge*2,d-edge*2);
 c.fillStyle='rgba(255,255,255,.44)';
 c.fillRect(x,y,w,S*.015);c.fillRect(x,y,S*.015,d);
 if(S>=FINE_ZOOM&&Math.min(w,d)>S*.42){
  // Flush ventilation grille with louvres and a sunlit rim.
  const a=x+w*.14,b=y+d*.16,size=Math.min(S*.14,w*.25,d*.25);
  c.fillStyle='rgba(18,31,43,.52)';c.fillRect(a,b,size,size);
  c.fillStyle='rgba(241,247,249,.66)';
  for(let j=0;j<4;j++)c.fillRect(a,b+j*size*.24,size,size*.09)
 }
 c.restore();CURM=SCR
}
function box3o(c,x,y,w,d,z0,h,top,side,sh=1){setM(c,SCR);if(TINT){const ta=TINT===ZTN[2]?.36:TINT===ZTN[1]?.36:.27;top=mix(top,TINT,ta);side=mix(side,TINT,ta)}const z1=z0+h;
 if(sh&&!z0&&h>0){const o=h*.45;poly(c,[P(x,y),P(x+w,y),P(x+w+o,y+o*.6),P(x+w+o,y+d+o*.6),P(x+o,y+d+o*.6),P(x,y+d)],'rgba(20,40,20,.2)')}
 for(const [x1,y1,x2,y2,nx,ny] of SIDES(x,y,w,d)){if(GM[1]*nx+GM[3]*ny<=.001)continue;const sx=GM[0]*nx+GM[2]*ny;
  poly(c,[P(x1,y1,z0),P(x2,y2,z0),P(x2,y2,z1),P(x1,y1,z1)],shade(side,-.08-.2*sx))}
 const detail=S>=DETAIL_ZOOM&&!FLATV&&z0>=0&&h>=S*.14&&w>=S*.22&&d>=S*.18;
 if(detail)closeFacade(c,x,y,w,d,z0,h);
 poly(c,[P(x,y,z1),P(x+w,y,z1),P(x+w,y+d,z1),P(x,y+d,z1)],top);
 if(detail)roofTrim(c,x,y,w,d,z1)}
function block(c,x,y,w,d,h,top,side){BOXES.push({x,y,w,d,h});box3(c,x,y,w,d,0,h,top,side);if(S>9&&h>S*.15)bDetail(c,x,y,w,d,h,top)}
const LAWNC=['#6fcf55','#7ad35a','#83d867','#8bd46a','#74c95a','#7fce63','#90d870','#78cc4e','#86d25c','#9ad874','#6dd062','#80c95c','#a2d77a','#72c065'];
/* fence round a yard: 0 none, 1 white picket, 2 hedge, 3 black iron, 4 low stone wall, 5 ranch rails, 6 wooden boards; gap is the drive or gate on the front edge */
function houseDock(c,x,y,S,dx,dy,i,t){const tn=TINT;TINT=null;const L=S*.5,wd=S*.13,o=.62,pl='#b58a5c',dk='#8a6440',z=S*.03;
 const ax=dx?(dx>0?x+S*.9:x-L+S*.1):x+S*o,ay=dy?(dy>0?y+S*.9:y-L+S*.1):y+S*o,w=dx?L:wd,d=dy?L:wd;
 box3(c,ax,ay,w,d,0,z,pl,dk,0);c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=Math.max(.5,S*.008);setM(c,GM);
 for(let k=1;k<7;k++){const u=k/7;c.beginPath();if(dx){c.moveTo(ax+w*u,ay);c.lineTo(ax+w*u,ay+d)}else{c.moveTo(ax,ay+d*u);c.lineTo(ax+w,ay+d*u)}c.stroke()}CURM=null;
 for(const u of [.15,.55,.95])for(const v of [0,1]){const px=dx?ax+w*u:ax+w*v,py=dy?ay+d*u:ay+d*v;seg(c,P(px,py,-S*.02),P(px,py,z+S*.05),dk,Math.max(.8,S*.02))}
 const bob=Math.sin(t*1.6+i)*S*.008,col=['#ffffff','#e5484d','#3d8bfd','#f5c518'][(hh(i,611)*4)|0],far=dx?ax+(dx>0?w*.55:w*.05):ax+w+S*.03,fy=dy?ay+(dy>0?d*.55:d*.05):ay+d+S*.03;
 const bw=dx?S*.32:S*.12,bd=dy?S*.32:S*.12,bx=dx?far:far,by=dy?fy:fy;
 box3(c,bx,by,bw,bd,bob,S*.04,col,shade(col,-.25),0);box3(c,bx+bw*.25,by+bd*.25,bw*.4,bd*.4,bob+S*.04,S*.04,'#f4f6f8','#cfd5db',0); // moored motor boat with a little cabin
 TINT=tn}
function yardFence(c,x,y,W,H,S,type,g0,g1){if(!type||S<7)return;const e=S*.04,x0=x+e,y0=y+e,x1=x+W-e,y1=y+H-e,lw=Math.max(.7,S*.018);
 const edges=[[x0,y0,x1,y0],[x0,y0,x0,y1],[x1,y0,x1,y1],[x0,y1,g0,y1],[g1,y1,x1,y1]];
 const C={1:['#ffffff','#e6e6e6',S*.08],2:['#3f8f3a','#2f7a30',S*.1],3:['#2b2f36','#2b2f36',S*.09],4:['#cfc3ad','#b3a68f',S*.06],5:['#a87a52','#8a5f3c',S*.08],6:['#b98a5e','#9a6c45',S*.12],7:['#c9c0ad','#a39a88',S*.07],8:['#b8643f','#94502f',S*.075]}[type],[col,dk,fh]=C;
 scr(c,()=>{for(const [ax,ay,bx,by] of edges){const L=Math.hypot(bx-ax,by-ay);if(L<S*.05)continue;
  if(type===2||type===4||type===6||type===7||type===8){const t=type===2?S*.07:S*.035;setM(c,SCR);box3(c,Math.min(ax,bx)-(ax===bx?t/2:0),Math.min(ay,by)-(ay===by?t/2:0),ax===bx?t:L,ay===by?t:L,0,fh,dk,col,0);
   if(type===6){c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=lw*.6;const n=Math.round(L/(S*.06));for(let k=1;k<n;k++){const u=k/n,p0=P(ax+(bx-ax)*u,ay+(by-ay)*u,0),p1=P(ax+(bx-ax)*u,ay+(by-ay)*u,fh);c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke()}}
   if(type===4||type===7||type===8){c.strokeStyle='rgba(0,0,0,.14)';c.lineWidth=lw*.6;const p0=P(ax,ay,fh*.5),p1=P(bx,by,fh*.5);c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke()}
   continue}
  c.strokeStyle=col;c.lineWidth=lw;const n=Math.max(1,Math.round(L/(S*(type===5?.2:.06))));
  for(let k=0;k<=n;k++){const u=k/n,px=ax+(bx-ax)*u,py=ay+(by-ay)*u,p0=P(px,py,0),p1=P(px,py,fh*(type===3&&k%2?.85:1));c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke();
   if(type===1||type===3){c.fillStyle=col;c.fillRect(p1[0]-lw*.7,p1[1]-lw*1.2,lw*1.4,lw*1.4)}}
  for(const hz of type===5?[fh*.45,fh*.9]:type===3?[fh*.3,fh*.8]:[fh*.35,fh*.7]){const p0=P(ax,ay,hz),p1=P(bx,by,hz);c.lineWidth=lw*(type===5?1.3:.9);c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke()}}})}
const fenceType=(i,rich)=>{const v=hh(i,601);if(v<.18)return rich?7:8; /* every house has a boundary: low stone or brick walls replace the old open yards */return rich?[1,4,2,1,2,1][(hh(i,602)*6)|0]:[1,1,2,5,6,1,4][(hh(i,602)*7)|0]};
function hDetail(c,x,y,w,d,h,wall){setM(c,SCR);for(const [x1,y1,x2,y2,nx,ny] of SIDES(x,y,w,d)){if(GM[1]*nx+GM[3]*ny<=.001)continue;const q=u=>[x1+(x2-x1)*u,y1+(y2-y1)*u],L=Math.hypot(x2-x1,y2-y1);
  if(S>=DETAIL_ZOOM&&!FLATV&&L>=9){
   const left=q(.36),right=q(.64);
   seg(c,P(...left,h*.7),P(...right,h*.7),'rgba(32,34,40,.48)',1.8);
   seg(c,P(...left,h*.76),P(...right,h*.76),'#f2e5cd',1);
   for(const u of [.23,.77]){
    seg(c,P(...q(u),h*.4),P(...q(u),h*.78),'rgba(32,51,74,.32)',1)
   }
  }
  if(L<S*.15)continue;poly(c,[P(...q(.42),0),P(...q(.58),0),P(...q(.58),h*.62),P(...q(.42),h*.62)],'#7a4e36');
  for(const u of [.14,.68])poly(c,[P(...q(u),h*.4),P(...q(u+.18),h*.4),P(...q(u+.18),h*.78),P(...q(u),h*.78)],'#cfe6f5');
  for(const u of [.14,.68])poly(c,[P(...q(u-.02),h*.37),P(...q(u+.2),h*.37),P(...q(u+.2),h*.41),P(...q(u-.02),h*.41)],'#ffffff')}}
function bDetail(c,x,y,w,d,h,top){const k=hh(x*3.1+y*7.3,77),fl=S*.24,lw=Math.max(.6,S*.012);setM(c,SCR);
 for(const [x1,y1,x2,y2,nx,ny] of SIDES(x,y,w,d)){if(GM[1]*nx+GM[3]*ny<=.001)continue;
  const bh=Math.min(h*.22,S*.2);poly(c,[P(x1,y1,0),P(x2,y2,0),P(x2,y2,bh),P(x1,y1,bh)],'rgba(30,35,45,.16)');
  const L=Math.hypot(x2-x1,y2-y1),dw=Math.min(S*.12,L*.3),u0=.5-dw/L/2,u1=.5+dw/L/2,q=(u)=>[x1+(x2-x1)*u,y1+(y2-y1)*u];
  poly(c,[P(...q(u0),0),P(...q(u1),0),P(...q(u1),bh*.85),P(...q(u0),bh*.85)],'#3b4450');
  c.strokeStyle='rgba(0,0,0,.09)';c.lineWidth=lw;c.beginPath();let n=0;for(let z=bh+fl;z<h-fl*.4&&n<40;z+=fl,n++){const a=P(x1,y1,z),b=P(x2,y2,z);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1])}c.stroke();
  c.strokeStyle='rgba(255,255,255,.35)';c.beginPath();const a=P(x1,y1,h),b=P(x2,y2,h);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
 const e=Math.min(w,d)*.1;poly(c,[P(x+e,y+e,h),P(x+w-e,y+e,h),P(x+w-e,y+d-e,h),P(x+e,y+d-e,h)],shade(top,-.07));
 if(w<S*.3||d<S*.3)return;
 if(k<.35){for(let j=0;j<2;j++)box3(c,x+w*(.2+j*.35),y+d*.3,w*.2,d*.22,h,S*.07,'#d4d8dc','#9aa3ab',0)}
 else if(k<.6){const cx=x+w*.65,cy=y+d*.35,r=Math.min(w,d)*.13;for(const [a,b] of [[-1,-1],[1,1]]){const p0=P(cx+a*r*.6,cy+b*r*.6,h),p1=P(cx+a*r*.6,cy+b*r*.6,h+S*.1);c.strokeStyle='#5d4a3a';c.lineWidth=lw*1.5;c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke()}
  box3(c,cx-r,cy-r,r*2,r*2,h+S*.1,S*.16,'#8a6a4c','#7a5a3e',0);poly(c,[P(cx-r,cy-r,h+S*.26),P(cx+r,cy-r,h+S*.26),P(cx,cy,h+S*.33)],'#6b4f37')}
 else if(k<.8){const p0=P(x+w*.7,y+d*.6,h),p1=P(x+w*.7,y+d*.6,h+S*.45);c.strokeStyle='#5d6670';c.lineWidth=lw*1.3;c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke();
  const p2=P(x+w*.7,y+d*.6,h+S*.3);c.beginPath();c.moveTo(p2[0]-S*.06,p2[1]);c.lineTo(p2[0]+S*.06,p2[1]);c.stroke();if((TT*2|0)%2){c.fillStyle='#ff4a4a';c.fillRect(p1[0]-1.5,p1[1]-1.5,3,3)}}
 else box3(c,x+w*.25,y+d*.55,w*.26,d*.24,h,S*.13,shade(top,-.12),'#9aa0a8',0)}
function house(c,x,y,w,d,h,wall,roof,roof2){if(TINT){roof=mix(roof,TINT,.28);roof2=mix(roof2,TINT,.28)}BOXES.push({x,y,w,d,h});box3(c,x,y,w,d,0,h,wall,wall);if(S>9)hDetail(c,x,y,w,d,h,wall);
 const e=w*.06,rh=Math.min(d*.5,w*.4),ym=y+d/2,z=h,z2=h+rh,x0=x-e,x1=x+w+e,y0=y-e*.7,y1=y+d+e*.7;
 const Fs=[[[x0,y0,z],[x1,y0,z],[x1,ym,z2],[x0,ym,z2],0,-1],[[x0,y1,z],[x1,y1,z],[x1,ym,z2],[x0,ym,z2],0,1],[[x,y,z],[x,y+d,z],[x,ym,z2],null,-1,0],[[x+w,y,z],[x+w,y+d,z],[x+w,ym,z2],null,1,0]];
 const dp=f=>{let t2=0,n=0;for(let k=0;k<4;k++)if(f[k]){t2+=GM[1]*f[k][0]+GM[3]*f[k][1];n++}return t2/n};Fs.sort((a,b)=>dp(a)-dp(b));
 for(const f of Fs){const pts=f.slice(0,4).filter(Boolean).map(q=>P(q[0],q[1],q[2])),front=GM[1]*f[4]+GM[3]*f[5]>0,sx=GM[0]*f[4]+GM[2]*f[5];
  poly(c,pts,f[3]?shade(front?roof:roof2,-.1*sx):shade(wall,-.1-.15*sx));
  if(S>=DETAIL_ZOOM&&!FLATV)roofTiles(c,pts,w,rh)}
 if(S>9){const cw=w*.11;box3(c,x+w*.7,y+d*.25,cw,cw,h+rh*.35,rh*.95,'#8a4f3c','#a85f48',0)}
 if(w>d*1.2)box3(c,x+w*.72,y+d*.25,w*.08,d*.18,h,rh*.95,shade(roof,-.35),'#9a6b52',0);
 Rc(c,x+w*.42,y+d-h*.6,w*.16,h*.6,'#7a5238');wins(c,x+w*.12,y+d-h*.75,w*.22,h*.35,1,1);wins(c,x+w*.66,y+d-h*.75,w*.22,h*.35,1,1)}