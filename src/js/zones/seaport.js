/* 2x2 blocks behind the quay (aligned to the port's corner) for big buildings */
function portBlock(C,i){const x=i%COLS,y=(i/COLS)|0,bx=C.x0+((x-C.x0)&~1),by=C.y0+((y-C.y0)&~1),cs=[];
 for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]]){const j=T(bx+a,by+b);if(j<0||kind[j]!==5||PCI[j]!==PCI[i]||C.quay.some(e=>e[0]===j))return null;cs.push(j)}
 if(hh(cs[0],17)<.2)return null;return {a:cs[0],x:bx,y:by}}
/* port machines: a reach stacker carrying a container, a forklift with a pallet, a yard tractor */
function D0(c,x,y,S,k){truck(c,x,y,S*.9,['#e5484d','#3fb85c'][k%2],0)}
function reachStk(c,x,y,S,t,seed,vert){const col=['#f5c518','#e8762c','#3d8bfd'][(hh(seed,40)*3)|0],u=Math.sin(t*.4+seed)*.5+.5,L=S*.9,px=vert?x:x+u*L,py=vert?y+u*L:y,ch=CONT[(hh(seed,41)*CONT.length)|0],up=S*(.1+.1*Math.abs(Math.sin(t*.8+seed)));
 box3(c,px,py,vert?S*.14:S*.24,vert?S*.24:S*.14,0,S*.08,col,shade(col,-.15),1);box3(c,px+(vert?S*.03:S*.04),py+(vert?S*.04:S*.03),S*.08,S*.08,S*.08,S*.08,'#cfe8f8','#5d6670',0);
 seg(c,P(px+(vert?S*.07:S*.2),py+(vert?S*.2:S*.07),S*.1),P(px+(vert?S*.07:S*.34),py+(vert?S*.34:S*.07),up+S*.08),col,Math.max(1,S*.035));box3(c,px+(vert?-S*.04:S*.26),py+(vert?S*.26:-S*.04),vert?S*.22:S*.16,vert?S*.16:S*.22,up,S*.08,shade(ch,.1),ch,0)}
function forklift(c,x,y,S,t,seed){const u=(t*.15+hh(seed,42))%1,px=x+S*.6*(u<.5?u*2:2-u*2);box3(c,px,y,S*.1,S*.08,0,S*.06,'#f5c518','#d9a400',1);seg(c,P(px+S*.02,y+S*.04,S*.06),P(px+S*.02,y+S*.04,S*.15),'#333',Math.max(.6,S*.015));box3(c,px+S*.1,y,S*.08,S*.08,S*.02,S*.05,'#b48a52','#8a5f3a',0)}
function portBig(c,x,y,S,t,k,s,seed){const W=S*2,lw2=Math.max(1,S*.03);
 if(k==='cold'){/* cold store: insulated white shed, roof fans, rows of refrigerated containers plugged in on racks */
  const h=S*(.55+s*.05);box3(c,x+W*.06,y+W*.06,W*.6,W*.55,0,h,'#f4f6f8','#e3e8ec',1);faceDo(c,x+W*.06,y+W*.06,W*.6,W*.55,()=>{c.fillStyle='#3d8bfd';c.fillRect(x+W*.06,y+W*.61-h*.85,W*.6,Math.max(1,S*.05));for(let k2=0;k2<3;k2++){c.fillStyle='#5d6670';c.fillRect(x+W*(.1+k2*.19),y+W*.61-h*.5,W*.12,h*.5)}});
  for(let k2=0;k2<3;k2++){const fx=x+W*(.14+k2*.18),fy=y+W*.2;cyl(c,fx,fy,S*.08,S*.04,'#9aa3ab',0,h);const p=P(fx,fy,h+S*.04);scr(c,()=>{c.strokeStyle='#5d6670';c.lineWidth=Math.max(1,S*.02);const a=t*6+k2;c.beginPath();c.moveTo(p[0]-Math.cos(a)*S*.07,p[1]-Math.sin(a)*S*.03);c.lineTo(p[0]+Math.cos(a)*S*.07,p[1]+Math.sin(a)*S*.03);c.stroke()})}
  for(let r=0;r<3;r++)for(let z=0;z<2;z++)box3(c,x+W*.72,y+W*(.08+r*.17),W*.22,W*.12,z*S*.13,S*.13,'#f4f6f8',z?'#e5484d':'#ffffff',z?0:1);seg(c,P(x+W*.7,y+W*.06,S*.3),P(x+W*.7,y+W*.6,S*.3),'#5d6670',lw2);
  forklift(c,x+W*.1,y+W*.8,S,t,seed);box3(c,x+W*.7,y+W*.72,W*.24,W*.1,0,S*.14,'#f4f6f8','#3d8bfd',1);return}
 if(k==='silo'){/* grain terminal: a row of tall silos, an elevator tower and a covered conveyor out to the quay */
  for(let q=0;q<4;q++)for(let r=0;r<2;r++){const cx=x+W*(.16+q*.18),cy=y+W*(.22+r*.2);cyl(c,cx,cy,W*.085,S*(1.1+s*.1),'#e6e2d8',0,0);cyl(c,cx,cy,W*.087,S*.04,'#cfc9bb',0,S*(1.1+s*.1)*.5)}
  box3(c,x+W*.76,y+W*.12,W*.16,W*.16,0,S*(1.6+s*.1),'#d8d2c4','#b8b0a2',1);owins(c,x+W*.76,y+W*.12,W*.16,W*.16,0,S*(1.6+s*.1),1,'#9aa3ab');
  box3(c,x+W*.06,y+W*.34,W*.86,W*.05,S*(1.1+s*.1),S*.08,'#9aa3ab','#7d868f',0); // gallery on top of the silos
  box3(c,x+W*.82,y+W*.3,W*.06,W*.66,S*.5,S*.08,'#9aa3ab','#7d868f',0);for(const fy of [.5,.75,.95])seg(c,P(x+W*.85,y+W*fy,0),P(x+W*.85,y+W*fy,S*.5),'#7d868f',lw2); // conveyor towards the quay
  for(let q=0;q<2;q++){const u=(t*.12+q*.5)%1;D0(c,x+W*(.1+u*.6),y+W*.78,S,q)}return}
 if(k==='tanks'){/* oil terminal: big tanks inside a bund wall, pipe racks and a pump house */
  Rc(c,x+W*.04,y+W*.04,W*.92,W*.72,'#c9c3b4');for(const [a,b,c2,d] of [[.04,.04,.96,.04],[.04,.76,.96,.76],[.04,.04,.04,.76],[.96,.04,.96,.76]])box3(c,x+W*Math.min(a,c2),y+W*Math.min(b,d),Math.max(S*.04,W*Math.abs(c2-a)),Math.max(S*.04,W*Math.abs(d-b)),0,S*.08,'#bdb6a8','#a39a88',0);
  for(const [fx,fy,r,col] of [[.27,.25,.19,'#f4f6f8'],[.7,.25,.19,'#f4f6f8'],[.27,.58,.15,'#e8e2d0'],[.7,.58,.15,'#f4f6f8']]){const cx=x+W*fx,cy=y+W*fy;cyl(c,cx,cy,W*r,S*.55,col,0,0);cyl(c,cx,cy,W*r*.96,S*.02,'#c9ced3',0,S*.55);seg(c,P(cx+W*r*.7,cy,0),P(cx+W*r*.7,cy,S*.55),'#8a939c',Math.max(.6,lw2*.6))}
  for(let q=0;q<2;q++)seg(c,P(x+W*.08,y+W*(.86+q*.04),S*.12),P(x+W*.92,y+W*(.86+q*.04),S*.12),['#e8a91c','#5d6670'][q],lw2*1.3);for(const fx of [.15,.5,.85])box3(c,x+W*fx,y+W*.84,S*.04,W*.1,0,S*.12,'#7d868f','#5d6670',0);
  box3(c,x+W*.4,y+W*.8,W*.18,W*.12,0,S*.22,'#c9785a','#b5654a',1);return}
 if(k==='cars'){/* car terminal: a multi-deck car park and rows of new cars waiting to ship */
  const dh=S*.18;for(let z=0;z<3;z++){box3(c,x+W*.06,y+W*.06,W*.5,W*.86,z*dh,S*.04,'#c9ced3','#9aa3ab',z?0:1);if(z)for(const [a,b] of [[.06,.06],[.56,.06],[.06,.92],[.56,.92]])seg(c,P(x+W*a,y+W*b,(z-1)*dh),P(x+W*a,y+W*b,z*dh),'#9aa3ab',lw2)}
  box3(c,x+W*.06,y+W*.06,W*.5,W*.86,3*dh,S*.04,'#c9ced3','#9aa3ab',0);for(let r=0;r<4;r++)for(let q=0;q<4;q++)if(hh(seed+r*5+q,44)<.75)box3(c,x+W*(.09+q*.12),y+W*(.12+r*.2),W*.08,W*.05,3*dh+S*.04,S*.05,'#f4f6f8',CARC[(seed+r*3+q)%CARC.length],0);
  for(let r=0;r<6;r++)for(let q=0;q<3;q++)if(hh(seed+r*7+q,45)<.85)miniCar(c,x+W*(.62+q*.11),y+W*(.08+r*.14),S*.1,S*.16,['#ffffff','#2b2f36','#c9ced3','#e5484d'][(r+q+seed)%4],1);
  const u=(t*.1)%1;miniCar(c,x+W*(.6+u*.3),y+W*.95,S*.16,S*.09,'#ffffff',0);return}
 if(k==='bulk'){/* bulk terminal: coal and ore piles with a stacker-reclaimer machine running along its rails */
  for(const [fy,col,col2] of [[.25,'#3a3a3a','#2a2a2a'],[.65,'#a0522d','#7d4022']])for(let q=0;q<3;q++){const cx=x+W*(.2+q*.3),cy=y+W*fy;const p0=P(cx-W*.14,cy,0),p1=P(cx+W*.14,cy,0),p2=P(cx,cy,S*(.35+hh(seed+q,46)*.2)),p3=P(cx,cy+W*.1,0);scr(c,()=>{c.fillStyle=col;c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p2[0],p2[1]);c.lineTo(p1[0],p1[1]);c.lineTo(p3[0],p3[1]);c.fill();c.fillStyle=col2;c.beginPath();c.moveTo(p2[0],p2[1]);c.lineTo(p1[0],p1[1]);c.lineTo(p3[0],p3[1]);c.fill()})}
  for(const fy of [.44,.48])Rc(c,x+W*.04,y+W*fy,W*.92,Math.max(.6,S*.015),'#5d6670');
  const u=Math.sin(t*.25+seed)*.5+.5,mx=x+W*(.1+u*.7),my=y+W*.46;box3(c,mx-S*.12,my-S*.1,S*.24,S*.2,0,S*.3,'#f5c518','#d9a400',1);box3(c,mx-S*.06,my-S*.06,S*.12,S*.12,S*.3,S*.12,'#e6e8ea','#c9ced3',0);
  const an=Math.sin(t*.4+seed)*.6;seg(c,P(mx,my,S*.38),P(mx+Math.sin(an)*S*.7,my-Math.cos(an)*S*.7,S*.18),'#f5c518',Math.max(1.4,S*.05));seg(c,P(mx,my,S*.38),P(mx-Math.sin(an)*S*.4,my+Math.cos(an)*S*.4,S*.5),'#d9a400',lw2);
  const wp=P(mx+Math.sin(an)*S*.7,my-Math.cos(an)*S*.7,S*.18);scr(c,()=>{c.fillStyle='#5d6670';c.beginPath();c.arc(wp[0],wp[1],Math.max(2,S*.08),0,7);c.fill()});return}

 if(k==='shed'){const h=S*(.5+s*.08),col=['#d8d2c4','#c9d6df','#e3d3b8','#cfd8cf'][(hh(seed,3)*4)|0];box3(c,x+W*.06,y+W*.08,W*.88,W*.84,0,h,col,shade(col,.12),1);
  gable(c,x+W*.06,y+W*.08,W*.88,W*.84,h,S*.22,'#7d8a96','#6b7782',shade(col,.12));doors(c,x+W*.06,y+W*.08,W*.88,W*.84,h,4,'#5d5a55');
  const q=P(x+W*.5,y+W*.92,h*.75);scr(c,()=>{c.fillStyle='rgba(255,255,255,.85)';c.font='700 '+Math.max(5,S*.16)+'px Fredoka';c.textAlign='center';c.fillText('PORT '+(1+(hh(seed,5)*9|0)),q[0],q[1])});return}
 /* container yard: rows of stacks with an overhead gantry crane rolling along them */
 const D=createDrawQueue();for(let r=0;r<4;r++)for(let k2=0;k2<3;k2++){const ox=x+W*(.08+k2*.3),oy=y+W*(.1+r*.21),hgt=1+((hh(seed*7+r*5+k2,4)*(s===4?4:3))|0);
  D.add(ox+W*.12,oy+W*.07,()=>{for(let z=0;z<hgt;z++){const col=CONT[(hh(seed+r*11+k2*3+z,6)*CONT.length)|0];box3(c,ox,oy,W*.26,W*.15,z*S*.13,S*.13,shade(col,.1),col,z?0:1)}})}
D.add(x+W*.5,y+W*.96,()=>reachStk(c,x+W*.04,y+W*.88,S,t,seed,0));D.run();const g=(Math.sin(t*.35+seed)*.5+.5)*W*.7,gx=x+W*.08+g,gh=S*(s===4?1:.85),col='#e8a91c';
 for(const [a,b] of [[0,.04],[0,.92],[.14,.04],[.14,.92]])box3(c,gx+W*a*.5,y+W*b,S*.05,S*.05,0,gh,col,shade(col,.15),0);
 for(const a of [0,.14])box3(c,gx+W*a*.5,y+W*.04,S*.05,W*.92,gh,S*.07,col,shade(col,.15),0);
 box3(c,gx,y+W*(.3+Math.sin(t*.6+seed)*.25),S*.12,S*.12,gh+S*.07,S*.08,'#f2f2f2','#ccc',0)}
/* a ship-to-shore container crane: four legs on the quay, a tall A-frame, boom far out over the water */
function stsCrane(c,px,py,dx,dy,S,t,qi,s){const col=s===4?'#e5484d':'#3d8bfd',sd=shade(col,.15),lh=S*(s===4?1.5:1.25),wl=Math.max(1,S*.045);
 const L=(a,b)=>[px+S*(dx<0?1-a:a),py+S*(dy<0?1-b:b)];const legs=dx?[[.1,.12],[.1,.88],[.8,.12],[.8,.88]]:[[.12,.1],[.88,.1],[.12,.8],[.88,.8]];
 for(const [a,b] of legs){const [lx,ly]=L(a,b);box3(c,lx-S*.03,ly-S*.03,S*.06,S*.06,0,lh,col,sd,0)}
 for(const [a,b,a2,b2] of dx?[[.1,.12,.1,.88],[.8,.12,.8,.88]]:[[.12,.1,.88,.1],[.12,.8,.88,.8]]){const [x1,y1]=L(a,b),[x2,y2]=L(a2,b2);seg(c,P(x1,y1,S*.35),P(x2,y2,S*.35),sd,wl);seg(c,P(x1,y1,lh),P(x2,y2,lh),sd,wl)}
 /* boom: from behind the crane out over the water */
 const out=S*2.4,back=S*.7,mid=L(.5,.5),bx0=mid[0]-(dx||0)*(S*.45+back),by0=mid[1]-(dy||0)*(S*.45+back),bx1=mid[0]+(dx||0)*(S*.5+out),by1=mid[1]+(dy||0)*(S*.5+out),bw=S*.14;
 box3(c,Math.min(bx0,bx1)-(dx?0:bw/2),Math.min(by0,by1)-(dy?0:bw/2),dx?Math.abs(bx1-bx0):bw,dy?Math.abs(by1-by0):bw,lh,S*.1,shade(col,.05),sd,0);
 const ap=P(mid[0],mid[1],lh+S*.75);seg(c,P(mid[0]-(dx||0)*S*.35-(dy?S*.3:0),mid[1]-(dy||0)*S*.35-(dx?S*.3:0),lh+S*.1),ap,col,wl);seg(c,P(mid[0]-(dx||0)*S*.35+(dy?S*.3:0),mid[1]-(dy||0)*S*.35+(dx?S*.3:0),lh+S*.1),ap,col,wl);
 seg(c,ap,P(bx1,by1,lh+S*.1),'#555',Math.max(.6,S*.015));seg(c,ap,P(bx0,by0,lh+S*.1),'#555',Math.max(.6,S*.015));
 box3(c,bx0-(dx?0:S*.15)+(dx<0?-S*.3:0),by0-(dy?0:S*.15)+(dy<0?-S*.3:0),dx?S*.3:S*.3,dy?S*.3:S*.3,lh-S*.05,S*.2,'#e6e8ea','#c9ced3',0);
 const f=Math.sin(t*.5+qi)*.5+.5,tx=mid[0]+(dx||0)*(-S*.2+f*(S*.6+out)),ty=mid[1]+(dy||0)*(-S*.2+f*(S*.6+out));box3(c,tx-S*.08,ty-S*.08,S*.16,S*.16,lh-S*.1,S*.1,'#f2f2f2','#bbb',0);
 const hz=lh*(.45+.35*Math.abs(Math.sin(t*.9+qi)));seg(c,P(tx,ty,lh-S*.1),P(tx,ty,hz),'#333',Math.max(.6,S*.012));box3(c,tx-S*.1,ty-S*.05,S*.2,S*.1,hz-S*.08,S*.08,CONT[qi%CONT.length],shade(CONT[qi%CONT.length],.15),0)}
function drawSeaportBuilding(c,x,y,W,S,t){
lot(c,x,y,W,'#b8bcc0');const D=createDrawQueue(),lw2=Math.max(1,S*.025),CC=['#e5484d','#3d8bfd','#f5c518','#3fb85c','#e8762c','#2f8f8a','#8a5cd6','#c9ced3'];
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
  D.run();
}
