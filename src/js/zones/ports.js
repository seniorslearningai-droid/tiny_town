function portObj(c,i,px,py,S,t){portObj0(c,i,px,py,S,t);const C=PCOMP[PCI[i]];if(C&&C.type===1&&C.stage===4){const [C2,u,v,bd]=apIn(C,i);if(!bd&&C2.stage===4){const y=apLay(C2);if(y.mono){apLife4(c,C2,u,v,apRole(C2,u,v),y,S,t,i===C.tiles[C.tiles.length-1]);if(v===y.tr&&u>=y.mono.a&&u<=y.mono.m0+1)apMono(c,C2,u,y,S,t)}}}if(C&&C.stage&&t&&S>=26){const m0=CURM;try{zoneLife(c,C,i,px,py,S,t)}finally{if(m0)setM(c,m0)}}}
function portObj0(c,i,px,py,S,t){let C=PCOMP[PCI[i]];if(!C)return;if(C.type>=3){zObj(c,C,i,px,py,S,t);return}const s=C.stage;let [u,v]=pUV(C,i),bd=false;if(C.type===1&&s)[C,u,v,bd]=apIn(C,i);if(bd){apFence(c,i,px,py,S);return}const dirx=C.horiz?1:0,diry=C.horiz?0:1;
 if(C.cons&&s>0&&hh(i,4)<.35){for(let k=0;k<3;k++){const cx=px+S*(.25+k*.25),cy=py+S*.8;withBB(c,cx,cy,()=>{c.fillStyle='#ff8a3d';c.beginPath();c.moveTo(cx-S*.035,cy);c.lineTo(cx,cy-S*.09);c.lineTo(cx+S*.035,cy);c.fill();Rc(c,cx-S*.02,cy-S*.05,S*.04,S*.012,'#fff')})}
  seg(c,P(px+S*.3,py+S*.4,0),P(px+S*.3,py+S*.4,S*.5),'#f2b705',Math.max(1,S*.04));seg(c,P(px+S*.3,py+S*.4,S*.5),P(px+S*.8,py+S*.3,S*.6),'#f2b705',Math.max(1,S*.03))}
 if(C.type===1){if(!s)return;if(s>=2&&t&&!apLay(C).strips){/* a large airport runs three flights round the full trip (gate, taxi, take-off, landing, back); how many fly each round comes in busy and quiet waves */const n=s===4&&apLay(C).mono?3:1,f=apFP(C),A=n>1?apAir(C):null;for(let k=0;k<n;k++){const tt=t+k*f.T/n,cy=Math.floor((tt+C.k*7.3)/f.T);if(k&&hh(cy*13+k*7+C.k,47)>.45+.45*Math.sin(cy*.9+k))continue;apFly(c,C,u,v,S,tt,A?A[(cy+k)%4][1]:null)}}const r=apRole(C,u,v),cl=['#e5484d','#3d8bfd','#3fb85c','#7a5cd6','#e8a91c','#14a3a3'][(hh(C.k+u,9)*6)|0];
  if(r==='gapark'){const n=hh(i,616)<.35?0:hh(i,616)<.8?1:2;for(let k=0;k<n;k++){const [x,y]=pXY(C,u,v),ox=n===1?.5:.28+k*.44,cl2=['#ffffff','#e5484d','#f5c518','#3d8bfd'][(hh(i,617+k)*4)|0];plane(c,x+S*(C.horiz?ox:.5),y+S*(C.horiz?.5:ox),S*.36,dirx,diry,0,cl2,true)}return}
  if(r==='hotel'||r==='rental'||r==='lstay'||r==='monost'||r==='tplaza'||r==='sat'||r==='cshed'||r==='cdolly'||r==='capron'||r==='freight'||r==='mhang'||r==='mhang0'){apExtra(c,C,u,v,r,S,t,i);return}
  if(r==='thangar'){const [x,y,w,h]=pRect(C,u,v,.06,.2,.88,.6),th=S*.16;box3(c,x,y,w,h,0,th,'#d7dce1','#b9c0c7',1);box3(c,x,y,w,h,th,S*.02,'#8a949e','#77808a',0);doors(c,x,y,w,h,th,3,'#6d747c');return}
  if(r==='carpark'){for(let k=0;k<3;k++)if(hh(i,620+k)<.75){const cx2=px+S*(.12+k*.25),cy2=py+S*.15;miniCar(c,cx2,cy2,S*.12,S*.2,CARC[(i+k)%CARC.length],0)}return}
  if(r==='fuel1'){const cx2=px+S*.3,cy2=py+S*.4;cyl(c,cx2,cy2,S*.13,S*.2,'#f2f2f2');cyl(c,cx2,cy2,S*.13,S*.05,'#e5484d',1,S*.2);box3(c,px+S*.6,py+S*.55,S*.1,S*.08,0,S*.12,'#e5484d','#c33a3f',0);if(hh(i,618)<.6)truck(c,px+S*.5,py+S*.15,S*.8,'#f5c518',C.horiz?0:1);return}
  if(r==='school'){const [x,y,w,h]=pRect(C,u,v,.12,.2,.76,.5),th=S*.22;box3(c,x,y,w,h,0,th,'#ffffff','#e8eef2',1);gable(c,x,y,w,h,th,S*.1,'#e5484d','#c33a3f','#ffffff');owins(c,x,y,w,h,0,th,1,'#bfe0f5');const q=P(px+S*.85,py+S*.85,S*.45);seg(c,P(px+S*.85,py+S*.85,0),q,'#ddd',Math.max(.8,S*.015));scr(c,()=>{c.fillStyle='#3d8bfd';c.fillRect(q[0],q[1],S*.14,S*.08)});return}
  if(r==='heli1'){const p=P(px+S*.5,py+S*.5,S*.01);scr(c,()=>{c.strokeStyle='#ffffff';c.lineWidth=Math.max(1,S*.025);c.beginPath();c.ellipse(p[0],p[1],S*.3,S*.16,0,0,7);c.stroke();c.fillStyle='#fff';c.font='700 '+Math.max(6,S*.2)+'px sans-serif';c.textAlign='center';c.fillText('H',p[0],p[1]+S*.06)});
   if(hh(C.k,619)<.7){const b=P(px+S*.5,py+S*.5,S*.1),rt=P(px+S*.5,py+S*.5,S*.2);scr(c,()=>{c.fillStyle='#e5484d';c.beginPath();c.ellipse(b[0],b[1],S*.12,S*.07,0,0,7);c.fill();c.fillStyle='#bfe0f5';c.beginPath();c.ellipse(b[0]-S*.05,b[1]-S*.01,S*.05,S*.04,0,0,7);c.fill();c.strokeStyle='#e5484d';c.lineWidth=Math.max(1,S*.03);c.beginPath();c.moveTo(b[0]+S*.1,b[1]);c.lineTo(b[0]+S*.25,b[1]-S*.04);c.stroke();
    c.strokeStyle='#333';c.lineWidth=Math.max(1,S*.02);const an=t*12;c.beginPath();c.moveTo(rt[0]-Math.cos(an)*S*.22,rt[1]-Math.sin(an)*S*.06);c.lineTo(rt[0]+Math.cos(an)*S*.22,rt[1]+Math.sin(an)*S*.06);c.stroke()})}return}
  if(r==='sock'){const sx=px+S*.5,sy=py+S*.5;withBB(c,sx,sy,()=>{Rc(c,sx-S*.008,sy-S*.3,S*.016,S*.3,'#ddd');const fl=Math.sin(t*3)*S*.02;c.fillStyle='#ff8a3d';c.beginPath();c.moveTo(sx,sy-S*.3);c.lineTo(sx+S*.16,sy-S*.27+fl);c.lineTo(sx,sy-S*.22);c.fill()})}
  else if(r==='hangar'){const [x,y,w,h]=pRect(C,u,v,.08,.15,.84,.75);box3(c,x,y,w,h,0,S*(.18+s*.04),'#c4ccd3','#aab3bd',1);gable(c,x,y,w,h,S*(.18+s*.04),S*.12,'#8a949e','#77808a','#aab3bd');doors(c,x,y,w,h,S*(.18+s*.04),1,'#5d5a55')}
  else if(r==='plane'){const [x,y]=pXY(C,u,v);plane(c,x+S*.5,y+S*.5,S*(s===1?.42:s===2?.6:.85),dirx,diry,0,cl,s===1)}
  else if(r==='term'&&s===1){const [x,y,w,h]=pRect(C,u,v,.14,.22,.72,.56),th=S*.2;box3(c,x,y,w,h,0,th,'#f1e6d2','#f1e6d2',1);gable(c,x,y,w,h,th,S*.1,'#3d8bfd','#2f6fd0','#f1e6d2');doors(c,x,y,w,h,th,1,'#5d5a55');
   const q=P(x+w/2,y+h/2,th+S*.16);scr(c,()=>{c.font='700 '+Math.max(7,S*.22)+'px Fredoka';c.textAlign='center';c.fillStyle='#fff';c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=2;c.strokeText('✈',q[0],q[1]);c.fillText('✈',q[0],q[1])})}
  else if(r==='term'){const y0=apLay(C),f0=v>y0.top?0:.1,f1=v<y0.tr?1:s>=2?.6:.9,[x,y,w,h]=pRect(C,u,v,0,f0,1,f1-f0),T2=y0.mono&&u>y0.mono.m0+1,th=S*(.4+s*.12)*(T2?1.12:1);box3(c,x,y,w,h,0,th,T2?'#f3ebdc':'#f2f4f6',T2?'#7fcfb8':'#8fc3e8',1);owins(c,x,y,w,h,0,th,1,NIGHT?'#ffe39a':T2?'#e4f7f0':'#dff0fb');
   if(v===y0.top){const [cx2,cy2,cw2,ch2]=pRect(C,u,v,0,-.06,1,.18);box3(c,cx2,cy2,cw2,ch2,th*.45,S*.03,'#c9d2da','#aab3bd',0)}
   if(v===y0.tr&&s>=2){const [gx,gy,gw,gh]=pRect(C,u,v,0,.6,1,.4);Rc(c,gx,gy,gw,gh,'#5d636a');const [lx2,ly2,lw2,lh2]=pRect(C,u,v,0,.7,1,.01);Rc(c,lx2,ly2,lw2,lh2,'#e8e8e8');
    const car=(fu,fv,z,col,len)=>{const [a,b,ww,hh2]=pRect(C,u,v,fu,fv,len||.16,.08);box3(c,a,b,ww,hh2,z,S*.05,col,col,0)};
    for(let k=0;k<2;k++){const f=(t*.06+k*.5+u*.29)%1;car(f*.84,.62,0,k?'#f5c518':CARC[(u+k)%CARC.length])}
    if(hh(C.k+u,28)<.35)car(.3,.74,0,'#3d8bfd',.4);
    const dz=th*.3;for(const fu of [.12,.88]){const [qx,qy]=pRect(C,u,v,fu,.9,0,0);seg(c,P(qx,qy,0),P(qx,qy,dz),'#9aa3ab',Math.max(1,S*.035))}
    const [dx2,dy2,dw2,dh2]=pRect(C,u,v,0,.78,1,.22);box3(c,dx2,dy2,dw2,dh2,dz,S*.03,'#c9ced3','#9aa3ab',0);
    for(let k=0;k<2;k++){const f=(t*.05+k*.5+u*.37+.2)%1;car(.84-f*.84,.84,dz+S*.03,k?'#f5c518':CARC[(u+k+3)%CARC.length])}
    for(const fu of [.05,.95]){const [qx,qy]=pRect(C,u,v,fu,.8,0,0);seg(c,P(qx,qy,dz),P(qx,qy,dz+S*.2),'#c9d2da',Math.max(1,S*.02))}
    const [cx4,cy4,cw4,ch4]=pRect(C,u,v,0,.6,1,.24);box3(c,cx4,cy4,cw4,ch4,dz+S*.2,S*.02,'#eef2f5','#c9d2da',0)}
   else if(v===y0.tr){const [kx,ky,kw,kh]=pRect(C,u,v,0,.9,1,.1);Rc(c,kx,ky,kw,kh,'#5d636a');for(let k=0;k<3;k++)if(hh(C.k+u*3+k,24)<.6){const [mx,my]=pRect(C,u,v,.1+k*.3,.93,0,0);miniCar(c,mx,my,S*.16,S*.06,k%2?'#f5c518':CARC[(u+k)%CARC.length],C.horiz?0:1)}
    const [cx3,cy3,cw3,ch3]=pRect(C,u,v,0,.84,1,.14);box3(c,cx3,cy3,cw3,ch3,th*.3,S*.025,'#eef2f5','#c9d2da',0)}
   if(s>=3){const wv=S*.06*(1+Math.sin(u*1.3)),[ra,rb,rw,rh]=pRect(C,u,v,0,.2,1,.6);box3(c,ra,rb,rw,rh,th,wv,'#e6ebef','#c9d2da',0);const [sa,sb,sw,sh]=pRect(C,u,v,0,.46,1,.08);box3(c,sa,sb,sw,sh,th+wv,S*.02,'#9cd3f2','#7fc0ea',0)}
   if(s>=2){faceDo(c,x,y,w,h,()=>{c.fillStyle='rgba(30,60,90,.25)';for(let k=1;k<6;k++)c.fillRect(x+w*k/6,y+h-th,Math.max(1,S*.012),th)})}
   if(u===y0.t0+(y0.span>>1)&&v===y0.top){const [sx,sy,sw,sh2]=pRect(C,u,v,.15,.35,.7,.3);box3(c,sx,sy,sw,sh2,th,S*.14,'#3d8bfd','#2f6fd0',0);const q=P(sx+sw/2,sy+sh2/2,th+S*.24);scr(c,()=>{c.font='700 '+Math.max(9,S*.3)+'px Fredoka';c.textAlign='center';c.fillStyle='#fff';c.fillText('✈',q[0],q[1])})}}
  else if(r==='gate'){const [x,y]=pXY(C,u,v),nx=C.horiz?0:1,ny=C.horiz?1:0,[px2,py2]=pRect(C,u,v,.5,.38,0,0);plane(c,px2,py2,S*.85,nx,ny,0,cl,0);
   const [bx,by,bw,bd]=pRect(C,u,v,.6,.62,.1,.4);for(const [fu,fv] of [[.63,.66]]){const [lx,ly]=pRect(C,u,v,fu,fv,0,0);seg(c,P(lx,ly,0),P(lx,ly,S*.12),'#7d868f',Math.max(1,S*.03))}
   box3(c,bx,by,bw,bd,S*.12,S*.08,'#dfe3e7','#b9c1c9',0);const [rx,ry,rw,rh]=pRect(C,u,v,.56,.58,.18,.1);box3(c,rx,ry,rw,rh,S*.11,S*.1,'#c9d2da','#9aa3ab',0);
   if(hh(C.k+u,21)<.6){const [tx,ty]=pRect(C,u,v,.25,.55,0,0);box3(c,tx-S*.05,ty-S*.04,S*.1,S*.08,0,S*.06,'#f5c518','#d9a800',0);const [fx,fy]=pRect(C,u,v,.78,.3,0,0);box3(c,fx-S*.06,fy-S*.04,S*.12,S*.08,0,S*.08,'#e5484d','#b8363a',0)}}
  else if(r==='pier'){const y0=apLay(C),pc=apPiers(C,y0),end=v===pc.v0,ph=S*.3,[x,y,w,h]=pRect(C,u,v,.26,end?.12:0,.48,end?.88:1.02);box3(c,x,y,w,h,S*.08,ph,'#e9eef2','#9cc8e8',0);
   for(const fv of [.3,.75]){const [lx,ly]=pRect(C,u,v,.5,fv,0,0);seg(c,P(lx,ly,0),P(lx,ly,S*.08),'#8a939c',Math.max(1,S*.03))}owins(c,x,y,w,h,S*.08,ph,1,'#dff0fb');
   const [sx,sy,sw,sh]=pRect(C,u,v,.42,end?.12:0,.16,end?.88:1.02);box3(c,sx,sy,sw,sh,S*.38,S*.02,'#9cd3f2','#7fc0ea',0);
   if(end){const [rx,ry]=pRect(C,u,v,.5,.3,0,0);cyl(c,rx,ry,S*.36,S*.34,'#e9eef2',0,S*.06);cyl(c,rx,ry,S*.3,S*.05,'#9cd3f2',1,S*.4)}}
  else if(r==='pgate'){const y0=apLay(C),pc=apPiers(C,y0),sg=pc.cols.includes(u+1)?1:-1,nx=C.horiz?sg:0,ny=C.horiz?0:sg,[px2,py2]=pRect(C,u,v,.5-sg*.06,.5,0,0);
   if((v-pc.v0)%2===0){plane(c,px2,py2,S*.82,nx,ny,0,cl,0);const [bx,by,bw,bd]=pRect(C,u,v,sg>0?.62:.08,.5,.3,.1);box3(c,bx,by,bw,bd,S*.14,S*.08,'#dfe3e7','#b9c1c9',0)}
   if((v-pc.v0)%2===0&&hh(C.k+u*3+v,26)<.6){const [tx,ty]=pRect(C,u,v,.5,.18,0,0);box3(c,tx-S*.05,ty-S*.04,S*.1,S*.08,0,S*.06,'#f5c518','#d9a800',0)}}
  else if(r==='cargo'){const [x,y]=pRect(C,u,v,.5,.5,0,0);if(hh(C.k+u*5,22)<.6){plane(c,x,y,S*.95,dirx,diry,0,'#6b4f37',0)}else{for(let k=0;k<4;k++){const [cx,cy]=pRect(C,u,v,.15+k*.2,.25,0,0);box3(c,cx,cy,S*.14,S*.12,0,S*.1,['#8a6a4c','#c9a227','#5d6670','#e5484d'][(k+u)%4],'#555',0)}}}
  else if(s>=2&&!C.pad&&r==='taxi'&&v>1&&v===C.W-2&&Math.floor(apTaxi(C,v,t).pu)===u){const q=apTaxi(C,v,t),[x,y]=pRect(C,u,v,q.pu-u,.5,0,0);plane(c,x,y,S*.85,dirx*q.sg,diry*q.sg,0,cl,0)}
  else if(r==='garage'){
   const lot=apLay(C).parking.get(u*64+v),[x,y]=pXY(C,lot.u,lot.v);
   if(i===frontT(Math.round(x/S),Math.round(y/S),C.horiz?AP_PARK_WIDTH:AP_PARK_DEPTH,C.horiz?AP_PARK_DEPTH:AP_PARK_WIDTH))apCarPark(c,C,lot.u,lot.v,AP_PARK_DEPTH*S,s===4?5:4)
  }
  else if((r==='lane'||r==='stand')&&u%4===2&&hh(C.k+u*3+v,25)<.5){const [mx,my]=pRect(C,u,v,.9,.05,0,0);seg(c,P(mx,my,0),P(mx,my,S*.9),'#8a939c',Math.max(1,S*.025));box3(c,mx-S*.06,my-S*.03,S*.12,S*.06,S*.9,S*.04,'#d9dde2','#9aa3ab',0);if(NIGHT){const q=P(mx,my,S*.88);scr(c,()=>{c.fillStyle='rgba(255,246,194,.5)';c.beginPath();c.arc(q[0],q[1]+S*.15,S*.25,0,7);c.fill()})}}
  else if(r==='lane'&&!C.wing&&hh(C.k*5+u*7+v,23)<.12){const [x,y]=pXY(C,u,v),m=((t*.15+u*.37)%1);const cx=C.horiz?x+m*S:x+.5*S,cy=C.horiz?y+.5*S:y+m*S;box3(c,cx-S*.07,cy-S*.05,S*.14,S*.1,0,S*.08,'#f5c518','#d9a800',0)}
  else if(r==='tower'){const y0=apLay(C),key=-1-C.k;if(!DEFD.has(key)){DEFD.add(key);
    const [x1,y1]=pXY(C,y0.tu,y0.top),[x2,y2]=pXY(C,y0.tu+y0.tw-1,y0.tr),cx=(x1+x2)/2+S/2,cy=(y1+y2)/2+S/2,k=y0.tw;
    PQ.push({d:GM[1]*cx+GM[3]*cy,k:PQ.length,fn:()=>apTower(c,cx,cy,s,t,k),tint:TINT,gm:GM});PQ.sort((p,q)=>p.d-q.d||p.k-q.k)}}
  else if(r==='heli'){const k=apLay(C).heli.findIndex(h=>h[0]===u&&h[1]===v),h=heliSt(C,k,t);if(h&&h.pad)heliDraw(c,h)}
  else if(r==='apron'&&hh(C.k*3+u*5+v,8)<(v===apLay(C).top-1?.3:.06)){const [x,y]=pXY(C,u,v),m=Math.sin(t*.5+u*1.7+v)*.22;
   for(let k=0;k<3;k++){const a=.5+m-k*.17,cx=C.horiz?x+a*S:x+.5*S,cy=C.horiz?y+.5*S:y+a*S,hw=S*.065;box3(c,cx-hw,cy-hw,hw*2,hw*2,0,S*(k?.07:.1),k?'#9fb4c8':'#f5c518',k?'#6f8296':'#d9a800',0);
    if(k)box3(c,cx-hw*.7,cy-hw*.7,hw*1.4,hw*1.4,S*.07,S*.04,['#8a5f3a','#3d8bfd','#e5484d'][(u+v+k)%3],'#555',0)}}
  else if(r==='fuel'){const [x,y]=pXY(C,u,v);cyl(c,x+S*.3,y+S*.5,S*.16,S*.22,'#f2f2f2');cyl(c,x+S*.7,y+S*.5,S*.16,S*.22,'#f2f2f2')}
  return}
 if(!s)return;const q=C.quay.find(e=>e[0]===i),qi=q?C.quay.indexOf(q):-1;
 if(q){const [,dx,dy]=q,cx=px+S*.5,cy=py+S*.5;
  if(s===1&&qi===Math.floor(C.quay.length/2)){const [x,y,w,h]=dx?[dx>0?px+S:px-S*.7,py+S*.4,S*.7,S*.2]:[px+S*.4,dy>0?py+S:py-S*.7,S*.2,S*.7];box3(c,x,y,w,h,S*.03,S*.02,'#a0703f','#7d5530',0)}
  else if(s===2&&qi%2===0){cyl(c,cx,cy,S*.18,S*.12,'#5d6670');cyl(c,cx,cy,S*.08,S*.65,'#e8a91c',0,S*.12);box3(c,cx-S*.14,cy-S*.12,S*.28,S*.24,S*.62,S*.14,'#f2b705','#d99a00',0);const an=Math.sin(t*.3+qi)*.6,bx=dx||-Math.sin(an)*.3,by=dy||Math.sin(an)*.3,tip=P(cx+bx*S*1.4+(dy?Math.sin(an)*S*.6:0),cy+by*S*1.4+(dx?Math.sin(an)*S*.6:0),S*1.15);seg(c,P(cx,cy,S*.72),tip,'#e8a91c',Math.max(1.2,S*.05));seg(c,tip,[tip[0],tip[1]+S*.5],'#333',Math.max(.7,S*.015))}
  else if(s>=3&&qi%2===0){stsCrane(c,px,py,dx,dy,S,t,qi,s)}
  else if(false){const lh=S*.62,col=s===4?'#e5484d':'#3d8bfd';for(const [a,b] of dx?[[.15,.15],[.15,.85],[.75,.15],[.75,.85]]:[[.15,.15],[.85,.15],[.15,.75],[.85,.75]])seg(c,P(px+S*(dx<0?1-a:a),py+S*(dy<0?1-b:b),0),P(px+S*(dx<0?1-a:a),py+S*(dy<0?1-b:b),lh),col,Math.max(1,S*.035));
   const bx=dx?(dx>0?px-S*.2:px+S*1.2):px+S*.42,by=dy?(dy>0?py-S*.2:py+S*1.2):py+S*.42,ex=dx?(dx>0?px+S*2:px-S):px+S*.42,ey=dy?(dy>0?py+S*2:py-S):py+S*.42;
   box3(c,Math.min(bx,ex),Math.min(by,ey),dx?Math.abs(ex-bx):S*.16,dy?Math.abs(ey-by):S*.16,lh,S*.08,shade(col,.15),col,0);
   const u2=(Math.sin(t*.5+qi)*.5+.5),tx=bx+(ex-bx)*u2,ty=by+(ey-by)*u2;box3(c,tx-S*.06+(dy?S*.02:0),ty-S*.06+(dx?S*.02:0),S*.12,S*.12,lh-S*.06,S*.06,'#f2f2f2','#ccc',0);seg(c,P(tx,ty,lh-S*.06),P(tx,ty,lh*.35),'#333',Math.max(.7,S*.015))}}
 else{const r=hh(i,11);
  if(s>=2){const bk=portBlock(C,i);if(bk){if(bk.a===i){const key='pb'+i;if(!DEFD.has(key)){DEFD.add(key);const cx=(bk.x+1)*S,cy=(bk.y+1)*S,r13=hh(i,13),kind2=s>=3?(r13<.3?'yard':r13<.42?'shed':r13<.54?'cold':r13<.64?'silo':r13<.74?'tanks':r13<.86?'cars':'bulk'):(r13<.35?'shed':r13<.55?'cold':r13<.72?'silo':r13<.87?'tanks':'cars');
    PQ.push({d:GM[1]*cx+GM[3]*cy,k:PQ.length,fn:()=>portBig(c,bk.x*S,bk.y*S,S,t,kind2,s,i),tint:TINT,gm:GM});PQ.sort((p,q)=>p.d-q.d||p.k-q.k)}}return}}
  if(s===1){if(r<.5){box3(c,px+S*.2,py+S*.25,S*.6,S*.5,0,S*.2,'#a0703f','#b48a52',1);gable(c,px+S*.2,py+S*.25,S*.6,S*.5,S*.2,S*.12,'#7d5530','#6b4a30','#b48a52')}else for(let k=0;k<3;k++)box3(c,px+S*(.2+k*.2),py+S*.6,S*.12,S*.12,0,S*.1,'#b48a52','#8a5f3a',k?0:1)}
  else if(s===2||r<.25){const h=S*.24;box3(c,px+S*.1,py+S*.15,S*.8,S*.7,0,h,'#d8d2c4',['#b7a58b','#8fa9b8','#c97f5a','#9db59a'][(r*16|0)%4],1);gable(c,px+S*.1,py+S*.15,S*.8,S*.7,h,S*.1,'#8a949e','#77808a','#b7a58b');doors(c,px+S*.1,py+S*.15,S*.8,S*.7,h,2,'#5d5a55')}
  else if(s===4&&r>.92){box3(c,px+S*.2,py+S*.2,S*.6,S*.6,0,S*.8,'#e6ecf2','#5aa2e6',1);owins(c,px+S*.2,py+S*.2,S*.6,S*.6,0,S*.8,1,'#cfe8f8')}
  else if(r>.82)reachStk(c,px+S*.05,py+S*.4,S,t,i,hh(i,47)<.5);else if(r>.74){forklift(c,px+S*.1,py+S*.3,S,t,i);for(let k=0;k<3;k++)box3(c,px+S*(.15+k*.22),py+S*.65,S*.16,S*.12,0,S*.08,'#b48a52','#8a5f3a',k?0:1)}
  else indMod(c,'cont',px+S*.06,py+S*.08,S*.88,S*.84,S,t,i*3,3)}}
