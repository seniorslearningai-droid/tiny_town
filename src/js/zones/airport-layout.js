function apRole(C,u,v){
 const y=apLay(C),lot=y.parking.get(u*64+v);
 if(lot&&v>=0&&v<C.W)return lot.role;
 const role=apBaseRole(C,u,v,y);
 if(role==='carpark')return 'thangar';
 if(role==='park'||role==='mstorey'||role==='garage'||role==='lstay')return 'capron';
 return role
}
function apBaseRole(C,u,v,y){const s=C.stage,L=C.L,W=C.W;
 if(C.wing){
  const {row,axis,arm}=C.wing;
  if(C.cols.includes(u)&&v<C.transverse.L)return 'cross';
  if(v===row)return u<axis.L?'run':'capron';
  if(v===y.vl)return 'lane';
  if(v<row){
   if(u===2||u===arm-3)return 'taxc';
   if(v===0||v===row-1)return 'buffer';
   if(u===0||u>=arm)return ['hangar','cdolly','plane','capron'][v%4];
   if(u===arm-1)return v%3===0?'plane':'stand';
   return v%4===1?'plane':v%4===3?'cdolly':'stand';
  }
  if(v<C.transverse.L&&u<arm)return v===y.vl+1?'capron':'cdolly';
 }
 if(C.pad){
  if(C.cols.includes(u))return 'cross';
  if(v<0||v>=W)return 'buffer';
  if(u<C.cols[C.cols.length-1]&&v>=2&&v<W-(W>=9?2:0))return v===apLay(C).vl?'lane':'buffer';
 }
 if(v===0)return 'run';if(y.rw2&&v===W-1)return 'run';if(W>=3&&s>=2&&(v===1||y.rw2&&v===W-2))return 'taxi';
 const tr=y.tr,top=y.top,inB=v>=top&&v<=tr;
 if(inB&&u>=y.tu&&u<y.tu+y.tw)return 'tower';
 if(s===1){if(v!==tr)return apGA(C,u,v,y);const k=u-y.t0;return k===0?'term':k===1?'hangar':k===2?'sock':k>2&&u<y.e?'plane':'thangar'}
 const span=y.span,t0=y.t0,mo=y.mono;if(mo&&inB&&(u===mo.m0||u===mo.m0+1))return v===tr?'monost':'tplaza';if(inB&&u>=t0&&u<t0+span)return 'term';if(y.heli.some(h=>h[0]===u&&h[1]===v))return 'heli';
 if(v===tr){if(u>=L-2)return mo?(u===L-1?'mhang':'mhang0'):'hangar';if(s===4&&u===0)return mo?'lstay':'garage';if(s>=3&&u===t0+span)return 'fuel'}
 if(mo&&inB&&u===mo.a)return v===tr?'monost':'hotel';if(mo&&inB&&v<tr&&u===t0+span)return 'mstorey';if(mo&&inB&&u===mo.a+1&&v<tr)return 'rental';
 if(C.pad&&inB&&u===y.tu-1)return 'garage';
 if(s>=3&&inB&&(u<y.tu||u>t0+span&&u<L-4))return u===y.tu-1||u===t0+span+1?'mstorey':'park';
 if(mo){const pc=apPiers(C,y);if(pc&&v>=pc.v0&&v<top&&u<=pc.cols[0]-3)return v===top-1?'cshed':v===top-2?'cdolly':v===top-3&&u%2===0&&u+1<=pc.cols[0]-3?'freight':'capron'}
 if(mo){const pc=apPiers(C,y);if(pc&&v>=pc.v0&&v<top){if(pc.cols.includes(u))return v===pc.v0?'apron':v===pc.v0+1?'sat':'pier';if(pc.cols.some(c=>Math.abs(c-u)===1))return 'apron'}}
 if(s>=3&&!mo){const pc=apPiers(C,y);if(pc&&v>=pc.v0&&v<top){if(pc.cols.includes(u))return 'pier';if(pc.cols.includes(u-1)||pc.cols.includes(u+1))return 'pgate'}}
 const vl=y.vl;if(mo&&v===top-1&&v>vl&&(u===mo.m0||u===mo.m0+1))return 'apron';if(v===top-1&&v>vl&&u>=t0&&u<t0+span)return y.pc?(u-t0)%2===1&&!y.pc.cols.some(c=>Math.abs(c-u)<=2)?'gate':'apron':(u-t0)%2===0?'gate':'apron';if(s>=3&&v===tr&&u>=L-4)return 'cargo';
 /* planes taxi along one lane in front of the gates; between it and the runway's taxiway lies grass, crossed by a few taxiways */
 if(v===vl)return 'lane';if(v<vl)return u===1||u===L-2||L>=14&&u===(L>>1)?'taxc':'grass';
 return v===top-1&&(u<t0||u>=t0+span)?(hh(C.k*7+u*3+v,5)<.4?'plane':'stand'):'apron'}
/* large airport extras: an airport hotel, a car rental lot, monorail stations and the plaza between the two terminals */
function apExtra(c,C,u,v,r,S,t,i){
 if(r==='sat'){/* round satellite terminal: a glass drum with a white roof, jet bridges going out all round and planes parked nose-in at each one; the walkway joins on the terminal side */
  const [cx,cy]=pRect(C,u,v,.5,0,0,0),A=[0,1,2,3,4,5].map(k=>(k*60+30)*Math.PI/180).filter(a=>Math.sin(a)<.9),wd=(du,dv)=>C.horiz?[du,dv]:[dv,du],AL=apAir(C),ab=u===apLay(C).pc.cols[0]?0:2,cl=k=>AL[ab+(k%2)][1];
  const gate=(a,k)=>{const cs=Math.cos(a),sn=Math.sin(a),[b0x,b0y]=pRect(C,u,v,.5+cs*.42,sn*.42,0,0);
   /* each gate goes round a cycle: pushed back by a tug, empty, the next plane taxis in, then fuel truck and baggage carts while it waits */
   const at=(rr,lat)=>pRect(C,u,v,.5+cs*rr-sn*lat,sn*rr+cs*lat,0,0),ph=((t*.025+hh(C.k+u*7+k,33))%1+1)%1,ez=q=>q*q*(3-2*q);let d=-1,tug=false;
   if(ph<.2){d=ez(ph/.2)*.75;tug=true}else if(ph<.32)d=-1;else if(ph<.45)d=(1-ez((ph-.32)/.13))*.75;else d=0;
   /* the jet bridge swings out to the door once the plane has stopped, and pulls back in before it is pushed back */
   const ex=d===0&&ph>=.45?(ph<.49?ez((ph-.45)/.04):ph>.95?ez((1-ph)/.05):1):0,re=.58+.32*ex,[b1x,b1y]=pRect(C,u,v,.5+cs*re,sn*re,0,0);seg(c,P(b0x,b0y,S*.13),P(b1x,b1y,S*.13),'#c9d2da',Math.max(1.5,S*.07));
   box3(c,b1x-S*.04,b1y-S*.04,S*.08,S*.08,S*.06,S*.1,'#e9eef2','#aab3bd',0);seg(c,P(b1x,b1y,0),P(b1x,b1y,S*.07),'#5d636a',Math.max(1,S*.025));
   const [gx,gy]=pRect(C,u,v,.5+cs*.5,sn*.5,0,0);box3(c,gx-S*.03,gy-S*.03,S*.06,S*.06,S*.2,S*.05,cl(k),shade(cl(k),-.2),0);
   if(d>=0&&hh(C.k+u*7+k,32)<.85){const [px2,py2]=at(1.12+d,0),[dx,dy]=wd(cs,sn);plane(c,px2,py2,S*.66,dx,dy,0,cl(k),0);
    if(tug){const [tx,ty]=at(1.12+d-.42,0);box3(c,tx-S*.05,ty-S*.05,S*.1,S*.1,0,S*.06,'#f5c518','#c9a00f',0)}
    if(d===0){if(ph>.5&&ph<.72){const [fx,fy]=at(1.05,.42);box3(c,fx-S*.08,fy-S*.06,S*.16,S*.12,0,S*.1,'#f2f2f2','#c9ced3',0);box3(c,fx-S*.04,fy-S*.05,S*.08,S*.1,S*.1,S*.03,'#3d8bfd','#2f6fd0',0)}
     if(ph>.55&&ph<.92){const [lx,ly]=at(1.3,-.3);seg(c,P(lx,ly,0),P(lx,ly,S*.14),'#2b2f36',Math.max(1,S*.03));for(let q=0;q<3;q++){const [cx2,cy2]=at(1.5+q*.14,-.38);box3(c,cx2-S*.04,cy2-S*.035,S*.08,S*.07,S*.01,S*.06,q?LIGHTC[(k+q)%5]:'#f5c518','#7d868f',0)}}
     const m=((st.month%12)+12)%12;if((m===11||m<=1)&&k===0){const [ix,iy]=at(1.0,.5);box3(c,ix-S*.07,iy-S*.06,S*.14,S*.12,0,S*.09,'#e5484d','#c33a3f',0);const tip=P(ix,iy,S*.42);seg(c,P(ix,iy,S*.09),tip,'#c9ced3',Math.max(1,S*.025));for(let q=0;q<6;q++){const f=((t*1.5+q/6)%1),[sx,sy]=at(1.0-f*.35,.5-f*.3);c.globalAlpha=.5*(1-f);sdot(c,P(sx,sy,S*(.42-f*.2)),Math.max(1,S*.04),'#ffb347');c.globalAlpha=1}}}}};
  A.forEach((a,k)=>{if(Math.sin(a)<0)gate(a,k)});
  cyl(c,cx,cy,S*.46,S*.2,'#8fc3e8',0,0);cyl(c,cx,cy,S*.46,S*.04,'#e9eef2',0,S*.2);cyl(c,cx,cy,S*.36,S*.06,'#f2f4f6',0,S*.24);cyl(c,cx,cy,S*.1,S*.08,'#3d8bfd',0,S*.3);
  const [kx,ky,kw,kh]=pRect(C,u,v,.26,.4,.48,.62);box3(c,kx,ky,kw,kh,S*.08,S*.22,'#e9eef2','#9cc8e8',0);
  A.forEach((a,k)=>{if(Math.sin(a)>=0)gate(a,k)});return}
 if(r==='hotel'){const [x,y,w,h]=pRect(C,u,v,.14,.14,.72,.72),th=S*1.7;box3(c,x,y,w,h,0,th,'#ece6da','#6fa8d6',1);owins(c,x,y,w,h,0,th,1,NIGHT?'#ffe9a8':'#dff0fb');
  box3(c,x-S*.03,y-S*.03,w+S*.06,h+S*.06,th,S*.06,'#c9ced3','#9aa3ab',0);box3(c,x+w*.25,y+h*.25,w*.5,h*.5,th+S*.06,S*.14,'#e5484d','#c33a3f',0);
  const [ex,ey,ew,eh]=pRect(C,u,v,.3,.86,.4,.1);box3(c,ex,ey,ew,eh,S*.14,S*.02,'#e5484d','#c33a3f',0);return}
 if(r==='lstay'){/* long-stay car park: rows of parked cars and a shuttle bus that calls at its shelter and runs to the terminals */
  for(let k=0;k<8;k++)if(hh(C.k+u*3+k,48)<.8){const [a,b,ww,dd]=pRect(C,u,v,.08+(k%4)*.22,.06+((k/4)|0)*.3,.14,.22);box3(c,a,b,ww,dd,0,S*.06,CARC[(k+u)%CARC.length],'#555',0)}
  const [sx,sy,sw,sh]=pRect(C,u,v,.55,.9,.32,.06);box3(c,sx,sy,sw,sh,0,S*.15,'#cfe9f7','#9cc8e8',0);box3(c,sx-S*.01,sy-S*.02,sw+S*.02,sh+S*.04,S*.15,S*.02,'#3d8bfd','#2f6fd0',0);
  const ph=((t*.05+C.k*.3)%1+1)%1;let bu=null;if(ph<.3)bu=1.05-(ph/.3)*.75;else if(ph<.6)bu=.3;else if(ph<.85)bu=.3-((ph-.6)/.25)*1.4;
  if(bu!=null&&bu>=-.02&&bu<=.6){const [bx,by,bw,bh]=pRect(C,u,v,bu,.68,.4,.14);box3(c,bx,by,bw,bh,S*.02,S*.14,'#ffffff','#3fb85c',0);const [wx,wy,ww,wh]=pRect(C,u,v,bu+.02,.67,.36,.16);box3(c,wx,wy,ww,wh,S*.09,S*.03,'#2f3a45','#9cc8e8',0)}
  const [px2,py2]=pRect(C,u,v,.92,.62,0,0);seg(c,P(px2,py2,0),P(px2,py2,S*.36),'#5d636a',Math.max(1,S*.025));const q=P(px2,py2,S*.36);
  scr(c,()=>{const r=Math.max(3,S*.1);c.fillStyle='#2f6fd0';c.fillRect(q[0]-r,q[1]-r*2,r*2,r*2);if(r>=5){c.fillStyle='#fff';c.font='bold '+Math.round(r*1.6)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('P',q[0],q[1]-r)}if(S>=60){c.font='700 '+Math.round(S*.07)+'px sans-serif';c.fillStyle='#2f6fd0';c.fillText('LONG STAY',q[0],q[1]-r*2-S*.05)}});return}
 if(r==='rental'){for(let k=0;k<8;k++)if(hh(C.k+u*5+k,50)<.85){const [a,b,ww,dd]=pRect(C,u,v,.08+(k%4)*.22,.45+((k/4)|0)*.27,.14,.2);box3(c,a,b,ww,dd,0,S*.06,['#ffffff','#f5c518','#d9dde2'][k%3],'#777',0)}
  const [x,y,w,h]=pRect(C,u,v,.1,.08,.42,.3),th=S*.18;box3(c,x,y,w,h,0,th,'#ffffff','#e8eef2',1);box3(c,x,y,w,h,th,S*.05,'#f5c518','#d9a800',0);
  for(const fu of [.62,.78]){const [fx,fy]=pRect(C,u,v,fu,.16,0,0);seg(c,P(fx,fy,0),P(fx,fy,S*.3),'#9aa3ab',Math.max(1,S*.015));box3(c,fx,fy,S*.08,S*.01,S*.24,S*.06,fu<.7?'#f5c518':'#3fb85c','#888',0)}return}
 if(r==='tplaza'){/* airport rail station: an open cut between the two terminals with platforms, a train that comes out from under one terminal and runs on under the other, and an arched glass roof */
  const y0=apLay(C),a=y0.mono.m0,b=a+2,ph=((t*.03)%1+1)%1,ez=q=>q*q*(3-2*q),tl=1.6;let p0;if(ph<.25)p0=a-tl+ez(ph/.25)*(tl+.2);else if(ph<.6)p0=a+.2;else if(ph<.85)p0=a+.2+ez((ph-.6)/.25)*(b-a-.2+.05);else p0=-99;
  for(let q=0;q<4;q++){const s0=p0+q*.4,s1=s0+.37,c0=Math.max(s0,u),c1=Math.min(s1,u+1);if(c1<=c0||c0<a||c1>b)continue;const [x,yy,w,h]=pRect(C,u,v,c0-u,.4,c1-c0,.2);box3(c,x,yy,w,h,0,S*.12,'#f2f2f2',q===0||q===3?'#e5484d':'#3d8bfd',0)}
  for(const fv of [.3,.62]){const [x,yy,w,h]=pRect(C,u,v,0,fv,1.01,.08);box3(c,x,yy,w,h,0,S*.04,'#d9dde2','#aab3bd',0)}
  for(let q=0;q<3;q++){const [ax,ay]=pRect(C,u,v,.15+q*.35,.28,0,0),[bx,by]=pRect(C,u,v,.15+q*.35,.72,0,0);seg(c,P(ax,ay,0),P(ax,ay,S*.3),'#9aa3ab',Math.max(1,S*.02));seg(c,P(bx,by,0),P(bx,by,S*.3),'#9aa3ab',Math.max(1,S*.02))}
  const [rx,ry,rw,rh]=pRect(C,u,v,-.01,.26,1.02,.5);c.globalAlpha=.55;box3(c,rx,ry,rw,rh,S*.3,S*.04,'#cfe9f7','#a9d4ee',0);c.globalAlpha=1;for(let q=0;q<2;q++)zPpl(c,...pRect(C,u,v,.3+q*.4,.34+q*.3,0,0),S*.8,CROWD[(u+q)%CROWD.length]);return}
 /* cargo area: a long cargo shed with lorries at its loading docks, container dollies and tractors, freighters with their nose doors open, and a forklift */
 if(r==='cshed'){const [x,y,w,h]=pRect(C,u,v,0,.12,1.01,.48);box3(c,x,y,w,h,0,S*.38,'#d9dde2','#aab3bd',1);const [x2,y2,w2,h2]=pRect(C,u,v,0,.12,1.01,.48);box3(c,x2,y2,w2,h2,S*.38,S*.04,'#f28c28','#c96f1c',0);
  if(hh(C.k+u,41)<.75){const col=['#3d8bfd','#e5484d','#3fb85c','#f2f2f2'][(u+C.k)%4],[tx,ty,tw,th2]=pRect(C,u,v,.25,.62,.5,.26);box3(c,tx,ty,tw,th2,S*.03,S*.16,col,shade(col,-.2),0);const [kx,ky,kw,kh]=pRect(C,u,v,.3,.88,.4,.1);box3(c,kx,ky,kw,kh,0,S*.14,'#2b2f36','#1d2026',0)}return}
 if(r==='cdolly'){for(let q=0;q<3;q++){if(hh(C.k+u*5+q,42)<.35)continue;const [x,y]=pRect(C,u,v,.08+q*.3,.6,0,0);box3(c,x,y,S*.22,S*.2,S*.03,S*.16,['#c9ced3','#b8bec5','#d9dde2'][q],'#8a939c',0)}
  const f=((t*.07+u*.31)%1+1)%1;for(let q=0;q<4;q++){const fu=f*1.3-.15-q*.17;if(fu<0||fu>1)continue;const [x,y]=pRect(C,u,v,fu,.22,0,0);if(!q)box3(c,x-S*.05,y-S*.04,S*.1,S*.08,0,S*.07,'#f5c518','#c9a00f',0);else box3(c,x-S*.05,y-S*.05,S*.1,S*.1,S*.02,S*.09,'#c9ced3','#8a939c',0)}return}
 if(r==='capron'){if(hh(C.k+u*3+v,43)<.5){const f=(Math.sin(t*.5+u)+1)/2,[x,y]=pRect(C,u,v,.2+f*.6,.5,0,0);box3(c,x-S*.06,y-S*.05,S*.12,S*.1,0,S*.08,'#f28c28','#c96f1c',0);seg(c,P(x,y,S*.08),P(x,y,S*.22),'#2b2f36',Math.max(1,S*.02));box3(c,x-S*.05,y-S*.05,S*.1,S*.1,S*.08,S*.08,'#c9ced3','#8a939c',0)}
  return}
 if(r==='freight'){const [x,y]=pRect(C,u,v,1,.55,0,0),[dx,dy]=C.horiz?[0,1]:[1,0],len=S*1.15,col=['#f28c28','#6b4f37','#ffffff','#3d5a80'][(hh(C.k+u,44)*4)|0];plane(c,x,y,len,dx,dy,0,col,0);
  const nx=x+dx*len*.52,ny=y+dy*len*.52;box3(c,nx-S*.06,ny-S*.06,S*.12,S*.12,S*.2,S*.12,col,shade(col,-.2),0);const [kx,ky]=pRect(C,u,v,1,1.05,0,0);box3(c,kx-S*.1,ky-S*.08,S*.2,S*.16,0,S*.1,'#f5c518','#c9a00f',0);box3(c,kx-S*.08,ky-S*.06,S*.16,S*.12,S*.1,S*.04,'#c9ced3','#8a939c',0);return}
 /* maintenance hangar: open to the taxiway, a plane inside with a work platform round its tail, and engineers */
 if(r==='mhang0')return;
 if(r==='mhang'){const n=apRole(C,u-1,v)==='mhang0'?2:1,R=(fu,fv,wu,wv)=>pRect(C,u-n+1,v,fu*n/2,fv,wu*n/2,wv),H=S*(n===2?.62:.45);let [x,y,w,h]=R(.04,.06,1.92,.04);box3(c,x,y,w,h,0,H,'#c4ccd3','#aab3bd',0);
  [x,y,w,h]=R(.04,.06,.05,.84);box3(c,x,y,w,h,0,H,'#c4ccd3','#aab3bd',0);const [px2,py2]=R(1,.5,0,0),[dx,dy]=C.horiz?[0,1]:[1,0];plane(c,px2,py2,S*(n===2?1.05:.62),dx,dy,0,'#ffffff',0);
  const [tx,ty,tw,th2]=R(.8,.1,.4,.22);box3(c,tx,ty,tw,th2,0,S*.3,'#f28c28','#c96f1c',0);for(let q=0;q<2;q++)zPpl(c,...R(.5+q*.9,.75,0,0),S*.8,'#f28c28');
  [x,y,w,h]=R(1.91,.06,.05,.84);box3(c,x,y,w,h,0,H,'#c4ccd3','#aab3bd',0);[x,y,w,h]=R(.02,.04,1.96,.5);box3(c,x,y,w,h,H,S*.05,'#9aa3ab','#7d868f',0);
  for(let q=0;q<5;q++){const [a1,b1]=R(.04+q*.47,.54,0,0),[a2,b2]=R(.04+q*.47,.9,0,0);seg(c,P(a1,b1,H),P(a2,b2,H),'#8a939c',Math.max(1,S*.02))}
  {const [a1,b1]=R(.04,.9,0,0),[a2,b2]=R(1.96,.9,0,0);seg(c,P(a1,b1,H),P(a2,b2,H),'#8a939c',Math.max(1,S*.03))}return}
 if(r==='monost'){const ZM=S*.72,[x,y,w,h]=pRect(C,u,v,0,.62,1,.36);for(const fu of [.08,.92]){const [qx,qy]=pRect(C,u,v,fu,.92,0,0);seg(c,P(qx,qy,0),P(qx,qy,ZM),'#9aa3ab',Math.max(1,S*.035))}
  box3(c,x,y,w,h,ZM-S*.06,S*.06,'#d9dde2','#9aa3ab',0);const [lx,ly,lw,lh]=pRect(C,u,v,.42,.36,.16,.22);box3(c,lx,ly,lw,lh,0,ZM+S*.3,'#e9eef2','#8fc3e8',0);
  const [rx,ry,rw,rh]=pRect(C,u,v,-.02,.6,1.04,.4);box3(c,rx,ry,rw,rh,ZM+S*.32,S*.04,'#3d8bfd','#2f6fd0',0)}}
/* the monorail: a beam on T-shaped pillars over the kerb road, and a three-car train shuttling between the stations */
function apMono(c,C,u,y,S,t){const ZM=S*.72,a=y.mono.a,b=y.mono.m0+1,v=y.tr,[px0,py0]=pRect(C,u,v,.5,.86,0,0);
 seg(c,P(px0,py0,0),P(px0,py0,ZM-S*.08),'#b9c0c7',Math.max(1.5,S*.06));const [bx,by,bw,bh]=pRect(C,u,v,u===a?.3:0,.82,u===b?.7:1,.08);box3(c,bx,by,bw,bh,ZM-S*.08,S*.08,'#e3e7eb','#aab3bd',0);
 const len=1.5,span=b+1-a-len;if(span<=0)return;const q=(t*.05)%2,f0=q<1?q:2-q,f=clamp((f0-.12)/.76,0,1),pos=a+span*(f*f*(3-2*f));
 for(let k=0;k<3;k++){const c0=pos+k*.5,cu=Math.floor(c0+.25);if(cu!==u)continue;const [x,yy,w,h]=pRect(C,u,v,c0-u+.03,.8,.44,.12);box3(c,x,yy,w,h,ZM,S*.16,'#ffffff','#e5484d',0);
  const [wx,wy,ww,wh]=pRect(C,u,v,c0-u+.06,.79,.38,.14);box3(c,wx,wy,ww,wh,ZM+S*.08,S*.05,'#2f3a45','#9cc8e8',0)}}
// Open concrete parking decks with twin round ramp towers on the street facade.
function apCarPark(c,C,u,v,S,n){
 const R=(a,b,w=0,d=0)=>pRect(C,u,v,AP_PARK_WIDTH*a,AP_PARK_DEPTH*b,AP_PARK_WIDTH*w,AP_PARK_DEPTH*d),hz=S*.125,slab=S*.045;
 const [x,y,w,d]=R(.04,.05,.92,.5),[px,py,pw,pd]=R(0,0,1,1);
 Rc(c,px,py,pw,pd,'#777e84');
 const ramps=[R(.265,.62),R(.735,.62)];
 for(let l=0;l<=n;l++){
  const z=l*hz;
  box3(c,x,y,w,d,z,slab,'#dddcd6','#b2b3b0',0);
  if(l<n){
   const [a,b,ww,dd]=R(.07,.08,.86,.43);
   box3(c,a,b,ww,dd,z+slab,hz-slab,'#42474c','#292f36',0);
   for(const f of [.07,.5,.93]){
    const [sx,sy]=R(f,.53);seg(c,P(sx,sy,z+slab),P(sx,sy,z+hz),'#acaaa4',Math.max(1,S*.022))
   }
  }
  for(const [cx,cy] of ramps){
   cyl(c,cx,cy,S*.222,slab,'#dedbd4',0,z);
   if(l<n)cyl(c,cx,cy,S*.196,hz-slab,'#343940',0,z+slab);
   else cyl(c,cx,cy,S*.16,S*.009,'#777d82',0,z+slab)
  }
 }
 for(let k=0;k<11;k++)if(hh(C.k+u*5+v+k,30)<.72){
  const [a,b,ww,dd]=R(.075+k*.08,.12,.052,.2);
  box3(c,a,b,ww,dd,n*hz+slab,S*.055,CARC[(u+k)%CARC.length],'#555',0)
 }
 const [a,b,ww,dd]=R(.03,.84,.94,.1);
 box3(c,a,b,ww,dd,S*.12,S*.04,'#cccac2','#9a9c99',0);
 for(const f of [.09,.54,.91]){const [tx,ty]=R(f,.92);treeAt(c,tx,ty,S*.095)}
 const [sx,sy]=R(.12,.12,0,0),top=n*hz+S*.06;seg(c,P(sx,sy,n*hz),P(sx,sy,top+S*.12),'#5d636a',Math.max(1,S*.025));const p=P(sx,sy,top+S*.12);
 scr(c,()=>{const r=Math.max(3,S*.1);c.fillStyle='#2f6fd0';c.fillRect(p[0]-r,p[1]-r*2,r*2,r*2);if(r>=5){c.fillStyle='#fff';c.font='bold '+Math.round(r*1.6)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('P',p[0],p[1]-r)}})}
function apLife4(c,C,u,v,r,y,S,t,last){const m=((st.month%12)+12)%12,winter=m===11||m<=1,wd=(du,dv)=>C.horiz?[du,dv]:[dv,du];
 if(r==='grass'&&v===2&&u===3){/* airport fire station beside the runway: two bays, fire engines, and now and then a drill with lights flashing */const R=(a,b,w,d)=>pRect(C,u,v,a,b,w,d);let [x,yy,w,h]=R(.12,.4,.76,.48);box3(c,x,yy,w,h,0,S*.28,'#f2f2f2','#d9dde2',1);box3(c,x,yy,w,h,S*.28,S*.04,'#e5484d','#c33a3f',0);
  for(let q=0;q<2;q++){[x,yy,w,h]=R(.18+q*.36,.38,.28,.03);box3(c,x,yy,w,h,0,S*.2,'#3a3f45','#2b2f36',0)}
  const drill=((t*.02+C.k)%1)<.25;for(let q=0;q<2;q++){const out=drill&&q===0?.12:0;[x,yy,w,h]=R(.2+q*.36,.08-out,.24,.24);box3(c,x,yy,w,h,S*.02,S*.12,'#e5484d','#c33a3f',0);if(drill&&q===0){const on=(t*6|0)%2;box3(c,x+w*.2,yy+h*.3,w*.6,h*.3,S*.14,S*.03,on?'#3d8bfd':'#e5484d','#999',0)}}
  if(S>=60){const [lx,ly]=R(.5,.4,0,0),q=P(lx,ly,S*.22);scr(c,()=>{c.fillStyle='#e5484d';c.font='700 '+Math.round(S*.07)+'px sans-serif';c.textAlign='center';c.fillText('FIRE',q[0],q[1])})}}
 if(r==='grass'&&v===2&&u===C.L-3){/* windsock: an orange and white cone that swings with the wind */const [sx,sy]=pRect(C,u,v,.5,.5,0,0),H=S*.5;seg(c,P(sx,sy,0),P(sx,sy,H),'#d9dde2',Math.max(1,S*.025));
  const w=.8+.5*Math.sin(t*.15)+.1*Math.sin(t*1.7),fl=.85+.15*Math.sin(t*2.3),dx=Math.cos(w)*S*.07*fl,dy=Math.sin(w)*S*.07*fl;for(let q=0;q<4;q++)seg(c,P(sx+dx*q,sy+dy*q,H-q*S*.01),P(sx+dx*(q+1),sy+dy*(q+1),H-(q+1)*S*.01),q%2?'#ffffff':'#f28c28',Math.max(1,S*(.07-q*.012)))}
 if(r==='run'&&v===0&&u===0){/* approach lights: bars of lights on posts leading in to the runway end */for(let q=0;q<4;q++){const fu=-.12-q*.22;for(let k=0;k<5;k++){const [lx,ly]=pRect(C,u,v,fu,.3+k*.1,0,0);if(k===2)seg(c,P(lx,ly,0),P(lx,ly,S*.08),'#8a939c',Math.max(1,S*.02));const on=NIGHT&&((t*8)|0)%4===3-q;sdot(c,P(lx,ly,S*.08),Math.max(1,S*(on?.05:.022)),NIGHT?(on?'#ffffff':'#ffd27a'):'#c9ced3')}
  const [ax,ay]=pRect(C,u,v,fu,.3,0,0),[bx,by]=pRect(C,u,v,fu,.7,0,0);seg(c,P(ax,ay,S*.08),P(bx,by,S*.08),'#8a939c',Math.max(1,S*.015))}}
 if(r==='run'&&v===0&&u===C.L-1){/* blast fence behind the runway end: slanted slats that turn jet blast upwards */for(let q=0;q<9;q++){const [ax,ay]=pRect(C,u,v,1.06,.12+q*.095,0,0),[bx,by]=pRect(C,u,v,1.16,.12+q*.095,0,0);seg(c,P(ax,ay,0),P(bx,by,S*.22),'#b9c0c7',Math.max(1,S*.05))}
  const [ax,ay]=pRect(C,u,v,1.16,.1,0,0),[bx,by]=pRect(C,u,v,1.16,.9,0,0);seg(c,P(ax,ay,S*.22),P(bx,by,S*.22),'#8a939c',Math.max(1,S*.02))}
 if(r==='term'&&v===y.tr){/* check-in signs in each airline's colour, and a departures board, on the front of the terminals */const T2=u>y.mono.m0+1,th=S*(.4+4*.12)*(T2?1.12:1),A=apAir(C);
  if(u===y.t0||u===y.mono.m0+2){const [ax,ay]=pRect(C,u,v,.12,.6,0,0),[bx,by]=pRect(C,u,v,.88,.6,0,0),z0=th*.52,hb=S*.22;setM(c,SCR);poly(c,[P(ax,ay,z0),P(bx,by,z0),P(bx,by,z0+hb),P(ax,ay,z0+hb)],'#1d2026');
   for(let k=0;k<5;k++){const z=z0+hb*(.15+k*.17);for(let q=0;q<4;q++){const f0=.15+q*.18,on=hh(k*5+q+((t*.5)|0)*3,51)<.85;if(!on)continue;const [p1x,p1y]=pRect(C,u,v,f0,.6,0,0),[p2x,p2y]=pRect(C,u,v,f0+.13,.6,0,0);seg(c,P(p1x,p1y,z),P(p2x,p2y,z),q===3?(hh(k+((t*.2)|0),52)<.2?'#e5484d':'#7fff8a'):'#ffd27a',Math.max(.8,S*.018))}}
   if(S>=60){const p=P((ax+bx)/2,(ay+by)/2,z0+hb+S*.05);scr(c,()=>{c.fillStyle='#1d2026';c.font='700 '+Math.round(S*.06)+'px sans-serif';c.textAlign='center';c.fillText('DEPARTURES',p[0],p[1])})}}
  else{const al=A[(T2?2:0)+(u%2)],[ax,ay]=pRect(C,u,v,.2,.6,0,0),[bx,by]=pRect(C,u,v,.8,.6,0,0),z0=th*.62,hb=S*.08;setM(c,SCR);poly(c,[P(ax,ay,z0),P(bx,by,z0),P(bx,by,z0+hb),P(ax,ay,z0+hb)],al[1]);
   if(S>=60){const p=P((ax+bx)/2,(ay+by)/2,z0+hb*.25);scr(c,()=>{c.fillStyle='#ffffff';c.font='700 '+Math.round(S*.055)+'px sans-serif';c.textAlign='center';c.fillText(al[0],p[0],p[1])})}}}
 if(NIGHT&&r==='run'){for(const fv of [.14,.84]){const [lx,ly]=pRect(C,u,v,.5,fv,0,0);sdot(c,P(lx,ly,S*.02),Math.max(1,S*.03),'#fff3a0')}
  if(u===0||u===C.L-1)for(let q=0;q<4;q++){const on=((t*8)|0)%4===q,[lx,ly]=pRect(C,u,v,u===0?.8-q*.2:.2+q*.2,.49,0,0);sdot(c,P(lx,ly,S*.03),Math.max(1,S*(on?.06:.025)),on?'#ffffff':'#ffd27a')}}
 if(r==='term'&&v===y.top&&(u===y.t0||u===y.t0+1)){/* viewing terrace on the roof of terminal 1 */const th=S*(.4+4*.12),[ax,ay]=pRect(C,u,v,0,.14,0,0),[bx,by]=pRect(C,u,v,1,.14,0,0);seg(c,P(ax,ay,th+S*.07),P(bx,by,th+S*.07),'#e9eef2',Math.max(1,S*.02));
  for(let q=0;q<3;q++){const [qx,qy]=pRect(C,u,v,.2+q*.3,.2+(q%2)*.1,0,0);const p=P(qx,qy,th);scr(c,()=>{c.fillStyle=CROWD[(u+q)%CROWD.length];c.fillRect(p[0]-S*.02,p[1]-S*.07,S*.04,S*.06);c.fillStyle='#f1c27d';c.beginPath();c.arc(p[0],p[1]-S*.09,S*.022,0,7);c.fill()})}
  if(u===y.t0){const [kx,ky]=pRect(C,u,v,.7,.55,0,0);box3(c,kx-S*.08,ky-S*.08,S*.16,S*.16,th,S*.12,'#ffffff','#e8eef2',0);box3(c,kx-S*.1,ky-S*.1,S*.2,S*.2,th+S*.12,S*.03,'#e5484d','#c33a3f',0)}}
 if(r==='term'&&v===y.tr){/* buses and a taxi rank at the kerb */if((u-y.t0)%3===0){const [bx,by,bw,bh]=pRect(C,u,v,.08,.72,.66,.1);box3(c,bx,by,bw,bh,S*.02,S*.12,'#ffffff','#3fb85c',0);const [wx,wy,ww,wh]=pRect(C,u,v,.1,.71,.62,.12);box3(c,wx,wy,ww,wh,S*.08,S*.03,'#2f3a45','#9cc8e8',0)}
  else for(let q=0;q<2;q++){const [tx,ty,tw,th2]=pRect(C,u,v,.12+q*.42,.73,.24,.08);box3(c,tx,ty,tw,th2,S*.02,S*.06,'#f5c518','#d9a800',0);const [sx,sy]=pRect(C,u,v,.22+q*.42,.77,0,0);box3(c,sx-S*.02,sy-S*.015,S*.04,S*.03,S*.08,S*.02,'#ffffff','#ddd',0)}}
 if(!C.pad&&r==='taxi'&&v===1&&(u===3||u===5)&&hh(C.k+u,45)<.7){/* planes waiting their turn to take off */const [px2,py2]=pRect(C,u,v,.5,.5,0,0),[dx,dy]=wd(-1,0);plane(c,px2,py2,S*.78,dx,dy,0,['#e5484d','#3d8bfd','#3fb85c','#7a5cd6'][(u+C.k)%4],0)}
 if(winter&&!C.pad&&r==='taxi'&&v===1){const f=((t*.04)%1+1)%1,pu=f*C.L;if(Math.floor(pu)===u){const [x,yy]=pRect(C,u,v,pu-u,.5,0,0);box3(c,x-S*.08,yy-S*.07,S*.16,S*.14,0,S*.12,'#f28c28','#c96f1c',0);const [bx,by]=pRect(C,u,v,pu-u+.14,.5,0,0);box3(c,bx-S*.02,by-S*.12,S*.04,S*.24,0,S*.06,'#f5c518','#c9a00f',0);for(let q=0;q<4;q++){const [sx,sy]=pRect(C,u,v,pu-u+.18,.25+q*.17,0,0);sdot(c,P(sx,sy,S*(.08+.06*Math.abs(Math.sin(t*6+q)))),Math.max(1,S*.03),'#ffffff')}}}
 if(last){/* arrivals lined up in the sky beyond the runway end, landing lights on */for(let q=0;q<3;q++){const k=((t*.04+q/3)%1+1)%1,du=-1.5-(1-k)*5-q*.4,[ax,ay]=pRect(C,du,0,0,.5,0,0),z=S*(.4+(1-k)*3.2),[dx,dy]=wd(1,0);plane(c,ax,ay,S*.55,dx,dy,z,'#ffffff',0);if(NIGHT||(t*2|0)%2){const p=P(ax+dx*S*.3,ay+dy*S*.3,z);scr(c,()=>{c.fillStyle='rgba(255,255,230,.9)';c.beginPath();c.arc(p[0],p[1],Math.max(1.2,S*.05),0,7);c.fill()})}}}}
// Both orientations share markings in local strip coordinates.
function apRunway(c,C,u,v,S,t,paired,first){const [x,y,w,h]=pRect(C,u,v,0,.12,1.02,.76);Rc(c,x,y,w,h,'#4d535a');for(const fv of [.15,.83]){const [ea,eb,ew,eh]=pRect(C,u,v,0,fv,1.02,.015);Rc(c,ea,eb,ew,eh,'#e8e8e8')}const [a,b,ww,hh2]=pRect(C,u,v,.15,.48,.4,.04);Rc(c,a,b,ww,hh2,'#ffffff');
    if(u===1||u===C.L-2)for(const fv of [.28,.62]){const [a4,b4,w4,h4]=pRect(C,u,v,.2,fv,.6,.1);Rc(c,a4,b4,w4,h4,'#ffffff')}
    if(u===2||u===C.L-3)for(const fv of [.3,.36,.58,.64]){const [a4,b4,w4,h4]=pRect(C,u,v,.3,fv,.35,.03);Rc(c,a4,b4,w4,h4,'#ffffff')}
    if(u===0||u===C.L-1)for(let k=0;k<5;k++){const [a2,b2,w2,h2]=pRect(C,u,v,u===0?.08:.72,.18+k*.13,.2,.06);Rc(c,a2,b2,w2,h2,'#ffffff')}
    /* runway numbers at each end, written to be read by a pilot coming in to land; on two runways, left and right */
    if((u===0||u===C.L-1)&&S>=12){const a=u===0,hz=C.horiz,num=hz?(a?'09':'27'):(a?'18':'36'),suf=paired?((v>first)===a?'R':'L'):'',[nx,ny]=pRect(C,u,v,a?.6:.4,.5,0,0);
     setM(c,GM);c.save();c.translate(nx,ny);c.rotate(hz?(a?Math.PI/2:-Math.PI/2):(a?Math.PI:0));c.fillStyle='#ffffff';c.font='700 '+(S*.24)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(num+suf,0,0);c.restore()}
    if(((t*2|0)+u)%3===0)for(const fv of [.14,.84]){const [a3,b3]=pRect(C,u,v,.5,fv,0,0);Rc(c,a3-S*.02,b3-S*.02,S*.04,S*.04,'#fff3a0')}}
// A paved patrol road follows the fenced perimeter. Join adjacent edge tiles at corners.
function apServiceRoad(c,C,u,v){
 const [x,y]=pXY(C,u,v);
 Rc(c,x+.09*S,y+.09*S,.82*S,.82*S,'#989e9f');
 for(const [du,dv] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const a=u+du,b=v+dv;
  if(a<0||a>=C.L||b<0||b>=C.W||a!==0&&a!==C.L-1&&b!==0&&b!==C.W-1)continue;
  const [tx,ty]=pXY(C,a,b);
  if(PCI[T(Math.round(tx/S),Math.round(ty/S))]!==C.k)continue;
  const [rx,ry,rw,rh]=pRect(C,u,v,du<0?0:du?.5:.09,dv<0?0:dv?.5:.09,du?.51:.82,dv?.51:.82);
  Rc(c,rx,ry,rw,rh,'#989e9f');
  const [lx,ly,lw,lh]=pRect(C,u,v,.5+du*.31-(du?.11:.014),.5+dv*.31-(dv?.11:.014),du?.22:.028,dv?.22:.028);
  Rc(c,lx,ly,lw,lh,'#f3efdf')
 }
}
