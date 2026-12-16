function drawLargeLot(c,a,x,y,S,t){const h0=designSeedOffset;designSeedOffset=(rbn[a]||0)*1013.7;try{drawLargeLotStructure(c,a,x,y,S,t);if((zt[a]===2||zt[a]===3)&&kind[a]===3&&lv[a]&&t){const m0=CURM;try{(zt[a]===2?bizLife:indLife)(c,x,y,S*lw[a],S*lh[a],a,lv[a],den[a],t)}finally{if(m0)setM(c,m0)}}}finally{designSeedOffset=h0}}
function drawLargeLotStructure(c,a,x,y,S,t){buildingTint=ZTN[zt[a]];capLot(lw[a]*lh[a],S);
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
  if(z===1){const D=createDrawQueue();L.forEach(([fx,fy,fw,fd,m],k)=>D.add(x+W*(fx+fw/2),y+H*(fy+fd/2),()=>(capLot(area,S),drawApartment(c,x+W*fx,y+H*fy,W*fw,H*fd,tallK(hb*m,S)*(.9+hh(a,60+k)*.25),a*17+k*3,l,t))));D.run();return}
  if(z===2){const D=createDrawQueue();L.forEach(([fx,fy,fw,fd,m],k)=>D.add(x+W*(fx+fw/2),y+H*(fy+fd/2),()=>(capLot(area,S),drawOfficeTower(c,x+W*fx,y+H*fy,W*fw,H*fd,tallK(hb*m,S)*(.9+hh(a,60+k)*.25),a*13+k*5,l,t))));D.run();return}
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
 if(tech[a]){drawTechCampus(c,a,x,y,W,H,S,l,t);return}
 if(false){
  green(.05,.06,.4,.32);for(let k=0;k<4;k++)RR(c,x+W*(.52+(k%2)*.22),y+H*(.08+(k>>1)*.16),W*.18,H*.12,2,'#2b4c86');
  tw(.08,.5,.5,.4,S*(.3+l*.1),'#e6f0f2','#9cc7cf');tw(.62,.6,.32,.3,S*(.25+l*.08),'#e6f0f2','#9cc7cf');Ci(c,x+W*.33,y+H*.5-S*(.3+l*.1)+H*.2,S*.1,'#3d8bfd');return}
 if(area>=2){drawIndustrialLot(c,a,x,y,W,H,S,t);return}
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
