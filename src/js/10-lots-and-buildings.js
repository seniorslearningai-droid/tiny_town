// one big building on a combined lot, drawn from the lot's top-left corner
const TL={'1x2':[[.12,.5,.76,.42,1]],'2x1':[[.06,.3,.4,.6,1],[.54,.4,.4,.5,.75]],'2x2':[[.08,.5,.5,.42,1.25],[.64,.62,.3,.3,.8]],
 '2x3':[[.08,.2,.5,.26,1],[.5,.68,.42,.26,1.35]],'3x2':[[.05,.45,.3,.45,1],[.38,.5,.3,.42,1.45],[.72,.55,.24,.35,.8]],
 '3x3':[[.06,.25,.3,.24,.9],[.38,.62,.3,.3,1.6],[.72,.4,.24,.26,1.1]],'4x4':[[.06,.2,.26,.22,1],[.68,.2,.26,.2,1.1],[.06,.7,.24,.22,1.2],[.38,.6,.28,.32,2.1],[.72,.72,.22,.2,.9]]};
// big high-density lots: a few towers set in open space with lawns, trees, a plaza, fountain, sculpture and people
const TL2={'2x3':[[[.1,.06,.5,.28,1.2],[.5,.64,.4,.28,1.5]],[[.25,.36,.5,.3,1.7]]],
 '3x2':[[[.06,.1,.28,.42,1],[.6,.48,.32,.42,1.5]],[[.36,.3,.3,.45,1.8],[.06,.62,.2,.3,.7]]],
 '3x3':[[[.08,.08,.28,.28,1.1],[.6,.56,.3,.3,1.7]],[[.36,.36,.3,.3,2]],[[.08,.56,.26,.34,1.2],[.56,.08,.34,.26,1.4],[.64,.64,.24,.24,.9]]],
 '4x4':[[[.08,.08,.24,.24,1.2],[.66,.1,.24,.22,1],[.38,.56,.26,.3,2.3]],[[.08,.6,.22,.3,1.3],[.6,.6,.3,.3,1.8],[.4,.1,.22,.22,1.4]],[[.38,.38,.24,.24,2.6]]]};
/* keeps towers from getting absurdly tall: anything above 2 squares high grows only half as fast, so the tallest are about 40% lower */
function tallK(h,S){const k=S*2;return Math.min(h<=k?h:k+(h-k)*.5,CAPH)}
let CAPH=Infinity;const HCAP=area=>1.3+(Math.sqrt(area)-1)*1.6,capLot=(area,S)=>{CAPH=S*HCAP(area)}; /* the taller the building, the bigger the lot it needs */
// Outdoor finishes shared by ground lots and elevated terraces. Work in the
// plane of the surface so the joints, planting and shadows rotate together.
function outdoorPlane(c,x,y,w,d,z,paint){
 const prev=CURM;
 c.save();
 try{
  setM(c,z?roofM(z):GM);c.translate(x,y);
  c.beginPath();c.rect(0,0,w,d);c.clip();paint()
 }finally{c.restore();CURM=prev}
}
function lotSurface(c,x,y,w,d,col){
 Rc(c,x,y,w,d,col);
 if(S<DETAIL_ZOOM||FLATV||Math.min(w,d)<9)return;
 const lawn=LAWNC.includes(col)||['#62c44a','#63c24c','#7fcf5f','#8fd16a','#cfe3b8','#7fc65a','#6fcf55','#cfd8cc'].includes(col);
 surfaceFinish(c,x,y,w,d,0,lawn?'grass':'stone')
}
function surfaceFinish(c,x,y,w,d,z,kind){
 const seed=Math.round(x/S*100)+Math.round(y/S*100)*97;
 outdoorPlane(c,x,y,w,d,z,()=>{
  if(kind==='grass'){
   const stripes=Math.max(3,Math.round(w/(S*.25)));
   c.fillStyle='rgba(32,111,48,.095)';
   for(let j=0;j<stripes;j+=2)c.fillRect(j*w/stripes,0,w/stripes,d);
   // Small clusters of leaf blades and clover, fixed to this lot.
   const n=Math.min(90,Math.ceil(9*w*d/(S*S)));
   for(let k=0;k<2;k++){
    c.strokeStyle=k?'rgba(245,255,186,.57)':'rgba(29,102,50,.34)';
    c.lineWidth=Math.max(.75,S*.014);c.beginPath();
    for(let j=0;j<n;j++){
     const px=w*hh(seed+j,809),py=d*hh(seed+j,811)-k*.016*S;
     c.moveTo(px-S*.028,py-S*.035);c.lineTo(px,py);c.lineTo(px+S*.027,py-S*.044)
    }
    c.stroke()
   }
   c.strokeStyle='rgba(44,92,40,.2)';c.lineWidth=S*.035;c.strokeRect(0,0,w,d);
   return
  }
  const wood=kind==='wood',nx=Math.max(1,Math.round(w/(S*(wood?.63:.34)))),ny=Math.max(1,Math.round(d/(S*(wood?.105:.31))));
  const dx=w/nx,dy=d/ny;
  c.fillStyle=wood?'rgba(116,54,21,.12)':'rgba(255,255,248,.16)';
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)if(hh(seed+j*61+i,812)<.27)c.fillRect(i*dx,j*dy,dx,dy);
  c.lineWidth=Math.max(.65,S*.011);c.strokeStyle=wood?'rgba(87,47,29,.42)':'rgba(71,71,68,.2)';
  c.beginPath();
  for(let j=1;j<ny;j++){c.moveTo(0,j*dy);c.lineTo(w,j*dy)}
  for(let i=1;i<nx;i++){c.moveTo(i*dx,0);c.lineTo(i*dx,d)}
  c.stroke();
  const rim=Math.min(S*.035,w*.03,d*.03);
  c.lineWidth=rim;c.strokeStyle='rgba(255,252,228,.48)';c.strokeRect(rim,rim,w-2*rim,d-2*rim)
 })
}
function terraceCourt(c,x,y,w,d,z){
 outdoorPlane(c,x,y,w,d,z,()=>{
  c.fillStyle='#377e63';c.fillRect(w*.1,d*.08,w*.8,d*.84);
  c.strokeStyle='#f5f6e9';c.lineWidth=Math.max(.8,S*.016);
  c.strokeRect(w*.1,d*.08,w*.8,d*.84);c.strokeRect(w*.19,d*.08,w*.62,d*.84);
  c.beginPath();
  for(const v of [.24,.76]){c.moveTo(.19*w,v*d);c.lineTo(.81*w,v*d)}
  c.moveTo(.5*w,.24*d);c.lineTo(.5*w,.76*d);c.stroke();
  c.fillStyle='rgba(18,43,50,.35)';c.fillRect(.06*w,.5*d,.88*w,S*.04)
 });
 const mid=y+d*.5;
 for(const u of [.06,.94])seg(c,P(x+w*u,mid,z),P(x+w*u,mid,z+.09*S),'#364852',1.5);
 seg(c,P(x+.06*w,mid,z+.035*S),P(x+.94*w,mid,z+.035*S),'rgba(30,44,56,.65)',S*.052);
 seg(c,P(x+.06*w,mid,z+.075*S),P(x+.94*w,mid,z+.075*S),'#faf6ed',1)
}
function terracePool(c,x,y,w,d,z,t){
 outdoorPlane(c,x,y,w,d,z,()=>{
  const water=c.createLinearGradient(0,0,w,d);water.addColorStop(0,'#1e89be');water.addColorStop(1,'#64e4e2');
  c.fillStyle=water;c.fillRect(0,0,w,d);
  c.strokeStyle='rgba(9,92,136,.64)';c.lineWidth=S*.026;
  c.beginPath();for(const u of [.27,.5,.73]){c.moveTo(w*u,.12*d);c.lineTo(w*u,.88*d)}c.stroke();
  c.strokeStyle='rgba(240,255,255,.77)';c.lineWidth=.95;c.beginPath();
  for(let j=0;j<14;j++){
   const a=(.09+hh(j,817)*.68)*w,b=(.1+hh(j,818)*.8)*d+Math.sin(t+j)*S*.015;
   c.moveTo(a,b);c.lineTo(a+w*.07,b-S*.02);c.lineTo(a+w*.15,b)
  }
  c.stroke();c.strokeStyle='#fffaf1';c.lineWidth=S*.068;c.strokeRect(0,0,w,d)
 })
}
function terracePlanting(c,x,y,w,d,z){
 for(let j=0;j<4;j++){
  const v=y+j*d/4;
  box3(c,x,v,w,d*.21,z,S*.045,'#624937','#bf9162',0);
  for(let k=0;k<6;k++){
   const u=x+w*(k+.45)/6,p=v+d*.11;
   sdot(c,P(u,p,z+S*.065),S*.053,j%2?'#387444':'#588f42');
   sdot(c,P(u-S*.017,p,z+S*.09),S*.029,['#a5d669','#fa7560','#f9d054','#91d18b'][j])
  }
 }
}
function plazaLot(c,a,x,y,W,H,S,t){const theme=zt[a]===2?(hh(a,140)*5)|0:-1;const w=lw[a],h=lh[a],z=zt[a],l=lv[a],key=w+'x'+h,LS=TL2[key]||TL2['3x3'],lay=LS[(hh(a,70)*LS.length)|0],area=w*h;
 const hb=S*(.35+l*.28)*(1+area*.03)*LVH(a)*(1+tech[a]*.22),pave=z===1?'#e7dcc0':'#e4e1da';
 capLot(area,S);const fp=lay.map(([fx,fy,fw,fd,m])=>{const est=tallK(hb*m,S),k=Math.max(.6,Math.min(1,1-(est/S-1.5)*.07)),cx=fx+fw/2,cy=fy+fd/2;return [x+W*(cx-fw*k/2),y+H*(cy-fd*k/2),W*fw*k,H*fd*k,m]});
 // ground: lawn, paths, paved aprons around each tower
 lotSurface(c,x+S*.03,y+S*.03,W-S*.06,H-S*.06,theme===1?'#e4e1da':'#62c44a');
 if(theme===1){c.strokeStyle='rgba(0,0,0,.07)';c.lineWidth=1;setM(c,GM);c.beginPath();for(let gx=x;gx<x+W;gx+=S*.25){c.moveTo(gx,y+S*.03);c.lineTo(gx,y+H-S*.03)}for(let gy=y;gy<y+H;gy+=S*.25){c.moveTo(x+S*.03,gy);c.lineTo(x+W-S*.03,gy)}c.stroke();CURM=null}
 Rc(c,x+S*.03,y+H*.5-S*.08,W-S*.06,S*.16,pave);Rc(c,x+W*.5-S*.08,y+S*.03,S*.16,H-S*.06,pave);
 for(const [bx,by,bw,bd] of fp)lotSurface(c,bx-S*.12,by-S*.12,bw+S*.24,bd+S*.24,pave);
 const free=(px,py,m)=>px>x+m&&py>y+m&&px<x+W-m&&py<y+H-m&&fp.every(([bx,by,bw,bd])=>px<bx-m||px>bx+bw+m||py<by-m||py>by+bd+m);
 const pts=[];for(let gy=y+S*.3;gy<y+H-S*.2;gy+=S*.42)for(let gx=x+S*.3;gx<x+W-S*.2;gx+=S*.42)pts.push([gx+(hh(a+gx,71)-.5)*S*.12,gy+(hh(a+gy,72)-.5)*S*.12]);
 pts.sort((p,q)=>hh(p[0]*3+p[1],73)-hh(q[0]*3+q[1],73));
 const items=[],used=[];const take=(m)=>{for(const p of pts){if(used.includes(p)||!free(p[0],p[1],m))continue;used.push(p);return p}return null};
 const add=(px,py,fn)=>items.push([GM[1]*px+GM[3]*py,fn]);
 const fountain=()=>{const fo=take(S*.38);if(!fo)return;const [fx,fy]=fo;Rc(c,fx-S*.34,fy-S*.34,S*.68,S*.68,pave);Ci(c,fx,fy,S*.28,'#cfc8ba');Ci(c,fx,fy,S*.22,'#64b8ec');
  add(fx,fy,()=>withBB(c,fx,fy,()=>{Rc(c,fx-S*.03,fy-S*.16,S*.06,S*.16,'#cfc8ba');for(let k=0;k<6;k++){const p=(t*.9+k/6)%1,ang=k*1.047;c.globalAlpha=1-p*.7;
   Ci(c,fx+Math.cos(ang)*p*S*.18,fy-S*.16-Math.sin(p*Math.PI)*S*.2+p*S*.08,S*.025,'#bfe6ff')}c.globalAlpha=1}))};
 const sculpt=(big)=>{const sc=take(S*(big?.3:.22));if(!sc)return;const [sx,sy]=sc,kind2=(hh(a,74)*4)|0,k=big?1.8:1;
  add(sx,sy,()=>{box3(c,sx-S*.08*k,sy-S*.08*k,S*.16*k,S*.16*k,0,S*.06,'#d8d2c6','#b8b0a2',0);
   if(kind2===0)withBB(c,sx,sy,()=>{c.strokeStyle='#e5484d';c.lineWidth=Math.max(1.5,S*.05*k);c.beginPath();c.arc(sx,sy-S*.12*k,S*.13*k,Math.PI,0);c.stroke()});
   else if(kind2===1){box3(c,sx-S*.05*k,sy-S*.05*k,S*.1*k,S*.1*k,S*.06,S*.1*k,'#f5c518','#d9a400',0);box3(c,sx-S*.03*k,sy-S*.06*k,S*.07*k,S*.07*k,S*.06+S*.1*k,S*.08*k,'#3d8bfd','#2a6cd0',0)}
   else if(kind2===2)withBB(c,sx,sy,()=>{Ci(c,sx,sy-S*.16*k,S*.09*k,'#e8c35a');Ci(c,sx-S*.03*k,sy-S*.19*k,S*.03*k,'#fff3c4')});
   else withBB(c,sx,sy,()=>{Rc(c,sx-S*.025*k,sy-S*.24*k,S*.05*k,S*.14*k,'#6f7780');Ci(c,sx,sy-S*.27*k,S*.035*k,'#6f7780');Rc(c,sx+S*.02*k,sy-S*.24*k,S*.06*k,S*.02*k,'#6f7780')})})};
 if(theme===-1||theme===0){fountain();sculpt(0)}
 else if(theme===1){sculpt(1);const fo=take(S*.3);if(fo){const [fx,fy]=fo;for(let k=0;k<4;k++){const px=fx+(k%2-.5)*S*.36,py=fy+((k>>1)-.5)*S*.36;add(px,py,()=>box3(c,px-S*.05,py-S*.03,S*.1,S*.06,0,S*.04,'#a0703f','#7d5530',0))}}}
 else if(theme===2){const po=take(S*.42);if(po){const [px,py]=po,pw=S*.8,pd=S*.3;Rc(c,px-pw/2-S*.04,py-pd/2-S*.04,pw+S*.08,pd+S*.08,'#cfc8ba');Rc(c,px-pw/2,py-pd/2,pw,pd,'#4fa8de');
   for(let k=0;k<5;k++){const jx=px-pw*.4+k*pw*.2;add(jx,py,()=>withBB(c,jx,py,()=>{const hj=S*(.08+.05*Math.abs(Math.sin(t*2+k)));c.globalAlpha=.8;Rc(c,jx-S*.01,py-hj,S*.02,hj,'#d8f0ff');c.globalAlpha=1}))}
   setM(c,GM);c.fillStyle='rgba(255,255,255,.35)';for(let k=0;k<3;k++)c.fillRect(px-pw*.4+((t*.1+k*.33)%1)*pw*.7,py-pd*.2+k*pd*.15,pw*.12,S*.012);CURM=null}fountain()}
 else if(theme===3){const am=take(S*.42);if(am){const [ax2,ay2]=am;setM(c,GM);for(let k=0;k<4;k++){c.strokeStyle=k%2?'#cfc8ba':'#bdb6a8';c.lineWidth=S*.06;c.beginPath();c.arc(ax2,ay2-S*.1,S*(.18+k*.07),.15*Math.PI,.85*Math.PI);c.stroke()}CURM=null;
   add(ax2,ay2-S*.2,()=>box3(c,ax2-S*.16,ay2-S*.3,S*.32,S*.14,0,S*.05,'#8a6e5c','#6b5444',0));
   for(let k=0;k<7;k++){const ang=.2*Math.PI+k*.09*Math.PI,rr=S*(.22+(k%3)*.07),px=ax2+Math.cos(ang)*rr,py=ay2-S*.1+Math.sin(ang)*rr;add(px,py,()=>withBB(c,px,py,()=>{Ci(c,px,py-S*.04,S*.022,CONT[(a+k)%8]);Ci(c,px,py-S*.075,S*.016,'#f3c79a')}))}
   const pr=ax2+Math.sin(t*1.5)*S*.08;add(ax2,ay2-S*.25,()=>withBB(c,pr,ay2-S*.25,()=>{Rc(c,pr-S*.015,ay2-S*.25-S*.17,S*.03,S*.06,'#e5484d');Ci(c,pr,ay2-S*.25-S*.19,S*.017,'#f3c79a')}))}}
 else{const mk=take(S*.35);if(mk){const [mx,my]=mk;for(let k=0;k<4;k++){const px=mx+(k%2-.5)*S*.34,py=my+((k>>1)-.5)*S*.3,col=SHOPA[(hh(a,k+150)*SHOPA.length)|0];
   add(px,py,()=>{box3(c,px-S*.08,py-S*.05,S*.16,S*.1,0,S*.07,'#e8dcc0','#b48a52',0);withBB(c,px,py,()=>{c.fillStyle=col;c.beginPath();c.moveTo(px-S*.12,py-S*.13);c.lineTo(px,py-S*.2);c.lineTo(px+S*.12,py-S*.13);c.fill();Rc(c,px-S*.12,py-S*.13,S*.24,S*.02,'#fff')})})}}sculpt(0)}
 // trees, benches and flower planters on the lawns
 const com=zt[a]===2;
 for(let k=0;k<pts.length;k++){const p=take(S*.16);if(!p)break;const r=hh(p[0]+p[1],75),[px,py]=p;
  if(com){if(r<.32)add(px,py,()=>treeAt(c,px,py,S*(.06+hh(px,76)*.03),hh(py,77)<.5?2:hh(py,78)<.5?0:3));
   else if(r<.62)add(px,py,()=>{shrub(c,px,py,S*.05,hh(px,79)<.4?['#ff8fa3','#f5c518','#c38bff'][(hh(py,80)*3)|0]:0);if(hh(px,81)<.5)shrub(c,px+S*.1,py+S*.03,S*.04)});
   else if(r<.72)add(px,py,()=>box3(c,px-S*.1,py-S*.03,S*.2,S*.06,0,S*.05,'#a0703f','#7d5530',0));
   else if(r<.82)add(px,py,()=>withBB(c,px,py,()=>{Rc(c,px-S*.008,py-S*.22,S*.016,S*.22,'#4a5560');Ci(c,px,py-S*.23,S*.025,'#fff3b0')}));
   else add(px,py,()=>{box3(c,px-S*.07,py-S*.07,S*.14,S*.14,0,S*.05,'#c9b79a','#a8977b',0);treeAt(c,px,py,S*.05,2)});continue}
  if(r<.6)add(px,py,()=>treeAt(c,px,py,S*(.1+hh(px,76)*.05)));
  else if(r<.75)add(px,py,()=>box3(c,px-S*.1,py-S*.03,S*.2,S*.06,0,S*.05,'#a0703f','#7d5530',0));
  else if(r<.88)add(px,py,()=>{box3(c,px-S*.08,py-S*.08,S*.16,S*.16,0,S*.06,'#c9b79a','#a8977b',0);withBB(c,px,py,()=>{for(let q=0;q<3;q++)Ci(c,px+(q-1)*S*.05,py-S*.08,S*.035,['#ff8fa3','#f5c518','#c38bff'][q])})})}
 if(com)for(let k=0;k<Math.round(W/S*3);k++){const px=x+S*.2+k*S*.33,py=y+H*.5+S*.12;if(free(px,py,S*.05))add(px,py,()=>shrub(c,px,py,S*.035))}
 // the towers themselves
 const brick=['#c9785a','#d9b48f','#9fb0c2','#e3d6c4','#b9a0c9','#a8c29a','#d6a2a2'][(hh(a,77)*7)|0];
 fp.forEach(([bx,by,bw,bd,m],k)=>add(bx+bw/2,by+bd/2,()=>{capLot(area,S);const th=tallK(hb*m,S)*(.9+hh(a,60+k)*.25);
  if(z===2)otower(c,bx,by,bw,bd,th,a*13+k*5,l,t);
  else apt(c,bx,by,bw,bd,th,a*13+k*5,l,t)}));
 // people strolling along the paths
 for(let k=0;k<Math.min(6,2+area/3);k++){const alongX=k%2===0,u=(t*.04*(k%3===0?-1:1)+hh(a,80+k))%1,uu=u<0?u+1:u,px=alongX?x+S*.1+uu*(W-S*.2):x+W*.5+(k%4<2?-1:1)*S*.04,py=alongX?y+H*.5+(k%4<2?-1:1)*S*.04:y+S*.1+uu*(H-S*.2);
  add(px,py,()=>withBB(c,px,py,()=>{const r=S*.04,bob=Math.abs(Math.sin(t*5+k))*r*.3;Rc(c,px-r*.5,py-r*2.2-bob,r,r*1.5,['#e5484d','#3d8bfd','#3fb85c','#7a5cd6','#e8a91c','#14a3a3'][(a+k)%6]);Ci(c,px,py-r*2.6-bob,r*.45,'#f3c79a')}))}
 items.sort((u,v)=>u[0]-v[0]);for(const [,fn] of items)fn();TINT=null}
/* mega blocks (20-30 squares): a perimeter apartment block, a cul-de-sac village, a mall with office towers, a retail park, a steelworks or a logistics hub */
/* the rare 5x6 and 6x6 lots: grand designs with far more going on than a single big block */
function grandBlock(c,a,x,y,W,H,S,t,z,dn,l){const T0=TINT;TINT=null;const D=DS(),X=f=>x+W*f,Y=f=>y+H*f,pc=(k,A)=>A[(hh(a,k)*A.length)|0],m=Math.min(W,H),lw2=Math.max(.8,S*.015);
 const flat=(fx,fy,fw,fd,z0,col)=>box3(c,X(fx),Y(fy),W*fw,H*fd,z0,S*.006,col,col,0);
 /* a podium sorts by its corner furthest back in this view, so the towers standing on it are drawn after it whichever way the map is turned */
 const back=(fx,fy,fw,fd)=>{let b=null,bd=Infinity;for(const u of [fx,fx+fw])for(const v of [fy,fy+fd]){const d=GM[1]*X(u)+GM[3]*Y(v);if(d<bd){bd=d;b=[X(u),Y(v)]}}return b};
 const tree=(fx,fy,r=.13,tp)=>D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*r,tp));
 const pot=(fx,fy,z0,r=.05)=>D.add(X(fx),Y(fy)+.01,()=>{cyl(c,X(fx),Y(fy),S*r*.7,S*.04,'#a7896b',0,z0);cyl(c,X(fx),Y(fy),S*r,S*.06,'#4f9a3f',1,z0+S*.04)});
 const court=(fx,fy,fw,fd,z0,col)=>{flat(fx,fy,fw,fd,z0,col);if(S>=DETAIL_ZOOM&&!FLATV)return terraceCourt(c,X(fx),Y(fy),W*fw,H*fd,z0+S*.01);const a1=P(X(fx+fw*.08),Y(fy+fd*.5),z0+S*.01),a2=P(X(fx+fw*.92),Y(fy+fd*.5),z0+S*.01);scr(c,()=>{c.strokeStyle='#fff';c.lineWidth=lw2;c.beginPath();c.moveTo(a1[0],a1[1]);c.lineTo(a2[0],a2[1]);c.stroke()})};
 const tower=(fx,fy,fw,fd,h,body,glass,crown,steps)=>D.add(X(fx+fw/2),Y(fy+fd/2),()=>{let z0=0,ix=0,iy=0,ww=fw,dd=fd;const seg=h/steps;
  for(let k=0;k<steps;k++){const hk=k===steps-1?h-z0:seg;box3(c,X(fx+ix),Y(fy+iy),W*ww,H*dd,z0,hk,body,glass,0);owins(c,X(fx+ix),Y(fy+iy),W*ww,H*dd,z0,hk,1,shade(glass,-.22));z0+=hk;
   if(k<steps-1){box3(c,X(fx+ix),Y(fy+iy),W*ww,H*dd,z0,S*.02,'#f2f2f2','#d8d8d8',0);ix+=fw*.09;iy+=fd*.09;ww-=fw*.18;dd-=fd*.18}}
  box3(c,X(fx+ix)+W*ww*.2,Y(fy+iy)+H*dd*.2,W*ww*.6,H*dd*.6,z0,S*.12,crown,shade(crown,-.15),0);return z0});
 const NG=NIGHT;
 if(z===1&&dn){/* residential estate: shops along a podium, three stepped towers with a sky bridge, a roof deck with pool, court and gardens */
  const br=pc(301,['#c9785a','#d9b48f','#e3d6c4','#b9a0c9','#a8c49a','#e8c39e']),gl=pc(302,TGLASS),ac=pc(303,IACC),hp=S*.32,h1=tallK(S*(2.6+l*.5)*LVH(a),S);
  lotSurface(c,X(.02),Y(.02),W*.96,H*.96,'#d9d4c8');lotSurface(c,X(.04),Y(.86),W*.92,H*.1,'#cfc6b2');
  for(let q=0;q<7;q++)tree(.08+q*.14,.93,.1);for(let q=0;q<6;q++){const fx=.15+q*.14;D.add(X(fx),Y(.965),()=>uLamp(c,X(fx),Y(.965),S,t))}
  for(let q=0;q<8;q++){const sp=.015+hh(a+q,750)*.02,u=((t*sp*(q%2?1:-1)+hh(a+q,751))%1+1)%1;D.add(X(.05+.9*u),Y(.885),()=>{const b=P(X(.05+.9*u),Y(.885),0),col=['#e5484d','#3d8bfd','#f5c518','#7a5cd6','#3fb85c','#2b2f36'][(a+q)%6];scr(c,()=>{c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(b[0],b[1],S*.03,S*.015,0,0,7);c.fill();c.fillStyle=col;c.fillRect(b[0]-S*.02,b[1]-S*.1,S*.04,S*.08);c.fillStyle='#e8b88a';c.beginPath();c.arc(b[0],b[1]-S*.12,S*.022,0,7);c.fill()})})}
  for(let q=0;q<3;q++){const fx=.7+q*.08;D.add(X(fx),Y(.9),()=>{cyl(c,X(fx),Y(.9),S*.04,S*.05,'#ffffff');zUmb(c,X(fx),Y(.9),S*.4,pc(370+q,IACC),t)})}D.add(X(.5),Y(.92),()=>{cyl(c,X(.5),Y(.92),S*.16,S*.05,'#cfd6dc');cyl(c,X(.5),Y(.92),S*.11,S*.02,'#64b8ec',0,S*.05)});
  D.add(...back(.05,.05,.9,.8),()=>{box3(c,X(.05),Y(.05),W*.9,H*.8,0,hp,'#b9b2a6',br,1);owins(c,X(.05),Y(.05),W*.9,H*.8,0,hp*.7,0,'#bfe0f5');
   faceDo(c,X(.05),Y(.05),W*.9,H*.8,()=>{for(let q=0;q<6;q++){const sx=X(.08+q*.145),sw=W*.11,ac2=pc(360+q,IACC);c.fillStyle=ac2;c.fillRect(sx,Y(.85)-hp*.78,sw,hp*.14);c.fillStyle='#ffffff';c.fillRect(sx+sw*.15,Y(.85)-hp*.73,sw*.7,hp*.04);
     c.fillStyle='rgba(255,233,168,.9)';c.fillRect(sx+sw*.05,Y(.85)-hp*.5,sw*.9,hp*.45);c.fillStyle='#2b3a4a';c.fillRect(sx+sw*.4,Y(.85)-hp*.42,sw*.2,hp*.42);
     for(let k=0;k<6;k++){c.fillStyle=k%2?'#ffffff':ac2;c.fillRect(sx+sw*k/6,Y(.85)-hp*.6,sw/6,hp*.1)}}});
   const close=S>=DETAIL_ZOOM&&!FLATV;
   if(close)surfaceFinish(c,X(.05),Y(.05),W*.9,H*.8,hp,'stone');
   flat(.4,.5,.3,.3,hp,'#7fcf5f');if(close){
    surfaceFinish(c,X(.4),Y(.5),W*.3,H*.3,hp+S*.006,'grass');
    terracePool(c,X(.44),Y(.55),W*.14,H*.18,hp+S*.012,t)
   }else flat(.44,.55,.14,.18,hp+S*.004,'#47b3ea');court(.62,.55,.2,.24,hp,'#4f9a5f');flat(.08,.6,.28,.2,hp,'#c9a27a');
   if(close)surfaceFinish(c,X(.08),Y(.6),W*.28,H*.2,hp+S*.006,'wood');
   flat(.41,.12,.18,.3,hp,'#7fcf5f');
   if(close)surfaceFinish(c,X(.41),Y(.12),W*.18,H*.3,hp+S*.006,'grass');
   flat(.48,.12,.04,.3,hp+S*.003,'#e9e4da');for(const [fx,fy] of [[.44,.17],[.56,.22],[.44,.3],[.56,.36],[.45,.4]]){cyl(c,X(fx),Y(fy),S*.085,S*.03,'#4f9a3f',1,hp);sdot(c,P(X(fx),Y(fy),hp+S*.07),Math.max(2,S*.07),'#5fae4a');sdot(c,P(X(fx)-S*.02,Y(fy),hp+S*.09),Math.max(1.5,S*.045),'#7fcf5f')}
   flat(.64,.35,.28,.12,hp,'#8a6a4a');
   if(close)terracePlanting(c,X(.64),Y(.35),W*.28,H*.12,hp);
   else for(let q=0;q<4;q++)for(let r=0;r<6;r++)sdot(c,P(X(.66+r*.045),Y(.37+q*.025),hp+S*.02),Math.max(1,S*.02),['#4fae3a','#e5484d','#f5c518','#8ad06a'][q]);
   for(let q=0;q<4;q++){
    const lx=X(.45+q*.035);
    box3(c,lx,Y(.75),W*.025,H*.05,hp,S*.02,'#ffffff','#d6d6d6',0);
    if(close)box3(c,lx,Y(.755),W*.025,H*.015,hp+S*.02,S*.02,q%2?'#ef937a':'#45a6aa','#ebdfd0',0)
   }
   for(let q=0;q<3;q++){const u=(t*.04+q/3)%1;sdot(c,P(X(.46)+W*.1*u,Y(.6+q*.04),hp+S*.01),Math.max(1,S*.025),'#e8b88a')}
   for(const [fx,fy] of [[.1,.62],[.32,.62],[.1,.78],[.32,.78]])seg(c,P(X(fx),Y(fy),hp),P(X(fx),Y(fy),hp+S*.22),'#8a5a3c',Math.max(1,S*.02));for(let q=0;q<6;q++)seg(c,P(X(.1),Y(.62+q*.032),hp+S*.22),P(X(.32),Y(.62+q*.032),hp+S*.22),'#a0703f',Math.max(1,S*.02));
   box3(c,X(.18),Y(.68),W*.06,H*.04,hp,S*.06,'#3a3f4a','#2b2f36',0);for(let q=0;q<3;q++){const pp=P(X(.2),Y(.69),hp+S*.1+((t*.6+q/3)%1)*S*.3);c.globalAlpha=.4;sdot(c,pp,Math.max(1,S*.03),'#dddddd');c.globalAlpha=1}
   box3(c,X(.13),Y(.74),W*.12,H*.04,hp,S*.04,'#a0703f','#7d5530',0);for(let q=0;q<4;q++)sdot(c,P(X(.14+q*.03),Y(.73),hp+S*.08),Math.max(1,S*.025),['#3d8bfd','#e5484d','#3fb85c','#f5c518'][q]);
   for(let q=0;q<3;q++){const an=t*.8+q*2;sdot(c,P(X(.72)+Math.cos(an)*W*.06,Y(.67)+Math.sin(an)*H*.07,hp+S*.04),Math.max(1,S*.025),['#ffffff','#e5484d','#3d8bfd'][q])}});
  for(const [fx,fy] of [[.42,.52],[.6,.52],[.42,.8],[.1,.62],[.34,.62],[.1,.78]])pot(fx,fy,hp);
  for(const [k,fx,fy,hk] of [[0,.07,.07,1],[1,.62,.07,.82],[2,.07,.32,.68]])D.add(X(fx+.15),Y(fy+.12),()=>{const top=(()=>{let z0=hp;const hh3=(h1-hp)*hk,n=3,sg=hh3/n;let ix=0,ww=.3,dd=.24;for(let q=0;q<n;q++){box3(c,X(fx+ix),Y(fy+ix),W*ww,H*dd,z0,sg,'#eeeae2',br,0);owins(c,X(fx+ix),Y(fy+ix),W*ww,H*dd,z0,sg,1,'#bfe0f5');
     faceDo(c,X(fx+ix),Y(fy+ix),W*ww,H*dd,()=>{const bx0=X(fx+ix),bw0=W*ww,by0=Y(fy+ix)+H*dd-z0;c.fillStyle='rgba(255,255,255,.55)';for(let r=1;r<6;r++)c.fillRect(bx0,by0-sg*r/6,bw0,Math.max(1,S*.012));
      const nb=Math.max(2,Math.round(bw0/(S*.16)));for(let r=0;r<6;r++)for(let b=0;b<nb;b++){if((r+b+k)%2)continue;const px=bx0+bw0*(b+.15)/nb,pw=bw0*.7/nb,py=by0-sg*r/6;c.fillStyle='rgba(190,230,250,.65)';c.fillRect(px,py-sg*.06,pw,sg*.06);c.fillStyle='#ffffff';c.fillRect(px,py-sg*.065,pw,Math.max(.6,S*.008));if(hh(a+k*7+q,r*9+b)<.25){c.fillStyle='#4fae3a';c.beginPath();c.arc(px+pw*.2,py-sg*.07,Math.max(.8,S*.02),0,7);c.fill()}}
      c.fillStyle=ac;c.fillRect(bx0,by0-sg,Math.max(1.5,S*.035),sg);c.fillStyle='rgba(255,233,168,.75)';for(let r=0;r<6;r++)for(let b=0;b<nb*2;b++)if(hh(a+k+q*3,b*13+r)<.12)c.fillRect(bx0+bw0*(b+.3)/(nb*2),by0-sg*(r+.75)/6,bw0*.35/(nb*2),sg*.08)});
     z0+=sg;if(q<n-1){for(let r=0;r<3;r++)cyl(c,X(fx+ix+ww*(.25+r*.25)),Y(fy+ix+dd*.5),S*.05,S*.05,'#4f9a3f',1,z0);ix+=.025;ww-=.05;dd-=.05}}
    box3(c,X(fx+ix)+W*ww*.25,Y(fy+ix)+H*dd*.25,W*ww*.5,H*dd*.5,z0,S*.1,ac,shade(ac,-.2),0);
    for(let r=0;r<4;r++)cyl(c,X(fx+ix+ww*(.12+r*.25)),Y(fy+ix+dd*.85),S*.04,S*.04,'#4f9a3f',1,z0);cyl(c,X(fx+ix+ww*.85),Y(fy+ix+dd*.2),S*.06,S*.12,'#c9ced3',0,z0);
    {const mp=[X(fx+ix+ww*.15),Y(fy+ix+dd*.2)];seg(c,P(mp[0],mp[1],z0),P(mp[0],mp[1],z0+S*(.3+.15*k)),'#9aa3ab',Math.max(.8,S*.015));if(((t*1.3)|0)%2)sdot(c,P(mp[0],mp[1],z0+S*(.32+.15*k)),Math.max(1,S*.025),'#ff3b30')}return z0})();if(k===0){const b1=P(X(fx+.3),Y(fy+.1),top*.6),b2=P(X(.62),Y(.17),top*.6)}});
  D.add(X(.5),Y(.19),()=>box3(c,X(.37),Y(.15),W*.25,H*.06,(h1-hp)*.55+hp,S*.12,'#dfe6ec','rgba(170,215,240,.9)',0))}
 else if(z===1){/* country estate: a manor with wings, a gravel drive, formal garden, hedge maze, orchard, tennis court, pond with boathouse and stables */
  const wl=pc(305,['#f3ead8','#e8dcc8','#dfe7ef','#d9c3a5','#f2e2e2']),rf=pc(306,ROOF);lotSurface(c,X(.02),Y(.02),W*.96,H*.96,'#7fcf5f');yardFence(c,X(.02),Y(.02),W*.96,H*.96,S,7,X(.44),X(.56));
  Rc(c,X(.46),Y(.6),W*.08,H*.38,'#e3d8bf');Rc(c,X(.32),Y(.52),W*.36,H*.1,'#e3d8bf');Ci(c,X(.5),Y(.68),m*.07,'#7fcf5f');D.add(X(.5),Y(.68),()=>{cyl(c,X(.5),Y(.68),S*.12,S*.06,'#cfd6dc');cyl(c,X(.5),Y(.68),S*.04,S*.2,'#e8eef2',0,S*.06)});
  D.add(X(.5),Y(.4),()=>{house(c,X(.36),Y(.32),W*.28,H*.18,S*.42,wl,rf[0],rf[1]);owins(c,X(.36),Y(.32),W*.28,H*.18,0,S*.4,1,'#bfe0f5');for(let q=0;q<4;q++)cyl(c,X(.39+q*.073),Y(.505),S*.025,S*.3,'#fbfbf6')});
  for(const fx of [.2,.64])D.add(X(fx+.08),Y(.4),()=>{house(c,X(fx),Y(.35),W*.16,H*.14,S*.3,wl,rf[0],rf[1]);owins(c,X(fx),Y(.35),W*.16,H*.14,0,S*.28,1,'#bfe0f5')});
  Rc(c,X(.08),Y(.62),W*.3,H*.28,'#5c9e46');for(let q=0;q<3;q++)for(let r=0;r<2;r++){RR(c,X(.1+q*.095),Y(.65+r*.12),W*.08,H*.09,S*.02,'#3f7f35');Rc(c,X(.115+q*.095),Y(.675+r*.12),W*.05,H*.04,['#ff8fa3','#c38bff','#f5c518','#ffffff'][(q+r)%4])}
  {const mx=.66,my=.62,n=6;Rc(c,X(mx),Y(my),W*.28,H*.28,'#8fd16a');c.fillStyle='#2f6f2c';for(let q=0;q<=n;q++){if(q!==3)Rc(c,X(mx+q*.28/n),Y(my),Math.max(1,S*.04),H*.28*(q%2?.8:1),'#2f6f2c');Rc(c,X(mx),Y(my+q*.28/n),W*.28*(q%2?.7:1),Math.max(1,S*.04),'#2f6f2c')}}
  for(let q=0;q<5;q++)for(let r=0;r<3;r++)tree(.06+q*.06,.07+r*.07,.07,1);
  court(.62,.05,.18,.12,0,'#c7743f');Ci(c,X(.88),Y(.18),m*.08,'#64b8ec');D.add(X(.9),Y(.08),()=>{house(c,X(.84),Y(.04),W*.1,H*.06,S*.14,'#a7896b','#6d4c33','#56391f')});
  D.add(X(.3),Y(.13),()=>{house(c,X(.38),Y(.06),W*.18,H*.1,S*.2,'#b8643f','#5d4c3e','#493b30');for(let q=0;q<3;q++)sdot(c,P(X(.4+q*.05),Y(.22),S*.05),Math.max(1.5,S*.04),['#6d4c33','#3a2c22','#c7a27a'][q])});
  for(const [fx,fy] of [[.12,.45],[.88,.45],[.1,.95],[.9,.95],[.3,.95],[.7,.95]])tree(fx,fy,.12);
  D.add(X(.6),Y(.8),()=>miniCar(c,X(.56),Y(.56),S*.18,S*.1,pc(360,CARC),0))}
 else if(z===2&&dn){/* downtown complex: a glass podium, a spire tower, a stepped tower and a twin with a sky bridge, a plaza with fountain and a video wall */
  const gl=pc(302,TGLASS),gl2=pc(307,TGLASS),ac=pc(303,IACC),hp=S*(.4+l*.05),ht=tallK(S*(3.2+l*.6)*LVH(a),S);
  lotSurface(c,X(.02),Y(.02),W*.96,H*.96,'#e4e1da');for(let q=0;q<10;q++)Rc(c,X(.04+q*.095),Y(.62),W*.04,H*.34,'#d6d0c4');
  D.add(X(.5),Y(.78),()=>{cyl(c,X(.5),Y(.8),S*.3,S*.06,'#cfd6dc');cyl(c,X(.5),Y(.8),S*.24,S*.02,'#64b8ec',0,S*.06);for(let q=0;q<5;q++){const ph=t*3+q*1.3,hz=S*(.15+.12*Math.abs(Math.sin(ph)));sdot(c,P(X(.5)+Math.cos(q*1.26)*S*.12,Y(.8)+Math.sin(q*1.26)*S*.12,hz),Math.max(1,S*.03),'rgba(220,240,255,.9)')}});
  for(let q=0;q<6;q++){tree(.08+q*.17,.66,.11);tree(.12+q*.16,.94,.1)}for(let q=0;q<4;q++)D.add(X(.15+q*.22),Y(.86),()=>zUmb(c,X(.15+q*.22),Y(.86),S*.9,pc(350+q,IACC),t));
  D.add(...back(.05,.05,.9,.52),()=>{box3(c,X(.05),Y(.05),W*.9,H*.52,0,hp,'#9aa0a8',gl,1);owins(c,X(.05),Y(.05),W*.9,H*.52,0,hp,0,shade(gl,-.25));faceDo(c,X(.05),Y(.05),W*.9,H*.52,()=>{c.fillStyle=ac;c.fillRect(X(.07),Y(.57)-hp*.95,W*.86,hp*.1)})});
  tower(.08,.08,.24,.24,ht,'#dfe6ec',gl,ac,1);D.add(X(.2),Y(.2)+.5,()=>{const p1=P(X(.2),Y(.2),ht+S*.12),p2=P(X(.2),Y(.2),ht+S*.9);scr(c,()=>{c.strokeStyle='#c9d1d8';c.lineWidth=Math.max(1.5,S*.05);c.beginPath();c.moveTo(p1[0],p1[1]);c.lineTo(p2[0],p2[1]);c.stroke();c.fillStyle=(t*2|0)%2?'#ff4d4d':'#7a1f1f';c.beginPath();c.arc(p2[0],p2[1],Math.max(1.5,S*.04),0,7);c.fill()})});
  tower(.38,.1,.26,.22,ht*.78,'#eef1f4',gl2,'#f2f2f2',4);
  tower(.7,.08,.12,.2,ht*.62,'#e3d6c4',gl,ac,1);tower(.7,.33,.12,.2,ht*.62,'#e3d6c4',gl,ac,1);D.add(X(.76),Y(.3),()=>box3(c,X(.73),Y(.28),W*.06,H*.05,ht*.45,S*.14,'#dfe6ec','rgba(170,215,240,.9)',0));
  D.add(X(.66),Y(.66),()=>{const hz=hp+S*.15,p=[P(X(.86),Y(.6),hz),P(X(.86),Y(.6),hz+S*.7),P(X(.92),Y(.6),hz+S*.7),P(X(.92),Y(.6),hz)];scr(c,()=>{const g=c.createLinearGradient(p[0][0],p[1][1],p[2][0],p[0][1]);const hu=(t*40)%360;g.addColorStop(0,'hsl('+hu+',80%,55%)');g.addColorStop(1,'hsl('+((hu+120)%360)+',80%,55%)');c.fillStyle=g;c.beginPath();p.forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill();c.strokeStyle='#222';c.lineWidth=lw2;c.stroke()})});
  D.add(X(.95),Y(.95),()=>{for(let q=0;q<4;q++)miniCar(c,X(.1+q*.08),Y(.585),S*.16,S*.1,pc(370+q,CARC),0)})}
 else if(z===2){/* lifestyle centre: shop rows with awnings along a tree-lined walk, a cinema with a lit marquee, a carousel, a fountain and a parking deck */
  const ac=pc(303,IACC);lotSurface(c,X(.02),Y(.02),W*.96,H*.96,'#e8e2d4');Rc(c,X(.44),Y(.04),W*.12,H*.92,'#d9cdb4');Rc(c,X(.04),Y(.44),W*.6,H*.12,'#d9cdb4');
  const shop=(fx,fy,fw,fd,k)=>{const col=pc(500+k,IWALL),aw=pc(520+k,IACC),hs=S*(.38+hh(a,540+k)*.18);D.add(X(fx+fw/2),Y(fy+fd/2),()=>{box3(c,X(fx),Y(fy),W*fw,H*fd,0,hs,'#d8d2c4',col,1);owins(c,X(fx),Y(fy),W*fw,H*fd,hs*.45,hs*.45,0,'#bfe0f5');
   faceDo(c,X(fx),Y(fy),W*fw,H*fd,()=>{const by=Y(fy)+H*fd;c.fillStyle='#bfe0f5';c.fillRect(X(fx)+W*fw*.08,by-hs*.38,W*fw*.84,hs*.34);for(let q=0;q<6;q++){c.fillStyle=q%2?'#fff':aw;c.fillRect(X(fx)+W*fw*(.05+q*.15),by-hs*.5,W*fw*.15,hs*.12)}c.fillStyle=aw;c.fillRect(X(fx)+W*fw*.25,by-hs*.95,W*fw*.5,hs*.14)})})};
  let k=0;for(const [fx,fy,fw,fd] of [[.05,.05,.17,.15],[.24,.05,.17,.15],[.05,.24,.17,.17],[.24,.24,.17,.17],[.05,.6,.17,.15],[.24,.6,.17,.15],[.59,.05,.16,.15]])shop(fx,fy,fw,fd,k++);
  D.add(X(.88),Y(.2),()=>{const hc=S*.7;box3(c,X(.78),Y(.05),W*.18,H*.34,0,hc,'#3a3348','#4b4160',1);faceDo(c,X(.78),Y(.05),W*.18,H*.34,()=>{const by=Y(.39);c.fillStyle='#f5c518';c.fillRect(X(.79),by-hc*.6,W*.16,hc*.14);for(let q=0;q<9;q++){c.fillStyle=((t*5|0)+q)%2?'#fff6c0':'#a8892a';c.fillRect(X(.795)+q*W*.017,by-hc*.64,Math.max(1,S*.025),Math.max(1,S*.025))}c.fillStyle='#2b2b33';c.fillRect(X(.84),by-hc*.3,W*.06,hc*.3)})});
  D.add(X(.5),Y(.5),()=>{cyl(c,X(.5),Y(.5),S*.22,S*.05,'#cfd6dc');cyl(c,X(.5),Y(.5),S*.16,S*.02,'#64b8ec',0,S*.05);cyl(c,X(.5),Y(.5),S*.04,S*.22,'#e8eef2',0,S*.05)});
  D.add(X(.27),Y(.88),()=>{const cx=X(.27),cy=Y(.88);cyl(c,cx,cy,S*.26,S*.06,'#f2e6c9');for(let q=0;q<8;q++){const an=t*1.2+q*.785,p=P(cx+Math.cos(an)*S*.19,cy+Math.sin(an)*S*.19,S*.12);sdot(c,p,Math.max(1.2,S*.035),['#e5484d','#3d8bfd','#f5c518','#3fb85c'][q%4])}cyl(c,cx,cy,S*.04,S*.28,'#d4a017',0,S*.06);cyl(c,cx,cy,S*.28,S*.08,'#e5484d',1,S*.34)});
  D.add(X(.8),Y(.78),()=>{const hz=S*.16;for(let q=0;q<3;q++){box3(c,X(.6),Y(.6),W*.36,H*.36,q*hz,hz*.25,'#c9c3b8','#a9a39a',0);box3(c,X(.6),Y(.6),W*.36,H*.36,q*hz+hz*.25,hz*.75,'#8d9096','#9aa0a8',0)}box3(c,X(.6),Y(.6),W*.36,H*.36,hz*3,S*.02,'#9aa0a8','#8d9096',0);for(let q=0;q<5;q++)for(let r=0;r<3;r++)if(hh(a,560+q+r*7)<.65)box3(c,X(.63+q*.065),Y(.63+r*.1),W*.03,H*.045,hz*3+S*.02,S*.04,pc(580+q+r,CARC),shade(pc(580+q+r,CARC),-.2),0)});
  for(const [fx,fy] of [[.42,.1],[.58,.1],[.42,.3],[.58,.3],[.1,.5],[.3,.5],[.42,.7],[.58,.7],[.42,.9]])tree(fx,fy,.1);for(let q=0;q<3;q++)D.add(X(.12+q*.12),Y(.53),()=>zUmb(c,X(.12+q*.12),Y(.53),S*.8,pc(600+q,IACC),t))}
 D.run();TINT=T0}
function megaBlock(c,a,x,y,W,H,S,t,z,dn,l){capLot(lw[a]*lh[a],S);if(lw[a]*lh[a]>=30&&z!==3&&!(z===1&&!dn&&lw[a]*lh[a]<36)){grandBlock(c,a,x,y,W,H,S,t,z,dn,l);return}const D=DS(),X=f=>x+W*f,Y=f=>y+H*f,pc=(k,A)=>A[(hh(a,k)*A.length)|0],lw2=Math.max(.8,S*.015),m=Math.min(W,H);
 const BR=['#c9785a','#d9b48f','#9fb0c2','#e3d6c4','#b9a0c9','#a8c49a','#e8c39e','#8fa9c9'],br=pc(301,BR),gl=pc(302,TGLASS),ac=pc(303,IACC),rf=pc(304,IROOF2),wl=pc(305,IWALL);
 const bx=(fx,fy,fw,fd,h,top,side,win)=>D.add(X(fx+fw/2),Y(fy+fd/2),()=>{box3(c,X(fx),Y(fy),W*fw,H*fd,0,h,top,side,1);if(win)owins(c,X(fx),Y(fy),W*fw,H*fd,0,h,1,win)});
 if(z===1&&dn){/* perimeter block: four wings of different heights round a courtyard garden with a pool and playground, shops with awnings at street level, balconies, roof gardens, solar panels and two corner towers with lit crowns */
  const T0=TINT;TINT=null;const hw=tallK(S*(.8+l*.3)*LVH(a),S),acc=pc(306,['#e5484d','#f28c28','#3d8bfd','#1fb5b0','#7a5cd6','#3fb85c']),wall=pc(307,['#f3ead8','#e8dcc8','#dfe7ef','#f2e2e2','#e6eee0','#d9c3a5']),wall2=shade(wall,-.08);
  lotSurface(c,X(.02),Y(.02),W*.96,H*.96,'#d9d4c8');lotSurface(c,X(.24),Y(.24),W*.52,H*.52,'#7fcf5f');RR(c,X(.32),Y(.3),W*.2,H*.14,S*.05,'#cfd6dc');RR(c,X(.335),Y(.315),W*.17,H*.11,S*.04,'#47b3ea');
  Rc(c,X(.56),Y(.56),W*.16,H*.14,'#e8c39e');for(const [fx,fy,col] of [[.6,.6,'#e5484d'],[.66,.64,'#f5c518']])D.add(X(fx),Y(fy),()=>box3(c,X(fx),Y(fy),S*.12,S*.08,0,S*.1,col,shade(col,-.2),0));
  D.add(X(.6),Y(.62),()=>{seg(c,P(X(.58),Y(.66),0),P(X(.58),Y(.66),S*.2),'#888',lw2);seg(c,P(X(.7),Y(.66),0),P(X(.7),Y(.66),S*.2),'#888',lw2);seg(c,P(X(.58),Y(.66),S*.2),P(X(.7),Y(.66),S*.2),'#888',lw2)});
  for(const [fx,fy] of [[.3,.5],[.45,.66],[.68,.32],[.3,.68],[.56,.46]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.14));
  for(let q=0;q<4;q++)D.add(X(.38+q*.06),Y(.48),()=>{zUmb(c,X(.38+q*.06),Y(.48),S*.5,pc(330+q,IACC),t)});
  const wing=(fx,fy,fw,fd,k,side)=>{const h=hw*(.75+hh(a,360+k)*.6);D.add(X(fx+fw/2),Y(fy+fd/2),()=>{const sh2=S*.28;box3(c,X(fx),Y(fy),W*fw,H*fd,0,sh2,'#c9c3b8','#b9b2a6',1);
    faceDo(c,X(fx),Y(fy),W*fw,H*fd,()=>{const by=Y(fy)+H*fd,n=Math.max(2,Math.round(W*fw/(S*.4)));for(let q=0;q<n;q++){const sx=X(fx)+W*fw*(q+.1)/n,sw=W*fw*.8/n;c.fillStyle='#bfe0f5';c.fillRect(sx,by-sh2*.75,sw,sh2*.55);c.fillStyle=pc(370+q+k*5,IACC);c.fillRect(sx-sw*.05,by-sh2*.88,sw*1.1,sh2*.13)}});
    box3(c,X(fx),Y(fy),W*fw,H*fd,sh2,h-sh2,wall,wall2,0);owins(c,X(fx),Y(fy),W*fw,H*fd,sh2,h-sh2,1,'#bfe0f5');
    faceDo(c,X(fx),Y(fy),W*fw,H*fd,()=>{const by=Y(fy)+H*fd,fl=Math.max(2,Math.round((h-sh2)/(S*.16)));for(let r=1;r<fl;r++){c.fillStyle='rgba(255,255,255,.75)';c.fillRect(X(fx),by-sh2-(h-sh2)*r/fl,W*fw,Math.max(1,S*.025))}c.fillStyle=acc;for(let q=0;q<3;q++)c.fillRect(X(fx)+W*fw*(.15+q*.3),by-h,Math.max(2,S*.05),h-sh2)});
    box3(c,X(fx),Y(fy),W*fw,H*fd,h,S*.03,shade(wall,-.15),shade(wall,-.2),0);box3(c,X(fx)+S*.06,Y(fy)+S*.06,W*fw-S*.12,H*fd-S*.12,h+S*.03,S*.015,side?'#7fcf5f':'#2a3b52',side?'#5fae4a':'#1f2b3d',0);
    if(S>=DETAIL_ZOOM&&!FLATV)surfaceFinish(c,X(fx)+S*.06,Y(fy)+S*.06,W*fw-S*.12,H*fd-S*.12,h+S*.045,side?'grass':'stone');
    if(side){for(let q=0;q<3;q++)cyl(c,X(fx)+W*fw*(.2+q*.3),Y(fy)+H*fd*.5,S*.05,S*.06,'#4f9a3f',1,h+S*.045)}else box3(c,X(fx)+W*fw*.75,Y(fy)+H*fd*.3,S*.1,S*.1,h+S*.03,S*.12,'#9aa0a8','#7d868f',0)})};
  wing(.04,.04,.92,.18,0,1);wing(.04,.78,.92,.18,1,0);wing(.04,.22,.18,.56,2,0);wing(.78,.22,.18,.56,3,1);
  const th=tallK(hw*2.4,S);for(const [fx,fy,k] of [[.04,.04,0],[.78,.78,1]])D.add(X(fx+.09),Y(fy+.09),()=>{const z0=hw*1.1,hh3=th-z0;box3(c,X(fx),Y(fy),W*.18,H*.18,z0,hh3,'#eef1f4',pc(310+k,TGLASS),0);owins(c,X(fx),Y(fy),W*.18,H*.18,z0,hh3,1,shade(pc(310+k,TGLASS),-.2));
   faceDo(c,X(fx),Y(fy),W*.18,H*.18,()=>{c.fillStyle=acc;c.fillRect(X(fx),Y(fy)+H*.18-th,W*.18,Math.max(2,S*.05))});box3(c,X(fx)+S*.06,Y(fy)+S*.06,W*.18-S*.12,H*.18-S*.12,th,S*.14,acc,shade(acc,-.2),0);
   const p=P(X(fx+.09),Y(fy+.09),th+S*.3);seg(c,P(X(fx+.09),Y(fy+.09),th+S*.14),p,'#c9d1d8',Math.max(1,S*.025));sdot(c,p,Math.max(1.2,S*.035),(t*2|0)%2?'#ff4d4d':'#7a1f1f')});
  for(const [fx,fy] of [[.5,.98],[.98,.5]])D.add(X(fx),Y(fy),()=>{box3(c,X(fx)-S*.12,Y(fy)-S*.04,S*.24,S*.02,0,S*.3,acc,shade(acc,-.2),0)});
  for(let q=0;q<5;q++)D.add(X(.1+q*.2),Y(.99),()=>treeAt(c,X(.1+q*.2),Y(.99),S*.1));D.run();TINT=T0;return}
 if(z===1&&!dn){const pv=(hh(a,391)*4)|0;if(pv&&plannedComm(c,a,x,y,W,H,S,t,l,pv))return}
 if(z===1&&!dn){/* cul-de-sac village: houses with gardens, driveways and cars round a loop lane; in the middle a clubhouse with a pool, a playground, a pond with a fountain, benches and street lamps */
  const T0v=TINT;TINT=null;lotSurface(c,X(.03),Y(.03),W*.94,H*.94,'#8fd16a');Rc(c,X(.2),Y(.2),W*.6,H*.6,'#c9ccd1');setM(c,GM);c.strokeStyle='#e8ebee';c.lineWidth=Math.max(.6,S*.012);c.setLineDash([S*.08,S*.08]);c.strokeRect(X(.235),Y(.235),W*.53,H*.53);c.setLineDash([]);CURM=null;
  Rc(c,X(.27),Y(.27),W*.46,H*.46,'#7fcf5f');Rc(c,X(.46),Y(.8),W*.08,H*.17,'#c9ccd1');
  /* clubhouse with a pool deck */
  const cbx=X(.3),cby=Y(.3),cbw=W*.17,cbd=H*.11,cbh=S*.3;D.add(cbx+cbw/2,cby+cbd/2,()=>{box3(c,cbx,cby,cbw,cbd,0,cbh,'#f7f3ea','#ddd6c8',1);
   faceDo(c,cbx,cby,cbw,cbd,()=>{const fy=cby+cbd;c.fillStyle='#bfe0f5';for(let q=0;q<4;q++)c.fillRect(cbx+cbw*(.08+q*.24),fy-cbh*.75,cbw*.14,cbh*.45);c.fillStyle='#2f6f5a';c.fillRect(cbx+cbw*.06,fy-cbh*.98,cbw*.88,cbh*.12);c.fillStyle='#8a5a3c';c.fillRect(cbx+cbw*.44,fy-cbh*.5,cbw*.12,cbh*.5)});
   gable(c,cbx-S*.02,cby-S*.02,cbw+S*.04,cbd+S*.04,cbh,S*.16,'#2f6f5a','#245a46','#f7f3ea');box3(c,cbx+cbw*.75,cby+cbd*.3,S*.06,S*.06,cbh,S*.2,'#b8643f','#9c4f30',0)});
  RR(c,X(.29),Y(.44),W*.2,H*.15,S*.05,'#e8dcc0');RR(c,X(.31),Y(.46),W*.16,H*.11,S*.04,'#47b3ea');const sh=Math.sin(t*2)*S*.02;setM(c,GM);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=Math.max(.6,S*.012);for(let q=0;q<3;q++){c.beginPath();c.moveTo(X(.33)+sh,Y(.48)+H*.03*q);c.lineTo(X(.37)+sh,Y(.48)+H*.03*q);c.stroke()}CURM=null;
  for(let q=0;q<3;q++){const lx=X(.31)+W*.05*q;D.add(lx,Y(.6),()=>box3(c,lx,Y(.595),S*.05,S*.1,S*.02,S*.02,'#ffffff','#e0e0e0',0))}D.add(X(.46),Y(.6),()=>zUmb(c,X(.46),Y(.6),S*.6,'#e5484d',t));
  /* playground on sand */
  RR(c,X(.54),Y(.3),W*.17,H*.15,S*.05,'#ecd9a4');D.add(X(.58),Y(.35),()=>{box3(c,X(.56),Y(.32),S*.14,S*.14,0,S*.22,'#3d8bfd','#2a6fd6',0);box3(c,X(.56)-S*.01,Y(.32)-S*.01,S*.16,S*.16,S*.22,S*.03,'#e5484d','#c33a3e',0);seg(c,P(X(.56)+S*.14,Y(.39),S*.2),P(X(.56)+S*.34,Y(.39),0),'#f5c518',Math.max(1.5,S*.05))});
  D.add(X(.66),Y(.4),()=>{const sx=X(.6),sy=Y(.42);for(const f of [0,1])seg(c,P(sx+f*S*.3,sy,0),P(sx+f*S*.3,sy,S*.22),'#888',lw2);seg(c,P(sx,sy,S*.22),P(sx+S*.3,sy,S*.22),'#888',lw2);for(const f of [.3,.7]){const sw=Math.sin(t*2.5+f*5)*S*.05;seg(c,P(sx+S*.3*f,sy,S*.22),P(sx+S*.3*f,sy+sw,S*.06),'#555',Math.max(.6,S*.01));box3(c,sx+S*.3*f-S*.03,sy+sw-S*.015,S*.06,S*.03,S*.05,S*.01,'#e5484d','#c33a3e',0)}});
  /* pond with fountain, benches, lamps, trees, children */
  Ci(c,X(.62),Y(.62),m*.07,'#64b8ec');D.add(X(.62),Y(.62),()=>{const j=Math.abs(Math.sin(t*3))*S*.08;sdot(c,P(X(.62),Y(.62),S*.06+j),Math.max(1.2,S*.03),'#e6f6ff');sdot(c,P(X(.62),Y(.62),S*.02),Math.max(1,S*.04),'#cfe9f7')});
  for(const [fx,fy] of [[.53,.66],[.7,.55]])D.add(X(fx),Y(fy),()=>uBench(c,X(fx),Y(fy),S));for(const [fx,fy] of [[.28,.28],[.72,.28],[.28,.72],[.72,.72]])D.add(X(fx),Y(fy),()=>uLamp(c,X(fx),Y(fy),S,t));
  for(const [fx,fy] of [[.5,.5],[.68,.7]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.13));
  for(let q=0;q<4;q++){const an=t*.5+q*1.6,px=X(.6)+Math.cos(an)*W*.08,py=Y(.52)+Math.sin(an)*H*.07;D.add(px,py,()=>{sdot(c,P(px,py,S*.04),Math.max(1,S*.03),['#e5484d','#3d8bfd','#f5c518','#3fb85c'][q]);sdot(c,P(px,py,S*.08),Math.max(.8,S*.022),'#f1c27d')})}
  /* houses: two sizes, porches, chimneys, some with a garage; a driveway to the lane, sometimes a car, and a garden tree */
  const nx=Math.max(3,Math.round(W/S*1.1)),ny=Math.max(3,Math.round(H/S*1.1)),house=(px,py,k,o)=>{const big=hh(a+k,355)<.4,hs=S*(big?.5:.44),hd=hs*.8,hh2=S*(big?.28:.2),col=pc(320+k,BR),rf=pc(340+k,ROOF);
   const cx=px+hs/2,cy=py+hd/2,lane=o==='n'?Y(.2):o==='s'?Y(.8):o==='w'?X(.2):X(.8);
   if(o==='n')Rc(c,cx-S*.06,py+hd,S*.12,lane-(py+hd),'#d5d8dc');else if(o==='s')Rc(c,cx-S*.06,lane,S*.12,py-lane,'#d5d8dc');else if(o==='w')Rc(c,px+hs,cy-S*.06,lane-(px+hs),S*.12,'#d5d8dc');else Rc(c,lane,cy-S*.06,px-lane,S*.12,'#d5d8dc');
   D.add(cx,cy,()=>{yardFence(c,px-S*.06,py-S*.06,hs+S*.12,hd+S*.2,S,fenceType(a*31+k,l>=3)||2,px+hs*.38,px+hs*.62);box3(c,px,py,hs,hd,0,hh2,col,shade(col,-.1),1);
    faceDo(c,px,py,hs,hd,()=>{const fy=py+hd;c.fillStyle='#bfe0f5';for(const f of [.12,.66])c.fillRect(px+hs*f,fy-hh2*.75,hs*.2,hh2*.35);if(big)for(const f of [.12,.66])c.fillRect(px+hs*f,fy-hh2*.35,hs*.2,hh2*.25);c.fillStyle=shade(col,-.4);c.fillRect(px+hs*.42,fy-hh2*.5,hs*.14,hh2*.5)});
    gable(c,px,py,hs,hd,hh2,S*.16,rf,shade(rf,-.15),col);box3(c,px+hs*.72,py+hd*.3,S*.05,S*.05,hh2,S*.16,'#9c4f30','#7d3d25',0);
    if(hh(a+k,356)<.5){const gx=px+hs,gw=S*.16;box3(c,gx,py+hd*.2,gw,hd*.8,0,S*.14,shade(col,.05),shade(col,-.08),0);box3(c,gx,py+hd*.2,gw,hd*.8,S*.14,S*.015,shade(rf,-.1),shade(rf,-.2),0)}
    if(hh(a+k,357)<.5){const cc=pc(360+k,['#e5484d','#3d8bfd','#f5f5f5','#2b2f36','#f5c518','#3fb85c']),ox=o==='w'||o==='e'?(o==='w'?px+hs+S*.06:px-S*.22):cx-S*.05,oy=o==='n'?py+hd+S*.06:o==='s'?py-S*.22:cy-S*.05,vw=o==='n'||o==='s'?S*.1:S*.16,vd=o==='n'||o==='s'?S*.16:S*.1;box3(c,ox,oy,vw,vd,S*.02,S*.05,cc,shade(cc,-.2),0);box3(c,ox+vw*.15,oy+vd*.15,vw*.7,vd*.7,S*.07,S*.04,'#bfe0f5',shade(cc,-.2),0)}});
   const tx=o==='n'||o==='s'?px-S*.05:cx,ty=o==='n'||o==='s'?cy:py-S*.04;if(hh(a+k,358)<.6)D.add(tx,ty,()=>treeAt(c,tx,ty,S*.09))};
  let k=0;for(let q=0;q<nx;q++){house(X(.06)+W*.88*(q+.2)/nx,Y(.05),k++,'n');if(Math.abs((q+.5)/nx-.5)>.12)house(X(.06)+W*.88*(q+.2)/nx,Y(.83),k++,'s')}
  for(let q=1;q<ny-1;q++){house(X(.04),Y(.06)+H*.88*(q+.2)/ny,k++,'w');house(X(.84),Y(.06)+H*.88*(q+.2)/ny,k++,'e')}D.run();TINT=T0v;return}
 else if(z===2&&dn){/* mall with office towers: a shopping podium with a glass atrium and rooftop parking, towers behind, a plaza in front */
  lotSurface(c,X(.03),Y(.03),W*.94,H*.94,'#e4e1da');const hp=S*(.45+l*.06),ht=tallK(S*(1.4+l*.55)*LVH(a),S);
  D.add(X(.5),Y(.6),()=>{box3(c,X(.05),Y(.36),W*.9,H*.46,0,hp,'#9aa0a8',wl,1);owins(c,X(.05),Y(.36),W*.9,H*.46,0,hp,0,gl);for(let q=0;q<6;q++)box3(c,X(.1+q*.14),Y(.42),W*.1,H*.34,hp,S*.005,'#b8bec6','#9aa0a8',0);
   if(S>=DETAIL_ZOOM&&!FLATV){
    // Parallel bays on both sides of the glass atrium, linked by an access lane.
    const slots=Math.min(8,Math.floor(H*.34/(S*.21))),pitch=H*.34/slots;
    for(const fx of [.10,.29,.61,.8]){
     const bx=X(fx),by=Y(.42),bw=W*.1;
     outdoorPlane(c,bx,by,bw,H*.34,hp+S*.009,()=>{
      c.fillStyle='#808b98';c.fillRect(0,0,bw,H*.34);
      c.fillStyle='#f4f0d4';
      for(let j=0;j<slots;j++)c.fillRect(0,j*pitch,bw,S*.016)
     });
     for(let j=0;j<slots;j++){
      const seed=a+Math.round(fx*100)+j;
      if(hh(seed,843)>.62)continue;
      const carW=Math.min(S*.31,bw*.86),carD=pitch*.62,cx=bx+(bw-carW)/2,cy=by+j*pitch+pitch*.2;
      box3(c,cx,cy,carW,carD,hp+S*.01,S*.052,CARC[seed%CARC.length],'#455364',0);
      box3(c,cx+carW*.22,cy+carD*.09,carW*.54,carD*.82,hp+S*.062,S*.036,'#c8dfed','#415870',0)
     }
    }
    for(const fx of [.245,.755])for(let j=0;j<6;j++)box3(c,X(fx),Y(.43+j*.055),S*.016,H*.025,hp,S*.008,'#f9df89','#f9df89',0)
   }
   box3(c,X(.4),Y(.4),W*.2,H*.38,hp,S*.25,'rgba(200,235,250,.8)','rgba(150,205,235,.8)',0);faceDo(c,X(.05),Y(.36),W*.9,H*.46,()=>{c.fillStyle=ac;c.fillRect(X(.3),Y(.36)+H*.46-hp*.9,W*.4,hp*.22)})});
  const n=W>=5*S?3:2;for(let q=0;q<n;q++){const fx=.08+q*(.84/n),fw=.84/n-.08;D.add(X(fx+fw/2),Y(.18),()=>{box3(c,X(fx),Y(.06),W*fw,H*.26,0,ht*(1-q*.15),rf,pc(310+q,TGLASS),1);owins(c,X(fx),Y(.06),W*fw,H*.26,0,ht*(1-q*.15),1,shade(pc(310+q,TGLASS),-.2))})}
  Rc(c,X(.06),Y(.85),W*.88,H*.1,'#cfc6b2');for(let q=0;q<4;q++){const px=X(.15+q*.22);D.add(px,Y(.9),()=>{zUmb(c,px,Y(.9),S*.9,pc(350+q,IACC),t)})}}
 else if(z===2){/* retail park: a row of big-box stores, each in its own colours, with a big car park and a drive-through */
  lotSurface(c,X(.03),Y(.03),W*.94,H*.94,'#8a8f96');const n=Math.max(3,Math.round(W/S*.7)),hs=S*(.35+l*.04);
  for(let q=0;q<n;q++){const fx=.05+q*(.9/n),fw=.9/n-.02,col=pc(360+q,IWALL),sg=pc(370+q,IACC);D.add(X(fx+fw/2),Y(.2),()=>{box3(c,X(fx),Y(.05),W*fw,H*.32,0,hs,'#d8d2c4',col,1);faceDo(c,X(fx),Y(.05),W*fw,H*.32,()=>{c.fillStyle=sg;c.fillRect(X(fx)+W*fw*.2,Y(.05)+H*.32-hs*.85,W*fw*.6,hs*.25);c.fillStyle='#2f3a44';c.fillRect(X(fx)+W*fw*.4,Y(.05)+H*.32-hs*.45,W*fw*.2,hs*.45)})})}
  const rows=Math.max(2,Math.round(H/S*.8));for(let r=0;r<rows;r++)for(let q=0;q<Math.round(W/S*3);q++)if(hh(a,400+q+r*31)<.7){const px=X(.06)+q*S*.32,py=Y(.45)+r*H*.42/rows;if(px<X(.9))D.add(px,py,()=>miniCar(c,px,py,S*.16,S*.1,CARC[(q+r*3+a)%CARC.length],1))}
  for(let r=0;r<rows;r++)D.add(X(.92),Y(.48+r*.4/rows),()=>treeAt(c,X(.93),Y(.48+r*.4/rows),S*.1));
  D.add(X(.88),Y(.9),()=>{box3(c,X(.8),Y(.84),W*.14,H*.1,0,S*.18,'#e5484d','#c33a3f',1);cbFlag(c,X(.78),Y(.92),S*.4,'#f5c518',t,S)})}
 else if(dn){/* steelworks: rolling-mill hall, two blast furnaces, coke ovens, ore piles, a conveyor and rail sidings */
  lotSurface(c,X(.03),Y(.03),W*.94,H*.94,'#a8a196');const hh2=S*(.5+l*.08);
  D.add(X(.5),Y(.16),()=>{saw(c,X(.05),Y(.05),W*.9,H*.22,hh2,Math.max(4,Math.round(W/S*2)),pc(380,IROOF),0,wl)});
  for(const fx of [.22,.46]){const cx=X(fx),cy=Y(.5);D.add(cx,cy,()=>{cyl(c,cx,cy,m*.07,S*1.1,'#6f6a64');cyl(c,cx,cy,m*.05,S*.5,'#8a8178',0,S*1.1);for(let k=0;k<3;k++)cyl(c,cx+m*(.1+k*.06),cy-m*.08,m*.025,S*.9,'#b8b1a7',1);
   const q2=P(cx,cy,S*1.6);scr(c,()=>smoke(c,q2[0],q2[1],S,t+fx*9,'#8a8a8a',1.6));const g2=P(cx,cy,S*.15);scr(c,()=>{c.fillStyle=(t*4|0)%2?'#ff8a3d':'#ffb347';c.fillRect(g2[0]-2,g2[1]-2,4,4)})})}
  D.add(X(.8),Y(.48),()=>{box3(c,X(.66),Y(.38),W*.28,H*.18,0,S*.3,'#4a4038','#3a322c',1);for(let k=0;k<3;k++){const q2=P(X(.7+k*.08),Y(.47),S*.3);scr(c,()=>smoke(c,q2[0],q2[1],S,t+k,'#bbbbbb',.8))}});
  for(const [fx,fy,col] of [[.15,.78,'#9a5b47'],[.32,.82,'#5a5550'],[.5,.78,'#8a7a6a']])D.add(X(fx),Y(fy),()=>cbCone(c,X(fx),Y(fy),m*.09,S*.3,col));
  D.add(X(.5),Y(.66),()=>seg(c,P(X(.15),Y(.78),S*.25),P(X(.46),Y(.52),S*.9),'#b8b1a7',Math.max(2,S*.06)));
  Rc(c,X(.62),Y(.72),W*.34,H*.03,'#6d4c33');Rc(c,X(.62),Y(.86),W*.34,H*.03,'#6d4c33');for(let k=0;k<3;k++)D.add(X(.66+k*.1),Y(.73),()=>box3(c,X(.63+k*.1),Y(.7),W*.08,H*.06,S*.03,S*.1,'#5d6670','#4a525a',0))}
 else{/* logistics hub: one huge warehouse with a long row of loading docks, a truck yard, container stacks and a gatehouse */
  lotSurface(c,X(.03),Y(.03),W*.94,H*.94,'#9ea3a8');const hw=S*(.4+l*.05);
  D.add(X(.36),Y(.3),()=>{box3(c,X(.05),Y(.05),W*.62,H*.52,0,hw,rf,wl,1);doors(c,X(.05),Y(.05),W*.62,H*.52,hw,Math.max(5,Math.round(W/S*2.2)),'#5d6670');faceDo(c,X(.05),Y(.05),W*.62,H*.52,()=>{c.fillStyle=ac;c.fillRect(X(.08),Y(.05)+H*.52-hw*.95,W*.25,hw*.18)})});
  const nt=Math.max(4,Math.round(W/S*1.3));for(let q=0;q<nt;q++)if(hh(a,420+q)<.8){const px=X(.07)+q*W*.6/nt;D.add(px,Y(.66),()=>truck(c,px,Y(.6),S,pc(430+q,CONT),1))}
  for(let r=0;r<3;r++)for(let q=0;q<3;q++){const px=X(.72+q*.08),py=Y(.08+r*.15),n=1+((hh(a,440+q+r*3)*3)|0);D.add(px,py,()=>{for(let k=0;k<n;k++)box3(c,px,py,W*.07,H*.12,k*S*.1,S*.1,pc(450+q+r*3+k,CONT),shade(pc(450+q+r*3+k,CONT),-.2),0)})}
  D.add(X(.85),Y(.88),()=>{box3(c,X(.78),Y(.82),W*.1,H*.08,0,S*.18,'#f2efe8','#cfc8b8',1);seg(c,P(X(.7),Y(.86),S*.12),P(X(.78),Y(.86),S*.12),'#e5484d',lw2*1.5)})}
 D.run()}
function drawBig(c,a,x,y,S,t){const h0=HSALT;HSALT=(rbn[a]||0)*1013.7;try{drawBig0(c,a,x,y,S,t);if((zt[a]===2||zt[a]===3)&&kind[a]===3&&lv[a]&&t){const m0=CURM;try{(zt[a]===2?bizLife:indLife)(c,x,y,S*lw[a],S*lh[a],a,lv[a],den[a],t)}finally{if(m0)setM(c,m0)}}}finally{HSALT=h0}}
function drawBig0(c,a,x,y,S,t){TINT=ZTN[zt[a]];capLot(lw[a]*lh[a],S);
 const w=lw[a],h=lh[a],W=w*S,H=h*S,z=zt[a],dn=den[a],l=lv[a],v=hh(a,11),q=(hh(a,12)*3)|0,area=w*h,key=w+'x'+h,r=ROOF[(v*ROOF.length)|0];
 const tw=(fx,fy,fw,fd,th,top,side)=>{const bx=x+W*fx,by=y+H*fy,bw=W*fw,bd=H*fd;block(c,bx,by,bw,bd,th,top,side);
  wins(c,bx+bw*.06,by+bd-th+th*.06,bw*.88,th*.86,Math.max(1,Math.round(bw/S*3)),Math.max(1,Math.round(th/S*4)))};
 const green=(fx,fy,fw,fh)=>{RR(c,x+W*fx,y+H*fy,W*fw,H*fh,S*.1,'#8fd16a');treeAt(c,x+W*(fx+fw*.28),y+H*(fy+fh*.38),S*.15);treeAt(c,x+W*(fx+fw*.72),y+H*(fy+fh*.62),S*.13)};
 const park=(fy,fh)=>{const y0=y+H*fy;Rc(c,x+W*.03,y0,W*.94,H*fh,'#a9afb6');const n=Math.max(2,Math.round(W/S*3.2)),g=W*.88/n;c.fillStyle='#eef1f4';
  for(let k=0;k<=n;k++)c.fillRect(x+W*.06+k*g,y0+H*fh*.12,Math.max(1,S*.02),Math.min(H*fh*.76,S*.3));
  for(let k=0;k<n;k++)if(hh(a,40+k)>.3)RR(c,x+W*.06+k*g+g*.2,y0+H*fh*.2,g*.6,Math.min(H*fh*.5,S*.2),S*.03,['#e5484d','#3d8bfd','#f5c518','#fff','#3fb85c','#7a5cd6'][(a+k)%6])};
 if(area>=20&&!(z===3&&tech[a])){megaBlock(c,a,x,y,W,H,S,t,z,dn,l);return}
 if(z===1&&!dn){estate(c,a,x,y,W,H,S,t,w,h,l,r);return}
 if(dn&&z!==3&&area>=6){plazaLot(c,a,x,y,W,H,S,t);return}
 if(dn&&z!==3){ // apartment and office tower complexes
  const dq=p=>P(x+W*(p[0]+p[2]/2),y+H*(p[1]+p[3]/2))[1],L=(TL[key]||TL['2x2']).slice().sort((p,o)=>dq(p)-dq(o)),hb=S*(.35+l*.28)*(1+area*.03)*LVH(a)*(z!==3?(1+tech[a]*.22)*(tech[a]>=4?1.5:1):1);
  lotSurface(c,x+S*.03,y+S*.03,W-S*.06,H-S*.06,z===1?'#cfe3b8':'#cfd4da');c.fillStyle=z===1?'#e7d7a6':'#e9e4da';c.fillRect(x+W*.5-S*.06,y+S*.03,S*.12,H-S*.06);
  if(area>=9){green(.36,.06,.28,.28);if(l>=3){Ci(c,x+W*.5,y+H*.2,S*.14,'#bfb6a5');Ci(c,x+W*.5,y+H*.2,S*.1,'#64b8ec')}}
  else if(z===1&&area>=4)treeAt(c,x+W*.85,y+H*.25,S*.16);
  const brick=['#c9785a','#d9b48f','#9fb0c2','#e3d6c4','#b9a0c9'][(v*5)|0],glass=['#5aa2e6','#2bb3a3','#7f98b3','#3f78b8'][(v*4)|0];
  let top=L[0];for(const p of L)if(p[4]>top[4])top=p;
  if(z===1){const D=DS();L.forEach(([fx,fy,fw,fd,m],k)=>D.add(x+W*(fx+fw/2),y+H*(fy+fd/2),()=>(capLot(area,S),apt(c,x+W*fx,y+H*fy,W*fw,H*fd,tallK(hb*m,S)*(.9+hh(a,60+k)*.25),a*17+k*3,l,t))));D.run();return}
  if(z===2){const D=DS();L.forEach(([fx,fy,fw,fd,m],k)=>D.add(x+W*(fx+fw/2),y+H*(fy+fd/2),()=>(capLot(area,S),otower(c,x+W*fx,y+H*fy,W*fw,H*fd,tallK(hb*m,S)*(.9+hh(a,60+k)*.25),a*13+k*5,l,t))));D.run();return}
  for(const [fx,fy,fw,fd,m] of L){tw(fx,fy,fw,fd,tallK(hb*m,S),z===1?'#8a6e5c':'#c9d6e3',z===1?brick:(m===top[4]&&l===4?'#e8c35a':glass));
   if(l>=2&&(t*1.5|0)%2)Ci(c,x+W*(fx+fw*.5),y+H*fy-tallK(hb*m,S)+H*fd*.3,Math.max(1.5,S*.035),'#ff3b30');
   if(fx===top[0]&&fy===top[1]&&l>=3){const cx=x+W*(fx+fw/2),ty=y+H*fy-tallK(hb*m,S);
    if(z===2){const sp=S*(l===4?.8:.4);Rc(c,cx-S*.02,ty-sp,S*.04,sp,'#bbb');Ci(c,cx,ty-sp,S*.04,'#e5484d')}
    else{Ci(c,x+W*(fx+fw*.3),ty+H*fd*.45,S*.09,'#2f8a3f');Ci(c,x+W*(fx+fw*.7),ty+H*fd*.55,S*.09,'#2f8a3f')}}}
  return}
 if(z===2){ // strip malls and supermarkets with parking
  if(hh(a,93)<.75){shopLot(c,a,x,y,W,H,S,t);return}
  lotSurface(c,x+S*.03,y+S*.03,W-S*.06,H-S*.06,'#d9d2c3');
  const col=SHOPA[(hh(a,62)*SHOPA.length)|0],sw=SHOPW[(hh(a,61)*SHOPW.length)|0],rf=SHOPR[(hh(a,65)*SHOPR.length)|0],th=S*(area>=4?.42:.3)+l*S*.05,fy=key==='2x1'?.08:.1,fd=key==='1x2'?.32:.42;
  const bx=x+W*.05,by=y+H*fy,bw=W*.9,bd=H*fd;block(c,bx,by,bw,bd,th,rf,sw);
  wins(c,bx+bw*.04,by+bd-th*.9,bw*.92,th*.4,Math.max(2,Math.round(bw/S*3)),1);awn(c,bx,by+bd-th*.45,bw,S*.08,col);
  Rc(c,bx+bw*.44,by+bd-th*.32,bw*.12,th*.32,'#5a6a7a');RR(c,bx+bw*.28,by-th+bd*.2,bw*.44,Math.min(bd*.5,S*.2),S*.04,col);
  park(fy+fd+.05,.95-(fy+fd+.05));return}
 // industry
 lotSurface(c,x+S*.03,y+S*.03,W-S*.06,H-S*.06,dn?'#bdb4a0':'#cfc6b2');
 if(tech[a]){techLot(c,a,x,y,W,H,S,l,t);return}
 if(false){
  green(.05,.06,.4,.32);for(let k=0;k<4;k++)RR(c,x+W*(.52+(k%2)*.22),y+H*(.08+(k>>1)*.16),W*.18,H*.12,2,'#2b4c86');
  tw(.08,.5,.5,.4,S*(.3+l*.1),'#e6f0f2','#9cc7cf');tw(.62,.6,.32,.3,S*(.25+l*.08),'#e6f0f2','#9cc7cf');Ci(c,x+W*.33,y+H*.5-S*(.3+l*.1)+H*.2,S*.1,'#3d8bfd');return}
 if(area>=2){indLot(c,a,x,y,W,H,S,t);return}
 if(!dn){ // warehouses with loading docks and trucks
  const th=S*(.3+l*.05),bx=x+W*.05,by=y+H*.3,bw=W*.66,bd=H*.6,n=Math.max(2,Math.round(bw/S*3));
  for(let k=0;k<3;k++)Rc(c,x+W*(.08+k*.07),y+H*.12,S*.12,S*.12,'#b8864f');chim(c,x+W*.12,y+H*.04,S,t);block(c,bx,by,bw,bd,th,'#b7a58b','#ddd2bc');
  for(let k=0;k<n;k++){c.fillStyle='#8f7f66';A(c,bx+bw/2,by-th+bd*.4);c.beginPath();const sx=bx+k*bw/n;c.moveTo(sx,by-th+bd*.6);c.lineTo(sx+bw/n,by-th+bd*.6);c.lineTo(sx+bw/n,by-th+bd*.2);c.fill();
   Rc(c,sx+bw/n*.2,by+bd-th*.7,bw/n*.6,th*.7,'#6d6458')}
  for(let k=0;k<Math.min(3,h+1);k++){const ty=y+H*(.3+k*.6/Math.min(3,h+1));RR(c,x+W*.76,ty,W*.2,S*.18,S*.03,'#f4f2ec');Rc(c,x+W*.76,ty,W*.06,S*.18,['#e5484d','#3d8bfd','#3fb85c'][k%3])}
  return}
 // heavy industry: sheds, tanks and smokestacks
 const th=S*(.4+l*.08);
 if(h>=2)block(c,x+W*.05,y+H*.12,W*.44,H*.28,S*.35,'#b85a46','#e3d7bf');
 for(let k=0;k<h;k++){const cy=y+H*((k+.5)/h);Ci(c,x+W*.82,cy,S*.3,'#7d868f');Ci(c,x+W*.82,cy,S*.24,'#c4ccd3')}
 const n=Math.min(4,1+Math.floor(area/3));for(let k=0;k<n;k++){const cx=x+W*(.1+k*.5/n),ay=y+H*.25,ch=S*(.75+l*.12);
  withBB(c,cx+S*.07,ay,()=>{Rc(c,cx,ay-ch,S*.14,ch,'#9a5b47');Rc(c,cx,ay-ch+S*.1,S*.14,S*.06,'#e8e2d8');smoke(c,cx+S*.07,ay-ch,S,t+k*.3,'#6b6b6b',1.6)})}
 c.strokeStyle='#7a8088';c.lineWidth=Math.max(1,S*.06);c.beginPath();c.moveTo(x+W*.6,y+H*.7);c.lineTo(x+W*.82,y+H*.7);c.stroke();
 block(c,x+W*.05,y+H*.5,W*.6,H*.44,th,'#9aa3ab','#c9b8a0');
 const m=Math.max(2,Math.round(W*.6/S*2.5));A(c,x+W*.35,y+H*.5-th+H*.2);for(let k=0;k<m;k++){c.fillStyle='#7d868f';c.beginPath();const sx=x+W*.05+k*W*.6/m;c.moveTo(sx,y+H*.5-th+H*.44*.7);c.lineTo(sx+W*.6/m,y+H*.5-th+H*.44*.7);c.lineTo(sx+W*.6/m,y+H*.5-th+H*.44*.2);c.fill()}
 wins(c,x+W*.08,y+H*.94-th*.7,W*.54,th*.3,Math.max(2,Math.round(W/S*2)),1)}
/* planned communities for big light-residential lots: 1 lakeside cottages, 2 village green with terraced houses, 3 golf community with bungalows (0 is the cul-de-sac village) */
function pcHouse(c,px,py,hs,hd,hh2,col,rf,S,rh,chim){box3(c,px,py,hs,hd,0,hh2,col,shade(col,-.1),1);faceDo(c,px,py,hs,hd,()=>{const fy=py+hd;c.fillStyle='#bfe0f5';for(const f of [.1,.68])c.fillRect(px+hs*f,fy-hh2*.75,hs*.2,hh2*.35);c.fillStyle='#ffffff';for(const f of [.1,.68])c.fillRect(px+hs*f,fy-hh2*.42,hs*.2,Math.max(1,hh2*.05));c.fillStyle=shade(col,-.45);c.fillRect(px+hs*.42,fy-hh2*.58,hs*.15,hh2*.58)});
 gable(c,px,py,hs,hd,hh2,rh||S*.16,rf,shade(rf,-.15),col);if(chim)box3(c,px+hs*.75,py+hd*.3,S*.05,S*.05,hh2,(rh||S*.16)+S*.04,'#9c4f30','#7d3d25',0)}
function plannedComm(c,a,x,y,W,H,S,t,l,pv){const T0=TINT;TINT=null;const D=DS(),X=f=>x+W*f,Y=f=>y+H*f,pc=(k,A)=>A[(hh(a,k)*A.length)|0],lw2=Math.max(.8,S*.015),m=Math.min(W,H);
 const COLS=['#f3ead8','#cfe3f0','#f2d6d0','#e3efd6','#f5e6b8','#d9d0ec','#f0dcc4','#cfe8e4'],ROOFS=['#5d6b7a','#8a4a3a','#3f5a4a','#6b5a4a','#4a5570','#7a3f3f'],gm=(fn)=>{setM(c,GM);fn();CURM=null};
 const walker=(path,k,sp,col)=>{const u=((t*sp+hh(a+k,930))%1+1)%1,[px,py]=path(u);D.add(px,py,()=>zPpl(c,px,py,S,col))};
 if(pv===1){/* lakeside: cottages with docks round a lake, a boardwalk, a boathouse, an island gazebo, boats, ducks and someone fishing */
  lotSurface(c,X(.03),Y(.03),W*.94,H*.94,'#8fd16a');const lx=X(.5),ly=Y(.52),rx=W*.3,ry=H*.23;
  gm(()=>{c.strokeStyle='#e3d3a8';c.lineWidth=Math.max(2,S*.12);c.beginPath();c.ellipse(lx,ly,rx+S*.32,ry+S*.3,0,0,7);c.stroke();c.fillStyle='#d9c99a';c.beginPath();c.ellipse(lx,ly,rx+S*.08,ry+S*.08,0,0,7);c.fill();c.fillStyle='#4fa8de';c.beginPath();c.ellipse(lx,ly,rx,ry,0,0,7);c.fill();c.fillStyle='#6cbbe8';c.beginPath();c.ellipse(lx,ly,rx*.7,ry*.65,0,0,7);c.fill();
   c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1;for(let k=0;k<5;k++){const ph=(t*.3+k*.2)%1,wx=lx+Math.cos(k*1.7)*rx*.5,wy=ly+Math.sin(k*1.7)*ry*.5;c.beginPath();c.moveTo(wx-S*.1*ph,wy);c.lineTo(wx+S*.1*ph,wy);c.stroke()}
   c.fillStyle='#7fcf5f';c.beginPath();c.ellipse(lx+rx*.15,ly-ry*.05,S*.3,S*.22,0,0,7);c.fill()});
  D.add(lx+rx*.15,ly-ry*.05,()=>{const gx=lx+rx*.15,gy=ly-ry*.05;for(let k=0;k<6;k++){const an=k*Math.PI/3;seg(c,P(gx+Math.cos(an)*S*.14,gy+Math.sin(an)*S*.1,0),P(gx+Math.cos(an)*S*.14,gy+Math.sin(an)*S*.1,S*.22),'#f7f3ea',lw2)}cyl(c,gx,gy,S*.18,S*.04,'#2f6f5a',0,S*.22);cyl(c,gx,gy,S*.1,S*.05,'#245a46',0,S*.26)});
  /* boathouse */D.add(X(.82),Y(.5),()=>{box3(c,X(.76),Y(.44),S*.4,S*.32,0,S*.26,'#a0703f','#7d5530',1);gable(c,X(.76),Y(.44),S*.4,S*.32,S*.26,S*.14,'#3f5a4a','#2f4a3a','#a0703f');faceDo(c,X(.76),Y(.44),S*.4,S*.32,()=>{c.fillStyle='#3a2a1f';c.fillRect(X(.76)+S*.1,Y(.44)+S*.32-S*.2,S*.2,S*.2)})});
  /* boats: a sailing dinghy and two rowing boats going round */
  for(let k=0;k<3;k++){const an=t*(.12+k*.05)*(k%2?-1:1)+k*2.1,px=lx+Math.cos(an)*rx*(.55+k*.1),py=ly+Math.sin(an)*ry*(.5+k*.1),col=['#ffffff','#e5484d','#f5c518'][k];
   D.add(px,py,()=>{box3(c,px-S*.1,py-S*.04,S*.2,S*.08,0,S*.04,col,shade(col,-.25),0);if(!k){const b=P(px,py,S*.05),tp=P(px,py,S*.42),r2=P(px+S*.16,py,S*.07);scr(c,()=>{c.fillStyle='#ffffff';c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(tp[0],tp[1]);c.lineTo(r2[0],r2[1]);c.fill();c.strokeStyle='#8a5a3c';c.lineWidth=1;c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(tp[0],tp[1]);c.stroke()})}else{zPpl(c,px,py,S*.8,CROWD[(a+k)%CROWD.length]);const o=Math.sin(t*4+k)*S*.06;seg(c,P(px-S*.12,py+o,S*.03),P(px+S*.12,py-o,S*.03),'#8a5a3c',Math.max(1,S*.015))}})}
  for(let k=0;k<4;k++){const an=t*.25+k*.4,px=lx-rx*.4+Math.cos(an)*S*.15+k*S*.06,py=ly+ry*.3+Math.sin(an)*S*.08;D.add(px,py,()=>{sdot(c,P(px,py,S*.02),Math.max(1,S*.03),'#ffffff');sdot(c,P(px+S*.03,py,S*.05),Math.max(.8,S*.018),k?'#ffffff':'#2f8a3f')})}
  /* cottages round the lake, each with a dock to the water */
  const nx=Math.max(3,Math.round(W/S*.95));let k=0;const cot=(px,py,dock)=>{const kk=k++,col=COLS[(hh(a+kk,931)*COLS.length)|0],rf=ROOFS[(hh(a+kk,932)*ROOFS.length)|0],hs=S*.46,hd=S*.38;
   D.add(px+hs/2,py+hd/2,()=>{pcHouse(c,px,py,hs,hd,S*.24,col,rf,S,S*.18,1);box3(c,px-S*.04,py+hd,hs+S*.08,S*.08,0,S*.03,'#c9a27a','#a07850',0)});if(hh(a+kk,933)<.5)D.add(px-S*.08,py+hd*.5,()=>treeAt(c,px-S*.08,py+hd*.5,S*.1));
   if(dock){const dx=px+hs*.5;D.add(dx,ly-ry*.8,()=>{const top=py<ly,y0=top?ly-ry*Math.sqrt(Math.max(0,1-((dx-lx)/rx)**2))-S*.12:0,y1=top?y0+S*.4:0;if(!top)return;box3(c,dx-S*.05,y0,S*.1,S*.4,0,S*.03,'#b98a5a','#8a6040',0);for(const f2 of [0,1])seg(c,P(dx-S*.05+f2*S*.1,y1,-S*.04),P(dx-S*.05+f2*S*.1,y1,S*.03),'#6b4a30',1);if(hh(a+kk,934)<.4){zPpl(c,dx,y1,S,'#3d8bfd');const sw=Math.sin(t*.7+kk)*S*.02;seg(c,P(dx+S*.03,y1,S*.18),P(dx+S*.25,y1+S*.12+sw,S*.3),'#5a4030',1)}})}};
  for(let q=0;q<nx;q++){cot(X(.05)+W*.9*(q+.15)/nx,Y(.04),q%2===0);if(Math.abs((q+.5)/nx-.5)>.15)cot(X(.05)+W*.9*(q+.15)/nx,Y(.84),q%2===1)}
  for(const fy of [.36,.56])cot(X(.04),Y(fy),0);
  walker(u=>[lx+Math.cos(u*6.283)*(rx+S*.32),ly+Math.sin(u*6.283)*(ry+S*.3)],1,.02,'#e5484d');walker(u=>[lx+Math.cos(-u*6.283)*(rx+S*.32),ly+Math.sin(-u*6.283)*(ry+S*.3)],2,.015,'#7a5cd6');
  for(const [fx,fy] of [[.15,.3],[.88,.3],[.15,.75],[.85,.75],[.3,.8]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.13))}
 else if(pv===2){/* village green: rows of terraced houses in bright colours face a green with crossing paths, a bandstand with a band, a hall with a steeple, a café and a market */
  lotSurface(c,X(.02),Y(.02),W*.96,H*.96,'#d9d4c8');Rc(c,X(.18),Y(.24),W*.64,H*.52,'#7fcf5f');gm(()=>{c.strokeStyle='#e3d3a8';c.lineWidth=Math.max(1.5,S*.08);c.beginPath();c.moveTo(X(.18),Y(.24));c.lineTo(X(.82),Y(.76));c.moveTo(X(.82),Y(.24));c.lineTo(X(.18),Y(.76));c.stroke();c.beginPath();c.ellipse(X(.5),Y(.5),S*.42,S*.38,0,0,7);c.fillStyle='#e3d3a8';c.fill()});
  const row=(fx,fy,fw,fd,n,k0,horiz)=>{for(let q=0;q<n;q++){const k=k0+q,col=pc(940+k,['#f28c8c','#8cc8f2','#f2d48c','#a8e0a0','#d4a8f2','#f2b48c','#f7f3ea','#8ce0d4']),rf=pc(960+k,ROOFS),h2=S*(.32+hh(a+k,961)*.12);
    const px=horiz?X(fx)+W*fw*q/n:X(fx),py=horiz?Y(fy):Y(fy)+H*fd*q/n,pw=horiz?W*fw/n:W*fw,pd=horiz?H*fd:H*fd/n;D.add(px+pw/2,py+pd/2,()=>{pcHouse(c,px,py,pw,pd,h2,col,rf,S,S*.15,q%2===0);if(hh(a+k,962)<.4)box3(c,px+pw*.2,py+pd,pw*.6,S*.06,h2*.35,S*.02,'#2b2f36','#1d2026',0)})}};
  const n=Math.max(4,Math.round(W/S*1.4));row(.04,.04,.92,.14,n,0,1);row(.04,.82,.92,.14,n,20,1);const nv=Math.max(2,Math.round(H/S*.9));row(.04,.26,.1,.48,nv,40,0);
  /* hall with a steeple on the east side */D.add(X(.9),Y(.5),()=>{const hx=X(.85),hy=Y(.36),hw=W*.12,hd=H*.28,h2=S*.4;box3(c,hx,hy,hw,hd,0,h2,'#f7f3ea','#ddd6c8',1);gable(c,hx,hy,hw,hd,h2,S*.2,'#5d6b7a','#4a5570','#f7f3ea');
   box3(c,hx+hw*.25,hy+hd*.75,hw*.5,hw*.5,0,h2+S*.45,'#f7f3ea','#ddd6c8',0);const b=P(hx+hw*.5,hy+hd*.75+hw*.25,h2+S*.45),tp=P(hx+hw*.5,hy+hd*.75+hw*.25,h2+S*.95);scr(c,()=>{c.fillStyle='#5d6b7a';c.beginPath();c.moveTo(b[0]-hw*.3,b[1]);c.lineTo(tp[0],tp[1]);c.lineTo(b[0]+hw*.3,b[1]);c.fill()});sdot(c,P(hx+hw*.5,hy+hd*.75+hw*.5,h2+S*.3),Math.max(1.5,S*.05),'#f5c518')});
  /* bandstand with a band and listeners */D.add(X(.5),Y(.5),()=>{const bx=X(.5),by=Y(.5);cyl(c,bx,by,S*.26,S*.06,'#f7f3ea',0,0);for(let k=0;k<8;k++){const an=k*Math.PI/4;seg(c,P(bx+Math.cos(an)*S*.22,by+Math.sin(an)*S*.2,S*.06),P(bx+Math.cos(an)*S*.22,by+Math.sin(an)*S*.2,S*.34),'#ffffff',lw2)}
   for(let k=0;k<3;k++){const an=k*2.1+.5;zPpl(c,bx+Math.cos(an)*S*.1,by+Math.sin(an)*S*.08,S*.9,['#e5484d','#3d8bfd','#2b2f36'][k])}cyl(c,bx,by,S*.3,S*.05,'#c0392b',0,S*.34);cyl(c,bx,by,S*.16,S*.06,'#a93226',0,S*.39);
   const q=P(bx+S*.05,by,S*.55+Math.abs(Math.sin(t*3))*S*.08);scr(c,()=>{c.fillStyle='#2b2f36';c.font='700 '+Math.max(6,S*.14)+'px Fredoka';c.fillText('♪',q[0],q[1])})});
  for(let k=0;k<6;k++){const an=k*1.05+.3,px=X(.5)+Math.cos(an)*S*.55,py=Y(.5)+Math.sin(an)*S*.45;D.add(px,py,()=>zPpl(c,px,py,S,CROWD[(a+k)%CROWD.length]))}
  /* café with umbrellas and a small market */for(let q=0;q<3;q++)D.add(X(.24+q*.07),Y(.3),()=>zUmb(c,X(.24+q*.07),Y(.3),S*.6,pc(970+q,['#e5484d','#3fb85c','#3d8bfd','#f5c518']),t));
  for(let q=0;q<3;q++)D.add(X(.62+q*.06),Y(.7),()=>{const mx=X(.6+q*.06),my=Y(.66),col=pc(975+q,['#e5484d','#3fb85c','#f28c28','#3d8bfd']);box3(c,mx,my,S*.22,S*.16,0,S*.12,'#c9a27a','#a07850',0);box3(c,mx-S*.02,my-S*.02,S*.26,S*.2,S*.24,S*.02,col,shade(col,-.2),0);for(const f of [0,1])seg(c,P(mx+f*S*.22,my+S*.16,0),P(mx+f*S*.22,my+S*.16,S*.24),'#8a5a3c',1)});
  for(const [fx,fy] of [[.26,.6],[.72,.32],[.35,.38],[.66,.6],[.22,.45]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.15));for(const [fx,fy] of [[.18,.24],[.82,.24],[.18,.76],[.82,.76]])D.add(X(fx),Y(fy),()=>uLamp(c,X(fx),Y(fy),S,t));
  walker(u=>[X(.18+.64*u),Y(.24+.52*u)],3,.03,'#3fb85c');walker(u=>[X(.82-.64*u),Y(.24+.52*u)],4,.025,'#f28c28');walker(u=>[X(.06+.88*u),Y(.21)],5,.02,'#7a5cd6');walker(u=>[X(.94-.88*u),Y(.79)],6,.022,'#e5484d');
  if(hh(a,980)>.3){const u=(t*.04)%1;dog(c,X(.2+.6*u),Y(.79),S*.07,t,1)}}
 else{/* golf community: a fairway winding past a pond and bunker to a flag green, a cart path with moving golf carts, golfers, a clubhouse with a veranda and low bungalows with flower beds */
  lotSurface(c,X(.02),Y(.02),W*.96,H*.96,'#7fc65a');const p0=[X(.18),Y(.68)],p1=[X(.45),Y(.2)],p2=[X(.78),Y(.5)],B=(u,o=0)=>{const v=1-u;return [v*v*p0[0]+2*v*u*p1[0]+u*u*p2[0],v*v*p0[1]+2*v*u*p1[1]+u*u*p2[1]+o]};
  gm(()=>{c.lineCap='round';c.strokeStyle='#a8e07a';c.lineWidth=H*.2;c.beginPath();c.moveTo(p0[0],p0[1]);c.quadraticCurveTo(p1[0],p1[1],p2[0],p2[1]);c.stroke();for(let k=0;k<8;k++){c.strokeStyle=k%2?'#a8e07a':'#b5e88a';c.lineWidth=H*.2;const u0=k/8,u1=(k+.5)/8,a0=B(u0),a1=B(u1);c.beginPath();c.moveTo(a0[0],a0[1]);c.lineTo(a1[0],a1[1]);c.stroke()}
   c.strokeStyle='#c9ccd1';c.lineWidth=Math.max(1.5,S*.07);c.beginPath();c.moveTo(p0[0],p0[1]+H*.14);c.quadraticCurveTo(p1[0],p1[1]+H*.14,p2[0],p2[1]+H*.14);c.stroke();
   c.fillStyle='#c8f09a';c.beginPath();c.ellipse(p2[0],p2[1],S*.5,S*.38,0,0,7);c.fill();c.fillStyle='#ecd9a4';c.beginPath();c.ellipse(p2[0]-S*.55,p2[1]-S*.35,S*.22,S*.14,.4,0,7);c.fill();
   c.fillStyle='#4fa8de';c.beginPath();c.ellipse(X(.4),Y(.52),S*.42,S*.26,-.3,0,7);c.fill();c.fillStyle='#b5e88a';c.fillRect(p0[0]-S*.2,p0[1]-S*.12,S*.4,S*.24);c.fillStyle='#2b2f36';c.beginPath();c.ellipse(p2[0]+S*.12,p2[1]+S*.05,S*.03,S*.02,0,0,7);c.fill()});
  D.add(p2[0]+S*.12,p2[1]+S*.05,()=>{const fx=p2[0]+S*.12,fy=p2[1]+S*.05,tp=P(fx,fy,S*.55),wv=Math.sin(t*4)*S*.04;seg(c,P(fx,fy,0),tp,'#f7f3ea',Math.max(1,S*.02));scr(c,()=>{c.fillStyle='#e5484d';c.beginPath();c.moveTo(tp[0],tp[1]);c.lineTo(tp[0]+S*.2,tp[1]+S*.05+wv);c.lineTo(tp[0],tp[1]+S*.12);c.fill()})});
  /* golfers: one swinging on the tee, two on the green */{const gx=p0[0],gy=p0[1];D.add(gx,gy,()=>{zPpl(c,gx,gy,S,'#3d8bfd');const an=Math.sin(t*1.5)*1.6,q0=P(gx+S*.03,gy,S*.14),q1=P(gx+S*.03+Math.sin(an)*S*.18,gy,S*.14-Math.cos(an)*S*.14);seg(c,q0,q1,'#9aa0a8',Math.max(1,S*.012))})}
  for(const [ox,oy,col] of [[-.25,.12,'#e5484d'],[.3,-.1,'#f7f3ea']])D.add(p2[0]+S*ox,p2[1]+S*oy,()=>zPpl(c,p2[0]+S*ox,p2[1]+S*oy,S,col));
  for(let k=0;k<2;k++){const u=k?1-((t*.035)%1):(t*.035+.5)%1,[cx,cy]=B(u,H*.14);D.add(cx,cy,()=>{box3(c,cx-S*.09,cy-S*.06,S*.18,S*.12,S*.02,S*.07,'#f7f3ea','#ddd6c8',0);for(const f of [0,1])seg(c,P(cx-S*.07+f*S*.14,cy,S*.09),P(cx-S*.07+f*S*.14,cy,S*.22),'#9aa0a8',1);box3(c,cx-S*.1,cy-S*.07,S*.2,S*.14,S*.22,S*.02,k?'#3fb85c':'#e5484d',k?'#2f8a3f':'#c0392b',0);zPpl(c,cx,cy,S*.8,CROWD[k+3])})}
  /* clubhouse with a veranda */D.add(X(.12),Y(.4),()=>{const hx=X(.04),hy=Y(.26),hw=W*.16,hd=H*.2,h2=S*.32;box3(c,hx,hy,hw,hd,0,h2,'#f7f3ea','#ddd6c8',1);faceDo(c,hx,hy,hw,hd,()=>{const fy=hy+hd;c.fillStyle='#bfe0f5';for(let q=0;q<4;q++)c.fillRect(hx+hw*(.08+q*.23),fy-h2*.75,hw*.14,h2*.5)});gable(c,hx,hy,hw,hd,h2,S*.18,'#3f5a4a','#2f4a3a','#f7f3ea');
   box3(c,hx+hw,hy,S*.22,hd,S*.02,S*.02,'#b98a5a','#8a6040',0);for(let q=0;q<4;q++)seg(c,P(hx+hw+S*.2,hy+hd*(q+.5)/4,0),P(hx+hw+S*.2,hy+hd*(q+.5)/4,S*.26),'#ffffff',lw2);box3(c,hx+hw,hy,S*.24,hd,S*.26,S*.03,'#3f5a4a','#2f4a3a',0)});
  for(let q=0;q<2;q++)D.add(X(.2),Y(.3+q*.08),()=>zUmb(c,X(.2),Y(.3+q*.08),S*.5,'#3fb85c',t));
  /* bungalows along the top and bottom, low and wide, with flower beds */const nb=Math.max(3,Math.round(W/S*.85));for(const fy of [.03,.85])for(let q=0;q<nb;q++){const k=q+(fy>.5?20:0),px=X(.28)+W*.7*q/nb,py=Y(fy),hs=W*.6/nb,hd=S*.36,col=pc(990+k,COLS),rf=pc(1010+k,ROOFS);if(fy<.5&&px+hs>p1[0]-S*.3&&px<p1[0]+S*.3&&py+hd>Y(.15))continue;
   D.add(px+hs/2,py+hd/2,()=>{pcHouse(c,px,py,hs,hd,S*.2,col,rf,S,S*.1,0);box3(c,px+hs*.05,fy<.5?py+hd+S*.02:py-S*.08,hs*.9,S*.06,0,S*.03,'#6b4a30','#5a3a20',0)});for(let r=0;r<4;r++)sdot(c,P(px+hs*(.15+r*.22),fy<.5?py+hd+S*.05:py-S*.05,S*.05),Math.max(1,S*.025),['#e5484d','#f5c518','#ff8fb3','#ffffff'][r]);
   if(hh(a+k,1030)<.35){const cx2=px+hs*.85,cy2=fy<.5?py+hd+S*.18:py-S*.24;D.add(cx2,cy2,()=>{box3(c,cx2-S*.07,cy2-S*.05,S*.14,S*.1,S*.02,S*.06,'#f7f3ea','#ddd6c8',0);box3(c,cx2-S*.08,cy2-S*.06,S*.16,S*.12,S*.18,S*.015,'#ffffff','#ddd',0)})}}
  for(const [fx,fy] of [[.3,.3],[.6,.68],[.9,.2],[.9,.7],[.55,.36],[.25,.82]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.14));walker(u=>B(u,H*.18),7,.015,'#f5c518');walker(u=>B(1-u,H*.18),8,.012,'#7a5cd6')}
 D.run();TINT=T0;return true}
function estate(c,a,x,y,W,H,S,t,w,h,l,r){const area=w*h;
 const lc=LAWNC[(hh(a,600)*LAWNC.length)|0];lotSurface(c,x+S*.04,y+S*.04,W-S*.08,H-S*.08,lc);for(let k=1;k<h*4-1;k+=2)Rc(c,x+S*.06,y+k*S/4,W-S*.12,S/4,shade(lc,.05));
 {const ft=fenceType(a,1)||2;yardFence(c,x,y,W,H,S,ft,x+W*.42,x+W*.58)}
 const used={},wall=HWALL[(hh(a,23)*HWALL.length)|0],occ=new Uint8Array(area),D=DS();
 const hcw=w>=3?2:w===2&&hh(a,170)<.5?2:1,hx=(hh(a,172)*(w-hcw+1))|0,hy=h-1;for(let k=0;k<hcw;k++)occ[hy*w+hx+k]=1;
 const sc=(1+(l-1)*.1)*(M.lval[a]>75?1.15:1),hw=S*(hcw===2?1.2:.46)*sc,hd=S*(area>=9?.34:.26)*sc,th=S*(.3+l*.06)*.6*(area>=9?1.5:area>=4?1.2:1);
 const hx0=x+(hx+hcw/2)*S-hw/2-S*.1,hy0=y+hy*S+S*.62-hd,dx=hx0+hw+S*.06;
 Rc(c,dx,hy0+hd*.2,S*.14,y+H-(hy0+hd*.2)-S*.04,'#c4c6c9');if(Math.sin(t*.12+a)<.75)miniCar(c,dx+S*.02,hy0+hd*.35,S*.1,S*.17,['#e5484d','#3d8bfd','#f5c518','#fff'][a%4],1);
 D.add(hx0+hw/2,hy0+hd/2,()=>lhouse(c,hx0,hy0,hw,hd,th,wall,r[0],r[1],a,l,t));
 let pools=0;const maxP=(area>=9?2:1)+(M.lval[a]>75?1:0),pp=M.lval[a]>70?.45:.28;
 for(let cy=0;cy<h;cy++)for(let cx=0;cx<w;cx++){const j=cy*w+cx;if(occ[j])continue;occ[j]=1;const f=hh(a*31+j*7,77),sd=a*17+j*5,x0=x+cx*S,y0=y+cy*S;
  if(f<pp&&pools<maxP&&l>=2){let cw=S;if(cx+1<w&&!occ[j+1]&&hh(sd,78)<.5){occ[j+1]=1;cw=2*S}pools++;bigPool(c,D,x0+S*.06,y0+S*.08,cw-S*.12,S*.84,S,t,sd);continue}
  let v=(hh(sd,79)*11)|0;if(area>=6&&hh(sd,84)<.35||used[v]&&v!==1&&v!==10)v=hh(sd,85)<.5?1:10;used[v]=1; /* big estates keep plenty of open lawn and trees, and one of each building at most */
  estFeat(c,D,v,x0,y0,S,t,sd,l,area)}
 D.run();
 if(hh(a,22)>.3){const p=Math.sin(t*.8+a),dir=Math.cos(t*.8+a)>0?1:-1;dog(c,x+W*(.35+p*.25),y+H-S*.06,S*.07,t,dir)}
 if(fam[a]){Ci(c,x+W*.9,y+H-S*.06,S*.05,'#ff6b4a');Ci(c,x+W*.84,y+H-S*.05,S*.04,'#3d8bfd')}}
/* one square of a home estate: vegetable patch, orchard, duck pond, tennis court, guest cottage, barn and paddock, play area, gazebo, rose garden, greenhouse or lawn */
function estFeat(c,D,v,x0,y0,S,t,s,l,area){const lw=Math.max(.7,S*.015),add=(px,py,fn)=>D.add(px,py,fn),X=f=>x0+S*f,Y=f=>y0+S*f;
 if(v===3&&l<2)v=10;if(v===5&&area<4)v=1;
 if(v===0){Rc(c,X(.12),Y(.12),S*.76,S*.7,'#9b7653');for(let r=0;r<4;r++){Rc(c,X(.16),Y(.16+r*.17),S*.68,S*.06,'#7a5a3a');for(let m=0;m<6;m++)Ci(c,X(.2+m*.11),Y(.19+r*.17),S*.035,['#3fa860','#e5484d','#f5c518','#2f8a3f'][r])}
  add(X(.5),Y(.5),()=>{seg(c,P(X(.5),Y(.5),0),P(X(.5),Y(.5),S*.24),'#8a5f3a',lw*1.5);seg(c,P(X(.43),Y(.5),S*.17),P(X(.57),Y(.5),S*.17),'#c0392b',lw*2);zDot(c,X(.5),Y(.5),S*.26,S*.03,'#f5d6a0');zDot(c,X(.5),Y(.5),S*.29,S*.03,'#6b4a30')})}
 else if(v===1){lotSurface(c,X(.08),Y(.08),S*.84,S*.84,'#63c24c');for(const [a,b] of [[.28,.28],[.72,.28],[.28,.72],[.72,.72]])add(X(a),Y(b),()=>treeAt(c,X(a),Y(b),S*.13))}
 else if(v===2){prim(c,X(.5),Y(.5),()=>{c.fillStyle='#c9b58a';c.beginPath();c.ellipse(X(.5),Y(.5),S*.38,S*.3,0,0,7);c.fill();c.fillStyle='#5aa8d8';c.beginPath();c.ellipse(X(.5),Y(.5),S*.33,S*.25,0,0,7);c.fill()});
  for(const [a,b] of [[.32,.42],[.62,.62],[.4,.66]])Ci(c,X(a),Y(b),S*.035,'#3fa860');const q=t*.4+s,dx=X(.5+Math.cos(q)*.2),dy=Y(.5+Math.sin(q)*.13);Ci(c,dx,dy,S*.032,'#fff');Ci(c,dx+S*.025,dy-S*.012,S*.016,'#2f8a3f');
  for(let k=0;k<4;k++)add(X(.78+k*.03),Y(.3+k*.02),()=>seg(c,P(X(.78+k*.03),Y(.3+k*.02),0),P(X(.78+k*.03),Y(.3+k*.02),S*.12),'#5f8a3a',lw))}
 else if(v===3){Rc(c,X(.06),Y(.06),S*.88,S*.88,'#3f8a5f');Rc(c,X(.16),Y(.18),S*.68,S*.64,['#4a7fc9','#c96f4a','#3fa860'][(hh(s,5)*3)|0]);
  prim(c,X(.5),Y(.5),()=>{c.strokeStyle='#fff';c.lineWidth=lw;c.strokeRect(X(.2),Y(.22),S*.6,S*.56);c.beginPath();c.moveTo(X(.5),Y(.22));c.lineTo(X(.5),Y(.78));c.stroke()});
  const b=Math.sin(t*2+s);Ci(c,X(.5+b*.25),Y(.4+Math.cos(t*2+s)*.1),S*.018,'#e8f542');add(X(.5),Y(.5),()=>box3(c,X(.12),Y(.49),S*.76,S*.012,0,S*.06,'rgba(255,255,255,.85)','#eee',0))}
 else if(v===4){const wc=HWALL[(hh(s,6)*HWALL.length)|0],rf=ROOF[(hh(s,7)*ROOF.length)|0];Rc(c,X(.45),Y(.66),S*.1,S*.3,'#e3dccb');
  add(X(.47),Y(.48),()=>{box3(c,X(.22),Y(.3),S*.5,S*.36,0,S*.2,wc,shade(wc,.15),1);gable(c,X(.22),Y(.3),S*.5,S*.36,S*.2,S*.12,rf[0],rf[1],wc)});for(const a of [.14,.82])add(X(a),Y(.8),()=>treeAt(c,X(a),Y(.8),S*.08))}
 else if(v===5){const posts=[];for(let k=0;k<=4;k++){posts.push([.5+k*.1,.5],[.5+k*.1,.9],[.5,.5+k*.1],[.9,.5+k*.1])}Rc(c,X(.5),Y(.5),S*.4,S*.4,'#b5c96a');
  add(X(.7),Y(.7),()=>{for(const [a,b] of posts)seg(c,P(X(a),Y(b),0),P(X(a),Y(b),S*.06),'#fff',lw);const q=t*.3+s,hx=X(.66+Math.cos(q)*.1),hy=Y(.7+Math.sin(q)*.08);box3(c,hx,hy,S*.12,S*.05,S*.04,S*.05,'#8a5f3a','#6b4a30',0);box3(c,hx+S*.1,hy,S*.04,S*.04,S*.08,S*.05,'#8a5f3a','#6b4a30',0)});
  add(X(.3),Y(.3),()=>{box3(c,X(.1),Y(.1),S*.36,S*.3,0,S*.24,'#b8463a','#8f342a',1);gable(c,X(.1),Y(.1),S*.36,S*.3,S*.24,S*.14,'#5a4a42','#463a33','#b8463a')})}
 else if(v===6){Rc(c,X(.12),Y(.14),S*.76,S*.72,'#ecd9a4');add(X(.35),Y(.35),()=>{box3(c,X(.2),Y(.22),S*.16,S*.16,0,S*.22,'#3d8bfd','#2f6fd0',0);box3(c,X(.2),Y(.22),S*.16,S*.16,S*.22,S*.04,'#e5484d','#c0392b',0);seg(c,P(X(.36),Y(.3),S*.18),P(X(.58),Y(.3),0),'#f5c518',Math.max(1.5,S*.04))});
  const sw=Math.sin(t*3+s)*.05;add(X(.7),Y(.65),()=>{for(const a of [.56,.84])seg(c,P(X(a),Y(.65),0),P(X(a),Y(.65),S*.2),'#555',lw);seg(c,P(X(.56),Y(.65),S*.2),P(X(.84),Y(.65),S*.2),'#555',lw);seg(c,P(X(.7),Y(.65),S*.2),P(X(.7+sw),Y(.65+sw),S*.06),'#555',lw*.7);zDot(c,X(.7+sw),Y(.65+sw),S*.06,S*.025,'#e5484d')});
  Ci(c,X(.3),Y(.72),S*.1,'#333');Ci(c,X(.3),Y(.72),S*.085,'#3fb85c')}
 else if(v===7){Rc(c,X(.45),Y(.08),S*.1,S*.84,'#e3dccb');Rc(c,X(.08),Y(.45),S*.84,S*.1,'#e3dccb');for(let k=0;k<10;k++){const a=k/10*Math.PI*2;Ci(c,X(.5+Math.cos(a)*.34),Y(.5+Math.sin(a)*.34),S*.035,['#ff8fa3','#f5c518','#c38bff','#fff'][k%4])}
  add(X(.5),Y(.5),()=>{cyl(c,X(.5),Y(.5),S*.2,S*.03,'#d9c4a0');for(let k=0;k<6;k++){const a=k/6*Math.PI*2;seg(c,P(X(.5+Math.cos(a)*.17),Y(.5+Math.sin(a)*.17),S*.03),P(X(.5+Math.cos(a)*.17),Y(.5+Math.sin(a)*.17),S*.22),'#f2f2f2',lw*1.4)}
   const pts=[];for(let k=0;k<8;k++){const a=k/8*Math.PI*2;pts.push(P(X(.5+Math.cos(a)*.24),Y(.5+Math.sin(a)*.24),S*.22))}const tp=P(X(.5),Y(.5),S*.36);scr(c,()=>{poly(c,pts,'#7a5a4a');for(let k=0;k<8;k++)poly(c,[pts[k],pts[(k+1)%8],tp],k<4?'#8f6a56':'#6b4e40')})})}
 else if(v===8){Rc(c,X(.08),Y(.46),S*.84,S*.08,'#e3dccb');for(const [a,b] of [[.1,.12],[.55,.12],[.1,.6],[.55,.6]]){Rc(c,X(a),Y(b),S*.35,S*.3,'#5fae4a');for(let k=0;k<6;k++)Ci(c,X(a+.06+(k%3)*.11),Y(b+.08+(k>2?.14:0)),S*.04,['#e5484d','#ff8fa3','#fff','#c0392b'][(k+((a*10)|0))%4])}
  add(X(.5),Y(.5),()=>{cyl(c,X(.5),Y(.5),S*.03,S*.12,'#d8d2c2');cyl(c,X(.5),Y(.5),S*.08,S*.02,'#d8d2c2',0,S*.12)})}
 else if(v===9){Rc(c,X(.08),Y(.62),S*.84,S*.28,'#9b7653');for(let k=0;k<7;k++)Ci(c,X(.14+k*.12),Y(.76),S*.04,'#3fa860');
  add(X(.5),Y(.35),()=>{box3(c,X(.16),Y(.16),S*.66,S*.36,0,S*.18,'rgba(210,240,250,.65)','rgba(160,210,235,.65)',0);gable(c,X(.16),Y(.16),S*.66,S*.36,S*.18,S*.1,'rgba(225,245,252,.8)','rgba(190,228,245,.8)','#bfe3f5')})}
 else{const k=(hh(s,8)*3)|0;add(X(.5),Y(.45),()=>treeAt(c,X(.5),Y(.45),S*.17));if(k===0)add(X(.3),Y(.75),()=>zBench(c,X(.3),Y(.75),S));else if(k===1){Ci(c,X(.3),Y(.75),S*.12,'#333');Ci(c,X(.3),Y(.75),S*.1,'#3d8bfd')}}}
/* swimming pools: lagoon, infinity, water slide, spa and cabana, lap pool, kidney with diving board, natural pond, fountain jets, L-shape with fire pit, pool party, rock grotto */
function bigPool(c,D,x0,y0,cw,cd,S,t,s){const add=(px,py,fn)=>D?D.add(px,py,fn):fn(),v=(hh(s,80)*11)|0,u=Math.min(cw,cd),m=u*.06,px=x0+m,py=y0+m,pw=cw-2*m,pd=cd-2*m,cx=px+pw/2,cy=py+pd/2;
 const wat=['#47b3ea','#3fc6e0','#5ab8f0','#2fa7d6','#4fd1d9'][(hh(s,81)*5)|0],deck=['#e9e4da','#d9c4a0','#c9ccd1','#b98a62','#f2efe8'][(hh(s,82)*5)|0],lw=Math.max(.6,u*.012),RG=['#ff6b4a','#f5c518','#ff8fa3','#3fb85c','#c38bff'];
 const shape=(col,fn)=>prim(c,cx,cy,()=>{c.fillStyle=col;c.beginPath();fn();c.fill()}),ell=(ex,ey,rx,ry)=>{c.moveTo(ex+rx,ey);c.ellipse(ex,ey,rx,ry,0,0,7)};
 const wave=(x1,x2,yy)=>prim(c,x1,yy,()=>{c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1;c.beginPath();for(let k=0;k<=8;k++){const qx=x1+(x2-x1)*k/8,qy=yy+Math.sin(t*3+k+s)*u*.015;k?c.lineTo(qx,qy):c.moveTo(qx,qy)}c.stroke()});
 const swim=(sx,sy,k)=>{const q=t*.5+k*2+s,qx=sx+Math.cos(q)*u*.05,qy=sy+Math.sin(q)*u*.03;Ci(c,qx,qy,u*.05,'rgba(255,255,255,.35)');Ci(c,qx,qy,u*.022,'#f0c8a0')};
 const ring=(rx,ry,col)=>{Ci(c,rx,ry,u*.045,col);Ci(c,rx,ry,u*.02,wat)};
 const lounger=(lx,ly,col)=>add(lx,ly,()=>{box3(c,lx,ly,u*.07,u*.15,0,u*.02,col,'#ddd',0);box3(c,lx,ly,u*.07,u*.04,u*.02,u*.04,col,'#ddd',0)});
 const umb=(ux,uy,col)=>add(ux,uy,()=>zUmb(c,ux,uy,u*1.2,col,t));
 const palm=(tx,ty,h)=>add(tx,ty,()=>{seg(c,P(tx,ty,0),P(tx+u*.03,ty,h),'#8a5f3a',Math.max(1,u*.025));const q=P(tx+u*.03,ty,h);scr(c,()=>{c.fillStyle='#3fa860';for(let k=0;k<6;k++){const a=k/6*Math.PI*2+Math.sin(t+s)*.1;c.beginPath();c.ellipse(q[0]+Math.cos(a)*u*.07,q[1]+Math.sin(a)*u*.035,u*.07,u*.022,a,0,7);c.fill()}})});
 if(v===0){shape('#ecd9a4',()=>ell(cx,cy,pw*.5,pd*.5));shape(wat,()=>{ell(cx-pw*.12,cy,pw*.32,pd*.36);ell(cx+pw*.18,cy+pd*.06,pw*.26,pd*.3)});Ci(c,cx+pw*.1,cy-pd*.04,u*.08,'#ecd9a4');
  for(let k=0;k<5;k++)Ci(c,cx+pw*(-.4+k*.2),cy+pd*(k%2?.4:-.4),u*.035,'#9aa3ab');swim(cx-pw*.2,cy+pd*.08,0);wave(cx-pw*.38,cx-pw*.05,cy+pd*.2);palm(cx+pw*.1,cy-pd*.04,u*.38)}
 else if(v===1){Rc(c,px,py,pw,pd,deck);Rc(c,px,py+pd*.06,pw,pd*.5,wat);Rc(c,px,py+pd*.56,pw,pd*.04,'#2f8fd0');wave(px+pw*.1,px+pw*.9,py+pd*.3);swim(px+pw*.3,py+pd*.3,1);
  for(let k=0;k<3;k++)lounger(px+pw*(.1+k*.2),py+pd*.68,['#fff','#f5c518','#ff8fa3'][k]);umb(px+pw*.85,py+pd*.8,'#e5484d')}
 else if(v===2){RR(c,px,py,pw,pd,u*.06,deck);RR(c,px+pw*.06,py+pd*.08,pw*.7,pd*.62,u*.08,wat);swim(px+pw*.3,py+pd*.4,2);ring(px+pw*(.45+Math.sin(t*.6+s)*.12),py+pd*.25,RG[s%5]);
  const tx=px+pw*.86,ty=py+pd*.8;add(tx,ty,()=>{box3(c,tx-u*.06,ty-u*.06,u*.12,u*.12,0,u*.26,'#f5c518','#e0a800',0);const a=P(tx,ty-u*.06,u*.26),b=P(px+pw*.55,py+pd*.5,0),mm=P(px+pw*.95,py+pd*.3,u*.14);
   scr(c,()=>{c.strokeStyle='#e5484d';c.lineWidth=Math.max(2,u*.05);c.lineCap='round';c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(mm[0],mm[1],b[0],b[1]);c.stroke();c.lineCap='butt'})})}
 else if(v===3){Rc(c,px,py,pw,pd,deck);Rc(c,px+pw*.06,py+pd*.08,pw*.56,pd*.5,wat);wave(px+pw*.1,px+pw*.58,py+pd*.3);const sx=px+pw*.8,sy=py+pd*.3;Ci(c,sx,sy,u*.13,'#d9d4c8');Ci(c,sx,sy,u*.1,'#8fe3f0');
  for(let k=0;k<5;k++){const a=t*4+k*1.3;Ci(c,sx+Math.cos(a)*u*.05,sy+Math.sin(a)*u*.04,u*.01,'#fff')}const bx=px+pw*.5,by=py+pd*.66,col=RG[(s+2)%5];
  add(bx+pw*.2,by+pd*.15,()=>{for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]])seg(c,P(bx+a*pw*.4,by+b*pd*.28,0),P(bx+a*pw*.4,by+b*pd*.28,u*.18),'#fff',lw);box3(c,bx,by,pw*.4,pd*.28,u*.18,u*.03,'#fff',col,0);box3(c,bx+pw*.05,by+pd*.05,pw*.12,pd*.18,0,u*.03,'#f2f2f2',col,0)})}
 else if(v===4){Rc(c,px,py,pw,pd,deck);Rc(c,px+pw*.04,py+pd*.25,pw*.92,pd*.42,wat);for(const q of [.39,.53])for(let k=0;k<12;k++)Rc(c,px+pw*(.05+k*.075),py+pd*q,pw*.05,Math.max(.6,u*.012),k%2?'#fff':'#e5484d');
  const f=(t*.12+hh(s,83))%1,g=f<.5?f*2:2-f*2;swim(px+pw*(.1+g*.8),py+pd*.32,3);for(let k=0;k<3;k++)lounger(px+pw*(.15+k*.3),py+pd*.74,'#fff')}
 else if(v===5){shape(deck,()=>ell(cx,cy,pw*.49,pd*.47));shape(wat,()=>{ell(cx-pw*.15,cy,pw*.25,pd*.32);ell(cx+pw*.15,cy+pd*.06,pw*.2,pd*.26)});wave(cx-pw*.35,cx+pw*.25,cy);
  const fx=cx+Math.sin(t*.5+s)*pw*.15,fy=cy+pd*.1;Ci(c,fx,fy,u*.045,'#ff8fa3');add(fx,fy,()=>{seg(c,P(fx,fy,u*.01),P(fx+u*.03,fy,u*.08),'#ff8fa3',Math.max(1,u*.02));zDot(c,fx+u*.03,fy,u*.09,u*.02,'#ff8fa3')});
  add(cx+pw*.32,cy-pd*.3,()=>{box3(c,cx+pw*.3,cy-pd*.42,u*.05,u*.2,u*.04,u*.015,'#fff','#ddd',0);box3(c,cx+pw*.3,cy-pd*.44,u*.05,u*.04,0,u*.04,'#9aa3ab','#7d868f',0)})}
 else if(v===6){shape('#c9b58a',()=>ell(cx,cy,pw*.48,pd*.46));shape('#5fb3a8',()=>ell(cx,cy,pw*.4,pd*.36));for(let k=0;k<12;k++){const a=k/12*Math.PI*2;Ci(c,cx+Math.cos(a)*pw*.43,cy+Math.sin(a)*pd*.4,u*.04,k%2?'#9aa3ab':'#b8bec4')}
  for(const [a,b] of [[-.2,-.1],[.15,.12],[-.05,.18]]){Ci(c,cx+pw*a,cy+pd*b,u*.04,'#3fa860');Ci(c,cx+pw*a,cy+pd*b,u*.012,'#ff8fa3')}Rc(c,cx+pw*.2,cy-pd*.08,pw*.3,u*.08,'#a0703f');swim(cx-pw*.1,cy,4)}
 else if(v===7){Rc(c,px,py,pw,pd,deck);RR(c,px+pw*.08,py+pd*.1,pw*.84,pd*.6,u*.05,wat);swim(cx,py+pd*.4,5);
  add(cx,py+pd*.4,()=>{for(let k=0;k<4;k++){const sx=px+pw*(.15+k*.23),a=P(sx,py+pd*.72,0),b=P(sx+pw*.08,py+pd*.4,0),mm=P(sx+pw*.04,py+pd*.56,u*(.16+Math.sin(t*3+k)*.03));
   scr(c,()=>{c.strokeStyle='rgba(220,240,252,.95)';c.lineWidth=Math.max(1,u*.015);c.setLineDash([2,2]);c.lineDashOffset=-t*20;c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(mm[0],mm[1],b[0],b[1]);c.stroke();c.setLineDash([])})}})}
 else if(v===8){Rc(c,px,py,pw,pd,deck);Rc(c,px+pw*.05,py+pd*.08,pw*.62,pd*.26,wat);Rc(c,px+pw*.05,py+pd*.08,pw*.22,pd*.62,wat);wave(px+pw*.3,px+pw*.62,py+pd*.2);swim(px+pw*.16,py+pd*.45,6);
  const fx=px+pw*.68,fy=py+pd*.68;Ci(c,fx,fy,u*.09,'#8a8f96');Ci(c,fx,fy,u*.06,'#3a3a3a');for(let k=0;k<3;k++)Ci(c,fx+Math.sin(t*9+k*2)*u*.015,fy+Math.cos(t*7+k)*u*.012,u*.025,k?'#ffb347':'#ff6b3d');
  for(let k=0;k<4;k++){const a=k/4*Math.PI*2+.4;Ci(c,fx+Math.cos(a)*u*.18,fy+Math.sin(a)*u*.14,u*.035,'#a0703f')}}
 else if(v===9){RR(c,px,py,pw,pd,u*.05,deck);RR(c,px+pw*.06,py+pd*.1,pw*.88,pd*.62,u*.12,wat);for(let k=0;k<5;k++){const a=t*.3+k*1.7+s;ring(cx+Math.cos(a)*pw*.3,py+pd*(.4+Math.sin(a*1.3)*.2),RG[k])}swim(cx-pw*.2,py+pd*.3,7);
  add(cx,py+pd*.98,()=>{const tops=[[px,py+pd],[px+pw,py+pd],[px+pw,py]].map(([a,b])=>{seg(c,P(a,b,0),P(a,b,u*.3),'#6b4a30',lw);return P(a,b,u*.3)});
   scr(c,()=>{for(let k=0;k<2;k++){const A=tops[k],B=tops[k+1];c.strokeStyle='#444';c.lineWidth=.7;c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo((A[0]+B[0])/2,(A[1]+B[1])/2+u*.06,B[0],B[1]);c.stroke();
    for(let n=1;n<8;n++){const f=n/8,qx=A[0]+(B[0]-A[0])*f,qy=A[1]+(B[1]-A[1])*f+u*.06*4*f*(1-f)*.5;c.fillStyle=((t*2|0)+n)%2?RG[n%5]:'#fff6c0';c.beginPath();c.arc(qx,qy,Math.max(1,u*.015),0,7);c.fill()}}})})}
 else{shape(deck,()=>ell(cx,cy,pw*.49,pd*.46));RR(c,px+pw*.12,py+pd*.3,pw*.76,pd*.52,u*.15,wat);wave(px+pw*.2,px+pw*.8,py+pd*.6);swim(cx+pw*.15,py+pd*.55,8);
  add(px+pw*.3,py+pd*.2,()=>{box3(c,px+pw*.1,py+pd*.06,pw*.45,pd*.24,0,u*.12,'#8a8f96','#6f747a',0);box3(c,px+pw*.2,py+pd*.1,pw*.25,pd*.16,u*.12,u*.1,'#9aa0a6','#7a7f85',0);
   const a=P(px+pw*.32,py+pd*.26,u*.2),b=P(px+pw*.32,py+pd*.34,0);scr(c,()=>{c.strokeStyle='rgba(200,235,250,.95)';c.lineWidth=Math.max(2,u*.04);c.setLineDash([3,2]);c.lineDashOffset=-t*25;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.setLineDash([])})});palm(px+pw*.85,py+pd*.2,u*.35)}}
function awn(c,x,y,w,h,col='#ff6b4a'){for(let k=0;k<6;k++)Rc(c,x+k*w/6,y,w/6,h,k%2?'#fff':col)}
function chim(c,x,y,S,t){withBB(c,x+S*.05,y+S*.62,()=>chim0(c,x,y,S,t))}
function chim0(c,x,y,S,t){Rc(c,x,y,S*.1,S*.62,'#9a5b47');Rc(c,x,y+S*.08,S*.1,S*.05,'#e8e2d8');smoke(c,x+S*.05,y,S,t,'#8c8c8c')}

// little shared details for civic buildings
function cbFlag(c,fx,fy,h,col,t,S){seg(c,P(fx,fy,0),P(fx,fy,h),'#cfd5db',Math.max(.8,S*.015));const q=P(fx,fy,h),w=Math.sin(t*3+fx)*S*.015;scr(c,()=>{c.fillStyle=col;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0]+S*.16,q[1]+S*.03+w);c.lineTo(q[0],q[1]+S*.08);c.fill()})}
function cbLamp(c,px,py,z,col,on,S){if(!on)return;const q=P(px,py,z);scr(c,()=>{c.fillStyle=col;c.beginPath();c.arc(q[0],q[1],Math.max(1.5,S*.03),0,7);c.fill()})}
function cbCone(c,cx,cy,r,h,col){setM(c,SCR);col=tc_(col);poly(c,[P(cx-r,cy,0),P(cx,cy+r*.7,0),P(cx+r,cy,0),P(cx,cy,h)],shade(col,-.15));poly(c,[P(cx-r,cy,0),P(cx,cy-r*.7,0),P(cx+r,cy,0),P(cx,cy,h)],col);poly(c,[P(cx-r,cy,0),P(cx,cy+r*.7,0),P(cx,cy,h)],shade(col,-.05))}
function bld(c,k,x,y,S,t,id=-1,Wo=0){bld0(c,k,x,y,S,t,id,Wo);if(t&&SVCL[k]&&S>=26){const W=Wo||S*((id>=0&&blds[id]?.t===k&&blds[id].s)||B[k].s),m0=CURM;try{SVCL[k](c,x,y,W,S,t,id)}finally{if(m0)setM(c,m0)}}}
/* life round the city services: officers on foot and a bike patrol at the police station, firefighters washing the engine and drilling with a hose, an air ambulance landing on the clinic roof, kids at play time in the schoolyard, story time on the library lawn, a guided tour queueing at the museum */
const SVCL={
 police:(c,x,y,W,S,t,id)=>{const X=f=>x+W*f,Y=f=>y+W*f;for(let k=0;k<2;k++){const u=((t*.03*(k?1:-1)+k*.5)%1+1)%1;zPpl(c,X(.06+u*.5),Y(.96),S*.85,'#1f3f8a')}
  {const an=t*.35+(id||0),bx=X(.33)+Math.cos(an)*W*.3,by2=Y(.8)+Math.sin(an)*W*.06;for(const o of [-.02,.02])sdot(c,P(bx+o*S,by2,S*.015),Math.max(1,S*.016),'#2b2f36');seg(c,P(bx-S*.02,by2,S*.03),P(bx+S*.02,by2,S*.03),'#2f5ec4',Math.max(1,S*.012));zPpl(c,bx,by2,S*.6,'#1f3f8a');sdot(c,P(bx,by2,S*.14),Math.max(1,S*.012),(t*4|0)%2?'#3d8bfd':'#e5484d')}},
 firest:(c,x,y,W,S,t,id)=>{const X=f=>x+W*f,Y=f=>y+W*f,home=Math.sin(t*.25)<=.2;if(!home)return;
  const ph=Math.sin(t*.4+(id||0));for(const [fx,col] of [[.25,'#f5c518'],[.55,'#2b2f36']])zPpl(c,X(fx),Y(.9),S*.85,col);
  if(ph>.2){const a=[X(.55),Y(.9),S*.08],b=[X(.85),Y(.25),W*.5];for(let k=0;k<12;k++){const u=((k/12+t*.8)%1),q=P(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u+Math.sin(u*Math.PI)*W*.18);sdot(c,q,Math.max(1,S*.018*(1-u*.4)),'rgba(170,215,255,.9)')}}
  else{for(let k=0;k<6;k++){const an=t*3+k;sdot(c,P(X(.3)+Math.cos(an)*S*.06,Y(.88),S*(.05+.05*Math.abs(Math.sin(an)))),Math.max(1,S*.014),'rgba(220,240,255,.9)')}}
  const dx=X(.7)+Math.sin(t*.6)*W*.06;sdot(c,P(dx,Y(.93),S*.03),Math.max(1.2,S*.025),'#ffffff');sdot(c,P(dx+S*.03,Y(.93),S*.05),Math.max(1,S*.016),'#ffffff');sdot(c,P(dx-S*.005,Y(.93),S*.035),Math.max(.8,S*.01),'#2b2f36')},
 clinic:(c,x,y,W,S,t,id)=>{const X=f=>x+W*f,Y=f=>y+W*f,h=W*.62,ph=((t*.04+(id||0)*.13)%1+1)%1;if(ph>.9)return;const z=ph<.3?h+W*.9*(1-ph/.3):ph<.6?h+W*.02:h+W*.9*((ph-.6)/.3),hx=X(.33)+(ph<.3?(1-ph/.3)*W*.5:ph>.6?-(ph-.6)/.3*W*.5:0),hy=Y(.33);
  box3(c,hx-W*.07,hy-W*.035,W*.14,W*.07,z,W*.06,'#ffffff','#e5484d',0);seg(c,P(hx+W*.07,hy,z+W*.04),P(hx+W*.17,hy,z+W*.05),'#e5484d',Math.max(1,S*.02));const r=P(hx,hy,z+W*.08),an=t*25;scr(c,()=>{c.strokeStyle='rgba(40,45,52,.8)';c.lineWidth=Math.max(1,S*.015);c.beginPath();c.moveTo(r[0]-Math.cos(an)*W*.14,r[1]-Math.sin(an)*W*.04);c.lineTo(r[0]+Math.cos(an)*W*.14,r[1]+Math.sin(an)*W*.04);c.stroke()});
  sdot(c,P(hx,hy,z+W*.065),Math.max(1,S*.015),(t*4|0)%2?'#e5484d':'#ffffff')},
 school:(c,x,y,W,S,t,id)=>{const X=f=>x+W*f,Y=f=>y+W*f;if(Math.sin(t*.12+(id||0))<-.2||NIGHT)return;for(let k=0;k<7;k++){const an=t*(.6+k*.07)+k*.9,px=X(.74)+Math.cos(an)*W*.15,py=Y(.24)+Math.sin(an*1.3)*W*.1;zPpl(c,px,py,S*.6,CROWD[(k+3)%CROWD.length])}
  const bx=X(.74)+Math.sin(t*.9)*W*.12,by2=Y(.24)+Math.cos(t*.7)*W*.08;sdot(c,P(bx,by2,S*.02+Math.abs(Math.sin(t*4))*S*.12),Math.max(1.2,S*.022),'#ffffff')},
 library:(c,x,y,W,S,t,id)=>{const X=f=>x+W*f,Y=f=>y+W*f,cx=X(.85),cy=Y(.9);if(!NIGHT&&Math.sin(t*.1+(id||0))>-.3){zPpl(c,cx,cy-S*.08,S*.85,'#7a5cd6');sdot(c,P(cx+S*.02,cy-S*.08,S*.09),Math.max(1,S*.02),'#e5484d');for(let k=0;k<4;k++){const an=Math.PI*.15+k*.25;zPpl(c,cx+Math.cos(an)*S*.14-S*.07,cy+Math.sin(an)*S*.06,S*.5,CROWD[(k+1)%CROWD.length])}}
  for(let k=0;k<2;k++){const u=((t*.025*(k?1:-1)+k*.4)%1+1)%1;zPpl(c,X(.08+u*.6),Y(.97),S*.85,CROWD[(k+5)%CROWD.length])}},
 museum:(c,x,y,W,S,t,id)=>{const X=f=>x+W*f,Y=f=>y+W*f;if(NIGHT)return;const gx=X(.3)+Math.sin(t*.2)*W*.1,gy=Y(.8);zPpl(c,gx,gy,S*.85,'#3fb85c');const b=P(gx+S*.03,gy,S*.32);seg(c,P(gx+S*.03,gy,S*.1),b,'#8a5a3c',Math.max(1,S*.012));scr(c,()=>{c.fillStyle='#f5c518';c.fillRect(b[0],b[1],S*.07,S*.045)});
  for(let k=0;k<6;k++)zPpl(c,gx-S*(.08+k*.06),gy+S*((k%2)*.04),S*.8,CROWD[(k+2)%CROWD.length]);
  if(Math.sin(t*.08+(id||0))>.5){const vx=X(.55),vy=Y(.92);box3(c,vx,vy,W*.35,W*.1,S*.02,W*.12,'#3d8bfd','#2f6fd0',0);faceDo(c,vx,vy,W*.35,W*.1,()=>{c.fillStyle='#bfe0f5';for(let q=0;q<5;q++)c.fillRect(vx+W*(.02+q*.065),vy+W*.1-W*.11,W*.05,W*.04)})}}};
function bld0(c,k,x,y,S,t,id=-1,Wo=0){const W=Wo||S*((id>=0&&blds[id]?.t===k&&blds[id].s)||B[k].s);
 switch(k){
 case 'coal':{lot(c,x,y,W,'#bdb7ab');const D=DS();
  if(utilityDetail()){
   servicePad(c,x,y,W,8);
   servicePipe(c,x,y,W,[[.49,.42],[.7,.42],[.7,.28]],'#7b868e');
   servicePipe(c,x,y,W,[[.56,.54],[.75,.54],[.75,.7]],'#708089');
   D.add(x+W*.29,y+W*.16,()=>transformerBank(c,x+W*.1,y+W*.12,W))
  }for(const [fx,fy,r] of [[.2,.78,.12],[.36,.86,.1]])D.add(x+W*fx,y+W*fy,()=>cbCone(c,x+W*fx,y+W*fy,W*r,W*.12,'#2f2f33'));
  const bx=x+W*.06,by=y+W*.3,bw=W*.5,bd=W*.36,h=W*.36;D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h,'#8c8f96','#6d7077',1);saw(c,bx,by,bw,bd,h,3,'#5d6670','#9fc8ea','#6d7077');owins(c,bx,by,bw,bd,0,h,1,'#ffcf7a')});
  D.add(x+W*.4,y+W*.66,()=>seg(c,P(x+W*.3,y+W*.8,W*.08),P(x+W*.4,y+W*.66,W*.3),'#3a3f4a',Math.max(1.5,S*.04)));
  for(const [fx,fy] of [[.7,.28],[.86,.4]]){const px=x+W*fx,py=y+W*fy,hh3=W*.95;D.add(px,py,()=>{cyl(c,px,py,W*.05,hh3,'#a3a6ab');for(const f of [.75,.9])cyl(c,px,py,W*.052,W*.04,'#e5484d',0,hh3*f);if(utilityDetail())tankWalk(c,px,py,W*.055,hh3);const q=P(px,py,hh3);scr(c,()=>smoke(c,q[0],q[1],W,t+fx*7,'#6b6b6b',.7))})}
  D.add(x+W*.75,y+W*.78,()=>{
   const tx=x+W*.75,ty=y+W*.78;
   cyl(c,tx,ty,W*.14,W*.4,'#cfd5db');
   if(utilityDetail()){
    tankWalk(c,tx,ty,W*.135,W*.4);
    cyl(c,tx,ty,W*.044,W*.022,'#85949d',0,W*.4)
   }
  });D.run();break}
 case 'wind':lot(c,x,y,W,'#86c463');
  if(utilityDetail()){
   surfaceFinish(c,x,y,W,W,0,'grass');
   Rc(c,x+W*.45,y+W*.5,W*.55,W*.1,'#c7c4aa');
   box3(c,x+W*.7,y+W*.35,W*.12,W*.13,0,W*.12,'#dee7da','#84958f',0)
  }withBB(c,x+W*.5,y+W*.92,()=>{Rc(c,x+W*.47,y+W*.3,W*.06,W*.62,'#f1f3f5');Ci(c,x+W*.5,y+W*.92,W*.1,'#d0d4d8');
  c.save();c.translate(x+W*.5,y+W*.3);c.rotate(t*2.4);for(let b=0;b<3;b++){c.rotate(2.094);RR(c,-W*.035,-W*.42,W*.07,W*.42,W*.03,'#fff')}c.restore();Ci(c,x+W*.5,y+W*.3,W*.06,'#c9ced3')});break;
 case 'nuclear':nuke3d(c,x,y,W,S,t);break;
case 'solar':{if(W<S*3){lot(c,x,y,W,'#cdd5c0');for(let r=0;r<3;r++)for(let q=0;q<2;q++)RR(c,x+W*(.06+q*.47),y+W*(.06+r*.31),W*.41,W*.25,2,'#2b4c86');
  if(utilityDetail())outdoorPlane(c,x,y,W,W,0,()=>{
   c.strokeStyle='#8ebae2';c.lineWidth=.8;c.beginPath();
   for(let r=0;r<3;r++)for(let q=0;q<2;q++){
    const bx=W*(.06+q*.47),by=W*(.06+r*.31);
    for(let k=1;k<5;k++){c.moveTo(bx+W*.082*k,by);c.lineTo(bx+W*.082*k,by+W*.25)}
    c.moveTo(bx,by+W*.125);c.lineTo(bx+W*.41,by+W*.125)
   }c.stroke()
  });break}
  /* a big solar farm: gravel, an access track, rows of tilted panels on legs, inverters and a control hut */
  lot(c,x,y,W,'#c9c3ad');Rc(c,x+W*.03,y+W*.03,W*.94,W*.94,'#bdb69c');Rc(c,x,y+W*.47,W,W*.06,'#a39c84');
  if(utilityDetail())servicePad(c,x,y,W,8);
  const nr=10,rowD=W*.085,pz=Math.max(.6,S*.012);
  for(const half of [0,1])for(let r=0;r<nr/2;r++){const y0=y+W*(half?.56:.06)+r*rowD,x0=x+W*.06,x1=x+W*(half?.94:.78),zl=S*.04,zh=S*.17,dd=rowD*.5;
   for(let f=0;f<=1;f+=.25){const lx=x0+(x1-x0)*f;seg(c,P(lx,y0+dd,0),P(lx,y0+dd,zl),'#7d868f',pz);seg(c,P(lx,y0,0),P(lx,y0,zh),'#7d868f',pz)}
   setM(c,SCR);poly(c,[P(x0,y0,zh),P(x1,y0,zh),P(x1,y0+dd,zl),P(x0,y0+dd,zl)],'#24457e');
   c.strokeStyle='rgba(140,180,240,.55)';c.lineWidth=Math.max(.5,S*.008);c.beginPath();const n=Math.max(4,Math.round((x1-x0)/(S*.18)));for(let k=1;k<n;k++){const lx=x0+(x1-x0)*k/n,a=P(lx,y0,zh),b=P(lx,y0+dd,zl);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1])}
   const m1=P(x0,y0+dd*.5,(zh+zl)/2),m2=P(x1,y0+dd*.5,(zh+zl)/2);c.moveTo(m1[0],m1[1]);c.lineTo(m2[0],m2[1]);c.stroke();
   if(((t*.6+r*.4+half)%4)<.5){const gx=x0+(x1-x0)*(((t*.6+r*.4)%4)/.5),gl=P(gx,y0+dd*.3,zh*.8);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(gl[0]-S*.06,gl[1]-1,S*.12,2)}CURM=null}
  for(let k=0;k<3;k++)box3(c,x+W*.82,y+W*(.08+k*.13),W*.09,W*.07,0,S*.16,'#e6e8ea','#b9c0c7',1);
  box3(c,x+W*.82,y+W*.42,W*.12,W*.04,0,S*.05,'#9aa3ab','#7d868f',0);
  box3(c,x+W*.06,y+W*.475,W*.1,W*.05,0,S*.25,'#f2efe6','#d9d2c4',1);
  for(const [a,b] of [[.02,.02],[.98,.02],[.98,.98],[.02,.98]])box3(c,x+W*a-S*.02,y+W*b-S*.02,S*.04,S*.04,0,S*.22,'#8a939c','#6b7580',0);
  break}
 case 'pump':{if(W>=S*3){waterPlant(c,x,y,W,S,t);break}lot(c,x,y,W,'#cdd5c0');Rc(c,x+W*.04,y+W*.04,W*.92,W*.92,'#bfc6b6'); // waterworks: tower, pump house, pipes and a well
  const cx=x+W*.32,cy=y+W*.32,lz=W*.5,tr=W*.17,th=W*.2,lw2=Math.max(1,W*.025);
  const pq=Math.sin(t*1.5)*.5+.5;Ci(c,x+W*.25,y+W*.76,W*.17,'#8e948c');Ci(c,x+W*.25,y+W*.76,W*.14,'#3d8bfd');c.globalAlpha=.5*(1-pq);c.strokeStyle='#cfe8f8';c.lineWidth=1;setM(c,GM);c.beginPath();c.arc(x+W*.25,y+W*.76,W*(.03+pq*.1),0,7);c.stroke();c.globalAlpha=1;CURM=null;
  for(const [dx,dy] of [[-1,-1],[1,-1],[-1,1],[1,1]])seg(c,P(cx+dx*W*.13,cy+dy*W*.13,0),P(cx+dx*W*.09,cy+dy*W*.09,lz),'#7d868f',lw2);
  for(const z of [lz*.35,lz*.7])for(const [p,q] of [[[-1,-1],[1,-1]],[[1,-1],[1,1]],[[1,1],[-1,1]],[[-1,1],[-1,-1]]]){const f=.13-(z/lz)*.04;seg(c,P(cx+p[0]*W*f,cy+p[1]*W*f,z),P(cx+q[0]*W*f,cy+q[1]*W*f,z),'#9aa3ab',Math.max(.6,W*.012))}
  seg(c,P(cx,cy,lz),P(cx,cy,W*.04),'#5d6670',Math.max(1.2,W*.035));seg(c,P(cx,cy,W*.04),P(x+W*.6,y+W*.7,W*.04),'#5d6670',Math.max(1.2,W*.035));seg(c,P(x+W*.25,y+W*.76,W*.04),P(x+W*.55,y+W*.76,W*.04),'#3a7fc0',Math.max(1.2,W*.035));
  cyl(c,cx,cy,tr,th,'#4aa8e8',0,lz);cyl(c,cx,cy,tr*1.01,W*.035,'#f2f4f6',0,lz+th*.45);cyl(c,cx,cy,tr*1.04,W*.07,'#3a7fc0',1,lz+th);
  seg(c,P(cx+tr,cy,lz),P(cx+tr,cy,lz+th),'#5d6670',Math.max(.6,W*.012));
  const hx=x+W*.52,hy=y+W*.55,hw=W*.38,hd=W*.32,hh2=W*.22;box3(c,hx,hy,hw,hd,0,hh2,'#c9785a','#b5654a',1);gable(c,hx,hy,hw,hd,hh2,W*.1,'#6b7580','#59626b','#c9785a');
  faceDo(c,hx,hy,hw,hd,()=>{c.fillStyle='#5b4636';c.fillRect(hx+hw*.15,hy+hd-hh2*.75,hw*.22,hh2*.75);c.fillStyle='#8fc3e8';c.fillRect(hx+hw*.55,hy+hd-hh2*.7,hw*.3,hh2*.35)});
  const vw=P(hx+hw*.5,hy+hd+W*.02,hh2*.25);scr(c,()=>{c.strokeStyle='#e5484d';c.lineWidth=Math.max(1,W*.02);c.beginPath();c.arc(vw[0],vw[1],Math.max(1.5,W*.045),0,7);c.stroke();const an=t*2;c.beginPath();c.moveTo(vw[0]-Math.cos(an)*W*.045,vw[1]-Math.sin(an)*W*.045);c.lineTo(vw[0]+Math.cos(an)*W*.045,vw[1]+Math.sin(an)*W*.045);c.stroke()});
  break}
 case 'sewage':{lot(c,x,y,W,'#c4c7c0');const D=DS(),X=f=>x+W*f,Y=f=>y+W*f,lwp=Math.max(1,S*.03);
  if(utilityDetail())servicePad(c,x,y,W,10);
  /* treatment works: inlet screens, primary settling tanks, aeration basins, round clarifiers, egg digesters, gas holder with flare, control building */
  Rc(c,X(.03),Y(.6),W*.94,W*.04,'#d6d8d2');Rc(c,X(.56),Y(.04),W*.04,W*.56,'#d6d8d2'); // service roads
  const tank=(fx,fy,fw,fd,hz,water,bub)=>D.add(X(fx+fw/2),Y(fy+fd/2),()=>{box3(c,X(fx),Y(fy),W*fw,W*fd,0,hz,'#a9b0b6','#8f979f',0);setM(c,roofM(hz));c.fillStyle=water;c.fillRect(X(fx)+W*.008,Y(fy)+W*.008,W*fw-W*.016,W*fd-W*.016);
   if(bub){c.fillStyle='rgba(255,255,255,.65)';for(let k=0;k<14;k++){const u=(hh(k+fx*50,7)+t*.05*(k%3+1))%1,v=hh(k+fy*40,8);c.beginPath();c.arc(X(fx)+W*fw*(.05+u*.9),Y(fy)+W*fd*(.15+v*.7),W*.005*(1+(t*3+k)%1),0,7);c.fill()}}
   CURM=null});
  for(let k=0;k<3;k++)tank(.05,.05+k*.12,.47,.1,W*.06,'#7a8f6a',1); // aeration basins
  D.add(X(.28),Y(.2),()=>{box3(c,X(.04),Y(.19),W*.49,W*.02,W*.07,W*.012,'#d6d8d2','#9aa3ab',0);for(const fx of [.1,.3,.48])seg(c,P(X(fx),Y(.2),W*.07),P(X(fx),Y(.2),W*.11),'#e5484d',lwp*.7)}); // walkway with handrail posts
  for(let k=0;k<2;k++)tank(.05+k*.25,.43,.22,.13,W*.05,'#8a7f5f',0); // primary settling tanks
  const clar=(fx,fy,r)=>D.add(X(fx),Y(fy),()=>{const px=X(fx),py=Y(fy),hz=W*.05;cyl(c,px,py,W*r,hz,'#9aa3ab');setM(c,roofM(hz));c.fillStyle='#6d9fb5';c.beginPath();c.arc(px,py,W*r*.9,0,7);c.fill();
   c.strokeStyle='#b9d6e4';c.lineWidth=Math.max(1,S*.02);c.beginPath();c.arc(px,py,W*r*.8,0,7);c.stroke();const an=t*.6+fx*7;c.strokeStyle='#e8ebee';c.lineWidth=Math.max(1.2,S*.035);c.beginPath();c.moveTo(px,py);c.lineTo(px+Math.cos(an)*W*r*.9,py+Math.sin(an)*W*r*.9);c.stroke();
   c.fillStyle='#5d6670';c.beginPath();c.arc(px,py,W*r*.12,0,7);c.fill();CURM=null});
  clar(.72,.16,.1);clar(.89,.3,.08);clar(.73,.42,.1);
  D.add(X(.2),Y(.8),()=>{for(const fx of [.12,.3]){const px=X(fx),py=Y(.8);cyl(c,px,py,W*.07,W*.06,'#b9c0c7',0,0);cyl(c,px,py,W*.085,W*.22,'#d9dde2',1,W*.06);box3(c,px-W*.035,py-W*.035,W*.07,W*.07,W*.3,W*.012,'#8a939c','#6f777f',0)}}); // egg-shaped digesters with a roof platform and stair
  D.add(X(.46),Y(.84),()=>{const px=X(.46),py=Y(.84);cyl(c,px,py,W*.08,W*.08,'#e8ebee',1,0)}); // gas holder
  D.add(X(.47),Y(.7),()=>{const px=X(.47),py=Y(.7),hz=W*.32;seg(c,P(px,py,0),P(px,py,hz),'#5d6670',lwp);const q=P(px,py,hz),f=1+Math.sin(t*14)*.15;scr(c,()=>{c.fillStyle='#ff9a3c';c.beginPath();c.moveTo(q[0],q[1]-S*.22*f);c.quadraticCurveTo(q[0]+S*.07,q[1]-S*.05,q[0],q[1]);c.quadraticCurveTo(q[0]-S*.07,q[1]-S*.05,q[0],q[1]-S*.22*f);c.fill();c.fillStyle='#ffe08a';c.beginPath();c.arc(q[0],q[1]-S*.05,S*.03,0,7);c.fill()})}); // gas flare
  D.add(X(.78),Y(.8),()=>{box3(c,X(.62),Y(.68),W*.33,W*.26,0,W*.2,'#c9ced3','#e3e6ea',1);owins(c,X(.62),Y(.68),W*.33,W*.26,0,W*.2,1,'#9fc8ea');box3(c,X(.66),Y(.72),W*.1,W*.08,W*.2,W*.05,'#9aa3ab','#8a939c',0)}); // control building
  D.add(X(.82),Y(.08),()=>{box3(c,X(.66),Y(.02),W*.3,W*.05,0,W*.12,'#b48a5a','#9a7448',1)}); // inlet screens house
  D.add(X(.55),Y(.4),()=>{const z=W*.04;for(const [p,q2] of [[[.52,.12],[.64,.16]],[[.52,.48],[.63,.42]],[[.8,.18],[.85,.27]],[.27,.56].length?[[.27,.56],[.2,.7]]:[]])if(p)seg(c,P(X(p[0]),Y(p[1]),z),P(X(q2[0]),Y(q2[1]),z),'#4f7a8a',lwp)}); // pipework
  D.run();break}
 case 'dump':{lot(c,x,y,W,'#a8916b');if(utilityDetail())wasteYard(c,x,y,W,false);const D=DS();if(S>=14){Rc(c,x+W*.06,y+W*.06,W*.16,W*.12,'#5a7a6a');Rc(c,x+W*.07,y+W*.07,W*.14,W*.1,'#4a6a5a');for(let k=0;k<4;k++){const gx=x+W*(.45+k*.12),gy=y+W*(.2+(k%2)*.1);D.add(gx,gy,()=>{seg(c,P(gx,gy,0),P(gx,gy,W*.12),'#c9ccd1',Math.max(1,S*.02));sdot(c,P(gx,gy,W*.13),Math.max(1,S*.018),'#e5484d')})}D.add(x+W*.98,y+W*.5,()=>{for(let k=0;k<=8;k++)seg(c,P(x+W*.97,y+W*k/8,0),P(x+W*.97,y+W*k/8,W*.12),'#8a929a',Math.max(.6,S*.008));seg(c,P(x+W*.97,y,W*.12),P(x+W*.97,y+W,W*.12),'#9aa0a8',Math.max(.6,S*.008));seg(c,P(x+W*.97,y,W*.06),P(x+W*.97,y+W,W*.06),'rgba(154,160,168,.6)',Math.max(.6,S*.008))});D.add(x+W*.12,y+W*.92,()=>{box3(c,x+W*.04,y+W*.86,W*.14,W*.1,0,W*.1,'#e8ebee','#c9ccd1',0);Rc(c,x+W*.2,y+W*.88,W*.2,W*.08,'#6f7780')})}
  for(const [fx,fy,r,hh3] of [[.3,.35,.24,.22],[.68,.6,.26,.26],[.28,.78,.14,.12]])D.add(x+W*fx,y+W*fy,()=>{cbCone(c,x+W*fx,y+W*fy,W*r,W*hh3,'#8a7350');for(let k=0;k<6;k++){const a=k*1.1+fx*9,rr=r*.5*hh(k+fx*30,3);Ci(c,x+W*(fx+Math.cos(a)*rr),y+W*(fy+Math.sin(a)*rr*.5),W*.015,['#3d8bfd','#e5484d','#f5c518','#ffffff','#3fb85c'][k%5])}});
  const p=Math.sin(t*.4),bx=x+W*(.55+p*.15),by=y+W*.88;D.add(bx,by,()=>{box3(c,bx-W*.06,by-W*.04,W*.12,W*.08,W*.02,W*.06,'#f5c518','#d9a800',0);box3(c,bx+(p>0?W*.06:-W*.09),by-W*.05,W*.03,W*.1,0,W*.05,'#5d6670','#4a5560',0)});
  for(let k=0;k<3;k++){const a=t*.8+k*2.1,q=P(x+W*(.5+Math.cos(a)*.3),y+W*(.5+Math.sin(a)*.25),W*(.6+k*.08));D.add(x+W,y,()=>scr(c,()=>{c.strokeStyle='#ffffff';c.lineWidth=1.2;c.beginPath();const f=Math.sin(t*8+k)*2;c.moveTo(q[0]-4,q[1]-f);c.lineTo(q[0],q[1]);c.lineTo(q[0]+4,q[1]-f);c.stroke()}))}
  D.run();break}
 case 'recycle':{lot(c,x,y,W,'#cdd5c0');if(utilityDetail())wasteYard(c,x,y,W,true);const D=DS(),bx=x+W*.08,by=y+W*.1,bw=W*.56,bd=W*.44,h=W*.32;
  D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h,'#3fa860','#e8efe6',1);saw(c,bx,by,bw,bd,h,3,'#2f8a3f','#bfe3f5','#e8efe6');faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#3fa860';c.font='700 '+Math.max(7,W*.12)+'px Fredoka';c.textAlign='center';c.fillText('♻',bx+bw*.3,fy-h*.35);c.fillStyle='#5a6a7a';c.fillRect(bx+bw*.55,fy-h*.6,bw*.3,h*.6)})});
  const bc=['#3fb85c','#3d8bfd','#f5c518','#e5484d'];for(let k=0;k<4;k++){const px=x+W*(.72+(k%2)*.12),py=y+W*(.14+(k>>1)*.16);D.add(px,py,()=>{
   box3(c,px,py,W*.09,W*.1,0,W*.09,shade(bc[k],.2),bc[k],0);
   if(utilityDetail()){
    box3(c,px+W*.009,py+W*.009,W*.072,W*.082,W*.09,W*.004,'#343c42','#293033',0);
    for(let i=0;i<4;i++)sdot(c,P(px+W*(.024+i%2*.036),py+W*(.03+(i>>1)*.04),W*.096),W*.015,['#e6d4ac','#81b09f','#cdd7df','#a6ada9'][(k+i)%4])
   }
  })}
  for(let k=0;k<5;k++){const px=x+W*(.1+k*.11),py=y+W*.7,z=(k%2)*W*.06;D.add(px+W*.04,py+W*.04,()=>box3(c,px,py,W*.09,W*.09,z,W*.06,['#c9b38a','#9fb4c8','#a3b18a'][k%3],shade(['#c9b38a','#9fb4c8','#a3b18a'][k%3],-.15),0))}
  if(Math.sin(t*.3)>-.4)D.add(x+W*.8,y+W*.85,()=>miniCar(c,x+W*.7,y+W*.82,W*.24,W*.1,'#3fa860',0));if(S>=14){D.add(x+W*.68,y+W*.4,()=>{const a=P(x+W*.9,y+W*.45,W*.02),b=P(x+W*.64,y+W*.35,W*.22);seg(c,a,b,'#4a5560',Math.max(1.5,S*.035));for(let k=0;k<4;k++){const f=(t*.3+k/4)%1;sdot(c,[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f-S*.015],Math.max(.8,S*.015),['#3d8bfd','#f5c518','#e5484d','#ffffff'][k])}});D.add(x+W*.9,y+W*.6,()=>{box3(c,x+W*.84,y+W*.52,W*.12,W*.12,0,W*.1,'#3d8bfd','#2f6fd0',0);sdot(c,P(x+W*.9,y+W*.58,W*.11),Math.max(1,S*.02),(t*2|0)%2?'#3fb85c':'#9be59b')})}D.run();break}
 case 'police':{lot(c,x,y,W,'#cfd6dd');Rc(c,x+W*.62,y+W*.55,W*.34,W*.4,'#8f969d');for(let k=1;k<3;k++)Rc(c,x+W*(.62+k*.11),y+W*.57,W*.01,W*.36,'#e6e8ea');
  const D=DS(),bx=x+W*.06,by=y+W*.1,bw=W*.54,bd=W*.48,h=W*.36;
  D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h,'#d5dde6','#e6ecf3',1);owins(c,bx,by,bw,bd,0,h,1,'#9fc8ea');faceDo(c,bx,by,bw,bd,()=>{c.fillStyle='#2f5ec4';c.fillRect(bx,by+bd-h*.62,bw,h*.1);c.fillStyle='#ffd23f';c.font='700 '+Math.max(6,W*.06)+'px Fredoka';c.textAlign='center';c.fillText('POLICE',bx+bw/2,by+bd-h*.53)});
   box3(c,bx-W*.01,by-W*.01,bw+W*.02,bd+W*.02,h,W*.03,'#9fb0c4','#8a9bb0',0);box3(c,bx+bw*.15,by+bd*.2,bw*.25,bd*.3,h+W*.03,W*.06,'#b9c0c7','#9aa3ab',0);
   seg(c,P(bx+bw*.8,by+bd*.3,h),P(bx+bw*.8,by+bd*.3,h+W*.28),'#7d868f',Math.max(1,S*.02));cbLamp(c,bx+bw*.8,by+bd*.3,h+W*.28,(t*3|0)%2?'#3d8bfd':'#e5484d',1,S)});
  D.add(bx+bw*.5,by+bd+W*.04,()=>box3(c,bx+bw*.38,by+bd,bw*.24,W*.08,h*.55,W*.03,'#2f5ec4','#2f5ec4',0));
  for(let k=0;k<2;k++){const cx=x+W*(.66+k*.15),cy=y+W*.62;D.add(cx,cy,()=>{miniCar(c,cx,cy,W*.09,W*.17,'#ffffff',1);cbLamp(c,cx+W*.045,cy+W*.08,W*.07,(t*4+k|0)%2?'#3d8bfd':'#e5484d',1,S)})}
  D.add(x+W*.9,y+W*.15,()=>cbFlag(c,x+W*.9,y+W*.15,W*.5,'#3d8bfd',t,S));D.run();break}
 case 'firest':{lot(c,x,y,W,'#d6d0cb');Rc(c,x+W*.08,y+W*.66,W*.62,W*.32,'#b9b2aa');for(let k=0;k<3;k++)Rc(c,x+W*(.12+k*.2),y+W*.7,W*.01,W*.26,'#f5c518');
  const D=DS(),bx=x+W*.06,by=y+W*.16,bw=W*.66,bd=W*.48,h=W*.34,out=Math.sin(t*.25)>.2;
  D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h,'#8f3b2b','#c0392b',1);gable(c,bx,by,bw,bd,h,W*.1,'#5d6670','#4a5560','#c0392b');
   faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;for(let k=0;k<3;k++){c.fillStyle=k===1&&out?'#2b2f36':'#e9e4da';c.fillRect(bx+bw*(.06+k*.32),fy-h*.62,bw*.26,h*.62);if(!(k===1&&out)){c.fillStyle='rgba(0,0,0,.18)';for(let r=1;r<4;r++)c.fillRect(bx+bw*(.06+k*.32),fy-h*.62+r*h*.15,bw*.26,Math.max(.6,S*.01))}}
    c.fillStyle='#ffffff';c.fillRect(bx,fy-h*.8,bw,h*.06);c.fillStyle='#f5c518';c.beginPath();c.arc(bx+bw/2,fy-h*.9,Math.max(2,W*.03),0,7);c.fill()})});
  const tx=x+W*.78,ty=y+W*.14;D.add(tx+W*.07,ty+W*.07,()=>{box3(c,tx,ty,W*.14,W*.14,0,W*.72,'#8f3b2b','#c0392b',1);owins(c,tx,ty,W*.14,W*.14,0,W*.72,2,'#f3e6c4');gable(c,tx-W*.01,ty-W*.01,W*.16,W*.16,W*.72,W*.06,'#5d6670','#4a5560','#c0392b')});
  if(out){const fx=bx+bw*.5,fy=y+W*.78;D.add(fx,fy,()=>{box3(c,fx-W*.07,fy-W*.12,W*.14,W*.26,W*.02,W*.1,'#e5484d','#c0392b',0);seg(c,P(fx,fy-W*.1,W*.13),P(fx,fy+W*.12,W*.16),'#e6e8ea',Math.max(1,S*.025));cbLamp(c,fx,fy-W*.1,W*.13,(t*4|0)%2?'#e5484d':'#ffd23f',1,S)})}
  D.run();break}
 case 'clinic':{lot(c,x,y,W,'#d7dee4');Rc(c,x+W*.6,y+W*.62,W*.36,W*.34,'#8f969d');const D=DS(),bx=x+W*.08,by=y+W*.08,bw=W*.5,bd=W*.5,h=W*.62;
  D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h,'#f4f6f8','#e3e8ee',1);owins(c,bx,by,bw,bd,0,h,0,'#9fc8ea');faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#e5484d';c.fillRect(bx+bw*.42,fy-h*.96,bw*.16,h*.14);c.fillRect(bx+bw*.36,fy-h*.92,bw*.28,h*.06)});
   setM(c,roofM(h));c.strokeStyle='#f5c518';c.lineWidth=Math.max(1,S*.02);c.beginPath();c.arc(bx+bw/2,by+bd/2,bw*.32,0,7);c.stroke();c.fillStyle='#e5484d';c.fillRect(bx+bw*.44,by+bd*.3,bw*.12,bd*.4);c.fillRect(bx+bw*.3,by+bd*.44,bw*.4,bd*.12);CURM=null});
  const wx=x+W*.6,wy=y+W*.1;D.add(wx+W*.16,wy+W*.22,()=>{box3(c,wx,wy,W*.32,W*.44,0,W*.3,'#eef2f6','#dfe6ee',1);owins(c,wx,wy,W*.32,W*.44,0,W*.3,1,'#9fc8ea');faceDo(c,wx,wy,W*.32,W*.44,()=>{c.fillStyle='#e5484d';c.fillRect(wx,wy+W*.44-W*.26,W*.32,W*.03)})});
  D.add(x+W*.35,y+W*.62,()=>box3(c,x+W*.22,y+W*.58,W*.26,W*.1,W*.14,W*.03,'#e5484d','#c0392b',0));
  const am=Math.sin(t*.3)>-.2;if(am){const ax=x+W*.72,ay=y+W*.7;D.add(ax,ay,()=>{miniCar(c,ax,ay,W*.1,W*.18,'#ffffff',1);cbLamp(c,ax+W*.05,ay+W*.08,W*.08,(t*5|0)%2?'#e5484d':'#3d8bfd',1,S)})}
  D.run();break}
 case 'school':{lot(c,x,y,W,'#6bcb54');Rc(c,x+W*.52,y+W*.06,W*.44,W*.36,'#c96f4a');setM(c,GM);c.strokeStyle='#fff';c.lineWidth=Math.max(1,S*.015);c.strokeRect(x+W*.56,y+W*.1,W*.36,W*.28);c.beginPath();c.moveTo(x+W*.74,y+W*.1);c.lineTo(x+W*.74,y+W*.38);c.stroke();c.beginPath();c.arc(x+W*.74,y+W*.24,W*.06,0,7);c.stroke();CURM=null;
  const D=DS(),bx=x+W*.06,by=y+W*.48,bw=W*.62,bd=W*.3,h=W*.3,wl=tc_('#f8e7c9');
  D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h,wl,wl,1);gable(c,bx,by,bw,bd,h,W*.1,'#c96f4a','#a8553a','#f8e7c9');owins(c,bx,by,bw,bd,0,h,1,'#9fc8ea');
   faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#f29b38';c.fillRect(bx,fy-h*.08,bw,h*.08);c.fillStyle='#5b4636';c.fillRect(bx+bw*.45,fy-h*.5,bw*.1,h*.5);c.fillStyle='#ffffff';c.beginPath();c.arc(bx+bw*.5,fy-h*.75,Math.max(2,W*.035),0,7);c.fill();c.strokeStyle='#333';c.lineWidth=1;const a=t*.5;c.beginPath();c.moveTo(bx+bw*.5,fy-h*.75);c.lineTo(bx+bw*.5+Math.cos(a)*W*.025,fy-h*.75+Math.sin(a)*W*.025);c.stroke()})});
  const wx=x+W*.06,wy=y+W*.14;D.add(wx+W*.12,wy+W*.17,()=>{box3(c,wx,wy,W*.24,W*.34,0,W*.26,wl,wl,1);gable(c,wx,wy,W*.24,W*.34,W*.26,W*.08,'#c96f4a','#a8553a','#f8e7c9');owins(c,wx,wy,W*.24,W*.34,0,W*.26,1,'#9fc8ea')});
  const sx=x+W*.82,sy=y+W*.62;D.add(sx,sy,()=>{box3(c,sx-W*.06,sy-W*.02,W*.12,W*.04,W*.12,W*.02,'#3d8bfd','#2f6fd0',0);seg(c,P(sx+W*.06,sy,W*.12),P(sx+W*.12,sy,0),'#f5c518',Math.max(1,S*.03))});
  if(Math.sin(t*.2)>-.3)D.add(x+W*.82,y+W*.9,()=>miniCar(c,x+W*.7,y+W*.86,W*.26,W*.09,'#f5c518',0));
  D.add(x+W*.04,y+W*.92,()=>cbFlag(c,x+W*.04,y+W*.92,W*.5,'#e5484d',t,S));D.run();break}
 case 'library':if(W>=S*3){/* grand library: domed reading hall with a portico, two book wings, a reading garden, fountain, kids' corner and bike racks */
  lot(c,x,y,W,'#cfd6dd');const D=DS(),X=f=>x+W*f,Y=f=>y+W*f,stone=tc_('#efe1cc'),trim='#d6c4a8',lw2=Math.max(.8,S*.015);
  Rc(c,X(.04),Y(.58),W*.92,W*.38,'#8fd16a');Rc(c,X(.46),Y(.58),W*.08,W*.4,'#e6dccb');Rc(c,X(.08),Y(.74),W*.84,W*.06,'#e6dccb');
  D.add(X(.5),Y(.77),()=>{cyl(c,X(.5),Y(.77),W*.08,W*.025,'#cfd6dc');cyl(c,X(.5),Y(.77),W*.06,W*.01,'#64b8ec',0,W*.025);cyl(c,X(.5),Y(.77),W*.012,W*.06,'#e8eef2',0,W*.025)});
  for(const [fx,fy] of [[.12,.64],[.3,.66],[.7,.66],[.88,.64],[.14,.9],[.86,.9],[.33,.9],[.67,.9]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.16));
  for(const fx of [.2,.38,.62,.8])D.add(X(fx),Y(.72),()=>box3(c,X(fx)-W*.03,Y(.715),W*.06,W*.012,W*.01,W*.008,'#8a5a3c','#6b4430',0));
  for(const [fx,fy,col] of [[.2,.84,'#ff8fa3'],[.26,.85,'#f5c518'],[.74,.84,'#c38bff'],[.8,.85,'#ffffff']])shrub(c,X(fx),Y(fy),W*.02,col);
  D.add(X(.88),Y(.8),()=>{cyl(c,X(.86),Y(.78),W*.025,W*.06,'#e5484d',1);box3(c,X(.9),Y(.76),W*.04,W*.04,0,W*.03,'#3d8bfd','#2f6fd0',0)});
  for(let q=0;q<5;q++)D.add(X(.06+q*.02),Y(.6),()=>seg(c,P(X(.06+q*.02),Y(.6),0),P(X(.06+q*.02),Y(.6),W*.03),'#555',lw2*1.5));
  for(const fx of [.04,.68])D.add(X(fx+.14),Y(.3),()=>{const bx=X(fx),by=Y(.14),bw=W*.28,bd=W*.34,h=W*.16;box3(c,bx,by,bw,bd,0,h,stone,stone,1);
   faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#f3e6c4';for(let k=0;k<4;k++)c.fillRect(bx+bw*(.08+k*.23),fy-h*.75,bw*.13,h*.5);c.fillStyle=trim;c.fillRect(bx,fy-h*.1,bw,h*.1)});
   box3(c,bx-W*.01,by-W*.01,bw+W*.02,bd+W*.02,h,W*.015,trim,shade(trim,-.1),0);box3(c,bx+bw*.15,by+bd*.15,bw*.7,bd*.7,h+W*.015,W*.004,'#8fbf6a','#8fbf6a',0)});
  D.add(X(.5),Y(.32),()=>{const bx=X(.3),by=Y(.08),bw=W*.4,bd=W*.42,h=W*.24;box3(c,bx,by,bw,bd,0,h,stone,stone,1);
   faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#f3e6c4';for(let k=0;k<3;k++){c.fillRect(bx+bw*(.12+k*.28),fy-h*.85,bw*.16,h*.3);c.fillRect(bx+bw*(.12+k*.28),fy-h*.45,bw*.16,h*.25)}});
   box3(c,bx-W*.01,by-W*.01,bw+W*.02,bd+W*.02,h,W*.02,trim,shade(trim,-.1),0);cyl(c,bx+bw/2,by+bd/2,W*.12,W*.08,stone,0,h+W*.02);
   for(let k=0;k<8;k++){const an=k*.785,p=P(bx+bw/2+Math.cos(an)*W*.12,by+bd/2+Math.sin(an)*W*.12,h+W*.06);sdot(c,p,Math.max(1,W*.008),'#f3e6c4')}
   cyl(c,bx+bw/2,by+bd/2,W*.12,W*.1,'#5f8fa8',1,h+W*.1);cyl(c,bx+bw/2,by+bd/2,W*.015,W*.04,'#c9a227',0,h+W*.2)});
  D.add(X(.5),Y(.56),()=>{const px=X(.34),py=Y(.5),pw=W*.32,pd=W*.06,h=W*.2;for(let k=0;k<3;k++)box3(c,px-W*.02+k*W*.01,py+pd+W*.035-k*W*.012,pw+W*.04-k*W*.02,W*.015,k*W*.008,W*.008,'#e6dccb','#d6c4a8',0);
   for(let k=0;k<6;k++)cyl(c,px+pw*(.08+k*.168),py+pd*.6,W*.012,h,'#fbfbf6');box3(c,px-W*.01,py-W*.01,pw+W*.02,pd+W*.02,h,W*.025,trim,shade(trim,-.1),0);
   gable(c,px-W*.01,py-W*.01,pw+W*.02,pd+W*.02,h+W*.025,W*.05,stone,shade(stone,-.1),trim);});
  for(let k=0;k<4;k++){const px=X(.36+k*.093),py=Y(.62);D.add(px,py,()=>{seg(c,P(px,py,0),P(px,py,W*.06),'#555',lw2);cbLamp(c,px,py,W*.065,'#ffe39a',NIGHT,S)})}
  D.run();break}
 {lot(c,x,y,W,'#cfd6dd');const D=DS(),bx=x+W*.12,by=y+W*.16,bw=W*.76,bd=W*.5,h=W*.38,stone=tc_('#efe1cc');
  for(let k=0;k<3;k++)box3(c,bx-W*.04+k*W*.02,by+bd+W*.12-k*W*.04,bw+W*.08-k*W*.04,W*.05,k*W*.025,W*.025,'#e6dccb','#d6c4a8',0);
  D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h,stone,stone,1);gable(c,bx-W*.02,by-W*.02,bw+W*.04,bd+W*.04,h,W*.12,'#8a5a3c','#6b4430','#efe1cc');
   faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#d6c4a8';for(let k=0;k<5;k++)c.fillRect(bx+bw*(.06+k*.21),fy-h,bw*.06,h);c.fillStyle='#5b4636';c.fillRect(bx+bw*.43,fy-h*.6,bw*.14,h*.6);c.fillStyle='#f3e6c4';c.fillRect(bx+bw*.15,fy-h*.75,bw*.18,h*.35);c.fillRect(bx+bw*.67,fy-h*.75,bw*.18,h*.35)})});
  for(let k=0;k<4;k++){const px=x+W*(.2+k*.2),py=y+W*.9;D.add(px,py,()=>{seg(c,P(px,py,0),P(px,py,W*.2),'#555',Math.max(.8,S*.012));cbLamp(c,px,py,W*.22,'#ffe39a',NIGHT,S)})}
  D.add(x+W*.08,y+W*.08,()=>treeAt(c,x+W*.08,y+W*.08,W*.1));D.run();break}
 case 'museum':{lot(c,x,y,W,'#dcd6ca');const D=DS(),bx=x+W*.08,by=y+W*.12,bw=W*.84,bd=W*.5,h=W*.36,st2=tc_('#f7f3ea');
  for(let k=0;k<3;k++)box3(c,bx+W*.1+k*W*.03,by+bd+W*.14-k*W*.04,bw-W*.2-k*W*.06,W*.05,k*W*.025,W*.025,'#e9e4da','#d9d1c2',0);
  D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h,st2,st2,1);faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#d9d1c2';for(let k=0;k<8;k++)c.fillRect(bx+bw*(.05+k*.125),fy-h,bw*.045,h);c.fillStyle='#4a3f35';c.fillRect(bx+bw*.45,fy-h*.55,bw*.1,h*.55);
    const bc=['#e5484d','#3d8bfd'];for(let k=0;k<2;k++){c.fillStyle=bc[k];c.fillRect(bx+bw*(k?.7:.22),fy-h*.9,bw*.07,h*.5)}});
   box3(c,bx-W*.02,by-W*.02,bw+W*.04,bd+W*.04,h,W*.04,'#e9e4da','#d9d1c2',0);gable(c,bx+bw*.1,by+bd*.1,bw*.8,bd*.8,h+W*.04,W*.12,'#cfc6b4','#bfb6a5','#e9e4da');cyl(c,bx+bw/2,by+bd/2,W*.13,W*.12,'#e9e4da',0,h+W*.1);cyl(c,bx+bw/2,by+bd/2,W*.13,W*.06,'#7aa0c4',1,h+W*.22)});
  for(const fx of [.12,.88]){const px=x+W*fx,py=y+W*.85;D.add(px,py,()=>{box3(c,px-W*.04,py-W*.04,W*.08,W*.08,0,W*.08,'#d9d1c2','#bfb6a5',0);cyl(c,px,py,W*.025,W*.1,'#9aa3ab',1,W*.08)})}D.run();break}
 case 'univ':{lot(c,x,y,W,'#64c94c');setM(c,GM);c.strokeStyle='#e9dcc0';c.lineWidth=W*.05;c.beginPath();c.moveTo(x+W*.5,y+W);c.lineTo(x+W*.5,y+W*.45);c.moveTo(x+W*.08,y+W*.92);c.lineTo(x+W*.92,y+W*.62);c.moveTo(x+W*.92,y+W*.92);c.lineTo(x+W*.08,y+W*.62);c.stroke();CURM=null;
  for(let k=0;k<10;k++){const an=k*.628;Ci(c,x+W*.5+Math.cos(an)*W*.1,y+W*.77+Math.sin(an)*W*.07,W*.018,['#ff8fa3','#f5c518','#ff6b4a','#c38bff','#ffffff'][k%5])}
  Ci(c,x+W*.5,y+W*.77,W*.065,'#bfb6a5');Ci(c,x+W*.5,y+W*.77,W*.05,'#64b8ec');const D=DS(),sd=hh(x*7+y,77);
  D.add(x+W*.5,y+W*.77,()=>{cyl(c,x+W*.5,y+W*.77,W*.012,W*.05,UNI.stone,0,0);const j=Math.abs(Math.sin(t*3))*W*.03;sdot(c,P(x+W*.5,y+W*.77,W*.07+j),Math.max(1.2,W*.012),'#e6f6ff')});
  /* two wings and a taller central hall with a columned portico */
  D.add(x+W*.17,y+W*.3,()=>uRange(c,x+W*.04,y+W*.12,W*.26,W*.36,W*.22,W,S,sd,1,0));D.add(x+W*.83,y+W*.3,()=>uRange(c,x+W*.7,y+W*.12,W*.26,W*.36,W*.22,W,S,sd+1,1,0));
  D.add(x+W*.5,y+W*.24,()=>{uRange(c,x+W*.3,y+W*.06,W*.4,W*.32,W*.3,W,S,sd+2,0,1);const py=y+W*.4,ch=W*.2;box3(c,x+W*.33,py-W*.02,W*.34,W*.06,0,W*.012,UNI.stone,shade(UNI.stone,-.12),0);
   for(let k=0;k<6;k++)cyl(c,x+W*(.35+k*.06),py+W*.01,W*.012,ch,'#fbfbf6',0,W*.012);box3(c,x+W*.33,py-W*.02,W*.34,W*.05,ch,W*.03,UNI.stone,shade(UNI.stone,-.12),0);
   faceDo(c,x+W*.33,py-W*.02,W*.34,W*.05,()=>{const fy=py+W*.03,z=ch+W*.03;c.fillStyle=UNI.stone;c.beginPath();c.moveTo(x+W*.33,fy-z);c.lineTo(x+W*.67,fy-z);c.lineTo(x+W*.5,fy-z-W*.07);c.fill();c.strokeStyle=shade(UNI.stone,-.25);c.lineWidth=Math.max(.6,W*.004);c.stroke();c.fillStyle='#d4a017';c.beginPath();c.arc(x+W*.5,fy-z-W*.025,W*.012,0,7);c.fill()})});
  /* clock tower with belfry, clock faces, spire, gold finial and a flag */
  const tx=x+W*.45,ty=y+W*.14,tw=W*.1,th=W*.72;D.add(tx+tw/2,ty+tw/2,()=>{const s2=tc_('#efe3d3');box3(c,tx,ty,tw,tw,0,th,s2,shade(s2,-.12),1);
   faceDo(c,tx,ty,tw,tw,()=>{const fy=ty+tw;c.fillStyle=shade(s2,-.18);for(const z of [.3,.55,.8])c.fillRect(tx,fy-th*z,tw,Math.max(1,W*.006));c.fillStyle='#ffffff';c.beginPath();c.arc(tx+tw/2,fy-th*.66,tw*.32,0,7);c.fill();c.strokeStyle='#5b4636';c.lineWidth=Math.max(.8,W*.005);c.stroke();
    const an=t*.2;c.strokeStyle='#222';c.beginPath();c.moveTo(tx+tw/2,fy-th*.66);c.lineTo(tx+tw/2+Math.cos(an)*tw*.22,fy-th*.66+Math.sin(an)*tw*.22);c.moveTo(tx+tw/2,fy-th*.66);c.lineTo(tx+tw/2,fy-th*.66-tw*.16);c.stroke();
    c.fillStyle='#3a2a20';for(const f of [.22,.58]){c.fillRect(tx+tw*f,fy-th*.95,tw*.2,th*.1);c.beginPath();c.arc(tx+tw*(f+.1),fy-th*.95,tw*.1,Math.PI,0);c.fill()}c.fillStyle='#f3e6c4';c.fillRect(tx+tw*.4,fy-th*.4,tw*.2,th*.12)});
   for(const [ex,ey] of [[0,0],[1,0],[0,1],[1,1]])box3(c,tx+tw*ex*.8,ty+tw*ey*.8,tw*.2,tw*.2,th,W*.04,s2,shade(s2,-.12),0);
   const ap=P(tx+tw/2,ty+tw/2,th+W*.22);setM(c,SCR);for(const [a2,b2] of [[[tx,ty],[tx+tw,ty]],[[tx+tw,ty],[tx+tw,ty+tw]],[[tx+tw,ty+tw],[tx,ty+tw]],[[tx,ty+tw],[tx,ty]]])poly(c,[P(a2[0],a2[1],th),P(b2[0],b2[1],th),ap],'#4a4e57');CURM=null;
   const fp=P(tx+tw/2,ty+tw/2,th+W*.3);seg(c,ap,fp,'#9aa0a8',Math.max(1,W*.004));sdot(c,ap,Math.max(1.2,W*.01),'#d4a017');const wv=Math.sin(t*3)*W*.008;scr(c,()=>{c.fillStyle='#8c1d2b';c.beginPath();c.moveTo(fp[0],fp[1]);c.lineTo(fp[0]+W*.05,fp[1]+W*.012+wv);c.lineTo(fp[0],fp[1]+W*.025);c.fill()})});
  for(const [fx,fy] of [[.14,.6],[.86,.58],[.2,.92],[.8,.94]])D.add(x+W*fx,y+W*fy,()=>treeAt(c,x+W*fx,y+W*fy,W*.06));
  for(const [fx,fy] of [[.44,.56],[.56,.56],[.44,.97],[.56,.97],[.3,.75],[.7,.75]])D.add(x+W*fx,y+W*fy,()=>uLamp(c,x+W*fx,y+W*fy,S,t));
  for(const [fx,fy] of [[.36,.86],[.64,.86],[.36,.66],[.64,.66]])D.add(x+W*fx,y+W*fy,()=>uBench(c,x+W*fx,y+W*fy,S));
  D.add(x+W*.5,y+W*.6,()=>uStatue(c,x+W*.5,y+W*.6,S));
  for(let k=0;k<8;k++){const p=(t*.05+k/8)%1,px=x+W*(.5+(k%2?1:-1)*.36*p),py=y+W*(.92-.3*p);D.add(px,py,()=>{sdot(c,P(px,py,W*.012),Math.max(1,W*.009),['#e5484d','#3d8bfd','#f5c518','#7a5cd6','#3fb85c','#2b2f36'][k%6]);sdot(c,P(px,py,W*.025),Math.max(.8,W*.007),'#f1c27d')})}D.run();break}
 case 'park':{const g=blds[id]?.stage||0;lot(c,x,y,W,PARKG); // parks grow new features every 3 years
  if(g>=2){c.strokeStyle='#d9774f';c.lineWidth=Math.max(1,W*.07);c.beginPath();c.roundRect(x+W*.07,y+W*.07,W*.86,W*.86,W*.3);c.stroke()}
  c.strokeStyle='#e7d7a6';c.lineWidth=W*.1;c.beginPath();c.moveTo(x,y+W*.7);c.quadraticCurveTo(x+W*.5,y+W*.3,x+W,y+W*.55);c.stroke();
  if(g>=1)for(let k=0;k<6;k++)Ci(c,x+W*(.36+(k%3)*.08),y+W*(.72+(k>2?.08:0)),W*.035,['#ff8fa3','#f5c518','#ff6b4a','#c38bff','#fff','#ff8fa3'][k]);
  if(g>=3){Ci(c,x+W*.5,y+W*.48,W*.09,'#bfb6a5');Ci(c,x+W*.5,y+W*.48,W*.065,'#64b8ec');Ci(c,x+W*.5,y+W*.46-Math.abs(Math.sin(t*3))*W*.04,W*.02,'#e6f6ff');
   Rc(c,x+W*.74,y+W*.6,W*.06,W*.16,'#e5484d');Rc(c,x+W*.8,y+W*.6,W*.08,W*.04,'#f5c518')}
  treeAt(c,x+W*.25,y+W*.28,W*.16);treeAt(c,x+W*.72,y+W*.22,W*.13);if(g<1)treeAt(c,x+W*.62,y+W*.82,W*.12);Rc(c,x+W*.14,y+W*.84,W*.18,W*.05,'#8a5a3c');break}
 case 'playground':lot(c,x,y,W,'#8fd16a');RR(c,x+W*.06,y+W*.06,W*.88,W*.88,W*.12,'#ecd9a4');Rc(c,x+W*.18,y+W*.18,W*.14,W*.5,'#e5484d');Rc(c,x+W*.18,y+W*.18,W*.14,W*.1,'#c33a3e');
  c.strokeStyle='#3d8bfd';c.lineWidth=Math.max(1,W*.04);c.strokeRect(x+W*.48,y+W*.18,W*.36,W*.22);Rc(c,x+W*.56,y+W*.4,W*.06,W*.06,'#f5c518');Rc(c,x+W*.72,y+W*.4,W*.06,W*.06,'#f5c518');
  c.save();c.translate(x+W*.66,y+W*.7);c.rotate(t);Ci(c,0,0,W*.16,'#ff6b4a');Rc(c,-W*.16,-W*.02,W*.32,W*.04,'#fff');c.restore();break;
 case 'fountain':lot(c,x,y,W,'#ddd6c8');Ci(c,x+W*.5,y+W*.52,W*.4,'#bfb6a5');Ci(c,x+W*.5,y+W*.52,W*.32,'#64b8ec');Ci(c,x+W*.5,y+W*.52,W*.08,'#e9e4da');
  for(let k=0;k<6;k++){const a=k*1.047+t,p=(t*1.5+k/6)%1;Ci(c,x+W*.5+Math.cos(a)*W*.22*p,y+W*.52+Math.sin(a)*W*.22*p-W*.2*Math.sin(p*3.14),W*.03,'#e6f6ff')}break;
 case 'restaurant':{lot(c,x,y,W,'#d9cfc1');const D=DS(),bx=x+W*.12,by=y+W*.12,bw=W*.76,bd=W*.42,h=W*.3;
  D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h,'#7b4a3a','#f6eedd',1);gable(c,bx,by,bw,bd,h,W*.1,'#7b4a3a','#5e382c','#f6eedd');faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#ffd88a';c.fillRect(bx+bw*.08,fy-h*.6,bw*.3,h*.35);c.fillRect(bx+bw*.62,fy-h*.6,bw*.3,h*.35);c.fillStyle='#5b4636';c.fillRect(bx+bw*.44,fy-h*.6,bw*.12,h*.6);for(let k=0;k<8;k++){c.fillStyle=k%2?'#fff':'#e5484d';c.fillRect(bx+bw*k/8,fy-h*.75,bw/8,h*.12)}});
   box3(c,bx+bw*.75,by+bd*.2,W*.06,W*.06,h,W*.18,'#8a5a3c','#6b4430',0);const q=P(bx+bw*.78,by+bd*.23,h+W*.2);scr(c,()=>smoke(c,q[0],q[1],S,t,'#e8e8e8',.4))});
  for(let k=0;k<3;k++){const tx=x+W*(.22+k*.28),ty=y+W*.76;D.add(tx,ty,()=>{Ci(c,tx,ty,W*.05,'#f4f4f4');seg(c,P(tx,ty,0),P(tx,ty,W*.2),'#888',Math.max(.8,S*.012));const q=P(tx,ty,W*.2);scr(c,()=>{c.fillStyle=['#e5484d','#3fb85c','#f5c518'][k];c.beginPath();c.ellipse(q[0],q[1],W*.1,W*.04,0,0,7);c.fill()})})}D.run();break}
 case 'pool':lot(c,x,y,W,'#e6e2d8');RR(c,x+W*.08,y+W*.08,W*.84,W*.5,W*.04,'#47b3ea');c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1;c.beginPath();
  for(let k=1;k<4;k++){c.moveTo(x+W*.1,y+W*(.08+k*.125));c.lineTo(x+W*.9,y+W*(.08+k*.125))}c.stroke();Ci(c,x+W*(.2+((t*.15)%1)*.6),y+W*.27,W*.025,'#f5c518');
  block(c,x+W*.1,y+W*.92,W*.8,W*.1,W*.18,'#2bb3a3','#eef1f4');break;
 case 'lawn':case 'grove':{const x0=Math.round(x/S),y0=Math.round(y/S),i=x0*7+y0*131;lot(c,x,y,W,'#86cf62');for(let k=0;k<5;k++)Rc(c,x+W*hh(i+k,3)*.85,y+W*hh(i+k,4)*.85,W*.1,W*.07,'#7cc458');
  const pv=(a,b)=>{const j=T(x0+a,y0+b);return j>=0&&(kind[j]===1||kind[j]===4&&blds[bid[j]]?.pk||kind[j]===6)};const dirs=[[0,-1,.5,0],[1,0,1,.5],[0,1,.5,1],[-1,0,0,.5]].filter(d=>pv(d[0],d[1]));
  if(k==='lawn'||dirs.length>=2){c.strokeStyle='#e6d7a8';c.lineWidth=Math.max(1,W*.1);c.lineCap='round';c.beginPath();const use=dirs.length?dirs:[[0,0,0,.5],[0,0,1,.5]];for(const d of (k==='lawn'?use:use.slice(0,2))){c.moveTo(x+W*.5,y+W*.5);c.lineTo(x+W*d[2],y+W*d[3])}c.stroke();c.lineCap='butt'}
  if(k==='grove'){for(const [a,b,r] of [[.25,.28,.2],[.72,.3,.17],[.3,.74,.17],[.74,.72,.2]])if(hh(i,a*10+b*7)>.15)treeAt(c,x+W*a,y+W*b,W*r)}
  else{Ci(c,x+W*.2,y+W*.8,W*.04,'#f4f4f4');Ci(c,x+W*.8,y+W*.22,W*.04,'#f5c518');if(hh(i,5)>.5)treeAt(c,x+W*.78,y+W*.78,W*.15);block(c,x+W*.15,y+W*.2,W*.2,W*.07,W*.05,'#8a6a4a','#6d5238')}break}
 case 'monument':{const i=Math.round(x/S)*7+Math.round(y/S)*131;lot(c,x,y,W,'#86cf62');RR(c,x+W*.15,y+W*.15,W*.7,W*.7,W*.08,'#e3dccb');Rc(c,x+W*.46,y+W*.85,W*.08,W*.15,'#e6d7a8');
  if(hh(i,2)>.5){box3(c,x+W*.38,y+W*.38,W*.24,W*.24,0,W*.08,'#cfc7b4','#b3ab97');box3(c,x+W*.43,y+W*.43,W*.14,W*.14,W*.08,W*.55,'#ece6d6','#cbc3b0');zCone(c,x+W*.5,y+W*.5,W*.08,W*.63,W*.12,'#ece6d6')}
  else{box3(c,x+W*.35,y+W*.35,W*.3,W*.3,0,W*.18,'#cfc7b4','#b3ab97');cyl(c,x+W*.5,y+W*.5,W*.07,W*.22,'#5f8f7a',0,W*.18);cyl(c,x+W*.5,y+W*.5,W*.06,W*.06,'#5f8f7a',1,W*.4)}
  for(const [a,b] of [[.2,.2],[.8,.2],[.2,.8],[.8,.8]])Ci(c,x+W*a,y+W*b,W*.04,'#e5484d');break}
 case 'meadow':{const x0=Math.round(x/S),y0=Math.round(y/S),i=x0*7+y0*131;lot(c,x,y,W,'#86cf62');for(let k=0;k<9;k++)Rc(c,x+W*hh(i+k,3)*.9,y+W*hh(i+k,4)*.9,W*.07,W*.05,k%3?'#7cc458':'#93d76e');
  const nbP=(a,b)=>{const j=T(x0+(a>0?2:a<0?-1:hh(i,a+b+3)>.5?1:0),y0+(b>0?2:b<0?-1:hh(i,a+b+4)>.5?1:0));return j>=0&&(kind[j]===1||kind[j]===6||kind[j]===4&&PKOPT.some(o=>o[0]===blds[bid[j]]?.t))}; /* paths lead to the roads and parks next door */
  Rc(c,x,y,1,1,'#86cf62');c.strokeStyle='#e6d7a8';c.lineWidth=Math.max(1,W*.07);c.lineCap='round';c.beginPath();const mx=x+W*.5,my=y+W*.52;
  for(const [a,b,ex,ey] of [[0,-1,.45,0],[1,0,1,.55],[0,1,.55,1],[-1,0,0,.45]])if(nbP(a,b)||(a===0&&b===1)||(a===-1)){c.moveTo(mx,my);c.quadraticCurveTo(x+W*(ex*.5+.3*hh(i,a+5)),y+W*(ey*.5+.3*hh(i,b+7)),x+W*ex,y+W*ey)}c.stroke();c.lineCap='butt';
  for(let k=0;k<5;k++)Ci(c,x+W*(.1+hh(i,k+20)*.8),y+W*(.1+hh(i,k+30)*.8),W*.025,['#f4f4f4','#f5c518','#e889b5'][k%3]);
  treeAt(c,x+W*.2,y+W*.25,W*.11);treeAt(c,x+W*.78,y+W*.7,W*.1);if(hh(i,9)>.4)treeAt(c,x+W*.25,y+W*.8,W*.09);
  block(c,x+W*.55,y+W*.3,W*.14,W*.05,W*.04,'#8a6a4a','#6d5238');break}
 case 'rosegarden':{lot(c,x,y,W,'#7cc458');Rc(c,x+W*.45,y,W*.1,W,'#e6d7a8');Rc(c,x,y+W*.45,W,W*.1,'#e6d7a8');
  for(const [bx,by] of [[.06,.06],[.58,.06],[.06,.58],[.58,.58]]){RR(c,x+W*bx,y+W*by,W*.36,W*.36,W*.05,'#4f8f3a');for(let k=0;k<6;k++){const rx=x+W*(bx+.06+(k%3)*.12),ry=y+W*(by+.08+((k/3)|0)*.16);cyl(c,rx,ry,W*.045,W*.05,'#3f7d32',1);Ci(c,rx,ry,W*.028,['#e5484d','#f28ab2','#fff1f4','#c2185b'][(k+Math.round(bx*10))%4])}}
  Ci(c,x+W*.5,y+W*.5,W*.07,'#d8cfb8');for(const v of [.42,.58])box3(c,x+W*v-W*.015,y+W*.47,W*.03,W*.03,0,W*.28,'#f4f4f4','#cfd3d8');box3(c,x+W*.4,y+W*.47,W*.2,W*.03,W*.28,W*.03,'#e85d8a','#c2466f');break}
 case 'formal':{lot(c,x,y,W,'#ece3cc');const hd='#3d7a35',hs='#2f6229';
  for(const [bx,by] of [[.08,.08],[.56,.08],[.08,.56],[.56,.56]]){box3(c,x+W*bx,y+W*by,W*.36,W*.36,0,W*.035,hd,hs);Rc(c,x+W*(bx+.05),y+W*(by+.05),W*.26,W*.26,'#86cf62');
   for(let k=0;k<4;k++)Ci(c,x+W*(bx+.1+(k%2)*.16),y+W*(by+.1+((k/2)|0)*.16),W*.04,k%2?'#f5c518':'#e5484d')}
  for(const [tx,ty] of [[.06,.06],[.94,.06],[.06,.94],[.94,.94],[.5,.06],[.5,.94]])zCone(c,x+W*tx,y+W*ty,W*.035,0,W*.14,'#2f6a2b');
  cyl(c,x+W*.5,y+W*.5,W*.11,W*.04,'#d8d2c2');Ci(c,x+W*.5,y+W*.5,W*.085,'#4aa8de');cyl(c,x+W*.5,y+W*.5,W*.02,W*.12,'#d8d2c2',0,W*.04);Ci(c,x+W*.5,y+W*.5-W*.02,W*.025,'#bfe6fb');break}
 case 'ballfield':{lot(c,x,y,W,'#79c656');for(let k=0;k<8;k++)if(k%2)Rc(c,x,y+W*k/8,W,W/8,'#83cf5f');
  const hx=x+W*.2,hy=y+W*.8;c.fillStyle='#c79a63';Rc(c,hx,hy,1,1,'#c79a63');c.beginPath();c.moveTo(hx,hy);c.lineTo(hx+W*.3,hy);c.lineTo(hx+W*.3,hy-W*.3);c.lineTo(hx,hy-W*.3);c.closePath();c.fill();
  c.fillStyle='#79c656';c.beginPath();c.moveTo(hx+W*.05,hy-W*.05);c.lineTo(hx+W*.24,hy-W*.05);c.lineTo(hx+W*.24,hy-W*.24);c.lineTo(hx+W*.05,hy-W*.24);c.closePath();c.fill();
  c.strokeStyle='#fff';c.lineWidth=Math.max(.8,W*.008);c.beginPath();c.moveTo(hx,hy);c.lineTo(x+W*.95,hy);c.moveTo(hx,hy);c.lineTo(hx,y+W*.05);c.stroke();
  for(const [a,b] of [[0,0],[.3,0],[.3,-.3],[0,-.3]])Rc(c,hx+W*a-W*.015,hy+W*b-W*.015,W*.03,W*.03,'#fff');Ci(c,hx+W*.15,hy-W*.15,W*.03,'#c79a63');
  // a small soccer pitch in the far corner
  c.strokeStyle='rgba(255,255,255,.9)';c.strokeRect(x+W*.55,y+W*.08,W*.38,W*.5);c.beginPath();c.moveTo(x+W*.55,y+W*.33);c.lineTo(x+W*.93,y+W*.33);c.stroke();
  block(c,x+W*.04,y+W*.88,W*.4,W*.08,W*.07,'#c9ccd1','#9ea4ab');block(c,x+W*.04,y+W*.84,W*.4,W*.04,W*.12,'#d9dce0','#aab0b7');
  for(const [px,py] of [[.03,.03],[.97,.03],[.97,.97],[.5,.97]]){box3(c,x+W*px-W*.01,y+W*py-W*.01,W*.02,W*.02,0,W*.55,'#9aa0a8','#7d838b',0);box3(c,x+W*px-W*.035,y+W*py-W*.02,W*.07,W*.04,W*.55,W*.04,'#f4f4f4','#d0d4d9',0)}break}
 case 'track':{const i=Math.round(x/S)*7+Math.round(y/S)*131;lot(c,x,y,W,'#7cc458');RR(c,x+W*.05,y+W*.12,W*.9,W*.76,W*.38,'#f4f4f4');RR(c,x+W*.055,y+W*.125,W*.89,W*.75,W*.375,'#c4553e');
  for(let k=1;k<4;k++){const e=W*(.055+k*.028);RR(c,x+e,y+W*.07+e,W-2*e,W*.86-2*e,W*.375-k*W*.028,'#f4f4f4');RR(c,x+e+.8,y+W*.07+e+.8,W-2*e-1.6,W*.86-2*e-1.6,W*.375-k*W*.028,'#c4553e')}
  const e2=W*.17;RR(c,x+e2,y+W*.07+e2,W-2*e2,W*.86-2*e2,W*.26,'#79c656');c.strokeStyle='#fff';c.lineWidth=Math.max(.8,W*.007);c.strokeRect(x+W*.27,y+W*.32,W*.46,W*.36);c.beginPath();c.moveTo(x+W*.5,y+W*.32);c.lineTo(x+W*.5,y+W*.68);c.stroke();
  for(let k=0;k<3;k++){const ph=(t*.05+k*.33+hh(i,k))%1,a=ph*Math.PI*2,rx=W*.4,ry=W*.33;Ci(c,x+W*.5+Math.cos(a)*rx,y+W*.5+Math.sin(a)*ry,W*.018,['#2f80ed','#f5c518','#e5484d'][k])}
  block(c,x+W*.25,y+W*.9,W*.5,W*.07,W*.09,'#c9ccd1','#9ea4ab');break}
 case 'rink':lot(c,x,y,W,'#d5dde3');RR(c,x+W*.06,y+W*.08,W*.88,W*.56,W*.2,'#7fb6d9');RR(c,x+W*.08,y+W*.1,W*.84,W*.52,W*.18,'#f4fbff');
  c.strokeStyle='#e5484d';c.lineWidth=1;c.beginPath();c.moveTo(x+W*.5,y+W*.1);c.lineTo(x+W*.5,y+W*.62);c.stroke();
  for(let k=0;k<4;k++){const a=t*.8+k*1.57;Ci(c,x+W*.5+Math.cos(a)*W*.3,y+W*.36+Math.sin(a)*W*.16,W*.025,['#e5484d','#3d8bfd','#7a5cd6','#3fb85c'][k])}
  block(c,x+W*.1,y+W*.94,W*.8,W*.1,W*.18,'#4a7fb0','#eef1f4');break;
 case 'zoo':if(W>=S*2.5){zoo3d(c,x,y,W,S,t);break}lot(c,x,y,W,'#52bf3e');c.strokeStyle='#8a5a3c';c.lineWidth=Math.max(1,W*.012);c.strokeRect(x+W*.04,y+W*.04,W*.92,W*.92);c.beginPath();c.moveTo(x+W*.5,y+W*.04);c.lineTo(x+W*.5,y+W*.96);c.moveTo(x+W*.04,y+W*.5);c.lineTo(x+W*.96,y+W*.5);c.stroke();
  /* the small zoo: an elephant, a giraffe and a lion standing in their pens (the same figures as the big zoos), plus a pond */
  Rc(c,x+W*.56,y+W*.06,W*.38,W*.38,'#d9c26a');Rc(c,x+W*.56,y+W*.56,W*.38,W*.38,'#c9b070');Ci(c,x+W*.26,y+W*.74,W*.13,'#5aa9de');Ci(c,x+W*.29,y+W*.7,W*.05,'#7cc4f0');
  {const D=DS();D.add(x+W*.4,y+W*.14,()=>treeAt(c,x+W*.4,y+W*.14,W*.06));D.add(x+W*.9,y+W*.9,()=>treeAt(c,x+W*.9,y+W*.9,W*.06));D.add(x+W*.08,y+W*.56,()=>treeAt(c,x+W*.08,y+W*.56,W*.05));
   const an=(k,ax,ay,sz,sp,ph)=>{const m=Math.sin(t*sp+ph)*W*.05,px=ax+m,py=ay;D.add(px,py,()=>zAnimal(c,k,px,py,W*sz,Math.cos(t*sp+ph)>0?1:-1,t,ph))};
   an('ele',x+W*.22,y+W*.3,.15,.25,0);an('gir',x+W*.75,y+W*.3,.13,.2,1);an('lion',x+W*.74,y+W*.76,.11,.3,2);D.run()}
  break;
 case 'theme':if(W>=S*3.5){theme3d(c,x,y,W,S,t);break}lot(c,x,y,W,'#6dd056');c.strokeStyle='#e5484d';c.lineWidth=Math.max(1.5,W*.025);c.beginPath();
  for(let k=0;k<=30;k++){const px=x+W*(.1+k/30*.8),py=y+W*(.86-Math.abs(Math.sin(k/30*7))*.22);k?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();
  {const k=(t*.25)%1,px=x+W*(.1+k*.8),py=y+W*(.86-Math.abs(Math.sin(k*7))*.22);RR(c,px-W*.03,py-W*.03,W*.06,W*.04,2,'#3d8bfd')}
  withBB(c,x+W*.32,y+W*.64,()=>{const cx=x+W*.32,cy=y+W*.34,r=W*.22;Rc(c,cx-W*.02,cy,W*.04,W*.3,'#888');c.strokeStyle='#7a5cd6';c.lineWidth=Math.max(1,W*.015);c.beginPath();c.arc(cx,cy,r,0,7);c.stroke();
   for(let k=0;k<8;k++){const a=t*.6+k*.785;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);c.stroke();Ci(c,cx+Math.cos(a)*r,cy+Math.sin(a)*r,W*.03,['#e5484d','#f5c518','#3d8bfd','#3fb85c'][k%4])}});
  for(const [a,col] of [[.7,'#e5484d'],[.86,'#f5c518']])withBB(c,x+W*a,y+W*.56,()=>{c.fillStyle=col;c.beginPath();c.moveTo(x+W*(a-.08),y+W*.5);c.lineTo(x+W*a,y+W*.3);c.lineTo(x+W*(a+.08),y+W*.5);c.fill();Rc(c,x+W*(a-.07),y+W*.5,W*.14,W*.06,'#fff')});break;
 case 'casino':{lot(c,x,y,W,'#3a2d52');const D=DS(),X=f=>x+W*f,Y=f=>y+W*f,on=(t*3|0)%2,lw2=Math.max(1,S*.025);
  /* casino resort: hotel tower with a lit crown, a gaming podium with marquee lights, a porte-cochere drop-off, a dancing fountain, palms and the pylon sign */
  Rc(c,X(.04),Y(.58),W*.8,W*.38,'#2f2540');Rc(c,X(.3),Y(.56),W*.26,W*.4,'#4a3a66'); // forecourt and driveway
  setM(c,GM);c.fillStyle='#bfb6a5';c.beginPath();c.ellipse(X(.62),Y(.8),W*.17,W*.1,0,0,7);c.fill();c.fillStyle='#3f8fd0';c.beginPath();c.ellipse(X(.62),Y(.8),W*.15,W*.085,0,0,7);c.fill();
  D.add(X(.62),Y(.8),()=>{const lwj=Math.max(1,S*.02);for(let k=0;k<9;k++){const u=k/8,px=X(.5+u*.24),py=Y(.8+Math.sin(u*6.28)*.03),hj=W*(.08+.14*Math.abs(Math.sin(t*2.2+k*.7)));seg(c,P(px,py,0),P(px,py,hj),'rgba(220,240,255,.85)',lwj)}}); // fountain show
  const palm=(fx,fy)=>D.add(X(fx),Y(fy),()=>{const px=X(fx),py=Y(fy),h=W*.3;seg(c,P(px,py,0),P(px+W*.01,py,h),'#8a5f3a',Math.max(1,S*.035));const q=P(px+W*.01,py,h);scr(c,()=>{c.fillStyle='#3fa860';for(let k=0;k<6;k++){const an=k/6*6.283+Math.sin(t+fx*9)*.1;c.beginPath();c.ellipse(q[0]+Math.cos(an)*S*.14,q[1]+Math.sin(an)*S*.06,S*.14,S*.04,an,0,7);c.fill()}})});
  for(const [fx,fy] of [[.08,.66],[.08,.9],[.24,.92],[.88,.66],[.9,.9]])palm(fx,fy);
  D.add(X(.24),Y(.18),()=>{const th=W*.85,bx=X(.08),by=Y(.06),bw=W*.32,bd=W*.22;box3(c,bx,by,bw,bd,0,th,'#e8c35a','#c9a227',1);owins(c,bx,by,bw,bd,0,th,1,NIGHT?'#ffe9a8':'#f5e3a8');
   box3(c,bx+bw*.15,by+bd*.15,bw*.7,bd*.7,th,W*.1,'#6b3fa0','#ff5ac8',0);box3(c,bx+bw*.35,by+bd*.35,bw*.3,bd*.3,th+W*.1,W*.08,'#ffd23f','#c9a227',0);
   const q=P(bx+bw/2,by+bd/2,th+W*.18);scr(c,()=>{c.fillStyle=on?'#ff5ac8':'#ffd23f';c.beginPath();c.arc(q[0],q[1],Math.max(2,S*.06),0,7);c.fill()})}); // hotel tower with a lit crown
  D.add(X(.52),Y(.16),()=>{box3(c,X(.42),Y(.06),W*.2,W*.18,0,W*.58,'#d9b44a','#b8932c',1);owins(c,X(.42),Y(.06),W*.2,W*.18,0,W*.58,1,NIGHT?'#ffe9a8':'#f5e3a8')}); // second hotel wing
  D.add(X(.42),Y(.43),()=>{const bx=X(.05),by=Y(.3),bw=W*.74,bd=W*.26,h=W*.26;box3(c,bx,by,bw,bd,0,h,'#6b3fa0','#4f2d7a',1);
   faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#ffd23f';c.fillRect(bx+bw*.36,fy-h*.55,bw*.28,h*.55);c.fillStyle='#2a1d3d';c.fillRect(bx+bw*.4,fy-h*.45,bw*.2,h*.45);
    for(let k=0;k<22;k++){c.fillStyle=(k+(t*6|0))%2?'#fff3a0':'#ff5ac8';c.fillRect(bx+bw*k/22,fy-h*.98,Math.max(1.2,S*.018),Math.max(1.2,S*.018))}
    c.fillStyle=on?'#ff5ac8':'#ffd23f';c.font='700 '+Math.max(6,W*.075)+'px Fredoka';c.textAlign='center';c.fillText('CASINO',bx+bw/2,fy-h*.65)});
   box3(c,bx,by,bw,bd,h,W*.02,'#ffd23f','#c9a227',0)}); // gaming podium with chase lights
  D.add(X(.43),Y(.62),()=>{const z=W*.13;for(const [fx,fy] of [[.32,.58],[.54,.58],[.32,.66],[.54,.66]])seg(c,P(X(fx),Y(fy),0),P(X(fx),Y(fy),z),'#e8c35a',lw2);box3(c,X(.3),Y(.56),W*.26,W*.12,z,W*.03,'#ffd23f','#c9a227',0);
   miniCar(c,X(.34),Y(.6),W*.2,W*.05,'#111111',0);if(hh(Math.floor(t/7),3)<.6)miniCar(c,X(.36),Y(.72),W*.1,W*.05,'#f5c518',0)}); // porte-cochere with a limo and a taxi
  const sx=X(.9),sy=Y(.36);D.add(sx,sy,()=>{seg(c,P(sx,sy,0),P(sx,sy,W*.7),'#c9a227',Math.max(1.2,S*.03));box3(c,sx-W*.06,sy-W*.02,W*.12,W*.04,W*.62,W*.28,'#6b3fa0','#ff5ac8',0);for(let k=0;k<6;k++)cbLamp(c,sx,sy+W*.02,W*(.64+k*.045),(k+(t*5|0))%2?'#fff3a0':'#ffd23f',1,S)}); // pylon sign
  if(NIGHT)for(const [fx,fy,ph] of [[.12,.5,0],[.8,.5,2]])D.add(X(fx),Y(fy),()=>{const q=P(X(fx),Y(fy),W*.27),an=-Math.PI/2+Math.sin(t*.6+ph)*.5;scr(c,()=>{const g=c.createLinearGradient(q[0],q[1],q[0]+Math.cos(an)*S*4,q[1]+Math.sin(an)*S*4);g.addColorStop(0,'rgba(255,250,210,.45)');g.addColorStop(1,'rgba(255,250,210,0)');c.fillStyle=g;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0]+Math.cos(an-.06)*S*4,q[1]+Math.sin(an-.06)*S*4);c.lineTo(q[0]+Math.cos(an+.06)*S*4,q[1]+Math.sin(an+.06)*S*4);c.fill()})}); // searchlights
  D.run();break}
 case 'stadium':if(W>=S*3.5){stadium3d(c,x,y,W,S,t);break}sportsGround(c,x,y,W,S,t);break;lot(c,x,y,W,'#b9bdc2');c.fillStyle='#8e949b';c.beginPath();c.ellipse(x+W*.5,y+W*.52,W*.47,W*.4,0,0,7);c.fill();
  c.fillStyle='#c94f3d';c.beginPath();c.ellipse(x+W*.5,y+W*.52,W*.42,W*.35,0,0,7);c.fill();c.fillStyle='#4caf50';c.beginPath();c.ellipse(x+W*.5,y+W*.52,W*.3,W*.23,0,0,7);c.fill();
  c.strokeStyle='#fff';c.lineWidth=Math.max(1,W*.008);c.beginPath();c.moveTo(x+W*.5,y+W*.29);c.lineTo(x+W*.5,y+W*.75);c.stroke();c.beginPath();c.arc(x+W*.5,y+W*.52,W*.06,0,7);c.stroke();
  for(let k=0;k<12;k++){const a=k*.524;Ci(c,x+W*.5+Math.cos(a)*W*.36,y+W*.52+Math.sin(a)*W*.3,W*.012,['#fff','#f5c518','#3d8bfd'][(k+Math.floor(t*3))%3])}
  for(const [a,b] of [[.08,.08],[.92,.08],[.08,.94],[.92,.94]]){Rc(c,x+W*a-W*.01,y+W*b-W*.06,W*.02,W*.08,'#666');Rc(c,x+W*a-W*.03,y+W*b-W*.08,W*.06,W*.03,'#fff8c4')}break;
 case 'seaport':{lot(c,x,y,W,'#b8bcc0');const D=DS(),lw2=Math.max(1,S*.025),CC=['#e5484d','#3d8bfd','#f5c518','#3fb85c','#e8762c','#2f8f8a','#8a5cd6','#c9ced3'];
  /* a working harbour laid out in local coordinates (v=0 is the quay) and turned to face the water: quay with bollards, two gantry cranes, container stacks, straddle carrier, transit shed, office with radar, fuel tanks, lorries */
  const tx0=Math.round(x/S),ty0=Math.round(y/S),wet=(px,py)=>{const j=T(px,py);return j>=0&&ter[j]===1},side=[0,1,2,3].map(o=>{let n=0;for(let k=0;k<3;k++){if(o===0&&wet(tx0+k,ty0-1))n++;if(o===1&&wet(tx0-1,ty0+k))n++;if(o===2&&wet(tx0+k,ty0+3))n++;if(o===3&&wet(tx0+3,ty0+k))n++}return n}),o=side.indexOf(Math.max(...side));
  const M2=(u,v,fw=0,fd=0)=>o===0?[u,v,fw,fd]:o===1?[v,u,fd,fw]:o===2?[u,1-v-fd,fw,fd]:[1-v-fd,u,fd,fw];
  const R=(u,v,fw,fd,col)=>{const [p,q,w,d]=M2(u,v,fw,fd);Rc(c,x+W*p,y+W*q,W*w,W*d,col)},Q=(u,v,z=0)=>{const [p,q]=M2(u,v);return P(x+W*p,y+W*q,z)},XY=(u,v)=>{const [p,q]=M2(u,v);return [x+W*p,y+W*q]},
   B3=(u,v,fw,fd,z,h,top,side2,sh)=>{const [p,q,w,d]=M2(u,v,fw,fd);box3(c,x+W*p,y+W*q,W*w,W*d,z,h,top,side2,sh)},add=(u,v,fn)=>{const [px,py]=XY(u,v);D.add(px,py,fn)};
  R(0,0,1,.12,'#7d848b');R(0,.11,1,.015,'#f5c518');for(let k=0;k<8;k++){const [px,py]=XY(.06+k*.125,.04);Ci(c,px,py,Math.max(1,S*.035),'#2b2f36');R(.03+k*.125,.003,.05,.012,'#3a3f45')} // quay, bollards, fenders
  for(let k=0;k<2;k++)R(0,.15+k*.04,.7,.012,'#5d6670');R(.02,.92,.96,.06,'#9aa0a6'); // crane rails, gate road
  const crane=(cu,ph)=>add(cu,.2,()=>{const hz=W*.42,mv=Math.sin(t*.5+ph);
   for(const u of [cu-.08,cu+.08])for(const v of [.13,.27])seg(c,Q(u,v,0),Q(u,v,hz),'#e8762c',Math.max(1.4,S*.04));
   for(const u of [cu-.08,cu+.08])seg(c,Q(u,.13,hz*.5),Q(u,.27,hz*.5),'#c95f1c',lw2);
   B3(cu-.09,.12,.18,.03,hz,W*.03,'#e8762c','#c95f1c',0);B3(cu-.09,.26,.18,.03,hz,W*.03,'#e8762c','#c95f1c',0);B3(cu-.03,-.14,.06,.5,hz+W*.03,W*.035,'#e8762c','#c95f1c',0);B3(cu-.035,.3,.07,.06,hz+W*.065,W*.05,'#f2efe8','#cfc8b8',0);seg(c,Q(cu,.2,hz),Q(cu,.2,hz+W*.1),'#c95f1c',lw2);seg(c,Q(cu,.2,hz+W*.1),Q(cu,-.12,hz+W*.03),'#8a939c',Math.max(.6,lw2*.5));seg(c,Q(cu,.2,hz+W*.1),Q(cu,.36,hz+W*.03),'#8a939c',Math.max(.6,lw2*.5));
   const tv=.02+mv*.12;B3(cu-.04,tv-.02,.08,.04,hz-W*.03,W*.03,'#5d6670','#3f4852',0);
   const cz=hz*(.45+.35*Math.abs(Math.cos(t*.5+ph)));seg(c,Q(cu,tv,hz-W*.03),Q(cu,tv,cz+W*.04),'#333',Math.max(.6,lw2*.5));B3(cu-.05,tv-.02,.1,.04,cz,W*.04,CC[(Math.floor(t*.16+ph)%8+8)%8],'#4a4f55',0)}); // gantry crane with a moving trolley and container
  crane(.16,0);crane(.46,2);
  const a0=tx0*7+ty0*3,stack=(fu,fv,nu,nv,sd)=>{for(let r=0;r<nv;r++)for(let q=0;q<nu;q++){const h=1+((hh(a0+sd+q*7+r*13,9)*3)|0),u=fu+q*.095,v=fv+r*.05;add(u+.04,v+.02,()=>{for(let k=0;k<h;k++){const col=CC[(hh(a0+sd+q+r*5+k*3,11)*8)|0];B3(u,v,.085,.04,k*W*.04,W*.04,shade(col,.08),col,k===0?1:0)}})}};
  stack(.04,.36,6,4,0);stack(.04,.6,4,3,50); // container stacks
  {const w=(t*.07)%1,u=.05+.55*(w<.5?w*2:2-w*2);add(u,.555,()=>{for(const du of [0,.07])for(const dv of [0,.05])seg(c,Q(u+du,.555+dv,0),Q(u+du,.555+dv,W*.16),'#f5c518',lw2);B3(u-.005,.55,.08,.06,W*.16,W*.02,'#f5c518','#d9a400',0);B3(u+.01,.56,.05,.04,W*.06,W*.04,CC[2],'#4a4f55',0)})} // straddle carrier
  add(.84,.45,()=>{B3(.72,.3,.25,.3,0,W*.16,'#b9c0c7','#dfe3e8',1);B3(.73,.31,.23,.28,W*.16,W*.03,'#5d7d96','#4a6a82',0);B3(.76,.36,.17,.18,W*.19,W*.03,'#6d8da6','#4a6a82',0)}); // transit shed with a stepped roof
  add(.84,.74,()=>{const [p,q,w,d]=M2(.76,.66,.18,.14);box3(c,x+W*p,y+W*q,W*w,W*d,0,W*.22,'#e8ebee','#f4f6f8',1);owins(c,x+W*p,y+W*q,W*w,W*d,0,W*.22,1,'#8fc3e8');seg(c,Q(.85,.73,W*.22),Q(.85,.73,W*.34),'#8a939c',lw2);
   const an=t*2,pp=Q(.85,.73,W*.34);scr(c,()=>{c.strokeStyle='#e5484d';c.lineWidth=Math.max(1,S*.03);c.beginPath();c.moveTo(pp[0]-Math.cos(an)*S*.1,pp[1]-Math.sin(an)*S*.04);c.lineTo(pp[0]+Math.cos(an)*S*.1,pp[1]+Math.sin(an)*S*.04);c.stroke()})}); // port office with spinning radar
  for(const [u,v] of [[.58,.74],[.66,.84]])add(u,v,()=>{const [px,py]=XY(u,v);cyl(c,px,py,W*.045,W*.1,'#eef1f4',1)}); // fuel tanks
  for(let k=0;k<2;k++){const u=.04+((t*.05+k*.5)%1)*.8;add(u,.95,()=>{const [px,py]=XY(u,.925);truck(c,px,py,S*.9,CC[(k*3+1)%8],o===1||o===3)})} // lorries on the gate road
  D.run();break}
 case 'airport':lot(c,x,y,W,'#5fc24a');Rc(c,x,y+W*.62,W,W*.18,'#555b63');for(let k=0;k<8;k++)Rc(c,x+W*(.06+k*.12),y+W*.705,W*.06,W*.012,'#fff');
  for(let k=0;k<4;k++){Rc(c,x+W*.015,y+W*(.64+k*.04),W*.03,W*.02,'#fff');Rc(c,x+W*.955,y+W*(.64+k*.04),W*.03,W*.02,'#fff')}
  Rc(c,x+W*.2,y+W*.5,W*.08,W*.12,'#6d737b');block(c,x+W*.06,y+W*.46,W*.48,W*.22,W*.12,'#dfe6ee','#b8c4d0');wins(c,x+W*.08,y+W*.46-W*.1,W*.44,W*.08,6,1);
  withBB(c,x+W*.755,y+W*.46,()=>{Rc(c,x+W*.74,y+W*.12,W*.03,W*.34,'#c9ced3');Ci(c,x+W*.755,y+W*.12,W*.06,'#3a5f7f');Ci(c,x+W*.755,y+W*.12,W*.04,'#8fc3e8')});
  {const p=(t*.08)%1.4,px=x+W*(.05+p*.9),lift=p>.7?(p-.7)*W*.5:0,sc=1+(p>.7?(p-.7)*.8:0);
   if(p<1.25){setM(c,GM);c.save();c.translate(px,y+W*.71-lift);c.scale(sc,sc);c.fillStyle='rgba(0,0,0,.15)';if(lift)c.fillRect(-W*.06,lift/sc,W*.12,W*.02);
    RR(c,-W*.08,-W*.015,W*.16,W*.03,W*.015,'#fff');Rc(c,-W*.02,-W*.07,W*.035,W*.14,'#e6ebf0');Rc(c,-W*.08,-W*.03,W*.02,W*.06,'#e5484d');c.restore()}}
  break;
 case 'station':{lot(c,x,y,W,'#cfd2d6');const b=blds[id],k=b?stTrk(b):{ax:'h',r:1},h=k.ax==='h',cl=(k.r+.5)/2,t1=S,g=t1*.42;
  /* in the station's own frame: u runs along the track, v across it; F maps back to the ground */
  const F=(u,v,du,dv)=>h?[x+W*u,y+W*v,W*du,W*dv]:[x+W*v,y+W*u,W*dv,W*du],R4=(u,v,du,dv,col)=>{const q=F(u,v,du,dv);Rc(c,q[0],q[1],q[2],q[3],col)};
  R4(0,cl-g/2/W,1,g/W,'#b9a68e');for(let q=0;q<12;q++)R4(q/12+.015,cl-g/2/W,.025,g/W,'#6d4c33');R4(0,cl-g*.3/W,1,Math.max(1,t1*.05)/W,'#666');R4(0,cl+g*.25/W,1,Math.max(1,t1*.05)/W,'#666');
  const side=k.r?-1:1,pv=cl+side*(g/2/W),pw=.14;R4(0,side>0?pv:pv-pw,1,pw,'#d9d4c8');R4(0,side>0?pv:pv+pw-.02,1,.02,'#f5c518');
  if(blds[id]?.active){const p=(t*.25)%1.6-.3,u0=Math.max(0,p),u1=Math.min(1,p+.55);if(u1>u0){R4(u0,cl-g*.35/W,u1-u0,g*.7/W,'#3d8bfd');R4(u0+.02,cl-g*.18/W,Math.max(0,u1-u0-.04),g*.18/W,'#bfe0ff')}}
  const bv=side>0?pv+pw+.04:.08,bd=side>0?1-bv-.06:pv-pw-.04-.08,q=F(.1,bv,.8,bd);block(c,q[0],q[1],q[2],q[3],W*.2,'#c94f3d','#efe3d3');
  if(S>=14){const pz=W*.13;for(const u of [.15,.5,.85]){const a=F(u,side>0?pv+pw*.8:pv-pw*.8,0,0);seg(c,P(a[0],a[1],0),P(a[0],a[1],pz),'#7d868f',Math.max(.8,S*.015))}const cq=F(.08,side>0?pv:pv-pw,.84,pw);box3(c,cq[0],cq[1],cq[2],cq[3],pz,W*.015,'#8a929a','#6f7780',0);const cl2=F(.5,side>0?pv+pw*.5:pv-pw*.5,0,0);sdot(c,P(cl2[0],cl2[1],pz-W*.03),Math.max(1.2,S*.03),'#ffffff')}
  break}
 }}

function trash(c,x,y,S,i,n){for(let k=0;k<Math.min(n,7);k++){const a=x+S*(.12+hh(i,30+k)*.76),b=y+S*(.12+hh(i,40+k)*.76),kd=k%3;
 if(kd===0)Ci(c,a,b,S*.045,'#f4f1ea');else if(kd===1)Rc(c,a,b,S*.07,S*.04,['#e5484d','#3d8bfd','#3fb85c'][k%3]);else Ci(c,a,b,S*.06,'#4a4f57')}}
function tag(c,x,y,S,i){withBB(c,x+S*.5,y+S*.85,()=>tag0(c,x,y,S,i))}
function tag0(c,x,y,S,i){const cols=['#ff3fa4','#7a5cd6','#21c7c7','#f5c518'];c.lineWidth=Math.max(1,S*.05);c.lineCap='round';
 for(let k=0;k<2;k++){c.strokeStyle=cols[(i+k)%4];c.beginPath();const bx=x+S*(.18+k*.32),by=y+S*(.8+k*.03);
  for(let s2=0;s2<=6;s2++){const px=bx+s2*S*.045,py=by+Math.sin(s2*1.7+i)*S*.05;s2?c.lineTo(px,py):c.moveTo(px,py)}c.stroke()}c.lineCap='butt'}
function drawBurnSite(c,x,y,S,i){
 // Scorched slab, broken walls, upright beams and scattered ash.
 Rc(c,x,y,S+.4,S+.4,'#312f30');
 Rc(c,x+S*.08,y+S*.08,S*.84,S*.84,'#18181c');
 if(S<8)return;
 const r=k=>hh(i,k+843);
 for(let k=0;k<16;k++){
  const a=x+S*(.12+r(k)*.7),b=y+S*(.12+r(k+20)*.7);
  Rc(c,a,b,S*(.035+.1*r(k+40)),S*.055,['#08090c','#48474a','#736d66','#252528'][k%4])
 }
 if(FLATV)return;
 for(let k=0;k<5;k++){
  const h=S*(.04+.18*r(k+60));
  box3(c,x+S*(.12+k*.15),y+S*.13,S*.145,S*.08,0,h,'#716b67','#222125',0)
 }
 for(const [a,b,k] of [[.14,.18,71],[.85,.19,72],[.15,.8,73]]){
  const h=S*(.18+.28*r(k));
  box3(c,x+S*a,y+S*b,S*.046,S*.046,0,h,'#99918a','#101013',0)
 }
 seg(c,P(x+.2*S,y+.78*S,0),P(x+.75*S,y+.3*S,.06*S),'#080809',Math.max(1,S*.05))
}
function ruin(c,x,y,S,i,crumb){withBB(c,x+S*.5,y+S*.92,()=>ruin0(c,x,y,S,i,crumb))}
function ruin0(c,x,y,S,i,crumb){c.strokeStyle='#6b4a30';c.lineWidth=Math.max(1,S*.05);c.beginPath(); // boarded-up door
 c.moveTo(x+S*.38,y+S*.72);c.lineTo(x+S*.62,y+S*.9);c.moveTo(x+S*.62,y+S*.72);c.lineTo(x+S*.38,y+S*.9);c.stroke();
 for(let k=0;k<4;k++)Ci(c,x+S*(.1+hh(i,50+k)*.8),y+S*(.88+hh(i,60+k)*.08),S*.035,'#5c8f3a'); // weeds
 if(!crumb)return;c.strokeStyle='#3b3430';c.lineWidth=Math.max(1,S*.03);c.beginPath();c.moveTo(x+S*.2,y+S*.3);c.lineTo(x+S*.32,y+S*.45);c.lineTo(x+S*.26,y+S*.6);
 c.moveTo(x+S*.75,y+S*.4);c.lineTo(x+S*.68,y+S*.55);c.stroke();Ci(c,x+S*.6,y+S*.25,S*.09,'rgba(60,50,40,.55)');
 for(let k=0;k<5;k++)Ci(c,x+S*(.15+hh(i,70+k)*.7),y+S*(.86+hh(i,80+k)*.1),S*(.04+hh(i,90+k)*.04),['#9a948c','#b5aea4','#7d776f'][k%3])}
function pier(c,x,y,S,dx,dy){c.save();c.translate(x+S/2,y+S/2);c.rotate(Math.atan2(dy,dx));
 Rc(c,S*.5-S*.8,-S*.14,S*.8,S*.28,'#a87b4f');for(let k=0;k<5;k++)Rc(c,S*.5-S*.8+k*S*.16,-S*.14,Math.max(1,S*.02),S*.28,'#7a5238');
 for(const yy of [-.17,.13])for(const xx of [-.2,.1])Rc(c,S*xx,S*yy,S*.05,S*.05,'#5a3d28');Ci(c,-S*.25,0,S*.05,'#ffd66b');c.restore()}
function ship(c,x,y,S,t){const b=Math.sin(t*1.5)*S*.03;RR(c,x+S*.08,y+S*.3+b,S*.84,S*.4,S*.15,'#c94f3d');Rc(c,x+S*.18,y+S*.24+b,S*.5,S*.16,'#f4f2ec');
 for(let k=0;k<3;k++)Rc(c,x+S*(.2+k*.16),y+S*.12+b,S*.13,S*.12,['#3d8bfd','#f5c518','#3fb85c'][k])}
// small trees on the sidewalk corners of ordinary roads; back ones before the cars, front ones after
// backyard pools come in many shapes
function yardPool(c,x,y,S,t,i){const pv=(hh(i,24)*15)|0;if(pv>=7){bigPool(c,null,x+S*.06,y+S*.02,S*.58,S*.34,S,t,i*3+pv);return}const wat=['#47b3ea','#3fc6e0','#5ab8f0','#2fa7d6'][(hh(i,25)*4)|0],deck=['#e9e4da','#d9c4a0','#c9ccd1','#b98a62'][(hh(i,26)*4)|0];
 const wave=(x0,x1,yy)=>{c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1;c.beginPath();for(let k=0;k<=8;k++){const px=x0+(x1-x0)*k/8,py=yy+Math.sin(t*3+k)*S*.01;k?c.lineTo(px,py):c.moveTo(px,py)}c.stroke()};
 const ring=(fx,fy)=>{Ci(c,fx,fy,S*.03,['#ff6b4a','#f5c518','#ff8fa3','#3fb85c'][i%4]);Ci(c,fx,fy,S*.013,wat)};
 const chair=(cx,cy,col)=>{Rc(c,cx,cy,S*.05,S*.1,'#fff');Rc(c,cx+S*.005,cy+S*.005,S*.04,S*.06,col)};
 if(pv===0){RR(c,x+S*.2,y+S*.1,S*.3,S*.14,S*.04,deck);RR(c,x+S*.22,y+S*.115,S*.26,S*.11,S*.04,wat);wave(x+S*.23,y+S*.47,y+S*.17);ring(x+S*(.35+Math.sin(t*.7+i)*.08),y+S*.17)}
 else if(pv===1){c.fillStyle=deck;c.beginPath();c.ellipse(x+S*.34,y+S*.18,S*.2,S*.11,0,0,7);c.fill();c.fillStyle=wat;c.beginPath();c.ellipse(x+S*.3,y+S*.18,S*.13,S*.08,0,0,7);c.ellipse(x+S*.42,y+S*.19,S*.07,S*.06,0,0,7);c.fill();
  wave(x+S*.2,y+S*.4,y+S*.18);Rc(c,x+S*.48,y+S*.08,S*.04,S*.12,'#f5c518');Rc(c,x+S*.465,y+S*.06,S*.07,S*.03,'#e5484d')}
 else if(pv===2){Rc(c,x+S*.12,y+S*.08,S*.42,S*.2,deck);Rc(c,x+S*.14,y+S*.1,S*.26,S*.1,wat);Rc(c,x+S*.14,y+S*.1,S*.1,S*.16,wat);Ci(c,x+S*.47,y+S*.2,S*.055,'#d9d4c8');Ci(c,x+S*.47,y+S*.2,S*.04,'#8fe3f0');
  for(let k=0;k<4;k++){const a=t*4+k*1.6;Ci(c,x+S*(.47+Math.cos(a)*.02),y+S*(.2+Math.sin(a)*.02),S*.007,'#fff')}wave(x+S*.15,y+S*.39,y+S*.15)}
 else if(pv===3){Ci(c,x+S*.32,y+S*.18,S*.13,'#8a9aa8');Ci(c,x+S*.32,y+S*.18,S*.115,'#d6dde3');Ci(c,x+S*.32,y+S*.18,S*.1,wat);ring(x+S*(.32+Math.sin(t*.6+i)*.04),y+S*(.18+Math.cos(t*.6+i)*.03));
  Rc(c,x+S*.44,y+S*.15,S*.03,S*.07,'#9aa3ab');Rc(c,x+S*.445,y+S*.16,S*.02,S*.01,'#fff');Rc(c,x+S*.445,y+S*.19,S*.02,S*.01,'#fff')}
 else if(pv===4){Rc(c,x+S*.08,y+S*.08,S*.52,S*.12,deck);Rc(c,x+S*.1,y+S*.095,S*.48,S*.09,wat);for(const q of [.12,.14,.16])Rc(c,x+S*.1,y+S*q,S*.48,Math.max(.5,S*.004),'rgba(255,255,255,.55)');
  const sw=(t*.15+hh(i,27))%1;Ci(c,x+S*(.12+sw*.44),y+S*.13,S*.018,'#f0c8a0');chair(x+S*.14,y+S*.22,'#ff8fa3');chair(x+S*.24,y+S*.22,'#3d8bfd')}
 else if(pv===5){RR(c,x+S*.16,y+S*.08,S*.36,S*.16,S*.02,deck);RR(c,x+S*.18,y+S*.095,S*.32,S*.13,S*.02,'#2f8fd0');RR(c,x+S*.28,y+S*.095,S*.22,S*.13,S*.02,wat);wave(x+S*.2,y+S*.48,y+S*.16);
  Rc(c,x+S*.1,y+S*.15,S*.12,S*.025,'#f2f2f2');const bob=Math.sin(t*5)*S*.004;Rc(c,x+S*.2,y+S*.15+bob,S*.02,S*.025,'#3d8bfd');
  withBB(c,x+S*.56,y+S*.28,()=>{Rc(c,x+S*.555,y+S*.12,S*.01,S*.16,'#888');c.fillStyle=['#e5484d','#f5c518','#3fb85c'][i%3];c.beginPath();c.moveTo(x+S*.48,y+S*.13);c.quadraticCurveTo(x+S*.56,y+S*.05,x+S*.64,y+S*.13);c.fill()})}
 else{Rc(c,x+S*.1,y+S*.07,S*.46,S*.2,'#a0703f');for(let k=0;k<6;k++)Rc(c,x+S*.1,y+S*(.08+k*.033),S*.46,Math.max(.5,S*.004),'rgba(0,0,0,.15)');
  RR(c,x+S*.14,y+S*.1,S*.24,S*.13,S*.06,wat);wave(x+S*.15,y+S*.37,y+S*.16);c.fillStyle='rgba(120,200,140,.9)';Ci(c,x+S*.45,y+S*.14,S*.05,'#3fa860');Ci(c,x+S*.5,y+S*.21,S*.04,'#2f8a3f');chair(x+S*.42,y+S*.18,'#f5c518');ring(x+S*(.26+Math.sin(t*.7+i)*.06),y+S*.165)}}
function streetTrees(c,i,x,y,S,front){const v=hh(i,41);if(v<.15)return;const [mN,mE,mS,mW]=roadMerge(i);for(const [u,w] of v<.55?[[.13,.13],[.87,.87]]:[[.87,.13],[.13,.87]]){if((GM[1]*(u-.5)+GM[3]*(w-.5)>0)!==!!front)continue;if(w<.5&&mN||w>.5&&mS||u<.5&&mW||u>.5&&mE)continue; /* no trees in the middle of a wide road */treeAt(c,x+S*u,y+S*w,S*.075,hh(i,42)<.5?3:0)}}
function cars(c,x,y,S,t,i){const cg=M.cong[i]/50,xx=i%COLS,yy=(i/COLS)|0,jam=cg>1;
 const av=den[i],n=Math.min(av?14:8,Math.max(1,Math.round(cg*(av?9:5)))),hz=[[1,0],[-1,0]].some(([a,b])=>{const j=T(xx+a,yy+b);return j>=0&&kind[j]===1}),
  vt=[[0,1],[0,-1]].some(([a,b])=>{const j=T(xx+a,yy+b);return j>=0&&kind[j]===1}),sp=jam?.04:.7/(1+cg*2.5);
 /* highways are two squares wide: run along the longer stretch, each square one carriageway going one way */
 let hwH=-1,hwD=1;if(av===2){const run=(a,b)=>{let n=0;for(let k=1;k<5;k++){const j=T(xx+a*k,yy+b*k);if(j<0||kind[j]!==1||den[j]!==2)break;n++}return n};hwH=run(1,0)+run(-1,0)>=run(0,1)+run(0,-1)?1:0;
  const isH=j=>j>=0&&kind[j]===1&&den[j]===2,p1=hwH?T(xx,yy+1):T(xx+1,yy),p0=hwH?T(xx,yy-1):T(xx-1,yy);hwD=isH(p1)?-1:isH(p0)?1:0} /* a lone (old one-square) highway keeps both directions */
 if(jam){c.fillStyle='rgba(229,72,77,.18)';c.fillRect(x,y,S,S)} // jammed roads glow red
 for(let k=0;k<n;k++){const ln=k%2,h2=hwH>=0?hwH===1:hz&&(!vt||(k>>1)%2===0),dirn=hwH>=0&&hwD?hwD:ln?-1:1,jit=jam?Math.sin(t*2+k)*.01:0,
  f=((t*sp*dirn+(k>>1)/Math.ceil(n/2)+hh(i,k)*(jam?.1:1)+jit)%1+1)%1,col=['#e5484d','#3d8bfd','#f5c518','#f4f2ec','#3fb85c','#7a5cd6','#ff8a3d'][(i+k)%7];
  const q=(k>>2)%2,L=S*.18,Wd=S*.11,cx=h2?x+f*S:x+S*(hwH>=0&&hwD?(ln?.68:.32):av?(ln?.6+.2*q:.4-.2*q):(ln?.61:.39)),cy=h2?y+S*(hwH>=0&&hwD?(ln?.68:.32):av?(ln?.4-.2*q:.6+.2*q):(ln?.39:.61)):y+f*S,w=h2?L:Wd,hgt=h2?Wd:L,bx=cx-w/2,by=cy-hgt/2;
  c.fillStyle='rgba(0,0,0,.2)';c.fillRect(bx+S*.02,by+S*.03,w,hgt);c.fillStyle=col;c.fillRect(bx,by,w,hgt);
  c.fillStyle=shade(col,-.25);c.fillRect(h2?bx+w*.28:bx+w*.12,h2?by+hgt*.12:by+hgt*.28,h2?w*.44:w*.76,h2?hgt*.76:hgt*.44); // roof
  const fx=h2?(dirn>0?bx+w:bx):cx,fy=h2?cy:(dirn>0?by+hgt:by),rx=h2?(dirn>0?bx:bx+w):cx,ry=h2?cy:(dirn>0?by:by+hgt);
  const L2=S*.05;if(NIGHT){c.fillStyle='#fff6c2';c.fillRect(fx-L2/2,fy-L2/2,L2,L2)}
  if(jam||cg>.8){c.fillStyle=(t*3+k|0)%2||jam?'#ff2a2a':'#a33';c.fillRect(rx-L2/2,ry-L2/2,L2,L2)}}}
function poleAt(c,i,x,y,S){const xx=i%COLS,yy=(i/COLS)|0,pt=(a,b)=>{const p=P(a,b);return [p,[p[0],p[1]-S*.5*ZK]]},[b0,tp]=pt(x+S*.25,y+S*.25);setM(c,SCR);
 c.strokeStyle='#3a3a3a';c.lineWidth=Math.max(1,S*.025);
 for(const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]){const j=T(xx+dx,yy+dy);if(j<0)continue;
  if(pline[j]&&(dx>0||dy>0)){const q=pt(x+S*.25+dx*S,y+S*.25+dy*S)[1];c.beginPath();c.moveTo(tp[0],tp[1]);c.quadraticCurveTo((tp[0]+q[0])/2,(tp[1]+q[1])/2+S*.1,q[0],q[1]);c.stroke()}
  else if(!pline[j]&&(kind[j]===3||kind[j]===4)){const q=P(x+S*(.25+dx*.55),y+S*(.25+dy*.55),S*.28);c.beginPath();c.moveTo(tp[0],tp[1]);c.lineTo(q[0],q[1]);c.stroke()}}
 c.fillStyle='#7a5238';c.fillRect(tp[0]-S*.03,tp[1],S*.06,b0[1]-tp[1]);c.fillStyle='#5a3d28';c.fillRect(tp[0]-S*.12,tp[1]+S*.03,S*.24,S*.04);
 c.fillStyle='#9ad';c.fillRect(tp[0]-S*.11,tp[1]+S*.01,S*.03,S*.03);c.fillRect(tp[0]+S*.08,tp[1]+S*.01,S*.03,S*.03)}
function bolt(c,cx,cy,r){const P=[[.05,-1],[.55,-1],[.15,-.15],[.55,-.15],[-.3,1],[-.05,.2],[-.45,.2]];c.beginPath();P.forEach(([a,b],k)=>k?c.lineTo(cx+a*r,cy+b*r):c.moveTo(cx+a*r,cy+b*r));c.closePath();
 c.fillStyle='#ffd23f';c.fill();c.strokeStyle='#7a4a00';c.lineWidth=Math.max(1,r*.12);c.stroke()}
function whyIcon(c,x,y,r,w,z){c.lineWidth=Math.max(1,r*.14);
 const bg={road:'#4f555d',crime:'#e5484d',smog:'#8a8f6a',demand:['','#3fb85c','#3d8bfd','#e8a91c'][z]}[w];c.fillStyle=bg;c.strokeStyle='#fff';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke();
 c.fillStyle='#fff';c.strokeStyle='#fff';
 if(w==='road'){c.fillRect(x-r*.12,y-r*.7,r*.24,r*.3);c.fillRect(x-r*.12,y-r*.15,r*.24,r*.3);c.fillRect(x-r*.12,y+r*.4,r*.24,r*.3);c.strokeStyle='#ff6b6b';c.lineWidth=Math.max(1.5,r*.22);c.beginPath();c.moveTo(x-r*.6,y-r*.6);c.lineTo(x+r*.6,y+r*.6);c.stroke()}
 else if(w==='demand'){c.beginPath();c.moveTo(x-r*.55,y);c.lineTo(x+r*.55,y);c.lineTo(x,y+r*.6);c.closePath();c.fill();c.fillRect(x-r*.18,y-r*.6,r*.36,r*.62)}
 else if(w==='crime'){c.fillRect(x-r*.13,y-r*.62,r*.26,r*.75);c.beginPath();c.arc(x,y+r*.45,r*.15,0,7);c.fill()}
 else{for(let k=0;k<3;k++){c.beginPath();c.arc(x-r*.35+k*r*.35,y+(k%2?-r*.15:r*.1),r*.28,0,7);c.fill()}}}
function drop(c,cx,cy,r){c.beginPath();c.moveTo(cx,cy-r);c.quadraticCurveTo(cx+r*.9,cy+r*.1,cx,cy+r*.8);c.quadraticCurveTo(cx-r*.9,cy+r*.1,cx,cy-r);c.fillStyle='#4aa8e8';c.fill();c.strokeStyle='#fff';c.lineWidth=Math.max(1,r*.12);c.stroke()}
let coins=[];
function spawnCoins(inc){const now=performance.now(),cand=[];
 for(let n=0;n<40&&cand.length<6;n++){const i=(Math.random()*N)|0;if(kind[i]===3&&lv[i]&&!aban[i])cand.push(i)}
 for(const i of cand)coins.push({x:i%COLS+.5,y:(i/COLS|0)+.3,t:now});
 for(const b of blds)if(b&&(B[b.t].up<0||B[b.t].tour)&&Math.random()<.5)coins.push({x:b.x+b.s/2,y:b.y,t:now});
 if(coins.length>80)coins=coins.slice(-80)}
function drawCoins(c,S){const now=performance.now();coins=coins.filter(k=>now-k.t<1500);
 for(const k of coins){const a=(now-k.t)/1500,pp=P(k.x*S,k.y*S,S*.8+a*S*1.3/ZK),x=pp[0],y=pp[1],r=Math.max(4,S*.18);c.globalAlpha=1-a;
  Ci(c,x,y,r,'#f5c518');Ci(c,x,y,r*.75,'#ffd84d');c.fillStyle='#8a6500';c.font=`800 ${r*1.3}px Nunito`;c.textAlign='center';c.textBaseline='middle';c.fillText('$',x,y+r*.05)}c.globalAlpha=1}
function protesters(c,x,y,S,t,i){withBB(c,x+S*.5,y+S*.8,()=>prot0(c,x,y,S,t,i))}
function prot0(c,x,y,S,t,i){const shirts=['#e5484d','#7a5cd6','#3d8bfd','#e8a91c'];
 for(let k=0;k<3;k++){const bx=x+S*(.2+k*.3),by=y+S*.62+Math.sin(t*6+k*2+i)*S*.04,up=Math.abs(Math.sin(t*3+k))*S*.06;
  Ci(c,bx+S*.04,y+S*.86,S*.08,'rgba(0,0,0,.2)');RR(c,bx-S*.07,by-S*.1,S*.14,S*.2,S*.05,shirts[(k+i)%4]);Ci(c,bx,by-S*.16,S*.065,'#f0c8a0');
  Rc(c,bx+S*.07,by-S*.42-up,Math.max(1,S*.025),S*.34,'#7a5238');Rc(c,bx-S*.02,by-S*.52-up,S*.2,S*.13,'#fff');Rc(c,bx+S*.01,by-S*.47-up,S*.14,Math.max(1,S*.03),'#e5484d')}}