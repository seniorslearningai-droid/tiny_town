function transformerBank(c,x,y,w){
 const unit=w*.118;
 for(let j=0;j<3;j++){
  const bx=x+j*unit*1.32;
  box3(c,bx,y,unit,unit*.82,0,unit*.62,'#94a9a9','#566b6c',0);
  faceDo(c,bx,y,unit,unit*.82,()=>{
   c.fillStyle='#384c55';
   for(let k=1;k<6;k++)c.fillRect(bx+unit*k/6,y+unit*.29,unit*.065,unit*.46)
  });
  for(let k=1;k<=3;k++){
   const px=bx+k*unit*.25;
   seg(c,P(px,y+unit*.4,unit*.62),P(px,y+unit*.4,unit),'#566278',Math.max(1,unit*.086));
   sdot(c,P(px,y+unit*.4,unit),Math.max(1,unit*.07),'#e1ad56')
  }
 }
}
/* power zone parts: chain-link fence, lattice pylons with sagging wires, transformers with cooling fins and insulator bushings */
function pFence(c,x0,y0,x1,y1,S){const n=Math.max(2,Math.round(Math.hypot(x1-x0,y1-y0)/(S*.12))),h=S*.09,w=Math.max(.6,S*.008);for(let q=0;q<=n;q++){const f=q/n,x=x0+(x1-x0)*f,y=y0+(y1-y0)*f;seg(c,P(x,y,0),P(x,y,h),'#8a929a',w)}seg(c,P(x0,y0,h),P(x1,y1,h),'#9aa0a8',w);seg(c,P(x0,y0,h*.5),P(x1,y1,h*.5),'rgba(154,160,168,.6)',w)}
function pPylon(c,px,py,h,S,ax){const b=S*.07,w=Math.max(.7,S*.012),col='#7d868f',top=[px,py,h];const ft=[[-b,-b],[b,-b],[b,b],[-b,b]];
 for(const [a,d] of ft)seg(c,P(px+a,py+d,0),P(px+a*.2,py+d*.2,h),col,w);for(const z of [h*.3,h*.55]){const f=1-z/h*.8;for(let q=0;q<4;q++){const [a,d]=ft[q],[a2,d2]=ft[(q+1)%4];seg(c,P(px+a*f,py+d*f,z),P(px+a2*f,py+d2*f,z),col,w*.8)}}
 const ends=[];for(const [z,L] of [[h*.75,S*.22],[h*.92,S*.16]]){const e1=ax?[px-L,py,z]:[px,py-L,z],e2=ax?[px+L,py,z]:[px,py+L,z];seg(c,P(...e1),P(...e2),col,w*1.2);for(const e of [e1,e2]){seg(c,P(e[0],e[1],e[2]),P(e[0],e[1],e[2]-S*.04),'#c9a96a',Math.max(1,S*.018));ends.push([e[0],e[1],e[2]-S*.04])}}
 seg(c,P(px,py,h),P(px,py,h+S*.06),col,w);return ends}
function pWire(c,a,b,S){scr(c,()=>{const p=P(...a),q=P(...b);c.strokeStyle='#3a3f45';c.lineWidth=Math.max(.6,S*.008);c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo((p[0]+q[0])/2,(p[1]+q[1])/2+S*.12,q[0],q[1]);c.stroke()})}
function pXfmr(c,x,y,w,d,h,S,t){box3(c,x,y,w,d,0,h,'#8a9a8a','#6f7f6f',0);faceDo(c,x,y,w,d,()=>{c.fillStyle='rgba(0,0,0,.18)';for(let q=1;q<8;q++)c.fillRect(x+w*q/8,y+d-h*.9,Math.max(.6,w*.03),h*.8);c.fillStyle='#f5c518';c.fillRect(x+w*.05,y+d-h*.95,w*.14,h*.18)});
 box3(c,x+w*.1,y+d*.1,w*.8,d*.25,h,h*.18,'#7d8d7d','#667666',0);for(let q=0;q<3;q++){const bx=x+w*(.25+q*.25),by=y+d*.6;seg(c,P(bx,by,h),P(bx,by,h+S*.14),'#c9a96a',Math.max(1.2,S*.03));for(let r=1;r<4;r++)sdot(c,P(bx,by,h+S*.035*r),Math.max(.8,S*.02),'#b08a50')}}
function drawPowerModule(c,k8,x,y,W,S,t,sd,D,X,Y){
 if(k8===4){/* switchyard: rows of circuit breakers on insulator stands under a steel gantry, a fenced yard and a control house */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#b7b2a6');for(let q=0;q<40;q++)Rc(c,X(.07+hh(sd+q,901)*.85),Y(.07+hh(sd+q,902)*.85),Math.max(.6,S*.012),Math.max(.6,S*.012),'#9a958a');
  for(let r=0;r<3;r++)for(let q=0;q<4;q++)D.add(X(.15+q*.17),Y(.2+r*.2),()=>{const bx=X(.15+q*.17),by=Y(.2+r*.2);seg(c,P(bx,by,0),P(bx,by,S*.1),'#9aa0a8',Math.max(1,S*.025));box3(c,bx-S*.025,by-S*.02,S*.05,S*.04,S*.1,S*.05,'#c9ccd1','#a8adb3',0);for(let z=0;z<3;z++)sdot(c,P(bx,by,S*(.17+z*.025)),Math.max(.8,S*.016),'#c9a96a')});
  D.add(X(.4),Y(.12),()=>{const h=W*.32;for(const f of [.1,.75])seg(c,P(X(f),Y(.12),0),P(X(f),Y(.12),h),'#8a929a',Math.max(1,S*.025));seg(c,P(X(.1),Y(.12),h),P(X(.75),Y(.12),h),'#8a929a',Math.max(1.2,S*.03));for(let q=0;q<4;q++)pWire(c,[X(.15+q*.17),Y(.12),h],[X(.15+q*.17),Y(.2),S*.2],S)});
  D.add(X(.85),Y(.75),()=>{box3(c,X(.74),Y(.62),W*.2,W*.28,0,W*.14,'#e8ebee','#d3d8dd',1);faceDo(c,X(.74),Y(.62),W*.2,W*.28,()=>{c.fillStyle='#e5484d';c.fillRect(X(.76),Y(.9)-W*.13,W*.16,W*.035)});seg(c,P(X(.9),Y(.66),W*.14),P(X(.9),Y(.66),W*.34),'#9aa0a8',Math.max(.8,S*.015))});
  D.add(X(.5),Y(.96),()=>{pFence(c,X(.05),Y(.95),X(.95),Y(.95),S);pFence(c,X(.95),Y(.05),X(.95),Y(.95),S)});return}
 if(k8===5){/* battery storage: rows of container battery units with cooling units on the roof and status lights, inverter skids and a fence */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#c9c6bd');
  for(let r=0;r<3;r++)for(let q=0;q<2;q++)D.add(X(.3+q*.4),Y(.17+r*.27),()=>{const bx=X(.08+q*.44),by=Y(.1+r*.27),bw=W*.38,bd=W*.14,h=W*.11;box3(c,bx,by,bw,bd,0,h,'#f2f4f6','#cfd5db',0);
   faceDo(c,bx,by,bw,bd,()=>{c.fillStyle='rgba(0,0,0,.1)';for(let d=1;d<6;d++)c.fillRect(bx+bw*d/6,by+bd-h*.95,Math.max(.6,S*.008),h*.9);c.fillStyle=(t*1.5+r*2+q|0)%4?'#3fb85c':'#f5c518';c.fillRect(bx+bw*.04,by+bd-h*.85,W*.03,W*.02)});
   for(let d=0;d<3;d++){box3(c,bx+bw*(.1+d*.3),by+bd*.2,bw*.18,bd*.6,h,h*.25,'#9aa3ab','#7d868f',0);sdot(c,P(bx+bw*(.19+d*.3),by+bd*.5,h*1.27),Math.max(.8,S*.02),'#5d6670')}});
  for(let r=0;r<3;r++)D.add(X(.5),Y(.24+r*.27),()=>{box3(c,X(.47),Y(.12+r*.27),W*.06,W*.08,0,W*.08,'#8a9a8a','#6f7f6f',0)});
  D.add(X(.5),Y(.96),()=>{pFence(c,X(.05),Y(.95),X(.95),Y(.95),S);pFence(c,X(.95),Y(.05),X(.95),Y(.95),S)});return}
 if(k8===6){/* high voltage: a big transformer with cooling fins and bushings, two lattice pylons and the lines leaving the zone */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#b7b2a6');Rc(c,X(.08),Y(.5),W*.4,W*.4,'#a8a396');
  D.add(X(.28),Y(.72),()=>{pXfmr(c,X(.12),Y(.56),W*.3,W*.24,W*.16,S,t);box3(c,X(.12),Y(.84),W*.3,W*.04,0,W*.06,'#9aa0a8','#7d868f',0)});
  const h=Math.min(W*.8,S*1.6);let e1=null,e2=null;D.add(X(.7),Y(.25),()=>{e1=pPylon(c,X(.7),Y(.25),h,S,1)});D.add(X(.7),Y(.75),()=>{e2=pPylon(c,X(.7),Y(.75),h,S,1);if(e1)for(let q=0;q<4;q++)pWire(c,e1[q],e2[q],S);for(let q=0;q<2;q++)pWire(c,[X(.4),Y(.6),W*.16+S*.12],e2[q],S)});
  D.add(X(.6),Y(.98),()=>pFence(c,X(.05),Y(.95),X(.5),Y(.95),S));return}
 /* k8===7: gas peaker plant: a turbine hall with an exhaust stack, fin-fan coolers, a fuel tank and a step-up transformer */
 Rc(c,X(.05),Y(.05),W*.9,W*.9,'#c3c0b6');
 D.add(X(.3),Y(.3),()=>{const bx=X(.08),by=Y(.1),bw=W*.44,bd=W*.32,h=W*.2;box3(c,bx,by,bw,bd,0,h,'#d9dde1','#b9bfc6',1);box3(c,bx,by,bw,bd,h,W*.02,'#e5484d','#b8383c',0);faceDo(c,bx,by,bw,bd,()=>{c.fillStyle='rgba(0,0,0,.12)';for(let q=1;q<6;q++)c.fillRect(bx+bw*q/6,by+bd-h,Math.max(.6,S*.01),h)});
  cyl(c,X(.44),Y(.18),W*.05,W*.5,'#c9ccd1',0,0);cyl(c,X(.44),Y(.18),W*.055,W*.03,'#e5484d',0,W*.44);if(!NIGHT||1){const ph=(t*.6)%1;c.globalAlpha=.35*(1-ph);sdot(c,P(X(.44),Y(.18),W*(.52+ph*.3)),Math.max(1.5,W*.05*(1+ph)),'#e8ebee');c.globalAlpha=1}});
 for(let q=0;q<3;q++)D.add(X(.75),Y(.12+q*.12),()=>{box3(c,X(.62),Y(.08+q*.12),W*.3,W*.1,W*.06,W*.04,'#9aa3ab','#7d868f',0);for(const f of [.65,.89])seg(c,P(X(f),Y(.1+q*.12),0),P(X(f),Y(.1+q*.12),W*.06),'#7d868f',Math.max(.6,S*.01));for(let d=0;d<2;d++){const p=P(X(.71+d*.12),Y(.13+q*.12),W*.1);scr(c,()=>{c.strokeStyle='#4a5560';c.lineWidth=Math.max(.6,S*.01);c.beginPath();const a=t*6+d+q;c.moveTo(p[0]+Math.cos(a)*S*.04,p[1]+Math.sin(a)*S*.02);c.lineTo(p[0]-Math.cos(a)*S*.04,p[1]-Math.sin(a)*S*.02);c.stroke()})}});
 D.add(X(.25),Y(.75),()=>{cyl(c,X(.25),Y(.72),W*.15,W*.14,'#f2f4f6',1,0);cyl(c,X(.25),Y(.72),W*.152,W*.02,'#e5484d',0,W*.1)});
 D.add(X(.72),Y(.72),()=>pXfmr(c,X(.6),Y(.6),W*.24,W*.18,W*.12,S,t));
 D.add(X(.5),Y(.96),()=>pFence(c,X(.05),Y(.95),X(.95),Y(.95),S));return}
/* stadium: an oval bowl of seating full of fans, a roof over the far stands, floodlights, a scoreboard and a match on the pitch */
/* nuclear plant: two curved cooling towers with steam, a domed reactor, turbine hall, switchyard, offices and car park, all inside a fence */
function drawNuclearPlant(c,x,y,W,S,t){lot(c,x,y,W,'#c9c6bc');const lw=Math.max(.8,S*.015),D=createDrawQueue(),X=f=>x+W*f,Y=f=>y+W*f;
 Rc(c,X(.02),Y(.02),W*.96,W*.96,'#bdb9ae');Rc(c,X(.02),Y(.5),W*.96,W*.04,'#9c978b');Rc(c,X(.5),Y(.54),W*.04,W*.44,'#9c978b');
 if(showCloseDetail()){
  servicePad(c,x,y,W,8);
  servicePipe(c,x,y,W,[[.2,.26],[.2,.44],[.78,.44],[.78,.28]],'#798997');
  servicePipe(c,x,y,W,[[.48,.22],[.48,.44],[.35,.44],[.35,.61]],'#5684a1')
 }
 Rc(c,X(.62),Y(.78),W*.34,W*.18,'#8a8f96');for(let k=0;k<7;k++)Rc(c,X(.63+k*.047),Y(.79),W*.003,W*.16,'#e6e6e6');
 const tower=(fx,fy,r,h,ph)=>{const cx=X(fx),cy=Y(fy),n=10;D.add(cx,cy,()=>{for(let k=0;k<n;k++){const a=k/n,b=(k+1)/n,f=u=>1-.38*Math.sin(Math.PI*Math.pow(u,.8));const rr=r*(f(a)+f(b))/2;
    cyl(c,cx,cy,rr,h/n+.5,k%5===4?'#d3d0c8':'#e4e1d9',0,h*a)}
   cyl(c,cx,cy,r*.7,S*.01,'#8f8c85',0,h);const q=P(cx,cy,h);scr(c,()=>{for(let k=0;k<3;k++)smoke(c,q[0]+(k-1)*r*.4,q[1],S*1.6,t+ph+k*.7,'#ffffff',2.2)})})};
 tower(.2,.22,W*.14,W*.42,0);tower(.48,.18,W*.13,W*.38,1.7);
 D.add(X(.78),Y(.27),()=>{const cx=X(.78),cy=Y(.27),r=W*.11;cyl(c,cx,cy,r,W*.16,'#eef0f2',0);cyl(c,cx,cy,r,W*.08,'#f6f7f8',1,W*.16);
   cyl(c,cx,cy,r*1.02,W*.012,'#e5484d',0,W*.12);box3(c,cx+r*.9,cy-r*.2,W*.06,W*.06,0,W*.07,'#d9dde1','#b8bec6',0)});
 D.add(X(.62),Y(.42),()=>{box3(c,X(.66),Y(.38),W*.06,W*.06,0,W*.32,'#d9dde1','#aab3bd',0);box3(c,X(.66),Y(.38),W*.06,W*.06,W*.32,W*.02,'#e5484d','#c33a3f',0)});
 D.add(X(.3),Y(.68),()=>{box3(c,X(.06),Y(.58),W*.42,W*.18,0,W*.12,'#d9d4c8','#5f7f9a',1);owins(c,X(.06),Y(.58),W*.42,W*.18,0,W*.12,0,'#a9cbe6');
   box3(c,X(.08),Y(.6),W*.38,W*.14,W*.12,W*.015,'#c3c9d0','#9aa3ab',0)});
 for(let r=0;r<2;r++)for(let k=0;k<3;k++){const px=X(.62+k*.11),py=Y(.58+r*.09);D.add(px,py,()=>{box3(c,px,py,W*.05,W*.05,0,W*.05,'#8a939c','#6f777f',0);seg(c,P(px+W*.025,py+W*.025,W*.05),P(px+W*.025,py+W*.025,W*.08),'#d9dde1',lw)})}
 D.add(X(.95),Y(.62),()=>{const px=X(.95),py=Y(.62),h=W*.3;for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])seg(c,P(px+a*W*.02,py+b*W*.02,0),P(px,py,h),'#7d868f',lw);seg(c,P(px-W*.04,py,h*.8),P(px+W*.04,py,h*.8),'#7d868f',lw)});
 D.add(X(.2),Y(.88),()=>{box3(c,X(.06),Y(.82),W*.3,W*.12,0,W*.07,'#f2efe8','#cfc8b8',1);owins(c,X(.06),Y(.82),W*.3,W*.12,0,W*.07,1,'#9fd3f0');cbFlag(c,X(.4),Y(.9),W*.12,'#f5c518',t,S)});
 for(let k=0;k<6;k++)D.add(X(.62+k*.05),Y(.86),()=>miniCar(c,X(.62+k*.05),Y(.82),S*.1,S*.06,CARC[(k*3)%CARC.length],1));
 D.add(X(.5),Y(.99),()=>{for(let k=0;k<=24;k++){const f=k/24;for(const [ax,ay] of [[f,.02],[f,.98],[.02,f],[.98,f]])seg(c,P(X(ax),Y(ay),0),P(X(ax),Y(ay),S*.08),'#9aa3ab',lw*.7)}
   for(const [a,b,e,g] of [[.02,.02,.98,.02],[.02,.98,.98,.98],[.02,.02,.02,.98],[.98,.02,.98,.98]])seg(c,P(X(a),Y(b),S*.08),P(X(e),Y(g),S*.08),'#9aa3ab',lw*.7)});
 D.run()}
function drawCoalPlantBuilding(c,x,y,W,S,t){
lot(c,x,y,W,'#bdb7ab');const D=createDrawQueue();
  if(showCloseDetail()){
   servicePad(c,x,y,W,8);
   servicePipe(c,x,y,W,[[.49,.42],[.7,.42],[.7,.28]],'#7b868e');
   servicePipe(c,x,y,W,[[.56,.54],[.75,.54],[.75,.7]],'#708089');
   D.add(x+W*.29,y+W*.16,()=>transformerBank(c,x+W*.1,y+W*.12,W))
  }for(const [fx,fy,r] of [[.2,.78,.12],[.36,.86,.1]])D.add(x+W*fx,y+W*fy,()=>cbCone(c,x+W*fx,y+W*fy,W*r,W*.12,'#2f2f33'));
  const bx=x+W*.06,by=y+W*.3,bw=W*.5,bd=W*.36,h=W*.36;D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h,'#8c8f96','#6d7077',1);saw(c,bx,by,bw,bd,h,3,'#5d6670','#9fc8ea','#6d7077');owins(c,bx,by,bw,bd,0,h,1,'#ffcf7a')});
  D.add(x+W*.4,y+W*.66,()=>seg(c,P(x+W*.3,y+W*.8,W*.08),P(x+W*.4,y+W*.66,W*.3),'#3a3f4a',Math.max(1.5,S*.04)));
  for(const [fx,fy] of [[.7,.28],[.86,.4]]){const px=x+W*fx,py=y+W*fy,hh3=W*.95;D.add(px,py,()=>{cyl(c,px,py,W*.05,hh3,'#a3a6ab');for(const f of [.75,.9])cyl(c,px,py,W*.052,W*.04,'#e5484d',0,hh3*f);if(showCloseDetail())tankWalk(c,px,py,W*.055,hh3);const q=P(px,py,hh3);scr(c,()=>smoke(c,q[0],q[1],W,t+fx*7,'#6b6b6b',.7))})}
  D.add(x+W*.75,y+W*.78,()=>{
   const tx=x+W*.75,ty=y+W*.78;
   cyl(c,tx,ty,W*.14,W*.4,'#cfd5db');
   if(showCloseDetail()){
    tankWalk(c,tx,ty,W*.135,W*.4);
    cyl(c,tx,ty,W*.044,W*.022,'#85949d',0,W*.4)
   }
  });D.run();
}
function drawWindTurbineBuilding(c,x,y,W,t){
lot(c,x,y,W,'#86c463');
  if(showCloseDetail()){
   surfaceFinish(c,x,y,W,W,0,'grass');
   Rc(c,x+W*.45,y+W*.5,W*.55,W*.1,'#c7c4aa');
   box3(c,x+W*.7,y+W*.35,W*.12,W*.13,0,W*.12,'#dee7da','#84958f',0)
  }withBB(c,x+W*.5,y+W*.92,()=>{Rc(c,x+W*.47,y+W*.3,W*.06,W*.62,'#f1f3f5');Ci(c,x+W*.5,y+W*.92,W*.1,'#d0d4d8');
  c.save();c.translate(x+W*.5,y+W*.3);c.rotate(t*2.4);for(let b=0;b<3;b++){c.rotate(2.094);RR(c,-W*.035,-W*.42,W*.07,W*.42,W*.03,'#fff')}c.restore();Ci(c,x+W*.5,y+W*.3,W*.06,'#c9ced3')});
}
function drawSolarPlantBuilding(c,x,y,W,S,t){
if(W<S*3){lot(c,x,y,W,'#cdd5c0');for(let r=0;r<3;r++)for(let q=0;q<2;q++)RR(c,x+W*(.06+q*.47),y+W*(.06+r*.31),W*.41,W*.25,2,'#2b4c86');
  if(showCloseDetail())outdoorPlane(c,x,y,W,W,0,()=>{
   c.strokeStyle='#8ebae2';c.lineWidth=.8;c.beginPath();
   for(let r=0;r<3;r++)for(let q=0;q<2;q++){
    const bx=W*(.06+q*.47),by=W*(.06+r*.31);
    for(let k=1;k<5;k++){c.moveTo(bx+W*.082*k,by);c.lineTo(bx+W*.082*k,by+W*.25)}
    c.moveTo(bx,by+W*.125);c.lineTo(bx+W*.41,by+W*.125)
   }c.stroke()
  });return}
  /* a big solar farm: gravel, an access track, rows of tilted panels on legs, inverters and a control hut */
  lot(c,x,y,W,'#c9c3ad');Rc(c,x+W*.03,y+W*.03,W*.94,W*.94,'#bdb69c');Rc(c,x,y+W*.47,W,W*.06,'#a39c84');
  if(showCloseDetail())servicePad(c,x,y,W,8);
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

}
