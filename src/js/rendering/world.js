let lastT=performance.now(),acc=0,TKNEXT=0;
const VIS=new Uint8Array(N),DEP=new Float32Array(N);
let ORD=null,ORDA=null;
function order(){if(ORD&&ORDA===ANG)return ORD;ORDA=ANG;const co=Math.cos(ANG),si=Math.sin(ANG);
 for(let i=0;i<N;i++)DEP[i]=si*(i%COLS+.5)+co*(((i/COLS)|0)+.5);ORD=Array.from({length:N},(_,i)=>i).sort((a,b)=>DEP[a]-DEP[b]);return ORD}
// a big building is drawn when we reach its front-most tile
const frontT=(x,y,w,h)=>{let best=-1,bd=-1e9;for(const [a,b] of [[x,y],[x+w-1,y],[x,y+h-1],[x+w-1,y+h-1]]){const j=T(a,b);if(j>=0&&DEP[j]>bd){bd=DEP[j];best=j}}return best};
/* the city itself, without anything that sits on top (coins, warnings, overlays, the tool preview) */
function drawWorld(c,t){const g=drawWorldG(c,t,null,VIS);while(!g.next().done){}}
// A large utility pad's nearest corner can be closer than a smaller
// building in front of it. Paint neighbors along both rear edges first.
// Keep the visited set local to each map pass or inspector image.
function drawPortTile(c,i,t,painted,vis){
 const C=PCOMP[PCI[i]];
 if(C&&C.type>=8&&C.stage){
  const b=C.bAt.get(i);
  if(painted.has(i)||(b&&i!==frontT(b.x,b.y,b.k,b.k)))return;
  painted.add(i);
  const view=vis?VG:GM,x=b?b.x:i%COLS,y=b?b.y:Math.floor(i/COLS),n=b?b.k:1;
  const rear=j=>{
   if(j<0||kind[j]!==5||painted.has(j))return;
   const other=PCOMP[PCI[j]];
   if(!other||other.type<8||!other.stage||(!vis&&other!==C))return;
   const r=other.bAt.get(j),anchor=r?frontT(r.x,r.y,r.k,r.k):j;
   if(painted.has(anchor)||vis&&!vis[anchor])return;
   drawPortTile(c,anchor,t,painted,vis)
  };
  for(let k=0;k<n;k++){
   if(Math.abs(view[1])>1e-8)rear(T(view[1]>0?x-1:x+n,y+k));
   if(Math.abs(view[3])>1e-8)rear(T(x+k,view[3]>0?y-1:y+n))
  }
  if(vis)atT(c,i)
 }
 spr(c,()=>portObj(c,i,(i%COLS)*S,Math.floor(i/COLS)*S,S,t))
}
/* the whole-world drawing; it can pause between squares (dl = {t: deadline}) so a big zoomed-out picture can be redrawn a little each frame */
function* drawWorldG(c,t,dl,vis){let yc=0;
 BOXES=[];BBM=null;setM(c,SCR);c.fillStyle=NIGHT?'#173a5c':'#2f7fb8';c.fillRect(0,0,W,H);
 box3(c,0,0,COLS*S,ROWS*S,-S*.6,S*.6,'#b9c46b','#a07a52',0);setM(c,GM);
 for(let i=0;i<N;i++){const p=P((i%COLS+.5)*S,(((i/COLS)|0)+.5)*S);vis[i]=p[0]>-S*4&&p[0]<W+S*4&&p[1]>-S*3&&p[1]<H+S*8?1:0}
 const ord=order();VG=GM;
 for(const i of ord){if(!vis[i])continue;if(dl&&++yc%32===0&&performance.now()>dl.t)yield;const x=i%COLS,y=(i/COLS)|0,px=x*S,py=y*S;
  if(elev[i]&&(!x||!y||x===COLS-1||y===ROWS-1))edgeWall(c,i);if(!ter[i]&&!FLAT[i])slopeGround(c,i);atT(c,i);if(!ter[i]&&FLAT[i]&&elev[i])Rc(c,px,py,S+.5,S+.5,LVC[elev[i]]);
  if(ter[i]){Rc(c,px,py,S+.5,S+.5,'#3a9ad9');const w=Math.sin(t*1.5+x*1.3+y*.7);if(w>.3)Rc(c,px+S*.2,py+S*(.3+w*.2),S*.3,Math.max(1,S*.05),'#7cc4f0');
   for(const [a,b,rx,ry,rw,rh] of [[0,-1,0,0,1,.1],[0,1,0,.9,1,.1],[-1,0,0,0,.1,1],[1,0,.9,0,.1,1]]){const j=T(x+a,y+b);if(j>=0&&!ter[j])Rc(c,px+rx*S,py+ry*S,rw*S,rh*S,'#e8d9a0')}}
  else if(!kind[i]&&FLAT[i]){const v=hh(i,5);if(v>.62)Rc(c,px,py,S+.5,S+.5,'#aebb62');else if(v<.12)Rc(c,px,py,S+.5,S+.5,'#c6c779');if(S>10&&hh(i,6)>.55){for(let k=0;k<3;k++)Rc(c,px+S*hh(i,k+7)*.85,py+S*hh(i,k+11)*.9,S*.12,Math.max(1,S*.03),'#d2c98a')}}
  if(ter[i])for(const [dx,dy] of [[0,-1],[1,0],[0,1],[-1,0]]){const j=T(x+dx,y+dy);if(j>=0&&kind[j]===4&&blds[bid[j]]?.t==='park'&&!kind[i]){setM(c,GM);pier(c,px,py,S,dx,dy)}}
  if((kind[i]===1||kind[i]===2)&&ter[i])Rc(c,px+S*.06,py+S*.06,S,S,'rgba(15,45,80,.28)');
  else if(kind[i]===1||kind[i]===2){setM(c,GM);drawRoad(c,i,px,py,S,kind[i]);if(kind[i]===1&&xr[i]&&den[i]!==2)drawXing(c,i,px,py,S)}
  else if(kind[i]===5)portGround(c,i,px,py,S,t);
  else if(kind[i]===6){Rc(c,px,py,S+.5,S+.5,hh(i,5)>.5?'#86cf62':'#7dc85a');c.strokeStyle='#2f8a3f';c.lineWidth=Math.max(1,S*.07);c.setLineDash([S*.15,S*.1]);c.strokeRect(px+S*.12,py+S*.12,S*.76,S*.76);c.setLineDash([]);if(S>10)Ci(c,px+S*.5,py+S*.5,S*.12,'#3fa860')}
  else if(kind[i]===3){const z=zt[i],dn=den[i]?1:0;Rc(c,px,py,S+.5,S+.5,ZG[z][dn]);
   if(!lv[i]){c.strokeStyle=ZM[z][dn];if(dn)Rc(c,px+S*.4,py+S*.4,S*.2,S*.2,ZM[z][1]);c.lineWidth=Math.max(1,S*.07);c.setLineDash([S*.15,S*.1]);c.strokeRect(px+S*.12,py+S*.12,S*.76,S*.76);c.setLineDash([])}}}
 setG(VG);setM(c,GM);
 if(S>6)for(let i=0;i<N;i++)if(vis[i]&&litter[i]&&(atT(c,i),1))trash(c,(i%COLS)*S,((i/COLS)|0)*S,S,i,litter[i]);
 setG(VG);setM(c,GM);LIT=NIGHT?[]:null;
 // Paint estate ground before neighboring towers. Queue the individual houses,
 // trees and other raised features at their own depths, not the nearest corner.
 if(!FLATV)for(const i of ord){
  if(!vis[i]||kind[i]!==3||zt[i]!==1||den[i]||!lv[i])continue;
  const a=anc[i];
  if(lw[a]*lh[a]<2||cons[a]||aban[a]||DEFD.has(a))continue;
  if(dl&&++yc%8===0&&performance.now()>dl.t)yield;
  DEFD.add(a);atT(c,a);
  const prev=DEFQ,age0=AGEF;
  try{
   AGEF=1+Math.min(age[a],180)/180*.8;DEFQ=PQ;
   spr(c,()=>drawBig(c,a,(a%COLS)*S,Math.floor(a/COLS)*S,S,t))
  }finally{DEFQ=prev;AGEF=age0}
 }
 setG(VG);setM(c,GM);queueShips(c,t);const painted=new Set();
 for(const i of ord){if(!vis[i])continue;if(dl&&++yc%16===0&&performance.now()>dl.t)yield;const x=i%COLS,y=(i/COLS)|0,px=x*S,py=y*S;
  {const di=VG[1]*(px+S/2)+VG[3]*(py+S/2);while(PQ.length&&PQ[0].d<=di)runQ(c,PQ.shift())}
  atT(c,i);
  if((kind[i]===1||kind[i]===2)&&ter[i]){drawBridge(c,i,px,py,S);atT(c,i)}
  AGEF=1+Math.min(age[i],180)/180*.8;
  if(kind[i]===5){drawPortTile(c,i,t,painted,vis);continue}
  if(ter[i]&&SHIPAT.has(i))spr(c,()=>shipAt(c,i,px,py,S,t));
  if(kind[i]===3&&lv[i]&&age[i]>=48&&zt[i]!==3&&lotA(i)<2&&hh(i,6)>.4)treeAt(c,px+S*.1,py+S*.9,S*.09);
  if(tree[i]&&!kind[i]){const n=1+(hh(i,4)*3|0),tr=[];for(let k=0;k<n;k++)tr.push([px+S*(.25+hh(i,k+10)*.5),py+S*(.3+hh(i,k+20)*.5),S*(.16+hh(i,k)*.08)]);
   tr.sort((a,b)=>P(a[0],a[1])[1]-P(b[0],b[1])[1]);for(const [a,b,r] of tr)treeAt(c,a,b,r)}
  if(kind[i]===3&&charred[i]){drawBurnSite(c,px,py,S,i);continue}
  if(FLATV&&kind[i]===3&&lv[i]){spr(c,()=>flatTile(c,i,px,py,S));continue}
  if(kind[i]===3&&lv[i]){const a=anc[i];
   const dfr=lw[a]*lh[a]>1&&!aban[a]&&!cons[a]&&(zt[a]===1||den[a]&&zt[a]===2||zt[a]===3&&!tech[a]);
   if(dfr){if(!DEFD.has(a)){DEFD.add(a);const ax=(a%COLS)*S,ay=((a/COLS)|0)*S;spr(c,()=>{DEFQ=PQ;drawBig(c,a,ax,ay,S,t);DEFQ=null});PQ.sort((p,q)=>p.d-q.d||p.k-q.k)}}
   else if(lw[a]*lh[a]>1){if(i===frontT(a%COLS,(a/COLS)|0,lw[a],lh[a])){const ax=(a%COLS)*S,ay=((a/COLS)|0)*S;
     if(aban[a]){const L=LIT;LIT=null;c.save();c.globalAlpha=.55;spr(c,()=>drawBig(c,a,ax,ay,S,0));c.restore();CURM=null;LIT=L;for(const j of rectT(a))ruin(c,(j%COLS)*S,((j/COLS)|0)*S,S,j,aban[a]>=24)}
     else if(cons[a])spr(c,()=>site(c,a,ax,ay,S,t))
     else spr(c,()=>drawBig(c,a,ax,ay,S,t))}}
   else if(aban[i]){const L=LIT;LIT=null;c.save();c.globalAlpha=.55;spr(c,()=>zoneB(c,zt[i],lv[i],den[i],tech[i],0,px,py,S,i,0));c.restore();CURM=null;LIT=L;ruin(c,px,py,S,i,aban[i]>=24)}
   else if(cons[i])spr(c,()=>site(c,i,px,py,S,t))
   else spr(c,()=>zoneB(c,zt[i],lv[i],den[i],tech[i],fam[i],px,py,S,i,t));
   if(her[a]&&!cons[a]&&S>5&&i===(lw[a]*lh[a]>1?frontT(a%COLS,(a/COLS)|0,lw[a],lh[a]):a))spr(c,()=>cbFlag(c,px+S*.12,py+S*.88,S*.45,'#e8b81c',t,S))}
  if(kind[i]===6){const pb={x:i%COLS,y:(i/COLS)|0,s:1};spr(c,()=>{parkFence(c,pb,0,S);parkFence(c,pb,1,S)})} /* empty park-zone grass is part of the park too */
  if(kind[i]===4){const b=blds[bid[i]];if(b&&i===frontT(b.x,b.y,b.s,b.s))spr(c,()=>{const pk=PKS.has(b.t);if(pk)parkFence(c,b,0,S);bld(c,b.t,b.x*S,b.y*S,S,t,bid[i]);if(pk)parkFence(c,b,1,S)});
   if(b&&b.t==='seaport'){for(let k=0;k<3;k++)for(const [a,bb2] of [[b.x+k,b.y-1],[b.x+k,b.y+3],[b.x-1,b.y+k],[b.x+3,b.y+k]]){const j=T(a,bb2);if(j>=0&&ter[j]&&!b._s){b._s=[a,bb2]}}
    if(b._s&&ter[T(...b._s)]&&i===frontT(b.x,b.y,b.s,b.s))spr(c,()=>ship(c,b._s[0]*S,b._s[1]*S,S,t))}}
  AGEF=1;
  if(pline[i])poleAt(c,i,px,py,S);
  if(graf[i]&&kind[i]===3&&lv[i]&&S>7)tag(c,px,py,S,i);
  if(kind[i]===1&&!den[i]&&!ter[i]&&!xr[i]&&S>6)streetTrees(c,i,px,py,S,0);
  if(kind[i]===1&&M.cong[i]>.3&&S>7){if(ter[i])setG(brG(i).m);setM(c,GM);cars(c,px,py,S,t,i);if(ter[i])atT(c,i)}
  if(kind[i]===1&&!den[i]&&!ter[i]&&!xr[i]&&S>6)streetTrees(c,i,px,py,S,1);
  if(kind[i]===1&&xr[i]&&den[i]===2)spr(c,()=>railBridge(c,i,px,py,S));
  if(prot[i]&&kind[i]===1&&S>7)protesters(c,px,py,S,t,i)}
 while(PQ.length)runQ(c,PQ.shift());DEFD.clear();setG(VG);setM(c,GM);}
function liveMovers(c,t){const ord=order();
 portMovers(c,t);setG(VG);setM(c,GM);
 for(const i of ord)if(VIS[i]&&fire[i]){const px=(i%COLS)*S,py=((i/COLS)|0)*S;setG(tileG(i));
  withBB(c,px+S*.5,py+S*.75,()=>{flame(c,px+S*.35,py+S*.55,S*.18,t);flame(c,px+S*.65,py+S*.45,S*.15,t+1);smoke(c,px+S*.5,py+S*.2,S,t,'#555')})}}
function nightShade(c){
 if(NIGHT){setM(c,SCR);c.fillStyle='rgba(10,16,48,.5)';c.fillRect(0,0,W,H);c.fillStyle='#ffd66b';for(const [m,a,b,w,h] of LIT){if(m!==CURM)setM(c,m);c.fillRect(a,b,w,h)}}}
function calcVIS(){for(let i=0;i<N;i++){const p=P((i%COLS+.5)*S,(((i/COLS)|0)+.5)*S);VIS[i]=p[0]>-S*4&&p[0]<W+S*4&&p[1]>-S*3&&p[1]<H+S*8?1:0}}
