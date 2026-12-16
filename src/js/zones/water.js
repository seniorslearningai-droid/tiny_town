function waterWorksYard(c,x,y,w){
 surfaceFinish(c,x+.03*w,y+.03*w,w*.94,w*.94,0,'stone');
 servicePad(c,x,y,w,9);
 servicePipe(c,x,y,w,[[.22,.22],[.22,.46],[.54,.46],[.54,.17]],'#2474a9');
 servicePipe(c,x,y,w,[[.54,.46],[.54,.73],[.67,.73]],'#3478ae');
 for(const [u,v] of [[.22,.46],[.54,.46],[.54,.73]]){
  const px=x+w*u,py=y+w*v;
  cyl(c,px,py,S*.04,S*.12,'#687a89');
  cyl(c,px,py,S*.07,S*.026,'#e34c3c',0,S*.12)
 }
}
function drawWaterModule(c,k8,x,y,W,S,t,sd,D,X,Y){const rail=(x0,y0,x1,y1,z)=>seg(c,P(x0,y0,z),P(x1,y1,z),'#f5c518',Math.max(.8,S*.012)),wheel=(p,r)=>scr(c,()=>{c.strokeStyle='#e5484d';c.lineWidth=Math.max(.8,S*.012);c.beginPath();c.arc(p[0],p[1],r,0,7);c.moveTo(p[0]-r,p[1]);c.lineTo(p[0]+r,p[1]);c.stroke()});
 if(k8===4){/* clarifiers: two round tanks of clear water with turning bridges and a weir ring, and a chemical dosing hut with drums and a lime silo */
  for(let q=0;q<2;q++){const cx=X(.3+q*.36),cy=Y(.32+q*.3),r=W*.2;Ci(c,cx,cy,r,'#9aa0a8');Ci(c,cx,cy,r*.88,'#5fb3e6');setM(c,GM);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=Math.max(.6,S*.01);c.beginPath();c.ellipse(cx,cy,r*.72,r*.72,0,0,7);c.stroke();CURM=null;
   D.add(cx,cy,()=>{const an=t*.35+q*2+sd;box3(c,cx-S*.03,cy-S*.03,S*.06,S*.06,0,S*.1,'#c9ccd1','#a8adb3',0);const e=P(cx+Math.cos(an)*r*.88,cy+Math.sin(an)*r*.88,S*.07);seg(c,P(cx,cy,S*.09),e,'#e8ebee',Math.max(1.5,S*.045));seg(c,P(cx,cy,S*.13),P(cx+Math.cos(an)*r*.88,cy+Math.sin(an)*r*.88,S*.11),'#f5c518',Math.max(.8,S*.012));sdot(c,e,Math.max(1,S*.02),'#4a5560')})}
  D.add(X(.8),Y(.2),()=>{box3(c,X(.7),Y(.08),W*.22,W*.16,0,W*.14,'#e8ebee','#d3d8dd',1);box3(c,X(.7),Y(.08),W*.22,W*.16,W*.14,W*.02,'#2a8fd0','#1f6fa8',0);cyl(c,X(.9),Y(.32),W*.05,W*.3,'#d9dde1',1,0);seg(c,P(X(.9),Y(.32),W*.3),P(X(.8),Y(.16),W*.17),'#9aa0a8',Math.max(1,S*.02))});
  for(let q=0;q<4;q++)D.add(X(.12+q*.06),Y(.9),()=>cyl(c,X(.12+q*.06),Y(.9),W*.025,W*.06,['#2a8fd0','#f5c518','#2a8fd0','#e8ebee'][q],0,0));return}
 if(k8===5){/* intake pump house: a brick hall with a pitched roof, three big blue pipes with red valve wheels, a gantry crane and a worker */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#b9bfc6');
  for(let q=0;q<3;q++){const py=.58+q*.12;D.add(X(.7),Y(py),()=>{box3(c,X(.45),Y(py),W*.5,W*.07,W*.02,W*.07,'#2a8fd0','#1f6fa8',0);box3(c,X(.62),Y(py-.01),W*.05,W*.09,W*.015,W*.1,'#1f6fa8','#174f7a',0);wheel(P(X(.645),Y(py+.035),W*.16),Math.max(1.2,W*.03))})}
  D.add(X(.3),Y(.35),()=>{const bx=X(.08),by=Y(.1),bw=W*.4,bd=W*.75,h=W*.26;box3(c,bx,by,bw,bd,0,h,'#b5523a','#94422f',1);owins(c,bx,by,bw,bd,0,h,2,'#9fc8ea');gable(c,bx,by,bw,bd,h,W*.12,'#5d6670','#4a5560','#b5523a');
   faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#ffffff';c.font='700 '+Math.max(5,W*.045)+'px Fredoka';c.textAlign='center';c.fillText('PUMP HOUSE',bx+bw/2,fy-h*.82)})});
  D.add(X(.75),Y(.3),()=>{for(const a of [.55,.92])seg(c,P(X(a),Y(.3),0),P(X(a),Y(.3),W*.32),'#f5c518',Math.max(1,S*.025));seg(c,P(X(.55),Y(.3),W*.32),P(X(.92),Y(.3),W*.32),'#f5c518',Math.max(1.2,S*.03));const u=(Math.sin(t*.3+sd)+1)/2,hx=X(.58+u*.3);seg(c,P(hx,Y(.3),W*.32),P(hx,Y(.3),W*.18),'#4a5560',Math.max(.6,S*.008));box3(c,hx-W*.03,Y(.27),W*.06,W*.06,W*.12,W*.06,'#2a8fd0','#1f6fa8',0)});
  D.add(X(.6),Y(.9),()=>zPpl(c,X(.55)+Math.sin(t*.25+sd)*S*.1,Y(.92),S*.8,'#f28c28'));return}
 if(k8===6){/* covered clean water tanks: two grassed domes with air vents and hatches, a fenced path and a small lab with a radio mast */
  for(let q=0;q<2;q++){const cx=X(.3+q*.4),cy=Y(.35+q*.25);D.add(cx,cy,()=>{cyl(c,cx,cy,W*.19,W*.07,'#9aa0a8',0,0);cyl(c,cx,cy,W*.19,W*.04,'#7cc35a',1,W*.07);for(let v=0;v<3;v++){const an=v*2.1+q,vx=cx+Math.cos(an)*W*.1,vy=cy+Math.sin(an)*W*.1;seg(c,P(vx,vy,W*.1),P(vx,vy,W*.16),'#c9ccd1',Math.max(1,S*.02));sdot(c,P(vx,vy,W*.17),Math.max(1,S*.025),'#e8ebee')}box3(c,cx-W*.03,cy-W*.03,W*.06,W*.06,W*.11,W*.02,'#4a5560','#3a3f45',0)})}
  Rc(c,X(.06),Y(.86),W*.88,W*.04,'#d8cfb8');for(let q=0;q<9;q++)D.add(X(.08+q*.1),Y(.92),()=>seg(c,P(X(.08+q*.1),Y(.93),0),P(X(.08+q*.1),Y(.93),W*.06),'#8a929a',Math.max(.6,S*.01)));
  D.add(X(.82),Y(.2),()=>{box3(c,X(.72),Y(.08),W*.2,W*.14,0,W*.1,'#ffffff','#e3e8ee',1);seg(c,P(X(.88),Y(.12),W*.1),P(X(.88),Y(.12),W*.36),'#9aa0a8',Math.max(.8,S*.015));sdot(c,P(X(.88),Y(.12),W*.37),Math.max(1,S*.02),(t*2|0)%2?'#e5484d':'#ffd23f')});return}
 /* k8===7: aeration lagoon: a pond with fountain jets, a stepped cascade feeding it, a footbridge with rails, reeds and a worker taking samples */
 Rc(c,X(.05),Y(.05),W*.9,W*.9,'#8fcf6a');Rc(c,X(.12),Y(.2),W*.72,W*.62,'#9aa0a8');Rc(c,X(.14),Y(.22),W*.68,W*.58,'#4aa8e8');
 for(let q=0;q<3;q++)D.add(X(.88),Y(.25+q*.1),()=>box3(c,X(.84),Y(.22+q*.1),W*.1,W*.1,0,W*(.12-q*.04),'#9aa0a8','#7d868f',0));
 for(let q=0;q<3;q++){const fx=X(.3+q*.2),fy=Y(.4+(q%2)*.2);D.add(fx,fy,()=>{sdot(c,P(fx,fy,S*.01),Math.max(1,S*.03),'#d9eef8');for(let d=0;d<8;d++){const an=d*.785,ph=(t*1.2+d/8+q*.3)%1,r=W*.08*ph;sdot(c,P(fx+Math.cos(an)*r,fy+Math.sin(an)*r,W*.18*Math.sin(ph*Math.PI)),Math.max(.8,S*.02*(1-ph*.5)),'rgba(235,248,255,'+(1-ph*.7).toFixed(2)+')')}})}
 D.add(X(.5),Y(.5),()=>{box3(c,X(.48),Y(.2),W*.05,W*.62,W*.05,W*.02,'#c9ccd1','#a8adb3',0);rail(X(.48),Y(.2),X(.48),Y(.82),W*.11);rail(X(.53),Y(.2),X(.53),Y(.82),W*.11)});
 for(let q=0;q<8;q++){const fx=.08+(q%2)*.03,fy=.25+((q/2)|0)*.14;D.add(X(fx),Y(fy),()=>seg(c,P(X(fx),Y(fy),0),P(X(fx)+S*.015*Math.sin(t+q),Y(fy),S*.15),'#4f8a3a',Math.max(1,S*.018)))}
 D.add(X(.5),Y(.9),()=>zPpl(c,X(.5),Y(.88),S*.8,'#f28c28'));return}
/* a water treatment plant: intake tower, settling tanks with turning arms, filter beds, a pump hall and a water tower */
function drawWaterPlant(c,x,y,W,S,t){lot(c,x,y,W,'#cdd5c0');Rc(c,x+W*.03,y+W*.03,W*.94,W*.94,'#bfc6b6');Rc(c,x,y+W*.48,W,W*.05,'#a8ae9f');Rc(c,x+W*.48,y,W*.05,W*.48,'#a8ae9f');
 if(showCloseDetail())waterWorksYard(c,x,y,W);
 /* filter beds */
 for(let r=0;r<2;r++)for(let q=0;q<3;q++){const bx=x+W*(.56+q*.135),by=y+W*(.06+r*.2),bw=W*.12,bd=W*.17;box3(c,bx,by,bw,bd,0,S*.08,'#9aa3ab','#8a939c',0);setM(c,roofM(S*.08));c.fillStyle=(t*.5+q+r*2)%6<1?'#7cc4f0':'#3a9ad9';c.fillRect(bx+bw*.08,by+bd*.08,bw*.84,bd*.84);
  if(showCloseDetail()){
   c.fillStyle='rgba(218,249,255,.66)';
   for(let k=1;k<=5;k++)c.fillRect(bx+bw*(.18+.1*Math.sin(k+t+r)),by+bd*k/6,bw*(.34+.14*(k%2)),S*.017);
   utilityRail(c,bx,by,bw,bd,S*.08)
  }CURM=null}
 /* round settling tanks with turning arms */
 for(const [fx,fy] of [[.2,.7],[.44,.8],[.2,.92]].slice(0,2)){const px=x+W*fx,py=y+W*fy,r=W*.13;cyl(c,px,py,r,S*.12,'#9aa3ab');setM(c,roofM(S*.12));c.fillStyle='#4aa8e8';c.beginPath();c.arc(px,py,r*.9,0,7);c.fill();
  c.strokeStyle='#e6e8ea';c.lineWidth=Math.max(1,S*.03);c.beginPath();const a=t*.4+fx*9;c.moveTo(px-Math.cos(a)*r*.9,py-Math.sin(a)*r*.9);c.lineTo(px+Math.cos(a)*r*.9,py+Math.sin(a)*r*.9);c.stroke();c.fillStyle='#d9dde1';c.beginPath();c.arc(px,py,r*.12,0,7);c.fill();
  if(showCloseDetail()){
   c.lineWidth=1;c.strokeStyle='rgba(186,240,255,.68)';
   for(const f of [.42,.71]){c.beginPath();c.arc(px,py,r*f,a+.2,a+4.9);c.stroke()}
   tankWalk(c,px,py,r*.96,S*.12)
  }CURM=null}
 /* pump hall and offices */
 const hx=x+W*.6,hy=y+W*.58,hw=W*.34,hd=W*.3,h=S*.45;box3(c,hx,hy,hw,hd,0,h,'#c9785a','#b5654a',1);gable(c,hx,hy,hw,hd,h,S*.18,'#6b7580','#59626b','#c9785a');doors(c,hx,hy,hw,hd,h,3,'#5b4636');
 box3(c,x+W*.62,y+W*.9,W*.18,W*.06,0,S*.25,'#e6e2d8','#cfc9bb',1);
 /* water tower */
 const cx=x+W*.22,cy=y+W*.22,lz=S*1.1,tr=S*.32,th=S*.4,lw=Math.max(1,S*.05);for(const [dx,dy] of [[-1,-1],[1,-1],[-1,1],[1,1]])seg(c,P(cx+dx*S*.3,cy+dy*S*.3,0),P(cx+dx*S*.2,cy+dy*S*.2,lz),'#7d868f',lw);
 for(const z of [lz*.35,lz*.7])for(const [p,q] of [[[-1,-1],[1,-1]],[[1,-1],[1,1]],[[1,1],[-1,1]],[[-1,1],[-1,-1]]]){const f=.3-(z/lz)*.09;seg(c,P(cx+p[0]*S*f,cy+p[1]*S*f,z),P(cx+q[0]*S*f,cy+q[1]*S*f,z),'#9aa3ab',Math.max(.6,S*.02))}
 if(showCloseDetail()){
  seg(c,P(cx,cy,0),P(cx,cy,lz),'#3478ae',S*.085);
  for(const sign of [-1,1])for(const j of [-1,1]){
   seg(c,P(cx+sign*.3*S,cy+j*.3*S,0),P(cx-sign*.2*S,cy+j*.2*S,lz),'#637786',S*.025);
   seg(c,P(cx+j*.3*S,cy+sign*.3*S,0),P(cx+j*.2*S,cy-sign*.2*S,lz),'#637786',S*.025)
  }
 }
 cyl(c,cx,cy,tr,th,'#4aa8e8',0,lz);cyl(c,cx,cy,tr*1.01,S*.06,'#f2f4f6',0,lz+th*.45);cyl(c,cx,cy,tr*1.04,S*.12,'#3a7fc0',1,lz+th);
 if(showCloseDetail()){
  tankWalk(c,cx,cy,tr*1.02,lz+th);
  servicePipe(c,x,y,W,[[.22,.48],[.2,.57]],'#267bb3');
  servicePipe(c,x,y,W,[[.3,.78],[.33,.78]],'#267bb3');
  servicePipe(c,x,y,W,[[.55,.8],[.6,.8]],'#267bb3');
  return
 }
 /* pipes joining it all */
 for(const [a,b,c2,d] of [[.22,.22,.22,.7],[.22,.7,.44,.8],[.44,.8,.6,.72],[.6,.2,.6,.6]])seg(c,P(x+W*a,y+W*b,S*.05),P(x+W*c2,y+W*d,S*.05),'#3a7fc0',Math.max(1.2,S*.06))}
function drawPumpStationBuilding(c,x,y,W,S,t){
if(W>=S*3){drawWaterPlant(c,x,y,W,S,t);return}lot(c,x,y,W,'#cdd5c0');Rc(c,x+W*.04,y+W*.04,W*.92,W*.92,'#bfc6b6'); // waterworks: tower, pump house, pipes and a well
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

}
