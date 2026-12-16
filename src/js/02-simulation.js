/* roads laid side by side join into one wide road: a road square joins the neighbour beside it when both run the same way
   (returns joins to the north, east, south and west) */
const isRd=j=>j>=0&&kind[j]===1;
/* which way each road square runs, from the longer straight stretch through it: 1 east-west, 2 north-south, 3 both (a square block of road). Worked out whenever roads change. */
const RAX=new Uint8Array(N);
function roadAxes(){for(let i=0;i<N;i++){if(kind[i]!==1){RAX[i]=0;continue}const x=i%COLS,y=(i/COLS)|0;let h=1,v=1;
 for(let k=1;k<12&&isRd(T(x+k,y));k++)h++;for(let k=1;k<12&&isRd(T(x-k,y));k++)h++;for(let k=1;k<12&&isRd(T(x,y+k));k++)v++;for(let k=1;k<12&&isRd(T(x,y-k));k++)v++;RAX[i]=h>v?1:v>h?2:3}}
function roadMerge(i){const x=i%COLS,y=(i/COLS)|0,a=RAX[i],V=j=>isRd(j)&&a!==2&&RAX[j]!==2,H=j=>isRd(j)&&a!==1&&RAX[j]!==1;
 /* two roads only join into a wide road where they run side by side for at least two squares: a road that just jogs over by one square stays a plain road */
 const R=(p,q)=>isRd(T(p,q)),pv=b=>R(x+1,y)&&R(x+1,y+b)||R(x-1,y)&&R(x-1,y+b),ph=b=>R(x,y+1)&&R(x+b,y+1)||R(x,y-1)&&R(x+b,y-1);
 return [V(T(x,y-1))&&pv(-1),H(T(x+1,y))&&ph(1),V(T(x,y+1))&&pv(1),H(T(x-1,y))&&ph(-1)]}
const roadWide=i=>{const m=roadMerge(i);return m[0]||m[1]||m[2]||m[3]};
/* ---------- simulation ---------- */
let U={},D={R:1,C:.6,I:1},stats={};
/* station reach: full effect next to the station, fading gently to nothing 33 squares away */
let FLATV=false;function toggleFlat(){FLATV=!FLATV;const b=$('#zFlat');if(b){b.classList.toggle('on',FLATV);b.style.background=FLATV?'#ff6b4a':'';b.style.color=FLATV?'#fff':''}dirty()}
const FLATC={1:'#7fcf6a',2:'#6fa8e8',3:'#e8c35a'};
function flatTile(c,i,px,py,S){const a=anc[i],z=zt[i],col=cons[a]?'#d9b46a':z===3&&tech[a]?'#5fc9b8':shade(FLATC[z]||'#ccc',-.09*(lv[a]-1)-(den[a]?.06:0));
 Rc(c,px,py,S,S,col);if(her[a])Ci(c,px+S*.5,py+S*.5,S*.12,'#e8b81c');
 if(i===a){const w=lw[a]*S,h=lh[a]*S;c.strokeStyle='rgba(30,40,50,.55)';c.lineWidth=Math.max(1,S*.05);c.strokeRect(px+S*.04,py+S*.04,w-S*.08,h-S*.08)}}
function parkReach(){const seen=new Uint8Array(N);PARKS=[];for(let i=0;i<N;i++){if(seen[i]||!isPark(i))continue;const q=[i];seen[i]=1;let n=0,sx=0,sy=0;
  for(let h=0;h<q.length;h++){const j=q[h],x=j%COLS,y=(j/COLS)|0;n++;sx+=x+.5;sy+=y+.5;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){if(x+dx<0||x+dx>=COLS||y+dy<0||y+dy>=ROWS)continue;const k=T(x+dx,y+dy);if(!seen[k]&&isPark(k)){seen[k]=1;q.push(k)}}}
  const r=3+Math.sqrt(n)*1.6,v=Math.min(35,4+Math.sqrt(n)*3);PARKS.push({n,r:Math.round(r)});stampFade(M.fun,sx/n,sy/n,r+Math.sqrt(n)/2,v)}} /* 1 square: reach 4.6, fun +7; 16 squares: reach 9.4, +16; 64 squares: reach 16, +28; 100+ squares: reach 19+, +34 */
let PARKS=[];
function stampFade(m,cx,cy,r,v){for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++){const i=T(x,y);if(i<0)continue;const ex=x+.5-cx,ey=y+.5-cy,d=Math.sqrt(ex*ex+ey*ey);if(d<r)m[i]+=v*Math.min(1,1.1*Math.pow(1-d/r,.9))}}
function stamp(m,cx,cy,r,v){
 for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++){const i=T(x,y);if(i<0)continue;
  const ex=x+.5-cx,ey=y+.5-cy,d=Math.sqrt(ex*ex+ey*ey);if(d<=r)m[i]+=v*Math.min(1,1.3-d/r)}}
// a softer spread: strongest at the centre, fading gently far beyond the main circle
function stampSoft(m,cx,cy,r,v){const R=r*1.8,s2=r*.7;for(let y=Math.floor(cy-R);y<=cy+R;y++)for(let x=Math.floor(cx-R);x<=cx+R;x++){const i=T(x,y);if(i<0)continue;
  const ex=x+.5-cx,ey=y+.5-cy,d=Math.sqrt(ex*ex+ey*ey);if(d<=R)m[i]+=v*1.15/(1+(d/s2)*(d/s2))*(1-Math.max(0,d-r)/(R-r)*.5)}}
function stTrk(b){const R=(x,y)=>{const i=T(x,y);return i>=0&&isRail(i)};
 const W2=R(b.x-1,b.y)&&R(b.x-1,b.y+1),E2=R(b.x+2,b.y)&&R(b.x+2,b.y+1),N2=R(b.x,b.y-1)&&R(b.x+1,b.y-1),S2=R(b.x,b.y+2)&&R(b.x+1,b.y+2);
 /* a railway meeting one end of a row or column runs straight through; one running past a whole side gets a parallel platform track on that side */
 for(const r of [1,0])if(!W2&&R(b.x-1,b.y+r)||!E2&&R(b.x+2,b.y+r))return {ax:'h',r};for(const r of [0,1])if(!N2&&R(b.x+r,b.y-1)||!S2&&R(b.x+r,b.y+2))return {ax:'v',r};
 if(N2)return {ax:'h',r:0};if(S2)return {ax:'h',r:1};if(W2)return {ax:'v',r:0};if(E2)return {ax:'v',r:1};
 return {ax:'h',r:1}}
/* a railway square joins up to a station only where it meets the station's track end on */
function stLink(j,xx,yy){const b=blds[bid[j]];if(!b||b.t!=='station')return false;const k=stTrk(b);return k.ax==='h'?yy===b.y+k.r&&(xx===b.x-1||xx===b.x+2):xx===b.x+k.r&&(yy===b.y-1||yy===b.y+2)}
function isRail(i){return kind[i]===2||kind[i]===1&&xr[i]===1}
/* share of car trips a station takes off the roads (0.5 to 0.85): longer lines carry people farther, so more of them leave the car at home */
/* a bigger network reaches further: 65 squares with two stations, +25% for each extra connected station, up to three times */
function railN(b){let n=1;for(const o of blds)if(o&&o!==b&&o.t==='station'&&o.active&&[...o.comps].some(c=>b.comps.has(c)))n++;return n}
function railReach(b){return Math.round(Math.min(195,65*(1+.25*Math.max(0,railN(b)-2))))}
/* station strength: twice the old pull (1.0 to 1.7 for two stations), +20% for each extra connected station; trips near stations can fall by up to 95% */
function railShare(b){let reach=0;for(const o of blds)if(o&&o!==b&&o.t==='station'&&o.active&&[...o.comps].some(c=>b.comps.has(c)))reach=Math.max(reach,Math.hypot(o.x-b.x,o.y-b.y));return Math.min(4,2*Math.min(.85,.5+reach/80)*(1+.2*Math.max(0,railN(b)-2)))}
function railNet(){ // which stations share a railway
 const comp=new Int32Array(N).fill(-1);let c=0;
 for(let i=0;i<N;i++)if(isRail(i)&&comp[i]<0){const q=[i];comp[i]=c;while(q.length){const j=q.pop(),x=j%COLS,y=(j/COLS)|0;
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=T(x+dx,y+dy);if(k>=0&&isRail(k)&&comp[k]<0){comp[k]=c;q.push(k)}}}c++}
 const sc=new Map();
 blds.forEach((b,id)=>{if(!b||b.t!=='station')return;b.comps=new Set();
  for(let k=-1;k<=2;k++)for(const [x,y] of [[b.x+k,b.y-1],[b.x+k,b.y+2],[b.x-1,b.y+k],[b.x+2,b.y+k]]){const i=T(x,y);if(i>=0&&comp[i]>=0)b.comps.add(comp[i])}
  for(const cc of b.comps)sc.set(cc,(sc.get(cc)||0)+1)});
 let act=0;blds.forEach(b=>{if(b&&b.t==='station'){b.active=[...b.comps].some(cc=>sc.get(cc)>1);if(b.active)act++}});
 return act;
}
// wind blows harder up high; pumps draw more water down in the valleys
function hillMul(b,k){const e=elev[T(b.x,b.y)]||0;if(b.t==='wind'&&k==='pw')return 1+.25*e;if(b.t==='pump'&&k==='wa')return e?Math.max(.7,1-.1*e):1.25;return 1}
function utilities(){
 const sup={pw:0,wa:0,waste:0},use={pw:0,wa:0,waste:0};
 for(const b of blds){if(!b)continue;const d=B[b.t];const szm=b.s&&b.s<d.s?(b.t==='sewage'?(b.s/d.s)**2:b.t==='solar'||b.t==='pump'?.1:1):1; /* older saves keep their smaller sewage plants and solar farms at their old strength */for(const k in sup)sup[k]+=(d[k]||0)*hillMul(b,k)*szm;
  if(!UTIL.includes(b.t)){use.pw+=d.use??5;use.wa+=d.wuse??3}}
 for(let i=0;i<N;i++)if(kind[i]===3&&!aban[i]&&!charred[i]){const l=Math.max(lv[i],.5),z=zt[i];
  const dn=den[i]?2.5:1;const ux=ULT(i)?2.5:1;use.pw+=l*(z===1?2:z===2?3:4)*dn*ux;use.wa+=l*(z===2?2:3)*dn*ux;use.waste+=lv[i]*(z===3?3:2)}
 for(let i=0;i<N;i++)if(kind[i]===5&&pz[i]<8){use.pw+=Math.max(lv[i],.3)*5;use.wa+=lv[i]*2}
 utilZones(sup);
 // Keep both demand thresholds, with one shared pool of treatment capacity.
 if(st.peak<150)use.waste=0;
 if(st.peak>=300)use.waste+=Math.round(use.wa*.8);
 const ratio=k=>use[k]?sup[k]/use[k]:sup[k]?9:0;
 U={sup,use,rp:ratio('pw'),rw:ratio('wa'),wasteShort:use.waste>sup.waste};
 // power travels through connected zones, buildings, roads, railways and power lines; each network shares only its own plants
 const net=new Int32Array(N).fill(-1),nS=[],nU=[];let nn=0;
 const cond=i=>kind[i]===1||kind[i]===2||kind[i]===3||kind[i]===4||kind[i]===5||kind[i]===6||pline[i];
 for(let i=0;i<N;i++)if(cond(i)&&net[i]<0){const q=[i];net[i]=nn;nS.push(0);nU.push(0);
  while(q.length){const j=q.pop(),x=j%COLS,y=(j/COLS)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=T(x+dx,y+dy);if(k>=0&&net[k]<0&&cond(k)){net[k]=nn;q.push(k)}}}nn++}
 blds.forEach(b=>{if(!b)return;const d=B[b.t],n=net[T(b.x,b.y)];if(d.pw)nS[n]+=d.pw*hillMul(b,'pw');else if(!UTIL.includes(b.t))nU[n]+=d.use??5});
 for(let i=0;i<N;i++)if(kind[i]===5&&pz[i]<8)nU[net[i]]+=Math.max(lv[i],.3)*5;
 for(const C of PCOMP)if(C.type===8&&C.out)nS[net[C.tiles[0]]]+=C.out;
 for(let i=0;i<N;i++)if(kind[i]===3&&!aban[i]){const l=Math.max(lv[i],.5),z=zt[i];nU[net[i]]+=l*(z===1?2:z===2?3:4)*(den[i]?2.5:1)*(ULT(i)?2.5:1)}
 const nr=nS.map((sv,k)=>nU[k]?sv/nU[k]:sv?9:0);
 pow=new Uint8Array(N);wat=new Uint8Array(N);let unconn=0;
 for(let i=0;i<N;i++){pow[i]=net[i]>=0&&hh(i,7)<nr[net[i]];wat[i]=hh(i,9)<U.rw;if(kind[i]===3&&!aban[i]&&net[i]>=0&&!nS[net[i]])unconn++}
 blds.forEach((b,id)=>{if(b){const n=net[T(b.x,b.y)];b.pow=UTIL.includes(b.t)||B[b.t].use===0||hh(id,3)<nr[n];if(!b.pow&&!nS[n])unconn++}});
 for(const C of PCOMP)C.pw=C.tiles.some(j=>pow[j])?1:0; /* zones learn straight away whether they have power, so no false lightning bolts after loading */
 U.unconn=unconn;U.netShort=nS.some((sv,k)=>sv&&nU[k]>sv);
}
// what makes a tile valuable: each part is [label, points]
function resLine(i){const rt=isRet(i),w=wealth(i),e=resEdu(i),r=.5+e/130+Math.pow(w,1.5)*1.3+(rt?.6:0);return '<p class="hint" style="margin:2px 0 6px">'+(rt?'<b>Retirement estate.</b> Far from jobs with a fine view, so wealthy retirees live here. They don\'t commute or need jobs, and pay well from savings and pensions. ':'')+'Residents: <b>'+(w>.75?'wealthy':w>.55?'well-off':w>.35?'middle income':'modest income')+'</b>, <b>'+(e>75?'highly educated':e>50?'well educated':e>25?'some schooling':'little schooling')+'</b>. They pay '+(r/0.72).toFixed(1)+'x the tax of a modest household.</p>'}
function isRet(i){return kind[i]===3&&zt[i]===1&&!den[i]&&M.work[i]<6&&(M.wnear[i]>.3||elev[i]>=2||M.nat[i]>12)}
/* the same sum as lvParts, in the same order, without building the list (used every month for every square) */
function lvSum(i){return 0+20+(isRet(i)?24:0)+Math.min(age[i],120)/12+M.wnear[i]*35+elev[i]*6+M.nat[i]+M.lv[i]*.6+M.fun[i]*.2+M.work[i]*.12+M.shop[i]*.08+M.edu[i]*.18+M.health[i]*.06+M.police[i]*.06-M.ugly[i]*.45-M.pol[i]*.4-M.crime[i]*.3-M.lit[i]*.35-M.traf[i]*.3-Math.min(M.ab[i],50)*.25+(graf[i]?-8:0)}
function lvParts(i){return [['Base',20],['Quiet retreat for retirees',isRet(i)?24:0],['Established neighbourhood',Math.min(age[i],120)/12],['Waterfront',M.wnear[i]*35],['Hilltop view',elev[i]*6],['Nature view',M.nat[i]],['Nice buildings nearby',M.lv[i]*.6],
 ['Fun nearby',M.fun[i]*.2],['Jobs within reach',M.work[i]*.12],['Shops nearby',M.shop[i]*.08],['Good schools',M.edu[i]*.18],['Health care',M.health[i]*.06],['Police',M.police[i]*.06],
 ['Ugly neighbours',-M.ugly[i]*.45],['Pollution',-M.pol[i]*.4],['Crime',-M.crime[i]*.3],['Litter',-M.lit[i]*.35],['Traffic',-M.traf[i]*.3],['Empty buildings nearby',-Math.min(M.ab[i],50)*.25],['Graffiti',graf[i]?-8:0]]}
function maps(){
 for(const k of ['police','fire','edu','health','fun','lv','pol','ugly','nat','lit','ab','crim','work','shop'])M[k].fill(0);
 for(let i=0;i<N;i++)if(her[i]&&anc[i]===i&&kind[i]===3&&lv[i])stamp(M.lv,i%COLS+lw[i]/2,((i/COLS)|0)+lh[i]/2,4,15);
 for(let i=0;i<N;i++)if(aban[i])stamp(M.ab,i%COLS+.5,((i/COLS)|0)+.5,2.5,aban[i]>=24?22:14);
 for(let i=0;i<N;i++)if(litter[i])stamp(M.lit,i%COLS+.5,((i/COLS)|0)+.5,1.6,litter[i]*5);
 for(let i=0;i<N;i++)M.lit[i]=Math.min(M.lit[i],60);
 NUKE=blds.some(b=>b&&b.t==='nuclear');const eduAll=(blds.some(b=>b&&b.t==='univ')||PCOMP.some(C=>C.type===3&&C.stage)?10:0)+(NUKE?12:0);
 zoneFx();
 parkReach(); /* whole park areas: the bigger the park, the further its fun reaches */
 for(const b of blds){if(!b)continue;const d=B[b.t],c=b.s/2;
  if(b.t==='park'){b.stage=Math.min(3,Math.floor((st.month-(b.born??-999))/36));stamp(M.fun,b.x+c,b.y+c,d.r,b.stage*10);stamp(M.lv,b.x+c,b.y+c,d.r,b.stage*5)}
  if(d.fx&&b.pow!==false)for(const k in d.fx)(k==='police'||d.soft?stampSoft:stamp)(M[k],b.x+c,b.y+c,d.r,d.fx[k]);
  if(b.t==='station'&&b.active)stampFade(M.lv,b.x+1,b.y+1,Math.max(12,(b.reach||65)*.2),25);
  if(b.t==='park'){b.pier=[[0,-1],[1,0],[0,1],[-1,0]].some(([dx,dy])=>{const j=T(b.x+dx,b.y+dy);return j>=0&&ter[j]});if(b.pier){stamp(M.lv,b.x+.5,b.y+.5,4,15);stamp(M.fun,b.x+.5,b.y+.5,4,10)}}}
 for(let i=0;i<N;i++){const x=i%COLS,y=(i/COLS)|0;
  if(kind[i]===3&&zt[i]===3&&lv[i]&&!aban[i]){const hv=den[i];stamp(M.pol,x+.5,y+.5,tech[i]?2:hv?5:3,lv[i]*(tech[i]?4:hv?20:9));if(!tech[i])stamp(M.ugly,x+.5,y+.5,hv?3.5:2.5,lv[i]*(hv?12:6))}
  if(kind[i]===5&&lv[i]&&pz[i]<=2){if(pz[i]===1)stamp(M.ugly,x+.5,y+.5,3.5,lv[i]*5);else{stamp(M.ugly,x+.5,y+.5,2.5,lv[i]*4);stamp(M.pol,x+.5,y+.5,2.5,lv[i]*4)}}
  if(tree[i]&&!kind[i]){M.pol[i]-=6;stamp(M.nat,x+.5,y+.5,2.5,4)}}
 for(let i=0;i<N;i++)if(kind[i]===3&&anc[i]===i&&lv[i]&&!aban[i]&&zt[i]!==1){const x=i%COLS+lw[i]/2,y=((i/COLS)|0)+lh[i]/2,ar=Math.sqrt(lw[i]*lh[i]);
  stamp(M.work,x,y,9,lv[i]*ar*(den[i]?6:3.5));if(zt[i]===2)stamp(M.shop,x,y,6,lv[i]*ar*(den[i]?5:8))}
 const gp=U.wasteShort?15:0;
 const CL6=[M.police,M.fire,M.edu,M.health,M.fun,M.ugly];
 for(let i=0;i<N;i++){
  for(const m of CL6)m[i]=clamp(m[i],0,100);
  M.nat[i]=Math.min(M.nat[i],12);M.work[i]=Math.min(M.work[i],100);M.shop[i]=Math.min(M.shop[i],100);M.lv[i]=Math.min(M.lv[i],60);
  M.edu[i]=Math.min(100,M.edu[i]+eduAll);M.pol[i]=clamp(M.pol[i]+gp+M.traf[i]*.6,0,100);
  M.lval[i]=clamp(lvSum(i),0,100)}
 // road distance
 M.rd.fill(9);const q=[];for(let i=0;i<N;i++)if(kind[i]===1){M.rd[i]=0;q.push(i)}
 for(let h=0;h<q.length;h++){const j=q[h],x=j%COLS,y=(j/COLS)|0,d=M.rd[j];if(d>=5)continue;
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=T(x+dx,y+dy);if(k>=0&&M.rd[k]>d+1){M.rd[k]=d+1;q.push(k)}}}
}
let NUKE=false;
function tick(){INTICK=1;try{tick0()}finally{INTICK=0;if(DIRTYQ){DIRTYQ=0;dirty();UV--}}}
// Resolve destroyed buildings before counting residents, jobs and taxable income.
function updateFires(){
 let fires=0;
 // Advance existing sites before assigning a shared timer to newly burned lots.
 for(let i=0;i<N;i++)if(charred[i])charred[i]--;
 for(let i=0;i<N;i++){
  if(fire[i]){fires++;fire[i]++;
   if(Math.random()<M.fire[i]/110){fire[i]=0;continue}
   if(fire[i]>9){
    const months=6+Math.floor(Math.random()*7),a=anc[i];
    for(const j of lotT(a)){
     charred[j]=months;
     fire[j]=lv[j]=cons[j]=aban[j]=her[j]=fam[j]=age[j]=tech[j]=hv[j]=graf[j]=litter[j]=0;
    }
    breakLot(a);
    if(st.month-(st.lastBurn??-99)>6){
     st.lastBurn=st.month;news('A building burned down. Cleanup will take '+months+' months. The site pays no taxes during cleanup.')
    }
    continue
   }
   if(Math.random()<.09*(1-M.fire[i]/100)){const x=i%COLS,y=(i/COLS)|0,[dx,dy]=[[1,0],[-1,0],[0,1],[0,-1]][(Math.random()*4)|0],k=T(x+dx,y+dy);
    if(k>=0&&kind[k]===3&&lv[k]&&!fire[k])fire[k]=1}}
  else if(kind[i]===3&&lv[i]&&Math.random()<.00018*lv[i]*(zt[i]===3?(den[i]?2.2:1.6):1)*(1-M.fire[i]/100)){fire[i]=1;if(!M.fire[i])news('Fire! A building is burning.')}}
 return fires
}
function tick0(){INDC.clear();countFP();
 for(let i=0;i<N;i++)if(cons[i]){
  cons[i]--;if(cons[i])continue;
  if(kind[i]===3)for(const j of lotT(i))bt[j]=st.month;
  else if(kind[i]===5)bt[i]=st.month;
 }
 fixLots();utilities();const act=railNet();maps();portsScan();
 if(NUKE)for(let i=0;i<N;i++)if(kind[i]===3&&zt[i]===3&&lv[i]&&!tech[i]&&!aban[i]&&anc[i]===i&&M.edu[i]>25&&Math.random()<.04){for(const j of lotT(i))tech[j]=1;dirty()}
 let retP=0,hInc=0,cS=0,cO=0,cPv=0,pop=0,jc=0,ji=0,nR=0,famN=0,eduW=0,lvW=0,hap=0,crimeS=0,crimeN=0,polS=0,fires=updateFires();
 for(let i=0;i<N;i++)if(kind[i]===3&&lv[i]&&!aban[i]){const z=zt[i];
  if(z===1){const p=popOf(i),re=resEdu(i),rt=isRet(i);pop+=p;if(rt)retP+=p;eduW+=re*p;lvW+=M.lval[i]*p;hInc+=p*(.5+re/130+Math.pow(wealth(i),1.5)*1.3+(rt?.6:0));nR++;if(fam[i])famN++}
  else if(z===2){const j=jobsOf(i);jc+=j;if(den[i])cO+=j;else cS+=j;cPv+=M.lval[i]*(den[i]?1.8:1)*lv[i]/2}else ji+=jobsOf(i)}
 const svc=blds.reduce((a,b)=>a+(b?(B[b.t].jobs??(['park','playground','fountain'].includes(b.t)?0:8)):0),0)+PCOMP.reduce((a,C)=>a+C.stage*(C.type===1?30:25)*(1+C.tiles.length/16),0);
 const jobs=jc+ji+svc,workers=(pop-retP)*.55,unemp=workers>0?Math.max(0,(workers-jobs)/workers):0;
 const avgEdu=pop?eduW/pop:0;
 // how much tax people put up with depends on the services they get: police, schools, health care and fire stations near their homes
 {let sw=0,ss=0;for(let i=0;i<N;i++)if(kind[i]===3&&zt[i]===1&&lv[i]&&!aban[i]){const w=popOf(i);sw+=w;ss+=w*(Math.min(100,M.police[i])+Math.min(100,M.edu[i])+Math.min(100,M.health[i])+Math.min(100,M.fire[i]))/400}
  SVC=sw?ss/sw:.33;TOK=Math.round(6+9*SVC)} /* no homes yet: the usual 9% */
 // happiness
 let hw=0;M.hap.fill(0);const broke=st.money<0,TF=st.taxF??st.tax,g=(TF<=TOK?(TOK-TF)*2:-(TF-TOK)*4)-(broke?10:0)-unemp*40-(U.wasteShort?8:0);
 for(let i=0;i<N;i++)if(kind[i]===3&&zt[i]===1&&lv[i]&&!aban[i]){const w=popOf(i),
  h=62+M.fun[i]*.22+M.police[i]*.08+M.health[i]*.12+M.edu[i]*.1-M.pol[i]*.35-M.crime[i]*.25-(pow[i]?0:25)-(wat[i]?0:25)-M.lit[i]*.15-M.traf[i]*.25-(graf[i]?4:0)+(isRet(i)?8:0);
  M.hap[i]=clamp(h+g,0,100);hap+=w*h;hw+=w}
 const happy=clamp((hw?hap/hw:50)+g,0,100);
 // protests: unhappy neighbourhoods march onto nearby roads
 let protN=0;for(let i=0;i<N;i++)if(prot[i]){if(kind[i]!==1||(M.police[i]>50&&Math.random()<.35))prot[i]=0;else{prot[i]--;if(prot[i])protN++}}
 const sad=[];for(let i=0;i<N;i++)if(M.hap[i]&&M.hap[i]<40)sad.push(i);
 if(st.pop>250&&sad.length){const why={},n=Math.min(sad.length,Math.ceil(sad.length/12+(45-happy)/8));let started=0;
  for(let k=0;k<n;k++){const i=sad[(Math.random()*sad.length)|0];if(Math.random()>(45-M.hap[i])/45)continue;
   const x=i%COLS,y=(i/COLS)|0,roads=[];for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const j=T(x+dx,y+dy);if(j>=0&&kind[j]===1&&!ter[j])roads.push(j)}
   if(!roads.length)continue;const j=roads[(Math.random()*roads.length)|0];if(!prot[j]){prot[j]=5+(Math.random()*6|0);started++;protN++}
   const w=complaint(i,unemp);why[w]=(why[w]||0)+1}
  const top=Object.entries(why).sort((a,b)=>b[1]-a[1])[0];if(top)st.why=top[0];
  if(started&&st.month-(st.lastProt??-99)>8){st.lastProt=st.month;news(`Protestors march down the street: "We want ${st.why}!"`)}}
 // unhappy people drop trash, and rough blocks get tagged with graffiti
 const hasBins=U.sup.waste>0,clean=!hasBins?.03:U.wasteShort?.05:.18;let litN=0,grafN=0;
 for(let i=0;i<N;i++){if(litter[i]&&Math.random()<clean)litter[i]--;
  if(graf[i]&&(kind[i]!==3||!lv[i]||(Math.random()<M.police[i]/400+(M.hap[i]>60?.05:0))))graf[i]=0;
  if(kind[i]===3&&lv[i]&&!graf[i]&&(M.crime[i]>35||(M.hap[i]&&M.hap[i]<30)||aban[i])&&Math.random()<(aban[i]?.12:.03))graf[i]=1}
 const drop=i=>{const x=i%COLS,y=(i/COLS)|0,j=T(x+((Math.random()*5)|0)-2,y+((Math.random()*5)|0)-2);if(j>=0&&!ter[j]&&kind[j]!==4&&litter[j]<10)litter[j]++};
 for(const i of sad)if(Math.random()<(40-M.hap[i])/60)drop(i);
 if(U.wasteShort)for(let i=0;i<N;i++)if(kind[i]===3&&lv[i]&&Math.random()<.04)drop(i);
 for(let i=0;i<N;i++){if(litter[i]>2)litN++;if(graf[i])grafN++}
 if(litN>12&&st.month-(st.lastLit??-99)>18){st.lastLit=st.month;news(U.wasteShort?'Waste is overflowing onto the sidewalks!':'Grumpy residents are dropping litter in the streets.')}
 if(grafN>8&&st.month-(st.lastGraf??-99)>18){st.lastGraf=st.month;news('Graffiti is spreading across rough neighbourhoods.')}
 const pc=new Float32Array(N);for(let i=0;i<N;i++)if(prot[i])stamp(pc,i%COLS+.5,((i/COLS)|0)+.5,3,14);
 const TF2=st.taxF??st.tax,tx=(TF2<=TOK?(TOK-TF2)*.05:-Math.pow(TF2-TOK,1.4)*.07)-(broke?.3:0),trains=Math.min(.3,act*.08),airB=blds.some(b=>b&&b.t==='airport'),seaB=blds.some(b=>b&&b.t==='seaport'),airS=PCOMP.reduce((a,C)=>a+(C.type===1?C.stage:0),0),seaS=PCOMP.reduce((a,C)=>a+(C.type===2?C.stage:0),0),
  air=(airB?.15:0)+Math.min(.3,airS*.06),sea=(seaB?.2:0)+Math.min(.35,seaS*.08);portGrow(pop,ji);
 D.R=clamp((jobs*1.1+40-workers)/(workers*.3+40)+(happy-50)/80+tx,-1,1);
 D.C=clamp((pop*.22+10-jc)/(pop*.1+15)+tx+trains+air+unemp+(avgEdu-30)/90,-1,1); // shops and offices want educated workers
 D.I=clamp((pop*.28+20-ji)/(pop*.12+20)+tx+trains+air+sea+unemp*2+(35-avgEdu)/110,-1,1); // factories hire people with less schooling
 // ten years of strong demand for homes or shops unlocks ultra-dense supertall towers
 st.hiD=st.hiD||{1:0,2:0};for(const z of [1,2]){const v=z===1?D.R:D.C,was=st.hiD[z];st.hiD[z]=v>.35?was+1:Math.max(0,was-2);
  if(was<120&&st.hiD[z]>=120&&st.pop>=2000&&!st.seen['ultraOn'+z]&&(st.seen['ultraOn'+z]=1))news(z===1?'Ten years of people wanting homes: ultra-dense apartment towers can now rise!':'Ten years of strong demand for shops and offices: ultra-dense commercial towers can now rise!')}
 // growth
 const dz=[0,D.R,D.C,D.I];
 // traffic: every home, shop and factory sends cars onto the roads near it
 const trips=new Float32Array(N),stn=new Float32Array(N);
 for(const b of blds)if(b&&b.t==='station'&&b.active){b.rail=railShare(b);b.reach=railReach(b);stampFade(stn,b.x+1,b.y+1,b.reach,b.rail)}
 for(let i=0;i<N;i++)if(kind[i]===3&&lv[i]&&!aban[i]){const z=zt[i],x=i%COLS,y=(i/COLS)|0;
  let tr=(z===1?popOf(i)*(isRet(i)?.12:den[i]?.5:.33):jobsOf(i)*.6)*(1-Math.min(.95,stn[i]));const rs=[];
  for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const j=T(x+dx,y+dy);if(j>=0&&kind[j]===1&&Math.abs(dx)+Math.abs(dy)<=4)rs.push(j)}
  for(const j of rs)trips[j]+=tr/rs.length}
 for(let pass=0;pass<3;pass++){const nx=trips.slice();for(let i=0;i<N;i++)if(kind[i]===1){let sm=0,n=0;const x=i%COLS,y=(i/COLS)|0;
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const j=T(x+dx,y+dy);if(j>=0&&kind[j]===1){sm+=trips[j];n++}}if(n)nx[i]=trips[i]*.5+sm/n*.5}trips.set(nx)}
 /* quiet streets: through traffic avoids roads lined mostly with houses */
 for(let i=0;i<N;i++)if(kind[i]===1&&den[i]!==2){const x=i%COLS,y=(i/COLS)|0;let lt=0,zn=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const j=T(x+dx,y+dy);if(j<0||kind[j]!==3||!lv[j])continue;zn++;if(zt[j]===1&&!den[j])lt++}if(zn)trips[i]*=1-.45*lt/zn}
 for(let i=0;i<N;i++)if(kind[i]===1&&stn[i]>0)trips[i]*=1-Math.min(.85,stn[i])*.6; /* people passing through near a station ride the train too */
 M.traf.fill(0);let jam=0;
 {const hw=[],dh=new Int16Array(N).fill(99),src=new Int32Array(N).fill(-1);for(let i=0;i<N;i++)if(kind[i]===1&&den[i]===2){hw.push(i);dh[i]=0;src[i]=i}
  if(hw.length){const q=hw.slice();for(let h=0;h<q.length;h++){const j=q[h];if(dh[j]>=8)continue;const x=j%COLS,y=(j/COLS)|0;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=T(x+a,y+b);if(k>=0&&kind[k]===1&&dh[k]>dh[j]+1){dh[k]=dh[j]+1;src[k]=src[j];q.push(k)}}}
   for(let i=0;i<N;i++)if(dh[i]>0&&dh[i]<=8){const mv=trips[i]*.6*(1-dh[i]/9);trips[i]-=mv;trips[src[i]]+=mv} // drivers head for the nearest highway
   for(let p=0;p<8;p++){const nx=trips.slice();for(const i of hw){const x=i%COLS,y=(i/COLS)|0;let sm=0,n=0;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=T(x+a,y+b);if(k>=0&&kind[k]===1&&den[k]===2){sm+=trips[k];n++}}if(n)nx[i]=trips[i]*.4+sm/n*.6}trips.set(nx)}}}
 for(let i=0;i<N;i++){const cap=kind[i]===1?(roadWide(i)?60:30):30;M.cong[i]=kind[i]===1?Math.min(100,trips[i]/cap*50):0;const cg=trips[i]/cap;
  if(kind[i]===1&&cg>.8){stamp(M.traf,i%COLS+.5,((i/COLS)|0)+.5,2,(cg-.8)*40);if(cg>1)jam++}}
 for(let i=0;i<N;i++)M.traf[i]=Math.min(M.traf[i],60);
 let abN=0,crumN=0,collapsed=0,eduCap=0;
 const grow=i=>{const L=lotT(i),z=zt[i],ok=Math.min(...L.map(j=>M.rd[j]))<=5&&pow[i]&&wat[i],d=dz[z];
  // bad areas: people move out, the building is boarded up, then it crumbles and finally collapses
  const bad=!ok||M.crime[i]>(z===3?75:62)||(z===1&&M.hap[i]&&M.hap[i]<18)||d<-.6;
  if(lv[i]&&(aban[i]||bad)){
   const cut=!pow[i]||!wat[i];if(bad){if(aban[i]||cut||Math.random()<.15)aban[i]+=cut?2:1}else aban[i]=Math.max(0,aban[i]-3);
   if(cut&&aban[i]>=24){for(const j of L){aban[j]=0;lv[j]=0;fam[j]=0;graf[j]=0;age[j]=0}breakLot(i);collapsed++;if(st.month-(st.lastCut??-99)>12){st.lastCut=st.month;news(!pow[i]?'With no electricity for a year, a building was abandoned and torn down. It will be rebuilt once power is back.':'With no running water for a year, a building was abandoned and torn down. It will be rebuilt once water is back.')}return}
   if(aban[i]>=48){for(const j of L){aban[j]=0;lv[j]=0;fam[j]=0;graf[j]=0;age[j]=0;litter[j]=Math.min(10,litter[j]+4)}breakLot(i);collapsed++;return}
   if(aban[i]){abN+=L.length;if(aban[i]>=24)crumN+=L.length;return}}
  const eNeed=den[i]?35:15;if(z===2&&lv[i]&&M.edu[i]<eNeed)eduCap+=L.length;
  if(z===1)fam[i]=lv[i]&&!den[i]&&M.fun[i]>35&&M.crime[i]<40?1:0;
  if(!canDensify(i,d))return;
  const rich=z===1&&!den[i]&&age[i]>=36;if(ok&&!cons[i]&&(d>-.2||rich)&&lv[i]>=1&&Math.random()<.3+Math.max(0,d)*.7+(rich?.4:0)){if(tryMerge(i,Math.max(0,d)))return;
   /* a single house boxed in by bigger lots is bought up by a neighbour instead */
   if(rich&&lw[i]*lh[i]===1){const x=i%COLS,y=(i/COLS)|0;for(const [a2,b2] of [[1,0],[-1,0],[0,1],[0,-1]]){const j=T(x+a2,y+b2);if(j<0||kind[j]!==3||zt[j]!==1||den[j])continue;const n2=anc[j];if(n2!==i&&lv[n2]&&!cons[n2]&&!aban[n2]&&!her[n2]&&tryMerge(n2,Math.max(0,d)))return}}} // settled neighbours combine lots into bigger buildings
  if(Math.random()>.35)return;
  if(!ok)return;
  let cap=z===3?3:M.lval[i]<30?1:M.lval[i]<55?2:3;if(z===1&&M.crime[i]>65)cap=1;
  if(z===2){if(M.edu[i]<eNeed)cap=1;else if(den[i]&&M.edu[i]<55)cap=Math.min(cap,2)} // commerce needs schooling
  if(z!==3&&cap===3&&age[i]>=(d>.5?30:96)&&M.lval[i]>(d>.5?50:58))cap=4; // strong demand pushes buildings taller sooner
  if(lv[i]>cap&&Math.random()<.08||(d<-.3&&Math.random()<-d*.15)){if(lv[i]&&buildingOld(i))lv[i]--}
  else if(d>0&&lv[i]<cap&&Math.random()<d*.6*(den[i]?.45:1)){let g=i;if(!lv[i]&&(den[i]||z===3)&&lw[i]*lh[i]===1){const A=bigStart(i,d);if(A>=0)g=A}
   lv[g]++;startCons(g);if(z===3)tech[g]=M.edu[i]>(NUKE?25:45)?1:0;else if(den[i]){const tb=d>.6?3:d>.35?2:d>.15?1:0;for(const j of lotT(g))tech[j]=tech[j]>=4?tech[j]:tb}
   if(lv[i]===4&&!st.seen.lv4){st.seen.lv4=1;news('A grand new building rises in an established neighbourhood!')}}
  if(den[i]&&z!==3&&lv[i]>=3&&!cons[i]&&!ULT(i)&&(st.hiD?.[z]||0)>=120&&st.pop>=2000&&d>.2&&M.lval[i]>55&&Math.random()<.12){for(const j of lotT(i))tech[j]=4;startCons(i);
   if(!st.seen.ultra){st.seen.ultra=1;news('Our first ultra-dense supertall tower is going up!')}}
 };
 for(let i=0;i<N;i++){if(kind[i]!==3||fire[i]||anc[i]!==i)continue;grow(i);syncLot(anc[i])}
 for(let i=0;i<N;i++)if(age[i]<60000)age[i]++;
 /* buildings wear out after 10 to 20 years (luxury ones 30 to 100); they are rebuilt a few at a time, and a few old ones become heritage landmarks */
 /* older saves made many small houses heritage, which froze whole suburbs; they lose the status so they can merge and rebuild */
 let HERN=0,LOTN=0;for(let i=0;i<N;i++){if(kind[i]!==3||anc[i]!==i)continue;LOTN++;if(her[i]&&zt[i]===1&&!den[i]&&lw[i]*lh[i]<4){for(const j of lotT(i))her[j]=0}else if(her[i])HERN++}const HERMAX=Math.max(3,LOTN*.1);
 if(HERN>HERMAX*1.5){const keep=HERMAX/HERN;HERN=0;for(let i=0;i<N;i++){if(kind[i]!==3||anc[i]!==i||!her[i])continue;if(hh(i,656)>keep){for(const j of lotT(i))her[j]=0}else HERN++}} /* too many landmarks: keep a fair sample, the rest can renew again */
 /* landmarks must be varied: each kind of building (zone, density, height, footprint) holds at most 15% of the heritage places */
 const HKEY=i=>zt[i]+'-'+den[i]+'-'+Math.min(4,lv[i])+'-'+(lw[i]*lh[i]<4?0:lw[i]*lh[i]<9?1:lw[i]*lh[i]<20?2:3)+'-'+(zt[i]===3&&tech[i]?1:0)+(ULT(i)?'u':''),HKC=new Map(),HKMAX=Math.max(1,Math.ceil(HERMAX*.15));
 for(let i=0;i<N;i++){if(kind[i]!==3||anc[i]!==i||!her[i])continue;const k=HKEY(i),n=HKC.get(k)||0;if(n>=HKMAX){for(const j of lotT(i))her[j]=0;HERN--}else HKC.set(k,n+1)}
 for(let i=0;i<N;i++){if(kind[i]!==3||anc[i]!==i||!lv[i]||cons[i]||aban[i]||her[i]||fire[i])continue;const z=zt[i],yrs=(st.month-bt[i])/12;
  if(!buildingOld(i)||Math.random()>.04)continue;
  if(yrs>=30&&!(z===1&&!den[i]&&lw[i]*lh[i]<4)&&HERN<HERMAX&&(HKC.get(HKEY(i))||0)<HKMAX&&Math.random()<(.03+(M.lval[i]>70?.06:0)+(lv[i]>=3?.04:0))*(HKC.get(HKEY(i))?1:3)){HERN++;HKC.set(HKEY(i),(HKC.get(HKEY(i))||0)+1);for(const j of lotT(i))her[j]=1;if(st.month-(st.lastHer??-99)>24){st.lastHer=st.month;news(`A ${Math.round(yrs)}-year-old building is now a heritage landmark. The city will look after it for good.`)}}
  else{const L=lotT(i);for(const j of L)rbn[j]=(rbn[j]%250)+1+((Math.random()*3)|0);if(lw[i]*lh[i]>1&&(den[i]||z===3||M.lval[i]>40)){if(dz[z]>.3&&lv[i]<4)lv[i]++;startCons(i);syncLot(i)}else{breakLot(i);for(const j of L)if(lv[j])startCons(j)}
   if(st.month-(st.lastRe??-99)>36){st.lastRe=st.month;news('An old building is being torn down and rebuilt.')}}}
 if(collapsed&&st.month-(st.lastCol??-99)>12){st.lastCol=st.month;news('An abandoned building collapsed into rubble.')}
 else if(abN>4&&st.month-(st.lastAb??-99)>24){st.lastAb=st.month;news('People are moving out of rough areas. Buildings stand empty.')}
 // crime
 for(let i=0;i<N;i++){
  if(kind[i]===3&&lv[i]){M.crime[i]=clamp(6+lv[i]*(zt[i]===1&&den[i]?9:6)+(M.edu[i]<25&&st.pop>150?14:0)-M.edu[i]*.1+unemp*60-M.police[i]*.7-M.fun[i]*.08+M.crim[i]*.6+pc[i]+Math.min(M.ab[i],50)*.2+(zt[i]===1&&!aban[i]?Math.max(0,40-M.hap[i])*.3:0),0,100);
   crimeS+=M.crime[i];crimeN++;polS+=M.pol[i]}else M.crime[i]=0;
 }
 // money
 let up=0,roads=0;for(const b of blds)if(b)up+=B[b.t].up;
 for(let i=0;i<N;i++){if(kind[i]===1)roads+=ter[i]?2:.6;if(kind[i]===2)roads+=ter[i]?2:.8;if(kind[i]===1&&xr[i])roads+=.8}
 const avgLv=pop?lvW/pop:0; // pricier homes attract richer residents who pay more tax
  // where the money comes from: every resident and business pays tax, plus tourism, exports and side income
 /* the longer taxes are felt above what people accept, the more income is hidden or moved out of town */
 const TFk=st.taxF??st.tax,dodge=1/(1+Math.pow(Math.max(0,TFk-TOK),2)*.03);st.dodge=dodge;
 const k=st.tax/100*4.5*dodge,svcUp=blds.reduce((a,b)=>a+(b&&B[b.t].up>0?B[b.t].up:0),0)+PCOMP.reduce((a,C)=>a+(C.type>=8?utilOut(C)*UCOST[C.type]:C.type>=3&&C.stage?Math.max(0,B[PZK[C.type]].up)*zScale(C):0),0),biz=blds.reduce((a,b)=>a+(b&&B[b.t].up<0?-B[b.t].up:0),0)+PCOMP.reduce((a,C)=>a+(C.type>=3&&C.stage&&B[PZK[C.type]].up<0?-B[PZK[C.type]].up*zScale(C):0),0);
 const tf=st.tax/9;let tour=0,hN=0;for(let i=0;i<N;i++)if(her[i]&&anc[i]===i&&kind[i]===3&&lv[i])hN++;tour+=hN*2;for(const C of PCOMP)if(C.type>=3&&C.stage)tour+=(B[PZK[C.type]].tour||0)*zScale(C);for(const b of blds)if(b){tour+=B[b.t].tour||0;if(b.t==='park'&&b.pier)tour+=6}
 tour*=(.4+happy/100)*(air?1.6:1)*(act?1.2:1);
 const inc0={homes:hInc*k*.6,sales:(cS+cO*.4+svc*.5)*.3*k*(.6+happy/120),offices:cO*.3*k*(.5+avgEdu/60),cprop:cPv*.05*k,industry:ji*1.1*k,tourism:tour*3*(1+pop/50000),
  exports:ji*.35*Math.min(1.6,(blds.some(b=>b&&b.t==='seaport')?1:0)+PCOMP.reduce((a,C)=>a+(C.type===2?C.stage*.3:0),0)),power:Math.min(250,Math.max(0,U.sup.pw-U.use.pw)*.06),business:biz},inc={...inc0,tourism:inc0.tourism*tf,exports:inc0.exports*tf,business:inc0.business*tf};
 let loanPay=0;st.loans=(st.loans||[]).filter(l=>{loanPay+=l.pay;return --l.left>0});
 const ramp=.15+.85*Math.min(1,pop/20000),Uu=U.use||{}; // running a big city costs more per person than a village
 const cost={services:svcUp*(1+ramp),staff:pop*.6*ramp,utilRun:((Uu.pw||0)*.45+(Uu.wa||0)*.33+(Uu.waste||0)*.26)*ramp,roads:roads*(1+2*ramp),heritage:hN*30*(1+ramp),loans:loanPay};
 const tin=Object.values(inc).reduce((a,b)=>a+b,0),tout=Object.values(cost).reduce((a,b)=>a+b,0);
 st.money+=tin-tout;st.lastIn=tin;st.lastOut=tout;st.budget={inc,cost};
 if(st.money<0){st.debtM=(st.debtM||0)+1;if(st.debtM===1)news('We are in the red! Workers go unpaid, people are unhappy and fewer want to move here.');
  if(st.debtM===6)toast('6 months in the red. After a year the town goes bankrupt!');
  if(st.debtM>=12){st.debtM=6;setSpeed(0);news('Tinytown went bankrupt.');ask('Tinytown is bankrupt','The town has been in the red for a whole year. Start a new city, or keep playing for 6 more months to turn things around (raise taxes, take a loan or bulldoze costly buildings).','Start a new city',()=>$('#newBtn').onclick())}}
 else st.debtM=0;
 if(st.speed)spawnCoins(inc);
 // lucky events
 
 st.pop=Math.round(pop);st.happy=happy;st.month++;zoneRedev();parkGrow();if(st.taxF==null)st.taxF=st.tax;st.taxF+=(st.tax-st.taxF)/18; /* people and firms feel a tax change slowly, over a year or two */
 stats={eduCap,jobs,unemp,fam:nR?famN/nR:0,crime:crimeN?crimeS/crimeN:0,pol:crimeN?polS/crimeN:0,avgEdu,avgLv,fires,act,prot:protN,litN,grafN,abN,crumN,jam};
 // milestones
 if(st.pop>st.peak){const before=rankOf(st.peak);st.peak=st.pop;const after=rankOf(st.peak);
  if(after>before){const all={...MISC,...Z,...B},un=Object.keys(all).filter(k=>CATS.some(c=>c[1].includes(k))&&(all[k].un||0)<=st.peak&&(all[k].un||0)>RANKS[before][0]).map(k=>all[k].n);let cash=0;for(let r=before+1;r<=after;r++)cash+=RANKCASH[r]||0;st.money+=cash;
   const m=`Tinytown is now a ${RANKS[after][1]}! The state sends a ${fmt(cash)} grant.`+(un.length?` New: ${un.join(', ')}.`:'');toast(m);news(m);celebrate(RANKS[after][1],cash,un);buildTools()}}
 advise();ui();
}
// the main reason an empty zone tile is not growing (null if it should grow soon)
function whyNot(i){if(charred[i]||kind[i]!==3||lv[i]||aban[i]||cons[i]||fire[i])return null;const z=zt[i],d=D[['','R','C','I'][z]];
 if(lotT(i).every(j=>M.rd[j]>5))return 'road';if(!pow[i])return 'power';if(!wat[i])return 'water';
 if(M.crime[i]>(z===3?75:62))return 'crime';if(z===1&&M.pol[i]>60)return 'smog';if(d<=0)return 'demand';return null}
const WHY={road:'Not growing: too far from a road. Zones need a road within 5 tiles.',power:'Not growing: no power. Connect it to a power zone with power lines.',water:'Not growing: no water. Paint a water zone.',
 crime:'Not growing: too much crime here. Build a police station nearby.',smog:'Not growing: the air is too dirty for homes. Move industry away or plant parks.',
 demand:'Not growing: nobody wants this kind of zone right now (see "What people want"). It will fill in as the town grows.'};
function complaint(i,unemp){return !pow[i]?'power':!wat[i]?'water':M.crime[i]>35?'safe streets':M.pol[i]>35?'clean air':
 M.traf[i]>25?'less traffic':M.edu[i]<25?'schools':st.tax>TOK+2?'lower taxes':unemp>.12?'jobs':M.fun[i]<20?'parks':U.wasteShort?'waste collection':'a better town'}
let FW=[],FWEND=0;
function celebrate(name,cash,un){FWEND=performance.now()+7000;const el=$('#cele');el.innerHTML=`<b>${name}!</b><span>+${fmt(cash)} grant</span>${un.length?`<small>Unlocked: ${un.join(', ')}</small>`:''}`;el.hidden=false;el.classList.remove('go');void el.offsetWidth;el.classList.add('go');clearTimeout(celebrate.t);celebrate.t=setTimeout(()=>el.hidden=true,6000)}