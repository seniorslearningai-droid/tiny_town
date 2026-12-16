/* ---------- world drawing ---------- */
function brG(i){const x=i%COLS,y=(i/COLS)|0,zb=S*.32,D=[[0,-1],[1,0],[0,1],[-1,0]],k=kind[i],same=j=>kind[j]===k||(k===2&&kind[j]===1&&xr[j])||(k===2&&kind[j]===4&&blds[bid[j]]?.t==='station'),land=D.map(([a,b])=>{const j=T(x+a,y+b);return j>=0&&!ter[j]&&same(j)});
 const nL=land.filter(Boolean).length;let gx=0,gy=0,zc=zb;if(nL===1){const [a,b]=D[land.indexOf(true)];gx=-a*zb/S;gy=-b*zb/S;zc=zb/2}else if(nL>1)zc=S*.14;
 const V=VG,cx=(x+.5)*S,cy=(y+.5)*S;return {m:[V[0],V[1]-ZK*gx,V[2],V[3]-ZK*gy,V[4],V[5]-ZK*(zc-gx*cx-gy*cy)],flat:nL===0,zc}}
function drawBridge(c,i,x,y,S){const xx=i%COLS,yy=(i/COLS)|0,k=kind[i],nb=[[0,-1],[1,0],[0,1],[-1,0]].map(([a,b])=>{const j=T(xx+a,yy+b);return j>=0&&(kind[j]===k||(k===2&&kind[j]===1&&xr[j])||(k===2&&kind[j]===4&&blds[bid[j]]?.t==='station'))}),Bg=brG(i),hz=nb[1]||nb[3];
 if(Bg.flat){const pw=S*.16;if(hz)box3(c,x+S*.42,y+S*.18,pw,S*.64,0,Bg.zc-S*.07,'#a7acb3','#878c93');else box3(c,x+S*.18,y+S*.42,S*.64,pw,0,Bg.zc-S*.07,'#a7acb3','#878c93');
  box3(c,x,y,S,S,Bg.zc-S*.08,S*.08,'#9aa0a8','#7b8189')}
 setG(Bg.m);setM(c,GM);if(k===2)Rc(c,x,y,S,S,'#8d939b');drawRoad(c,i,x,y,S,k);
 for(const [d,rx,ry,rw,rh] of [[0,0,0,1,.05],[1,.95,0,.05,1],[2,0,.95,1,.05],[3,0,0,.05,1]])if(!nb[d])box3(c,x+rx*S,y+ry*S,rw*S,rh*S,0,S*.09,'#eef0f2','#b4b9bf');
 suspension(c,i,hz);setG(VG);setM(c,GM)}
// suspension bridge: each straight run over water gets two towers, main cables that sag between them and
// run down to the banks, and hangers to the deck. Drawn square by square so boats and depth order still work.
function suspension(c,i,hz){const x=i%COLS,y=(i/COLS)|0,k=kind[i],ok=j=>j>=0&&kind[j]===k&&ter[j];
 let a=hz?x:y,b=a;const at=u=>hz?T(u,y):T(x,u);while(ok(at(a-1)))a--;while(ok(at(b+1)))b++;
 // a highway's two lanes share one bridge: span both rows, towers reach across, cables only on the outer edges
 const hw=k===1&&den[i]===2,isH=j=>j>=0&&kind[j]===1&&den[j]===2,pv=!hw?0:isH(hz?T(x,y-1):T(x-1,y))?-1:isH(hz?T(x,y+1):T(x+1,y))?1:0;
 if(pv){const at2=u=>hz?T(u,y+pv):T(x+pv,u);let a2=a,b2=b;while(ok(at2(a2-1))||ok(at(a2-1)))a2--;while(ok(at2(b2+1))||ok(at(b2+1)))b2++;
  for(let u=a;u>=a2;u--)if(ok(at2(u)))a=Math.min(a,u);for(let u=b;u<=b2;u++)if(ok(at2(u)))b=Math.max(b,u);a=Math.min(a,a2);b=Math.max(b,b2)}
 const L=b-a+1;if(L<3)return;const legV=pv<0?[.84]:pv>0?[.06]:[.06,.84],cabV=pv<0?[.89]:pv>0?[.11]:[.11,.89],bv0=pv<0?0:.06,bvl=pv?.94:.88;
 const me=hz?x:y,zd=S*.32,inset=Math.max(.7,Math.min(2.5,L*.2)),t1=a+inset,t2=b+1-inset,H=S*(1.05+Math.min(L,14)*.07),low=zd+S*.14;
 const cz=u=>u<=t1?zd*.55+(H-zd*.55)*(u-a)/(t1-a):u>=t2?zd*.55+(H-zd*.55)*(b+1-u)/(b+1-t2):low+(H-low)*((2*(u-(t1+t2)/2)/(t2-t1))**2);
 const W=(u,v,z)=>hz?P(u*S,(y+v)*S,z):P((x+v)*S,u*S,z);setG(VG);setM(c,SCR);
 // towers stand on the square that holds them: two legs, a beam under the deck and two up top
 for(const tu of [t1,t2])if(Math.floor(tu)===me){const lw=S*.1;for(const v of legV){if(hz)box3(c,tu*S-lw/2,(y+v)*S,lw,S*.1,0,H,'#e4e7eb','#b9c0c8');else box3(c,(x+v)*S,tu*S-lw/2,S*.1,lw,0,H,'#e4e7eb','#b9c0c8')}
  for(const z of [H*.72,H*.93]){if(hz)box3(c,tu*S-lw*.4,(y+bv0)*S,lw*.8,S*bvl,z,S*.06,'#d5dae0','#aab2bb');else box3(c,(x+bv0)*S,tu*S-lw*.4,S*bvl,lw*.8,z,S*.06,'#d5dae0','#aab2bb')}setM(c,SCR)}
 c.lineCap='round';
 for(const v of cabV){c.strokeStyle='#59636e';c.lineWidth=Math.max(.6,S*.022);c.beginPath();
  for(let q=0;q<=6;q++){const u=me+q/6,p=W(u,v,cz(u));q?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke();
  c.strokeStyle='rgba(89,99,110,.75)';c.lineWidth=Math.max(.5,S*.012);c.beginPath();
  for(const u of [me+.25,me+.75]){if(u<=a+.1||u>=b+.9)continue;const top=cz(u);if(top<zd+S*.05)continue;const p0=W(u,v,zd+S*.08),p1=W(u,v,top);c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1])}c.stroke()}
 c.lineCap='butt'}
function drawHwy(c,i,x,y,S){const xx=i%COLS,yy=(i/COLS)|0,H=(a,b)=>{const j=T(xx+a,yy+b);return j>=0&&kind[j]===1&&den[j]===2},run=(a,b)=>{let n=0;for(let q=1;q<=3&&H(a*q,b*q);q++)n++;return n};
 const ax=run(1,0)+run(-1,0)>=run(0,1)+run(0,-1);Rc(c,x,y,S+.3,S+.3,'#4a5058');const w=Math.max(.8,S*.035);
 /* where highways cross or meet, leave the junction open: no barrier or lane lines */
 const J=(a,b)=>H(a,b)&&H(a+1,b)&&H(a-1,b)&&H(a,b+1)&&H(a,b-1);
 if(J(0,0)||(ax?J(0,1)||J(0,-1):J(1,0)||J(-1,0))){const R=(a,b)=>{const j=T(xx+a,yy+b);return j>=0&&kind[j]===1};if(!R(0,-1))Rc(c,x,y+S*.06,S,w,'#f4f4f4');if(!R(0,1))Rc(c,x,y+S*.94-w,S,w,'#f4f4f4');if(!R(-1,0))Rc(c,x+S*.06,y,w,S,'#f4f4f4');if(!R(1,0))Rc(c,x+S*.94-w,y,w,S,'#f4f4f4');return}
 const rd=(a,b)=>{const j=T(xx+a,yy+b);return j>=0&&kind[j]===1&&den[j]!==2}; /* a road joining from the side breaks the edge line */
 const side=(med,horiz,lo)=>{if(horiz){const yy2=lo?y:y+S;if(med){Rc(c,x,lo?y:y+S-S*.07,S,S*.07,'#c9ccd1');Rc(c,x,lo?y+S*.08:y+S*.92-w,S,w,'#f1d36b')}else if(!rd(0,lo?-1:1))Rc(c,x,lo?y+S*.06:y+S*.94-w,S,w,'#f4f4f4')}
  else{if(med){Rc(c,lo?x:x+S-S*.07,y,S*.07,S,'#c9ccd1');Rc(c,lo?x+S*.08:x+S*.92-w,y,w,S,'#f1d36b')}else if(!rd(lo?-1:1,0))Rc(c,lo?x+S*.06:x+S*.94-w,y,w,S,'#f4f4f4')}};
 if(ax){side(H(0,-1),1,1);side(H(0,1),1,0);for(let q=0;q<2;q++)Rc(c,x+S*(.1+q*.5),y+S*.5-w/2,S*.28,w,'#f4f4f4')}
 else{side(H(-1,0),0,1);side(H(1,0),0,0);for(let q=0;q<2;q++)Rc(c,x+S*.5-w/2,y+S*(.1+q*.5),w,S*.28,'#f4f4f4')}}
/* level crossing: track set into the road, white stop lines, and red lights that blink */
/* railway bridge over a highway: concrete deck on piers, two rails, low parapets */
function railBridge(c,i,x,y,S){const xx=i%COLS,yy=(i/COLS)|0,ew=[T(xx-1,yy),T(xx+1,yy)].some(j=>j>=0&&(isRail(j)||kind[j]===4&&blds[bid[j]]?.t==='station')),ns=[T(xx,yy-1),T(xx,yy+1)].some(j=>j>=0&&(isRail(j)||kind[j]===4&&blds[bid[j]]?.t==='station'));
 const alongX=ew||!ns,z=S*.3,dw=S*.42,lw=Math.max(.8,S*.02);setM(c,SCR);
 const bx=alongX?x:x+S/2-dw/2,by=alongX?y+S/2-dw/2:y,bw=alongX?S:dw,bd=alongX?dw:S;
 for(const f of [.5]){const px2=alongX?x+S*f-S*.06:x+S/2-dw*.35,py2=alongX?y+S/2-dw*.35:y+S*f-S*.06;box3(c,px2,py2,alongX?S*.12:dw*.7,alongX?dw*.7:S*.12,0,z,'#b9bec4','#9aa3ab',1)}
 box3(c,bx,by,bw,bd,z,S*.08,'#7d7a74','#c9ccd1',0);
 for(const o of [.3,.62]){const rx=alongX?bx:bx+bw*o,ry=alongX?by+bd*o:by;Rc2(rx,ry)}
 function Rc2(rx,ry){const a=P(rx,ry,z+S*.085),b=P(alongX?rx+bw:rx,alongX?ry:ry+bd,z+S*.085);c.strokeStyle='#c3c9d0';c.lineWidth=lw*1.2;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
 for(const o of [0,1]){const a=P(alongX?bx:bx+bw*o,alongX?by+bd*o:by,z+S*.08),b=P(alongX?bx+bw:bx+bw*o,alongX?by+bd*o:by+bd,z+S*.08),a2=P(alongX?bx:bx+bw*o,alongX?by+bd*o:by,z+S*.14),b2=P(alongX?bx+bw:bx+bw*o,alongX?by+bd*o:by+bd,z+S*.14);poly(c,[a,b,b2,a2],'#d9dde2')}}
function drawXing(c,i,x,y,S){const xx=i%COLS,yy=(i/COLS)|0,D4=[[0,-1],[1,0],[0,1],[-1,0]],J=D4.map(([a,b])=>T(xx+a,yy+b)),
 arms=J.map(j=>j>=0&&(isRail(j)||kind[j]===4&&blds[bid[j]]?.t==='station'));
 if(!arms.some(Boolean)){const rv=[0,2].some(d=>J[d]>=0&&kind[J[d]]===1);arms[rv?1:0]=arms[rv?3:2]=true}
 for(let d=0;d<4;d++)if(arms[d]&&!arms[(d+1)%4]&&!arms[(d+2)%4]&&!arms[(d+3)%4])arms[(d+2)%4]=true;
 const cx=x+S/2,cy=y+S/2,g=S*.42,rw=Math.max(1,S*.05),on=((TT*2)|0)%2,av=den[i]?.5:.24;
 /* u runs along direction d from the centre, v runs across it; both turned into a world rectangle or point */
 const R=(d,u0,u1,v0,v1,f)=>{const [a2,b2]=D4[d];if(a2){const p=cx+a2*u0,q=cx+a2*u1;Rc(c,Math.min(p,q),cy+v0,Math.abs(q-p),v1-v0,f)}else{const p=cy+b2*u0,q=cy+b2*u1;Rc(c,cx+v0,Math.min(p,q),v1-v0,Math.abs(q-p),f)}},
  Pt=(d,u,v,r,f)=>{const [a2,b2]=D4[d];Ci(c,a2?cx+a2*u:cx+v,a2?cy+v:cy+b2*u,r,f)};
 for(let d=0;d<4;d++)if(arms[d]){R(d,-g/2,S/2+.5,-g/2,g/2,'#585d64');for(let q=0;q<3;q++)R(d,q*S/6+S*.03,q*S/6+S*.07,-g/2,g/2,'#4a4038');R(d,-g/2,S/2+.5,-g*.3,-g*.3+rw,'#c3c9d0');R(d,-g/2,S/2+.5,g*.25,g*.25+rw,'#c3c9d0')}
 for(let d=0;d<4;d++)if(!arms[d]&&J[d]>=0&&kind[J[d]]===1){R(d,g*.62,g*.62+S*.04,-S*av,S*av,'#f4f4f4');for(let q=0;q<4;q++)R(d,g*.78,g*.78+S*.03,-S*av-S*.02+q*S*av*.5,-S*av-S*.02+(q+.5)*S*av*.5,q%2?'#f4f4f4':'#e5484d');
  Pt(d,g*.95,-S*av-S*.06,S*.05,on?'#ff3b30':'#5a1a16');Pt(d,g*.95,S*av+S*.06,S*.05,on?'#5a1a16':'#ff3b30')}}
function drawRoad(c,i,x,y,S,k){if(k===1&&den[i]===2){drawHwy(c,i,x,y,S);return}const xx=i%COLS,yy=(i/COLS)|0,nb=[[0,-1],[1,0],[0,1],[-1,0]].map(([a,b])=>{const j=T(xx+a,yy+b);return j>=0&&(kind[j]===k||(k===2&&kind[j]===1&&xr[j])||(k===2&&kind[j]===4&&stLink(j,xx+a,yy+b)))});
 if(k===1&&den[i]){Rc(c,x,y,S,S,'#4f555d');const sw=ter[i]?'#b9bdc3':'#d4d6da',e=S*.07;
  if(!nb[0])Rc(c,x,y,S,e,sw);if(!nb[2])Rc(c,x,y+S-e,S,e,sw);if(!nb[3])Rc(c,x,y,e,S,sw);if(!nb[1])Rc(c,x+S-e,y,e,S,sw);
  const w=Math.max(.8,S*.035),cx=x+S/2,cy=y+S/2,o=S*.035,hz=nb[1]||nb[3],vt=nb[0]||nb[2],X=nb.filter(Boolean).length>2;
  if(!X){if(vt&&!hz||!hz&&!vt){for(const s2 of [-1,1])Rc(c,cx+s2*o-w/2,y,w,S,'#f1d36b');for(const lx of [.3,.7])for(let q=0;q<2;q++)Rc(c,x+S*lx-w/2,y+S*(.1+q*.5),w,S*.25,'#f4f4f4')}
   else if(hz&&!vt){for(const s2 of [-1,1])Rc(c,x,cy+s2*o-w/2,S,w,'#f1d36b');for(const ly of [.3,.7])for(let q=0;q<2;q++)Rc(c,x+S*(.1+q*.5),y+S*ly-w/2,S*.25,w,'#f4f4f4')}
   else{for(const s2 of [-1,1]){if(nb[0])Rc(c,cx+s2*o-w/2,y,w,S*.5,'#f1d36b');if(nb[2])Rc(c,cx+s2*o-w/2,cy,w,S*.5,'#f1d36b');if(nb[3])Rc(c,x,cy+s2*o-w/2,S*.5,w,'#f1d36b');if(nb[1])Rc(c,cx,cy+s2*o-w/2,S*.5,w,'#f1d36b')}}}
  else for(let q=0;q<5;q++){Rc(c,x+S*(.12+q*.16),y+S*.04,S*.08,S*.1,'#f4f4f4');Rc(c,x+S*(.12+q*.16),y+S*.86,S*.08,S*.1,'#f4f4f4')}}
 else if(k===1){ /* road: a roadway between sidewalks. Roads side by side join into one wide road: the sidewalk between them goes,
   and a double yellow line runs down the middle (extra lanes get white dashes). Street trees are drawn with the objects. */
  const [mN,mE,mS,mW]=roadMerge(i),mv=mN||mS,mh=mE||mW;
  /* a wide road that shifts over by a square: the end square runs on to the shift, so the road keeps its full width instead of pinching to half */
  if(mv!==mh){const pr=mv?(mS?T(xx,yy+1):T(xx,yy-1)):(mE?T(xx+1,yy):T(xx-1,yy));
   for(const d of mv?[1,3]:[0,2]){if(nb[d])continue;const [a,b]=[[0,-1],[1,0],[0,1],[-1,0]][d],q=T(pr%COLS+a,((pr/COLS)|0)+b);if(!isRd(q))continue;const qm=roadMerge(q);
    if(mv?(mS?qm[2]&&!qm[0]:qm[0]&&!qm[2]):(mE?qm[1]&&!qm[3]:qm[3]&&!qm[1]))nb[d]=true}}
  const sw=ter[i]?'#b9bdc3':'#d4d6da',asp='#5f6670',a0=.27,a1=.73;Rc(c,x,y,S,S,sw);
  const y0=mN?0:a0,y1=mS?1:a1,x0=mW?0:a0,x1=mE?1:a1;
  /* asphalt reaches half a pixel past each joined edge so no seam shows between squares */
  const ar=(l,t,r,b)=>Rc(c,l,t,r-l,b-t,asp),L=x+S*x0,Rr=x+S*x1,Tp=y+S*y0,Bm=y+S*y1;ar(mW?L-.5:L,mN?Tp-.5:Tp,mE?Rr+.5:Rr,mS?Bm+.5:Bm);
  if(nb[0]&&!mN)ar(L,y-.5,Rr,Tp+.5);if(nb[2]&&!mS)ar(L,Bm-.5,Rr,y+S+.5);if(nb[3]&&!mW)ar(x-.5,Tp,L+.5,Bm);if(nb[1]&&!mE)ar(Rr-.5,Tp,x+S+.5,Bm);
  if(!ter[i]&&S>6&&!mv&&!mh){c.fillStyle='rgba(0,0,0,.08)';for(let q=1;q<4;q++){c.fillRect(x+S*q/4,y,Math.max(.5,S*.01),S*a0);c.fillRect(x+S*q/4,y+S*a1,Math.max(.5,S*.01),S*a0)}}
  const lc='#f1d36b',w=Math.max(1,S*.06),cx=x+S/2,cy=y+S/2;c.fillStyle=lc;
  if(!mv&&!mh){if(nb[0])c.fillRect(cx-w/2,y,w,S*.3);if(nb[2])c.fillRect(cx-w/2,y+S*.7,w,S*.3);if(nb[3])c.fillRect(x,cy-w/2,S*.3,w);if(nb[1])c.fillRect(x+S*.7,cy-w/2,S*.3,w)}
  else if(mv!==mh){
   /* a single road crossing the wide one keeps its centre line up to the middle, and the wide road's lines stop at the crossing */
   const perp=mv?[0,2].filter(d=>nb[d]&&!(d?mS:mN)):[1,3].filter(d=>nb[d]&&!(d===1?mE:mW));
   for(const d of perp){if(d===0)c.fillRect(cx-w/2,y,w,S*.5);if(d===2)c.fillRect(cx-w/2,cy,w,S*.5);if(d===3)c.fillRect(x,cy-w/2,S*.5,w);if(d===1)c.fillRect(cx,cy-w/2,S*.5,w)}
   if(!perp.length){
    /* where this square sits across the wide road decides each shared edge: the middle edge gets the double yellow line, the others white lane dashes */
    let p=0,q=0,k=i;if(mv){while(p<8&&roadMerge(k)[0]){k-=COLS;p++}k=i;while(q<8&&roadMerge(k)[2]){k+=COLS;q++}}else{while(p<8&&roadMerge(k)[3]){k--;p++}k=i;while(q<8&&roadMerge(k)[1]){k++;q++}}
    const wd=p+q+1,mid=wd>>1,lw2=Math.max(.8,S*.035),o=S*.03;
    for(const [on,e,d] of mv?[[mN,p,0],[mS,p+1,2]]:[[mW,p,3],[mE,p+1,1]]){if(!on)continue;const yel=e===mid;
     if(d===0||d===2){const ex0=(nb[3]||mW)?0:a0,ex1=(nb[1]||mE)?1:a1,ey=d===0?y:y+S;
      if(yel){c.fillStyle=lc;c.fillRect(x+S*ex0,d===0?ey+o:ey-o-lw2,S*(ex1-ex0),lw2)}else{c.fillStyle='#f4f4f4';for(const s2 of [.12,.62])c.fillRect(x+S*s2,d===0?ey:ey-lw2/2,S*.25,lw2/2)}}
     else{const ey0=(nb[0]||mN)?0:a0,ey1=(nb[2]||mS)?1:a1,ex=d===3?x:x+S;
      if(yel){c.fillStyle=lc;c.fillRect(d===3?ex+o:ex-o-lw2,y+S*ey0,lw2,S*(ey1-ey0))}else{c.fillStyle='#f4f4f4';for(const s2 of [.12,.62])c.fillRect(d===3?ex:ex-lw2/2,y+S*s2,lw2/2,S*.25)}}}}}}
 else{if(!ter[i])Rc(c,x,y,S,S,'#b2bd68');const cx=x+S/2,cy=y+S/2,arms=nb.some(Boolean)?nb:[true,false,true,false],g=S*.42;
  for(let d=0;d<4;d++)if(arms[d]){const [a,b]=[[0,-1],[1,0],[0,1],[-1,0]][d];c.save();c.translate(cx,cy);c.rotate(Math.atan2(b,a));
   Rc(c,0,-g/2,S/2+.5,g,'#b9a68e');for(let q=0;q<3;q++)Rc(c,q*S/6+S*.03,-g*.5,S*.05,g,'#6d4c33');Rc(c,0,-g*.3,S/2+.5,Math.max(1,S*.05),'#666');Rc(c,0,g*.25,S/2+.5,Math.max(1,S*.05),'#666');c.restore()}}}
let lastT=performance.now(),acc=0,TKNEXT=0;
const VIS=new Uint8Array(N),DEP=new Float32Array(N);let ORD=null,ORDA=null;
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
/* zoomed out, the whole city is drawn once into a picture and that picture is shown each frame, so a wide view stays smooth.
   It is redrawn straight away when the player changes the city, and at most a few times a second as the city grows by itself.
   Planes and fires still move on top. Zoomed in, the city is drawn live as before. */
let WV=0,UV=0;const WC={cv:null,key:'',dx:0,dy:0,at:0,wv:-1,uv:-1,job:null},WCMAX=16;
/* drawing state that the background redraw keeps separate from the live view between its slices */
const WCG=()=>[ox,oy,W,H,GM,GMA,BOXES,BBM,VG,LIT,PQ,DEFQ,DEFD,CURM,AGEF,TINT],WCS=a=>{[ox,oy,W,H,GM,GMA,BOXES,BBM,VG,LIT,PQ,DEFQ,DEFD,CURM,AGEF,TINT]=a};
function wcDrop(){if(WC.cv){WC.cv.width=WC.cv.height=0;WC.cv=null}WC.key='';wcJobDrop()}
function wcJobDrop(){const j=WC.job;if(j){j.cv.width=j.cv.height=0;WC.job=null}}
/* one slice of the background redraw: about 8 ms of drawing in its own state, then the live view's state is put back */
function wcJobStep(now){const j=WC.job,live=WCG();WCS(j.st);j.dl.t=performance.now()+8;let done=false;try{done=j.gen.next().done;if(done)nightShade(j.g)}catch(e){done=null}finally{j.st=WCG();WCS(live)}
 if(done===null){wcJobDrop();return}if(done){const old=WC.cv;WC.cv=j.cv;WC.key=j.key;WC.s=j.s;WC.ang=j.ang;WC.nk=j.nk;WC.uv=j.uv;WC.wv=j.wv;WC.at=now;WC.dx=j.dx;WC.dy=j.dy;WC.job=null;if(old)old.width=old.height=0}}
function worldCache(c,t,now){
 if((ZT||now-ZLAST<220)&&WC.cv&&WC.s&&ANG===ANGT&&WC.ang===ANG&&WC.nk===[NIGHT,DPR,FLATV].join()&&W>0){const k=S/WC.s;
  setM(c,SCR);c.fillStyle=NIGHT?'#173a5c':'#2f7fb8';c.fillRect(0,0,W,H);c.setTransform(1,0,0,1,0,0);c.drawImage(WC.cv,(ox+WC.dx*k)*DPR,(oy+WC.dy*k)*DPR,WC.cv.width*k,WC.cv.height*k);
  BOXES=[];BBM=null;VG=GM;setM(c,GM);return true}
 if(!(S<=WCMAX&&ANG===ANGT&&W>0)){wcDrop();return false}
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const [a,b] of [[0,0],[COLS*S,0],[0,ROWS*S],[COLS*S,ROWS*S]]){const p=P(a,b);x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}
 x0-=S*4;x1+=S*4;y0-=S*18;y1+=S*4;const bw=Math.ceil(x1-x0),bh=Math.ceil(y1-y0);if(bw*DPR>8192||bh*DPR>8192||bw*bh*DPR*DPR>16e6){wcDrop();return false} /* keep the picture under about 64 MB */
 const key=[S,ANG,NIGHT,DPR,bw,bh,FLATV].join() /* flat view is cached too, so it stays fast zoomed out */;
 if(WC.job&&(WC.job.key!==key||WC.job.uv!==UV))wcJobDrop();
 if(key===WC.key&&WC.uv===UV&&WC.wv!==WV&&now-WC.at>400&&WC.cv){ /* only time has passed: rebuild in the background and keep showing the current picture */
  if(!WC.job){const cv2=document.createElement('canvas');cv2.width=WC.cv.width;cv2.height=WC.cv.height;const g=cv2.getContext('2d'),live=WCG(),dx0=x0-ox,dy0=y0-oy;ox-=x0;oy-=y0;W=bw;H=bh;setG(viewM());BOXES=[];BBM=null;PQ=[];DEFQ=null;DEFD=new Set();CURM=null;AGEF=1;TINT=null;const st0=WCG();WCS(live);
   WC.job={cv:cv2,g,key,s:S,ang:ANG,nk:[NIGHT,DPR,FLATV].join(),uv:UV,wv:WV,dx:dx0,dy:dy0,dl:{t:0},st:st0,gen:null};const j=WC.job;const l2=WCG();WCS(j.st);try{j.gen=drawWorldG(g,t,j.dl,new Uint8Array(N))}finally{j.st=WCG();WCS(l2)}}
  wcJobStep(now)}
 else if(key!==WC.key||WC.uv!==UV){wcJobDrop();if(!WC.cv)WC.cv=document.createElement('canvas');const cc=WC.cv,cw=Math.ceil(bw*DPR),ch=Math.ceil(bh*DPR);if(cc.width!==cw||cc.height!==ch){cc.width=cw;cc.height=ch}const g=cc.getContext('2d');
  const sv=[ox,oy,W,H];ox-=x0;oy-=y0;W=bw;H=bh;setG(viewM());try{drawWorld(g,t);nightShade(g)}finally{[ox,oy,W,H]=sv;setG(viewM())}
  WC.key=key;WC.s=S;WC.ang=ANG;WC.nk=[NIGHT,DPR,FLATV].join();WC.uv=UV;WC.wv=WV;WC.at=now;WC.dx=x0-ox;WC.dy=y0-oy}
 setM(c,SCR);c.fillStyle=NIGHT?'#173a5c':'#2f7fb8';c.fillRect(0,0,W,H);c.setTransform(1,0,0,1,0,0);c.drawImage(WC.cv,Math.round((ox+WC.dx)*DPR),Math.round((oy+WC.dy)*DPR));
 BOXES=[];BBM=null;VG=GM;setM(c,GM);return true}

function frame(now){const dt=now-lastT;lastT=now;const t=now/1000;TT=t;PSC.clear();
 if(HELD.size){let mx=0,my=0;for(const k of HELD){mx+=PANK[k][0];my+=PANK[k][1]}const v=Math.min(dt,50)*.75;ox+=mx*v;oy+=my*v}
 const iv=[0,1000,333,100,33][st.speed];if(iv){acc+=dt;if(acc>iv*3)acc=iv;if(performance.now()>=TKNEXT)while(acc>=iv){acc-=iv;const a0=performance.now();tick();WV++;const d=performance.now()-a0;if(d>20){TKNEXT=performance.now()+d;acc=Math.min(acc,iv);break}}} /* a big city whose months take a while to work out gets them no faster than half the time, so the screen keeps moving */
 NIGHT=(document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'))==='dark';
 DPR=dpr;keepPlace();if(W>0&&!(S>1&&isFinite(ox)&&isFinite(oy)))fit();if(VIEWR&&W>0)restoreView();
 zoomStep(dt);
 if(ANG!==ANGT){setG(viewM());const w=unP(W/2,H/2),d=ANGT-ANG;ANG=Math.abs(d)<.004?ANGT:ANG+d*Math.min(1,dt/120);setG(viewM());const p=P(w[0],w[1]);ox+=W/2-p[0];oy+=H/2-p[1]}
 setG(viewM());
 const c=ctx;
 if(worldCache(c,t,now)){calcVIS();liveMovers(c,t)}else{drawWorld(c,t);liveMovers(c,t);nightShade(c)}
 scr(c,()=>drawCoins(c,S));
 LIT=null;
 if(FW.length||now<FWEND)scr(c,()=>drawFW(c,now));
 // warnings
 const blink=(t*2.5|0)%2,br=Math.max(5,S*.28); // flashing lightning bolt = no power, water drop = no water
 if(blink)scr(c,()=>{for(let i=0;i<N;i++)if(kind[i]===3&&!aban[i]&&(lv[i]||!pow[i])&&(!pow[i]||(lv[i]&&!wat[i]))){setG(tileG(i));const p=P((i%COLS+.5)*S,(((i/COLS)|0)+.5)*S,S*.7);
   if(!pow[i])bolt(c,p[0],p[1],br);else drop(c,p[0],p[1],br*.8)}
  for(const b of blds)if(b&&b.pow===false){setG(tileG(T(b.x,b.y)));const p=P((b.x+b.s/2)*S,(b.y+b.s/2)*S,S*1.1);bolt(c,p[0],p[1],br*1.3)}
  for(const C of PCOMP)if(!C.pw&&C.type!==8)for(const i of C.tiles){setG(tileG(i));const p=P((i%COLS+.5)*S,(((i/COLS)|0)+.5)*S,S*.7);bolt(c,p[0],p[1],br)}}); // unpowered airports and seaports
 if(!blink&&S>6)scr(c,()=>{for(let i=0;i<N;i++){if(!VIS[i]||kind[i]!==3||lv[i]||age[i]<8)continue;const w=whyNot(i);if(!w||w==='power'||w==='water')continue;
   if(w==='demand'&&hh(i,9)>.2||w!=='demand'&&(i%COLS+((i/COLS)|0))%2)continue;setG(tileG(i));const p=P((i%COLS+.5)*S,(((i/COLS)|0)+.5)*S,S*.6);whyIcon(c,p[0],p[1],br*.85,w,zt[i])}});
 setG(VG);
 // overlays
 setM(c,GM);const ovv=ov==='none'&&tool==='pline'?'util':ov;
 if(ovv!=='none'){for(let i=0;i<N;i++){const px=(i%COLS)*S,py=((i/COLS)|0)*S;let v,col;
  if(ovv==='util'){if(kind[i]!==3&&kind[i]!==4)continue;const ok=kind[i]===4?blds[bid[i]]?.pow!==false:pow[i]&&wat[i];col=ok?'rgba(63,184,92,.45)':'rgba(229,72,77,.6)'}
  else{v=M[ov][i];const bad=ov==='crime'||ov==='pol'||ov==='cong';if(v<3)continue;col=bad?`rgba(229,72,77,${v/130})`:`rgba(${ov==='lval'?'255,200,40':'60,140,255'},${v/150})`}
  setG(tileG(i));Rc(c,px,py,S+.5,S+.5,col)}setG(VG)}
 // preview
 setM(c,GM);
 if(hover&&!(CTRL&&!drag)&&!drag?.look&&hover.x>=0&&hover.y>=0&&hover.x<COLS&&hover.y<ROWS){c.lineWidth=2;
  if(drag?.m==='along'){const dn=Z[tool].den||0,L=alongCells(drag.a,drag.b,dn).filter(i=>zoneOK(i,Z[tool].z,dn));c.fillStyle={R:'rgba(63,184,92,.4)',RH:'rgba(20,128,74,.45)',C:'rgba(61,139,253,.4)',CH:'rgba(31,79,168,.45)',I:'rgba(232,169,28,.45)',IH:'rgba(154,106,8,.5)'}[tool];
   for(const i of L){atT(c,i);c.fillRect((i%COLS)*S,((i/COLS)|0)*S,S,S)}for(const i of linePath(drag.a,drag.b)){if(i<0||kind[i]!==1)continue;atT(c,i);c.strokeStyle='#fff';c.strokeRect((i%COLS)*S+1,((i/COLS)|0)*S+1,S-2,S-2)}
   const q=P((drag.b.x+1)*S,drag.b.y*S),cost=L.length*Z[tool].cost;scr(c,()=>{c.font='700 14px Fredoka';c.textAlign='left';c.lineWidth=3;c.strokeStyle='rgba(0,0,0,.55)';c.strokeText(fmt(cost),q[0]+6,q[1]+14);c.fillStyle=st.money>=cost?'#fff':'#ff8a8d';c.fillText(fmt(cost),q[0]+6,q[1]+14)})}
  else if(drag?.m==='rect'&&tool==='bulldoze'){const L=rectCells(drag.a,drag.b),x=Math.min(drag.a.x,drag.b.x),y=Math.min(drag.a.y,drag.b.y),w=Math.abs(drag.a.x-drag.b.x)+1;let n=0;
   for(const i of L){if(i<0)continue;atT(c,i);const d=dozeable(i);if(d&&kind[i]!==4)n++;c.fillStyle=d?'rgba(229,72,77,.5)':'rgba(229,72,77,.15)';c.fillRect((i%COLS)*S,((i/COLS)|0)*S,S,S)}
   c.strokeStyle='#e5484d';c.strokeRect(x*S,y*S,w*S,(Math.abs(drag.a.y-drag.b.y)+1)*S);const cost=n*MISC.bulldoze.cost,q=P((x+w)*S,y*S);scr(c,()=>{c.font='700 14px Fredoka';c.textAlign='left';c.lineWidth=3;c.strokeStyle='rgba(0,0,0,.55)';c.strokeText(fmt(cost),q[0]+6,q[1]+14);c.fillStyle=st.money>=cost?'#fff':'#ff8a8d';c.fillText(fmt(cost),q[0]+6,q[1]+14)})}
  else if(drag?.m==='rect'){const a=drag.a,b=drag.b,x=Math.min(a.x,b.x),y=Math.min(a.y,b.y),w=Math.abs(a.x-b.x)+1,h=Math.abs(a.y-b.y)+1;
   c.fillStyle={PK:'rgba(95,194,74,.45)',AP:'rgba(122,92,214,.38)',SP:'rgba(20,163,163,.38)',R:'rgba(63,184,92,.35)',RH:'rgba(20,128,74,.4)',C:'rgba(61,139,253,.35)',CH:'rgba(31,79,168,.42)',I:'rgba(232,169,28,.4)',IH:'rgba(154,106,8,.45)'}[tool];let n=0;for(const i of rectCells(a,b)){if(i<0||ter[i])continue;atT(c,i);if(kind[i]||!FLAT[i]){const f=c.fillStyle;c.fillStyle='rgba(229,72,77,.3)';c.fillRect((i%COLS)*S,((i/COLS)|0)*S,S,S);c.fillStyle=f}else{n++;c.fillRect((i%COLS)*S,((i/COLS)|0)*S,S,S)}}
   c.strokeStyle='rgba(255,255,255,.8)';c.strokeRect(x*S,y*S,w*S,h*S);const q=P((x+w)*S,y*S);scr(c,()=>{c.fillStyle='#fff';c.font='700 14px Fredoka';c.textAlign='left';c.fillText(fmt(n*Z[tool].cost),q[0]+6,q[1]+14)})}
  else if(drag?.m==='line'){let cost=0,last=null;for(const i of pathFor(drag.a,drag.b)){const k=lineCost(i),x=i%COLS,y=(i/COLS)|0;atT(c,i);if(k>0)cost+=k;last=[x,y];
    c.fillStyle=k<0?'rgba(229,72,77,.45)':k===0?'rgba(255,255,255,.18)':tool==='pline'?'rgba(255,214,90,.5)':'rgba(60,60,72,.55)';c.fillRect(x*S,y*S,S,S);c.strokeStyle=k<0?'#e5484d':'#fff';c.lineWidth=1.5;c.strokeRect(x*S+1,y*S+1,S-2,S-2)}
   if(cost&&last){const q=P((last[0]+1)*S,last[1]*S);scr(c,()=>{c.font='700 14px Fredoka';c.textAlign='left';c.lineWidth=3;c.strokeStyle='rgba(0,0,0,.55)';c.strokeText(fmt(cost),q[0]+6,q[1]+14);c.fillStyle=st.money>=cost?'#fff':'#ff8a8d';c.fillText(fmt(cost),q[0]+6,q[1]+14)})}}
  else if(B[tool]){const s=B[tool].s,x=hover.x-((s-1)>>1),y=hover.y-((s-1)>>1),ok=fits(tool,x,y);
   if(B[tool].r){c.strokeStyle='rgba(255,255,255,.7)';c.setLineDash([6,5]);c.beginPath();c.arc((x+s/2)*S,(y+s/2)*S,B[tool].r*S,0,7);c.stroke();c.setLineDash([])}
   atT(c,T(x,y));c.globalAlpha=.75;spr(c,()=>bld(c,tool,x*S,y*S,S,t));c.globalAlpha=1;c.strokeStyle=ok?'#fff':'#e5484d';c.strokeRect(x*S,y*S,s*S,s*S)}
  else if(tool==='highway'&&!drag){for(const i of hwPath(hover,hover)){if(i<0)continue;atT(c,i);c.fillStyle='rgba(60,60,72,.35)';c.fillRect((i%COLS)*S,((i/COLS)|0)*S,S,S);c.strokeStyle=lineCost(i)<0?'#e5484d':'#fff';c.lineWidth=1.5;c.strokeRect((i%COLS)*S+1,((i/COLS)|0)*S+1,S-2,S-2)}} /* a highway is two squares wide */
  else if(tool!=='inspect'||!drag){atT(c,T(hover.x,hover.y));c.strokeStyle=tool==='bulldoze'?'#e5484d':'#fff';c.strokeRect(hover.x*S,hover.y*S,S,S)}}
 if(HINT){const pl=.5+.5*Math.sin(t*4);c.lineWidth=2;let left=0;
  for(const i of HINT.red){atT(c,i);const px=(i%COLS)*S,py=((i/COLS)|0)*S;c.fillStyle=`rgba(229,72,77,${.15+.2*pl})`;c.fillRect(px,py,S,S);c.strokeStyle='#e5484d';c.strokeRect(px+1,py+1,S-2,S-2)}
  for(const i of HINT.green){if(!emptyOK(i))continue;left++;atT(c,i);const px=(i%COLS)*S,py=((i/COLS)|0)*S;c.fillStyle=`rgba(40,240,110,${.45+.3*pl})`;c.fillRect(px,py,S,S);c.strokeStyle='#fff';c.strokeRect(px+1,py+1,S-2,S-2)}
  if(HINT.green.length&&!left){clearHint();toast('Nice work!')}} /* every green square used: the hint is done */
 setG(VG);setM(c,GM);if(insp>=0)inspPic(c);
 if(insp>=0){const a=kind[insp]===3?anc[insp]:insp,w=kind[insp]===3?lw[a]:1,h=kind[insp]===3?lh[a]:1;atT(c,a);c.strokeStyle='#ff6b4a';c.lineWidth=3;c.strokeRect((a%COLS)*S,((a/COLS)|0)*S,S*w,S*h)}
 requestAnimationFrame(frame)}

// the Look panel shows the selected property on its own, drawn live in its own little scene
function inspPic(c){const el=document.querySelector('#inspect .ipic');if(!el||$('#inspect').hidden)return;const S0=S,G0=GM,GA0=GMA;S=48;setG([GM[0],GM[1],GM[2],GM[3],0,0]);const off=IPOFF||(IPOFF=document.createElement('canvas'));off.width=off.height=640;
 try{inspPic2(c,off)}finally{S=S0;GM=G0;GMA=GA0;setM(c,GM)}
 if(IPC.i!==insp||!(IPC.n++%15)){IPC.i=insp;const D=off.getContext('2d').getImageData(0,0,640,640).data;let x0=640,y0=640,x1=-1,y1=-1;
  for(let y=0;y<640;y+=2)for(let x=0;x<640;x+=2)if(D[(y*640+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1>x0){const p=Math.max(x1-x0,y1-y0)*.03;IPC.r=[x0-p,y0-p,x1-x0+2*p,y1-y0+2*p]}}
 const g=el.getContext('2d'),r=IPC.r||[0,0,640,640],want=Math.round(Math.max(240,Math.min(700,520*r[3]/r[2])));if(el.height!==want)el.height=want;
 const EW=el.width,EH=el.height,k=Math.min(EW/r[2],EH/r[3]);g.setTransform(1,0,0,1,0,0);g.fillStyle=NIGHT?'#1d3350':'#bfe4f5';g.fillRect(0,0,EW,EH);
 g.imageSmoothingEnabled=true;g.drawImage(off,r[0],r[1],r[2],r[3],(EW-r[2]*k)/2,(EH-r[3]*k)/2,r[2]*k,r[3]*k)}
let IPOFF=null;const IPC={i:-1,n:0,r:null};
function inspPic2(c,el){const i=insp;let x0=i%COLS,y0=(i/COLS)|0,w=1,h=1,ht=S*.6;
 if(kind[i]===3){const a=anc[i];x0=a%COLS;y0=(a/COLS)|0;w=lw[a];h=lh[a];const l=lv[a];ht=zt[a]===3?S*(.8+l*.25)*(1+w*h*.06):den[a]?S*(.6+l*.55)*(1+w*h*.06)*(1+tech[a]*.22)*(ULT(a)?1.7:1):S*(.5+l*.15)*Math.max(1,w*.7)}
 else if(kind[i]===4){const b=blds[bid[i]];if(b){x0=b.x;y0=b.y;w=h=b.s;ht=S*(.55+b.s*.3)*(b.t==='coal'?1.7:1)}}
 else if(kind[i]===5){const C=PCOMP[PCI[i]];if(C){x0=C.x0;y0=C.y0;w=C.x1-C.x0+1;h=C.y1-C.y0+1;ht=S*1.2}}
 let mx=1e9,my=1e9,Mx=-1e9,My=-1e9;for(const z of [0,ht])for(const [px,py] of [[x0,y0],[x0+w,y0],[x0,y0+h],[x0+w,y0+h]]){const p=P(px*S,py*S,z);mx=Math.min(mx,p[0]);my=Math.min(my,p[1]);Mx=Math.max(Mx,p[0]);My=Math.max(My,p[1])}
 const pad=(Mx-mx)*.07;mx-=pad;Mx+=pad;my-=(My-my)*.3+pad;My+=pad*.6;
 const g=el.getContext('2d'),EW=el.width,EH=el.height,k=Math.min(EW/(Mx-mx),EH/(My-my)),ex=(EW/k-(Mx-mx))/2,ey=(EH/k-(My-my))/2;
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,EW,EH);
 const sv=[DPR,GM,GMA,LIT,BOXES,BBM,CURM,AGEF],t=TT,pq0=PQ;PQ=[];/* the picture keeps its own draw queue so nothing leaks onto the map */DPR=k;LIT=null;BOXES=[];BBM=null;const m=GM.slice();m[4]+=ex-mx;m[5]+=ey-my;setG(m);setM(g,GM);
 try{ // ground under the property
  for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++){const j=T(x,y);if(j<0)continue;const px=x*S,py=y*S;setM(g,GM);
   if(kind[j]===3)Rc(g,px,py,S+.5,S+.5,ZG[zt[j]][den[j]?1:0]);else if(kind[j]===5)portGround(g,j,px,py,S,t);else if(kind[j]!==4)Rc(g,px,py,S+.5,S+.5,'#b9c46b')}
  if(kind[i]===3){const a=anc[i],ax=(a%COLS)*S,ay=((a/COLS)|0)*S;AGEF=1+Math.min(age[a],180)/180*.8;
   if(charred[a])drawBurnSite(g,ax,ay,S,a);else if(!lv[a]){}else if(lw[a]*lh[a]>1){if(aban[a]){g.save();g.globalAlpha=.55;spr(g,()=>drawBig(g,a,ax,ay,S,0));g.restore();for(const j of rectT(a))ruin(g,(j%COLS)*S,((j/COLS)|0)*S,S,j,aban[a]>=24)}
    else if(cons[a])spr(g,()=>site(g,a,ax,ay,S,t));else spr(g,()=>drawBig(g,a,ax,ay,S,t))}
   else if(aban[a]){g.save();g.globalAlpha=.55;spr(g,()=>zoneB(g,zt[a],lv[a],den[a],tech[a],0,ax,ay,S,a,0));g.restore();ruin(g,ax,ay,S,a,aban[a]>=24)}
   else if(cons[a])spr(g,()=>site(g,a,ax,ay,S,t));else spr(g,()=>zoneB(g,zt[a],lv[a],den[a],tech[a],fam[a],ax,ay,S,a,t))}
  else if(kind[i]===4){const b=blds[bid[i]];if(b)spr(g,()=>bld(g,b.t,b.x*S,b.y*S,S,t,bid[i]))}
  else if(kind[i]===5){const C=PCOMP[PCI[i]];if(C){const set=new Set(C.tiles),painted=new Set();for(const j of order())if(set.has(j))drawPortTile(g,j,t,painted,null)}}
 while(PQ.length)runQ(g,PQ.shift());
 }catch(e){}
 PQ=pq0;[DPR,GM,GMA,LIT,BOXES,BBM,CURM,AGEF]=sv;setM(c,GM)}
/* ---------- toolbar icons ---------- */
function icon(cv2,k){const c=cv2.getContext('2d'),S=80,t=1,sv=[DPR,GM,LIT];DPR=1;LIT=null;BOXES=[];BBM=null;setG(SCR);setM(c,SCR);c.fillStyle='#86c463';c.fillRect(0,0,S,S);
 if(B[k]||Z[k]){const Wd=B[k]&&B[k].s>1?50:44,co=Math.cos(Math.PI/6),si=Math.sin(Math.PI/6);setG([co,TILT*si,-si,TILT*co,0,0]);const p=P(Wd/2,Wd/2);GM[4]=40-p[0];GM[5]=(Z[k]?62:56)-p[1];setM(c,GM);
  if(B[k])bld(c,k,0,0,Wd/B[k].s,t);else if(Z[k].park){Rc(c,0,0,Wd,Wd,'#86cf62');bld(c,'park',0,0,Wd/2,t);bld(c,'playground',Wd/2,Wd/2,Wd/2,t)}else if(Z[k].port){const bk={1:'airport',2:'seaport',3:'univ',4:'zoo',5:'theme',6:'casino',7:'stadium',8:'coal',9:'pump',11:'recycle'}[Z[k].port];bld(c,bk,0,0,Wd/B[bk].s,t)}else{const dn=Z[k].den||0;Rc(c,0,0,Wd,Wd,ZG[Z[k].z][dn]);zoneB(c,Z[k].z,dn?3:2,dn,0,0,0,0,Wd,3,t)}
  BOXES=[];BBM=null;setG(SCR);setM(c,SCR)}
 else if(k==='highway'){Rc(c,0,10,S,60,'#4a5058');Rc(c,0,38,S,5,'#c9ccd1');Rc(c,0,35,S,2,'#f1d36b');Rc(c,0,44,S,2,'#f1d36b');Rc(c,0,14,S,2,'#fff');Rc(c,0,64,S,2,'#fff');for(let q=0;q<4;q++){Rc(c,q*22+4,24,12,2,'#fff');Rc(c,q*22+4,54,12,2,'#fff')}}
 else if(k==='avenue'){Rc(c,0,16,S,48,'#4f555d');Rc(c,0,16,S,4,'#d4d6da');Rc(c,0,60,S,4,'#d4d6da');Rc(c,0,37,S,2,'#f1d36b');Rc(c,0,41,S,2,'#f1d36b');for(let q=0;q<4;q++){Rc(c,q*22+4,27,12,2,'#fff');Rc(c,q*22+4,51,12,2,'#fff')}}
 else if(k==='road'){Rc(c,0,24,S,32,'#5f6670');Rc(c,0,24,S,5,'#c9ccd1');Rc(c,0,51,S,5,'#c9ccd1');for(let q=0;q<4;q++)Rc(c,q*22+4,38,12,4,'#f1d36b')}
 else if(k==='bridge'){Rc(c,0,50,S,30,'#4d9fdc');Rc(c,0,58,S,3,'#8cc7ee');Rc(c,10,68,22,3,'#8cc7ee');for(const px of [14,40,66])Rc(c,px-4,34,8,40,'#9aa0a8');Rc(c,0,24,S,14,'#5f6670');Rc(c,0,22,S,4,'#c9ccd1');Rc(c,0,36,S,3,'#7d848d');for(let q=0;q<4;q++)Rc(c,q*22+4,29,12,3,'#f1d36b')}
 else if(k==='rail'){Rc(c,0,26,S,28,'#b9a68e');for(let q=0;q<8;q++)Rc(c,q*10+3,26,4,28,'#6d4c33');Rc(c,0,31,S,4,'#555');Rc(c,0,45,S,4,'#555')}
 else if(k==='bulldoze'){RR(c,14,30,44,22,4,'#f5b400');Rc(c,40,20,14,14,'#f5b400');Rc(c,43,23,8,8,'#bfe0ff');Rc(c,6,26,8,30,'#7a7a7a');Ci(c,24,58,8,'#333');Ci(c,48,58,8,'#333')}
 else if(k==='pline'){c.strokeStyle='#333';c.lineWidth=3;c.beginPath();c.moveTo(18,22);c.quadraticCurveTo(40,34,62,22);c.stroke();for(const px of [18,62]){Rc(c,px-3,20,6,48,'#7a5238');Rc(c,px-11,20,22,5,'#5a3d28')}bolt(c,40,52,12)}
 else if(k==='inspect'){c.strokeStyle='#fff';c.lineWidth=8;c.beginPath();c.arc(34,34,16,0,7);c.stroke();c.beginPath();c.moveTo(46,46);c.lineTo(64,64);c.stroke()}
 DPR=sv[0];setG(sv[1]);LIT=sv[2];CURM=null;TINT=null}
