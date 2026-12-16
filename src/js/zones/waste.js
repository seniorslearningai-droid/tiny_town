function wasteYard(c,x,y,w,recycle){
 servicePad(c,x,y,w,11);
 outdoorPlane(c,x,y,w,w,0,()=>{
  const road=recycle?'#81898c':'#9e815e';
  c.fillStyle=road;c.fillRect(.05*w,.81*w,w*.9,w*.12);
  if(recycle)c.fillRect(.66*w,.39*w,w*.27,w*.45);
  c.fillStyle=recycle?'#f7e9ba':'#82694d';
  for(let j=0;j<12;j++)c.fillRect((.07+j*.073)*w,w*.87,w*.04,w*.008);
  c.strokeStyle='#efe0ae';c.lineWidth=Math.max(.85,S*.018);
  c.strokeRect(.065*w,.65*w,.56*w,.15*w);
  if(recycle)for(let j=0;j<6;j++){
   c.fillStyle=j%2?'#ffd24e':'#454b52';c.fillRect((.67+j*.04)*w,.57*w,.04*w,.024*w)
  }
 });
 if(recycle){
  for(let j=0;j<3;j++)box3(c,x+w*(.12+j*.18),y+w*.59,w*.093,w*.026,0,w*.035,'#f6c444','#bb8d22',0)
 }else{
  for(let j=0;j<6;j++)seg(c,P(x+w*(.45+j*.02),y+.93*w,0),P(x+w*(.47+j*.02),y+.89*w,0),'#705c45',1.5)
 }
}
/* more sewage works blocks: aeration lanes with bubbles, a control building with a lab, sludge drying beds with a loader, and a clean outfall with UV huts and a pond */
function drawSewageModule(c,k8,x,y,W,S,t,sd,D,X,Y){const lw2=Math.max(.8,S*.015),rail=(x0,y0,x1,y1,z)=>seg(c,P(x0,y0,z),P(x1,y1,z),'#f5c518',Math.max(.8,S*.012));
 if(k8===4){/* aeration lanes: long concrete basins, the water churned by air with bubbles rising, walkways with yellow rails and a blower house */
  const n=W>=S*2.5?4:3;for(let q=0;q<n;q++){const ly=.1+q*(.62/n);Rc(c,X(.08),Y(ly),W*.62,W*(.62/n-.03),'#9aa0a8');Rc(c,X(.1),Y(ly+.015),W*.58,W*(.62/n-.06),'#7d9a7a');
   for(let b=0;b<9;b++){const fx=.12+b*.062,ph=(t*1.5+b*.37+q)%1;D.add(X(fx),Y(ly+.04),()=>sdot(c,P(X(fx)+Math.sin(b+q)*S*.02,Y(ly+.035),S*(.01+ph*.05)),Math.max(.8,S*.018*(1-ph*.5)),'rgba(235,245,240,'+(1-ph).toFixed(2)+')'))}
   D.add(X(.4),Y(ly+.62/n-.02),()=>rail(X(.08),Y(ly+.62/n-.025),X(.7),Y(ly+.62/n-.025),S*.06))}
  D.add(X(.84),Y(.35),()=>{box3(c,X(.74),Y(.1),W*.2,W*.5,0,W*.2,'#d9dde1','#b9bfc6',1);box3(c,X(.74),Y(.1),W*.2,W*.5,W*.2,W*.02,'#3d8bfd','#2f6fd0',0);for(let q=0;q<3;q++)seg(c,P(X(.84),Y(.18+q*.14),W*.22),P(X(.84),Y(.18+q*.14),W*.3),'#8a929a',Math.max(1,S*.03))});
  D.add(X(.4),Y(.88),()=>{for(let q=0;q<2;q++)zPpl(c,X(.25+q*.3)+Math.sin(t*.3+q)*S*.1,Y(.86),S*.8,'#f28c28')});return}
 if(k8===5){/* control building and lab: a two storey block with a sign, a sample bench outside, a car park and a tanker at the intake */
  Rc(c,X(.05),Y(.55),W*.9,W*.4,'#8f969d');for(let q=1;q<5;q++)Rc(c,X(.05+q*.17),Y(.6),Math.max(.6,S*.01),W*.14,'#e8ebee');
  for(let q=0;q<3;q++)if(hh(sd+q,860)<.7)miniCar(c,X(.1+q*.17),Y(.6),W*.12,W*.07,CARC[(sd+q)%CARC.length],0);
  D.add(X(.35),Y(.3),()=>{const bx=X(.08),by=Y(.1),bw=W*.55,bd=W*.36,h=W*.3;box3(c,bx,by,bw,bd,0,h,'#e8ebee','#d3d8dd',1);owins(c,bx,by,bw,bd,0,h,1,'#9fc8ea');box3(c,bx,by,bw,bd,h,W*.025,'#2f8a8a','#256f6f',0);
   faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#2f8a8a';c.fillRect(bx,fy-h*.95,bw,h*.14);c.fillStyle='#ffffff';c.font='700 '+Math.max(5,W*.05)+'px Fredoka';c.textAlign='center';c.fillText('TREATMENT WORKS',bx+bw/2,fy-h*.85);c.fillStyle='#4a5560';c.fillRect(bx+bw*.44,fy-h*.42,bw*.12,h*.42)});
   seg(c,P(bx+bw*.85,by+bd*.3,h),P(bx+bw*.85,by+bd*.3,h+W*.2),'#9aa0a8',Math.max(1,S*.02));sdot(c,P(bx+bw*.85,by+bd*.3,h+W*.2),Math.max(1,S*.025),(t*2|0)%2?'#e5484d':'#ffd23f')});
  D.add(X(.82),Y(.3),()=>{cyl(c,X(.82),Y(.25),W*.08,W*.18,'#d9dde1',0,0);box3(c,X(.72),Y(.42),W*.18,W*.06,0,W*.07,'#ffffff','#e3e8ee',0);zPpl(c,X(.8),Y(.5),S*.8,'#ffffff')});
  const ph=(Math.sin(t*.15+sd)+1)/2;D.add(X(.15+ph*.6),Y(.9),()=>{box3(c,X(.1+ph*.6),Y(.86),W*.24,W*.08,S*.02,W*.07,'#9aa0a8','#7d868f',0);cyl(c,X(.18+ph*.6),Y(.9),W*.04,W*.16,'#e8ebee',0,S*.05);box3(c,X(.28+ph*.6),Y(.86),W*.07,W*.08,S*.02,W*.1,'#f5c518','#c9a00f',0)});return}
 if(k8===6){/* sludge drying beds: rows of brown beds at different stages, a front loader turning the cake, a covered store and gulls overhead */
  for(let q=0;q<4;q++){const dry=(q+((t*.02+sd)|0))%4;Rc(c,X(.06),Y(.06+q*.16),W*.6,W*.13,'#8a8f94');Rc(c,X(.08),Y(.075+q*.16),W*.56,W*.1,['#5a4632','#6e5a40','#8a7454','#a8916a'][dry]);if(dry===3)for(let r=0;r<6;r++)Rc(c,X(.1+r*.09),Y(.09+q*.16),W*.05,Math.max(.6,S*.01),'#7a6648')}
  const u=(Math.sin(t*.35+sd)+1)/2;D.add(X(.1+u*.5),Y(.2),()=>{box3(c,X(.08+u*.5),Y(.17),W*.1,W*.07,S*.04,W*.06,'#f5c518','#c9a00f',0);box3(c,X(.06+u*.5),Y(.16),W*.03,W*.09,0,W*.04,'#4a5560','#3a3f45',0)});
  D.add(X(.82),Y(.5),()=>{box3(c,X(.72),Y(.1),W*.22,W*.78,0,W*.18,'#b9c0c7','#9aa3ab',0);box3(c,X(.71),Y(.09),W*.24,W*.8,W*.18,W*.03,'#5d6670','#4a5560',0)});
  D.add(X(.5),Y(.9),()=>{for(let g=0;g<3;g++){const an=t*(.8+g*.15)+g*2,q=P(X(.35)+Math.cos(an)*W*.25,Y(.4)+Math.sin(an)*W*.2,W*(.5+.1*Math.sin(an*2)));scr(c,()=>{c.strokeStyle='#ffffff';c.lineWidth=Math.max(1,S*.012);const f=Math.sin(t*9+g)*S*.02;c.beginPath();c.moveTo(q[0]-S*.04,q[1]-f);c.quadraticCurveTo(q[0]-S*.015,q[1]-S*.015,q[0],q[1]);c.quadraticCurveTo(q[0]+S*.015,q[1]-S*.015,q[0]+S*.04,q[1]-f);c.stroke()})}});return}
 /* k8===7: clean outfall: a channel of treated water through UV huts, a cascade into a pond with ducks and reeds, and a sampling hut */
 Rc(c,X(.06),Y(.06),W*.88,W*.88,'#8fcf6a');Rc(c,X(.1),Y(.12),W*.14,W*.5,'#9aa0a8');Rc(c,X(.12),Y(.12),W*.1,W*.5,'#7ec4ee');
 for(let q=0;q<2;q++)D.add(X(.17),Y(.2+q*.2),()=>{box3(c,X(.08),Y(.16+q*.2),W*.18,W*.1,W*.02,W*.08,'#e8ebee','#c9ccd1',0);sdot(c,P(X(.17),Y(.21+q*.2),W*.11),Math.max(1,S*.02),(t*3+q|0)%2?'#7a5cd6':'#c38bff')});
 setM(c,GM);c.fillStyle='#4aa3dc';c.beginPath();c.ellipse(X(.58),Y(.62),W*.32,W*.24,0,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1;for(let q=0;q<3;q++){const r=((t*.4+q/3)%1);c.beginPath();c.ellipse(X(.3),Y(.62),W*.05+r*W*.15,W*.04+r*W*.1,0,-1,1);c.stroke()}CURM=null;
 Rc(c,X(.17),Y(.6),W*.14,W*.05,'#9aa0a8');
 for(let q=0;q<3;q++){const an=t*.25+q*2.1+sd,dx=X(.6)+Math.cos(an)*W*.16,dy=Y(.64)+Math.sin(an)*W*.1;D.add(dx,dy,()=>{sdot(c,P(dx,dy,S*.02),Math.max(1,S*.03),q?'#8a6a40':'#2f7a3f');sdot(c,P(dx+S*.025,dy,S*.04),Math.max(.8,S*.018),q?'#8a6a40':'#2f7a3f')})}
 for(let q=0;q<10;q++){const fx=.82+(q%2)*.06,fy=.4+((q/2)|0)*.1;D.add(X(fx),Y(fy),()=>seg(c,P(X(fx),Y(fy),0),P(X(fx)+S*.015*Math.sin(t+q),Y(fy),S*.16),'#4f8a3a',Math.max(1,S*.018)))}
 D.add(X(.75),Y(.18),()=>{box3(c,X(.66),Y(.1),W*.18,W*.14,0,W*.14,'#e8ebee','#d3d8dd',1);gable(c,X(.66),Y(.1),W*.18,W*.14,W*.14,W*.05,'#2f8a8a','#256f6f','#e8ebee')});return}
function wTruck(c,x,y,W,S,col,tip){box3(c,x,y,W*.2,W*.09,S*.02,W*.09,col,shade(col,-.2),0);box3(c,x+W*.2,y,W*.07,W*.09,S*.02,W*.08,'#e8ebee','#c9ccd1',0);if(tip)box3(c,x,y,W*.2,W*.09,S*.02+W*.09,W*.04,shade(col,.1),shade(col,-.1),0)}
function drawWasteModule(c,k8,x,y,W,S,t,sd,D,X,Y){
 if(k8===4){/* transfer station: a big open-fronted hall where bin lorries tip, a compactor and long trailers that carry the waste away */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#8f969d');for(let q=1;q<5;q++)Rc(c,X(.05+q*.18),Y(.62),Math.max(.6,S*.01),W*.3,'#e8ebee');
  D.add(X(.4),Y(.3),()=>{const bx=X(.08),by=Y(.08),bw=W*.62,bd=W*.42,h=W*.26;box3(c,bx,by,bw,bd,0,h,'#5d8a6a','#4a7055',1);gable(c,bx,by,bw,bd,h,W*.08,'#9aa3ab','#7d868f','#5d8a6a');faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#2b2f36';for(let q=0;q<3;q++)c.fillRect(bx+bw*(.08+q*.31),fy-h*.75,bw*.24,h*.75);c.fillStyle='#f5c518';for(let q=0;q<3;q++)for(let r=0;r<4;r++)c.fillRect(bx+bw*(.08+q*.31)+r*bw*.06,fy-h*.8,bw*.03,h*.05);c.fillStyle='#ffffff';c.font='700 '+Math.max(5,W*.045)+'px Fredoka';c.textAlign='center';c.fillText('TRANSFER STATION',bx+bw/2,fy-h*.86)})});
  const u=(t*.05+sd*.1)%1,tip=u>.4&&u<.6;D.add(X(.3),Y(.6),()=>wTruck(c,X(.12+(u<.4?u:u>.6?u-.2:.4)*.8),Y(.55),W,S,'#3fb85c',tip));
  for(let q=0;q<2;q++)D.add(X(.85),Y(.2+q*.35),()=>{box3(c,X(.76),Y(.08+q*.35),W*.12,W*.32,S*.02,W*.1,'#8a929a','#6f7780',0);box3(c,X(.76),Y(.08+q*.35),W*.12,W*.32,W*.1+S*.02,W*.01,'#4a5560','#3a3f45',0)});
  D.add(X(.7),Y(.85),()=>{box3(c,X(.6),Y(.75),W*.16,W*.12,0,W*.12,'#f5c518','#c9a00f',0);seg(c,P(X(.68),Y(.81),W*.12),P(X(.68),Y(.81),W*.2),'#4a5560',Math.max(1,S*.02))});return}
 if(k8===5){/* landfill cell: a stepped mound being capped with soil and grass, a compactor driving over it, gas wells and a burning gas flare */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#8a7a5a');
  D.add(X(.45),Y(.45),()=>{for(let q=0;q<3;q++){const m=.08+q*.1;box3(c,X(m),Y(m),W*(.78-q*.2),W*(.72-q*.2),W*q*.06,W*.06,q===2?'#7a6a4a':q===1?'#8fbf5a':'#7cb34a',q===2?'#6a5a3a':'#6a9a3a',0)}
   for(let q=0;q<9;q++){const gx=X(.18+hh(sd+q,911)*.5),gy=Y(.16+hh(sd+q,912)*.5);sdot(c,P(gx,gy,W*.19),Math.max(1,S*.025),hh(sd+q,913)<.5?'#c9b48a':'#a89068')}
   const u=(Math.sin(t*.4+sd)+1)/2;box3(c,X(.3+u*.18),Y(.3),W*.1,W*.08,W*.18,W*.06,'#f5c518','#c9a00f',0);box3(c,X(.28+u*.18),Y(.29),W*.03,W*.1,W*.18,W*.05,'#9aa0a8','#7d868f',0)});
  for(let q=0;q<4;q++)D.add(X(.15+q*.2),Y(.88),()=>{seg(c,P(X(.15+q*.2),Y(.88),0),P(X(.15+q*.2),Y(.88),W*.08),'#c9ccd1',Math.max(1,S*.025));sdot(c,P(X(.15+q*.2),Y(.88),W*.09),Math.max(1,S*.02),'#e5484d')});
  D.add(X(.88),Y(.2),()=>{cyl(c,X(.88),Y(.2),W*.03,W*.4,'#9aa0a8',0,0);const f=(Math.sin(t*9)+1)/2;sdot(c,P(X(.88),Y(.2),W*(.43+f*.02)),Math.max(1.5,W*(.035+f*.01)),'#ff9a2e');sdot(c,P(X(.88),Y(.2),W*.42),Math.max(1,W*.02),'#ffe08a')});return}
 if(k8===6){/* materials recovery: a shed with a conveyor climbing to the sorting line, bales of paper, cans and plastic stacked outside, and a forklift */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#a8adb3');
  D.add(X(.3),Y(.3),()=>{box3(c,X(.08),Y(.08),W*.45,W*.4,0,W*.24,'#3d8bfd','#2f6fd0',1);box3(c,X(.08),Y(.08),W*.45,W*.4,W*.24,W*.03,'#e8ebee','#c9ccd1',0);faceDo(c,X(.08),Y(.08),W*.45,W*.4,()=>{c.fillStyle='#ffffff';c.font='700 '+Math.max(5,W*.05)+'px Fredoka';c.textAlign='center';c.fillText('RECYCLING',X(.3),Y(.48)-W*.17)})});
  D.add(X(.65),Y(.3),()=>{const a=P(X(.85),Y(.3),W*.03),b=P(X(.53),Y(.3),W*.2);seg(c,a,b,'#4a5560',Math.max(2,S*.05));for(let q=0;q<5;q++){const f=((t*.3+q/5)%1);sdot(c,[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f-S*.02],Math.max(.8,S*.018),['#3d8bfd','#f5c518','#e5484d','#3fb85c','#ffffff'][q])}seg(c,P(X(.7),Y(.3),0),P(X(.7),Y(.3),W*.12),'#7d868f',Math.max(.8,S*.015))});
  const bc=['#c9b48a','#9aa0a8','#3d8bfd','#3fb85c','#e5484d'];for(let q=0;q<5;q++)for(let r=0;r<2;r++)D.add(X(.12+q*.15),Y(.65+r*.14),()=>{for(let z=0;z<1+((q+r+sd)%2);z++)box3(c,X(.1+q*.15),Y(.62+r*.14),W*.1,W*.1,W*.08*z,W*.08,bc[q],shade(bc[q],-.2),0)});
  const u=(Math.sin(t*.5+sd)+1)/2;D.add(X(.2+u*.6),Y(.92),()=>{box3(c,X(.18+u*.6),Y(.9),W*.08,W*.06,0,W*.05,'#f5c518','#c9a00f',0);seg(c,P(X(.26+u*.6),Y(.9),0),P(X(.26+u*.6),Y(.9),W*.1),'#4a5560',Math.max(.8,S*.015))});return}
 if(k8===8){/* energy from waste: a tall boiler hall with a waste bunker, a chimney with a steam plume, a turbine hall, an ash trailer and a lorry tipping into the bunker */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#9aa0a8');
  D.add(X(.35),Y(.35),()=>{const bx=X(.1),by=Y(.1),bw=W*.5,bd=W*.4,h=W*.4;box3(c,bx,by,bw,bd,0,h,'#d9dde1','#b9bfc6',1);box3(c,bx,by,bw*.45,bd,h,W*.02,'#3d8bfd','#2f6fd0',0);box3(c,bx+bw*.45,by,bw*.55,bd,h,W*.12,'#c9ccd1','#a8adb3',0);
   faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#3d8bfd';c.fillRect(bx,fy-h*.62,bw,h*.06);c.fillStyle='#4a5560';for(let q=0;q<3;q++)c.fillRect(bx+bw*(.06+q*.14),fy-h*.38,bw*.1,h*.38);c.fillStyle='#ffffff';c.font='700 '+Math.max(5,W*.045)+'px Fredoka';c.textAlign='center';c.fillText('WASTE TO ENERGY',bx+bw*.62,fy-h*.75)})});
  D.add(X(.72),Y(.2),()=>{cyl(c,X(.72),Y(.2),W*.045,W*.8,'#e8ebee',0,0);for(const z of [.55,.7])cyl(c,X(.72),Y(.2),W*.047,W*.02,'#e5484d',0,W*z);for(let q=0;q<3;q++){const ph=(t*.35+q/3)%1;c.globalAlpha=.4*(1-ph);sdot(c,P(X(.72)+ph*W*.15,Y(.2),W*(.84+ph*.35)),Math.max(1.5,W*(.04+ph*.06)),'#ffffff');c.globalAlpha=1}});
  D.add(X(.82),Y(.55),()=>{box3(c,X(.68),Y(.42),W*.26,W*.24,0,W*.16,'#c9ccd1','#a8adb3',1);box3(c,X(.68),Y(.42),W*.26,W*.24,W*.16,W*.02,'#4a5560','#3a3f45',0)});
  const u=(t*.05+sd*.1)%1;D.add(X(.3),Y(.68),()=>wTruck(c,X(.1+Math.min(u,.5)*.5),Y(.6),W,S,'#3fb85c',u>.45&&u<.6));
  D.add(X(.75),Y(.85),()=>{box3(c,X(.6),Y(.8),W*.28,W*.1,S*.02,W*.07,'#6f7780','#5a6068',0);box3(c,X(.6),Y(.8),W*.28,W*.1,W*.07+S*.02,W*.02,'#3a3f45','#2b2f36',0)});return}
 if(k8===9){/* food waste digester: two green digester tanks with gas domes, a gas holder, an engine container that makes power, a flare and a reception shed */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#b7b2a6');
  for(let q=0;q<2;q++)D.add(X(.28+q*.32),Y(.32),()=>{cyl(c,X(.28+q*.32),Y(.32),W*.14,W*.2,'#4f8a5a',0,0);cyl(c,X(.28+q*.32),Y(.32),W*.14,W*.05,'#e8ebee',1,W*.2);seg(c,P(X(.28+q*.32)+W*.14,Y(.32),0),P(X(.28+q*.32)+W*.14,Y(.32),W*.2),'#c9ccd1',Math.max(.6,S*.01))});
  D.add(X(.82),Y(.3),()=>{cyl(c,X(.82),Y(.3),W*.1,W*.06,'#9aa0a8',0,0);cyl(c,X(.82),Y(.3),W*.1,W*.08,'#3a6a4a',1,W*.06)});
  D.add(X(.3),Y(.75),()=>{box3(c,X(.08),Y(.62),W*.42,W*.28,0,W*.18,'#e8ebee','#c9ccd1',1);gable(c,X(.08),Y(.62),W*.42,W*.28,W*.18,W*.06,'#3fb85c','#2f8a3f','#e8ebee');faceDo(c,X(.08),Y(.62),W*.42,W*.28,()=>{c.fillStyle='#4a5560';c.fillRect(X(.2),Y(.9)-W*.13,W*.16,W*.13)})});
  D.add(X(.68),Y(.75),()=>{box3(c,X(.58),Y(.68),W*.22,W*.1,0,W*.1,'#3fb85c','#2f8a3f',0);seg(c,P(X(.62),Y(.72),W*.1),P(X(.62),Y(.72),W*.2),'#9aa0a8',Math.max(1,S*.02));const ph=(t*.5)%1;c.globalAlpha=.3*(1-ph);sdot(c,P(X(.62),Y(.72),W*(.22+ph*.15)),Math.max(1,W*.03*(1+ph)),'#c9ccd1');c.globalAlpha=1});
  D.add(X(.9),Y(.85),()=>{seg(c,P(X(.9),Y(.85),0),P(X(.9),Y(.85),W*.3),'#9aa0a8',Math.max(1,S*.025));const f=(Math.sin(t*8)+1)/2;sdot(c,P(X(.9),Y(.85),W*(.33+f*.02)),Math.max(1.2,W*(.025+f*.01)),'#ff9a2e')});return}
 if(k8===10){/* household drop-off centre: a raised drive-through deck with steps, a row of open skips below it, labelled bays, cars dropping off and a canopy */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#8f969d');Rc(c,X(.05),Y(.05),W*.9,W*.2,'#6f7780');
  D.add(X(.5),Y(.12),()=>{box3(c,X(.08),Y(.06),W*.84,W*.16,0,W*.1,'#9aa0a8','#7d868f',0);for(let q=0;q<10;q++)seg(c,P(X(.09+q*.09),Y(.22),W*.1),P(X(.09+q*.09),Y(.22),W*.16),'#f5c518',Math.max(.6,S*.01));seg(c,P(X(.08),Y(.22),W*.16),P(X(.92),Y(.22),W*.16),'#f5c518',Math.max(.8,S*.012))});
  const sk=['#3fb85c','#3d8bfd','#4a5560','#f5c518','#e5484d'];for(let q=0;q<5;q++)D.add(X(.15+q*.17),Y(.32),()=>{box3(c,X(.08+q*.17),Y(.24),W*.15,W*.14,0,W*.08,sk[q],shade(sk[q],-.2),0);for(let r=0;r<3;r++)sdot(c,P(X(.11+q*.17+r*.04),Y(.3),W*.085),Math.max(.8,S*.018),['#c9b48a','#9aa0a8','#ffffff'][(q+r)%3])});
  for(let q=0;q<3;q++){const ph=(t*.08+q/3+sd*.1)%1;D.add(X(.1+ph*.8),Y(.16),()=>miniCar(c,X(.06+ph*.8),Y(.1),W*.12,W*.07,CARC[(sd+q)%CARC.length],0))}
  D.add(X(.7),Y(.7),()=>{for(const [a,b] of [[.5,.55],[.9,.55],[.5,.85],[.9,.85]])seg(c,P(X(a),Y(b),0),P(X(a),Y(b),W*.16),'#9aa0a8',Math.max(.8,S*.015));box3(c,X(.5),Y(.55),W*.4,W*.3,W*.16,W*.02,'#3fb85c','#2f8a3f',0);for(let q=0;q<4;q++)box3(c,X(.54+q*.09),Y(.66),W*.06,W*.08,0,W*.08,['#e5484d','#f28c28','#3d8bfd','#4a5560'][q],shade(['#e5484d','#f28c28','#3d8bfd','#4a5560'][q],-.2),0)});
  D.add(X(.2),Y(.75),()=>{box3(c,X(.1),Y(.62),W*.22,W*.2,0,W*.12,'#e8ebee','#c9ccd1',1);zPpl(c,X(.36),Y(.82),S*.8,'#f28c28')});return}
 if(k8===11){/* glass and metal yard: heaps of crushed glass by colour, a scrap metal pile with a grab crane swinging over it, a baler and stacked can bales */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#a8a396');for(let q=0;q<3;q++)Rc(c,X(.08+q*.15),Y(.06),Math.max(.8,S*.02),W*.3,'#7d868f');
  const gc=['#5fae6a','#8a5a2a','#d8eef0'];for(let q=0;q<3;q++)D.add(X(.15+q*.15),Y(.2),()=>{cbCone(c,X(.15+q*.15),Y(.2),W*.07,W*.08,gc[q]);for(let r=0;r<4;r++)sdot(c,P(X(.13+q*.15+r*.015),Y(.2),W*(.02+r*.012)),Math.max(.6,S*.01),'rgba(255,255,255,.7)')});
  D.add(X(.7),Y(.35),()=>{cbCone(c,X(.7),Y(.35),W*.2,W*.16,'#7d6a5a');for(let r=0;r<10;r++)sdot(c,P(X(.6+hh(sd+r,921)*.2),Y(.28+hh(sd+r,922)*.14),W*(.03+hh(sd+r,923)*.08)),Math.max(.8,S*.02),['#9aa0a8','#b5523a','#5d6670','#c9a96a'][r%4])});
  D.add(X(.45),Y(.6),()=>{const an=Math.sin(t*.4+sd)*1.2,bx=X(.45),by=Y(.6);box3(c,bx-W*.06,by-W*.05,W*.12,W*.1,0,W*.08,'#f5c518','#c9a00f',0);const tip=[bx+Math.cos(an)*W*.3,by-Math.sin(an)*W*.25,W*.35];seg(c,P(bx,by,W*.1),P(...tip),'#e5a81a',Math.max(1.5,S*.04));seg(c,P(...tip),P(tip[0],tip[1],W*.2),'#4a5560',Math.max(.8,S*.015));sdot(c,P(tip[0],tip[1],W*.19),Math.max(1.2,S*.03),'#5d6670')});
  D.add(X(.2),Y(.75),()=>{box3(c,X(.08),Y(.62),W*.24,W*.14,0,W*.12,'#3d8bfd','#2f6fd0',0);seg(c,P(X(.2),Y(.69),W*.12),P(X(.2),Y(.69),W*.2),'#9aa0a8',Math.max(1,S*.02))});
  for(let q=0;q<4;q++)for(let r=0;r<2;r++)D.add(X(.6+q*.09),Y(.75+r*.1),()=>{for(let z=0;z<1+((q+r)%2);z++)box3(c,X(.56+q*.09),Y(.7+r*.1),W*.08,W*.08,W*.07*z,W*.07,'#b9bfc6','#9aa3ab',0)});return}
 /* k8===7: bin depot: rows of new wheelie bins and skips, a lorry wash, a workshop and the bin lorries parked up ready for their rounds */
 Rc(c,X(.05),Y(.05),W*.9,W*.9,'#8f969d');for(let q=0;q<3;q++)D.add(X(.2),Y(.2+q*.2),()=>wTruck(c,X(.08),Y(.15+q*.2),W,S,['#3fb85c','#3d8bfd','#3fb85c'][q],0));
 for(let r=0;r<3;r++)for(let q=0;q<5;q++){const bx=X(.5+q*.08),by=Y(.12+r*.1),col=['#3fb85c','#3d8bfd','#4a5560','#f5c518'][(q+r)%4];D.add(bx,by,()=>box3(c,bx,by,W*.05,W*.05,0,W*.07,col,shade(col,-.2),0))}
 D.add(X(.7),Y(.65),()=>{box3(c,X(.5),Y(.48),W*.4,W*.3,0,W*.18,'#d9dde1','#b9bfc6',1);box3(c,X(.5),Y(.48),W*.4,W*.3,W*.18,W*.02,'#3fb85c','#2f8a3f',0);faceDo(c,X(.5),Y(.48),W*.4,W*.3,()=>{c.fillStyle='#4a5560';c.fillRect(X(.56),Y(.78)-W*.13,W*.12,W*.13);c.fillRect(X(.72),Y(.78)-W*.13,W*.12,W*.13)})});
 for(let q=0;q<2;q++)D.add(X(.2+q*.2),Y(.88),()=>box3(c,X(.1+q*.2),Y(.84),W*.16,W*.08,0,W*.06,'#f28c28','#c96f1a',0));return}
function drawTreatmentPlantBuilding(c,x,y,W,S,t){
lot(c,x,y,W,'#c4c7c0');const D=createDrawQueue(),X=f=>x+W*f,Y=f=>y+W*f,lwp=Math.max(1,S*.03);
  if(showCloseDetail())servicePad(c,x,y,W,10);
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
  D.run();
}
function drawLandfillBuilding(c,x,y,W,S,t){
lot(c,x,y,W,'#a8916b');if(showCloseDetail())wasteYard(c,x,y,W,false);const D=createDrawQueue();if(S>=14){Rc(c,x+W*.06,y+W*.06,W*.16,W*.12,'#5a7a6a');Rc(c,x+W*.07,y+W*.07,W*.14,W*.1,'#4a6a5a');for(let k=0;k<4;k++){const gx=x+W*(.45+k*.12),gy=y+W*(.2+(k%2)*.1);D.add(gx,gy,()=>{seg(c,P(gx,gy,0),P(gx,gy,W*.12),'#c9ccd1',Math.max(1,S*.02));sdot(c,P(gx,gy,W*.13),Math.max(1,S*.018),'#e5484d')})}D.add(x+W*.98,y+W*.5,()=>{for(let k=0;k<=8;k++)seg(c,P(x+W*.97,y+W*k/8,0),P(x+W*.97,y+W*k/8,W*.12),'#8a929a',Math.max(.6,S*.008));seg(c,P(x+W*.97,y,W*.12),P(x+W*.97,y+W,W*.12),'#9aa0a8',Math.max(.6,S*.008));seg(c,P(x+W*.97,y,W*.06),P(x+W*.97,y+W,W*.06),'rgba(154,160,168,.6)',Math.max(.6,S*.008))});D.add(x+W*.12,y+W*.92,()=>{box3(c,x+W*.04,y+W*.86,W*.14,W*.1,0,W*.1,'#e8ebee','#c9ccd1',0);Rc(c,x+W*.2,y+W*.88,W*.2,W*.08,'#6f7780')})}
  for(const [fx,fy,r,hh3] of [[.3,.35,.24,.22],[.68,.6,.26,.26],[.28,.78,.14,.12]])D.add(x+W*fx,y+W*fy,()=>{cbCone(c,x+W*fx,y+W*fy,W*r,W*hh3,'#8a7350');for(let k=0;k<6;k++){const a=k*1.1+fx*9,rr=r*.5*hh(k+fx*30,3);Ci(c,x+W*(fx+Math.cos(a)*rr),y+W*(fy+Math.sin(a)*rr*.5),W*.015,['#3d8bfd','#e5484d','#f5c518','#ffffff','#3fb85c'][k%5])}});
  const p=Math.sin(t*.4),bx=x+W*(.55+p*.15),by=y+W*.88;D.add(bx,by,()=>{box3(c,bx-W*.06,by-W*.04,W*.12,W*.08,W*.02,W*.06,'#f5c518','#d9a800',0);box3(c,bx+(p>0?W*.06:-W*.09),by-W*.05,W*.03,W*.1,0,W*.05,'#5d6670','#4a5560',0)});
  for(let k=0;k<3;k++){const a=t*.8+k*2.1,q=P(x+W*(.5+Math.cos(a)*.3),y+W*(.5+Math.sin(a)*.25),W*(.6+k*.08));D.add(x+W,y,()=>scr(c,()=>{c.strokeStyle='#ffffff';c.lineWidth=1.2;c.beginPath();const f=Math.sin(t*8+k)*2;c.moveTo(q[0]-4,q[1]-f);c.lineTo(q[0],q[1]);c.lineTo(q[0]+4,q[1]-f);c.stroke()}))}
  D.run();
}
function drawRecyclingCenterBuilding(c,x,y,W,S,t){
lot(c,x,y,W,'#cdd5c0');if(showCloseDetail())wasteYard(c,x,y,W,true);const D=createDrawQueue(),bx=x+W*.08,by=y+W*.1,bw=W*.56,bd=W*.44,h=W*.32;
  D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h,'#3fa860','#e8efe6',1);saw(c,bx,by,bw,bd,h,3,'#2f8a3f','#bfe3f5','#e8efe6');faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#3fa860';c.font='700 '+Math.max(7,W*.12)+'px Fredoka';c.textAlign='center';c.fillText('♻',bx+bw*.3,fy-h*.35);c.fillStyle='#5a6a7a';c.fillRect(bx+bw*.55,fy-h*.6,bw*.3,h*.6)})});
  const bc=['#3fb85c','#3d8bfd','#f5c518','#e5484d'];for(let k=0;k<4;k++){const px=x+W*(.72+(k%2)*.12),py=y+W*(.14+(k>>1)*.16);D.add(px,py,()=>{
   box3(c,px,py,W*.09,W*.1,0,W*.09,shade(bc[k],.2),bc[k],0);
   if(showCloseDetail()){
    box3(c,px+W*.009,py+W*.009,W*.072,W*.082,W*.09,W*.004,'#343c42','#293033',0);
    for(let i=0;i<4;i++)sdot(c,P(px+W*(.024+i%2*.036),py+W*(.03+(i>>1)*.04),W*.096),W*.015,['#e6d4ac','#81b09f','#cdd7df','#a6ada9'][(k+i)%4])
   }
  })}
  for(let k=0;k<5;k++){const px=x+W*(.1+k*.11),py=y+W*.7,z=(k%2)*W*.06;D.add(px+W*.04,py+W*.04,()=>box3(c,px,py,W*.09,W*.09,z,W*.06,['#c9b38a','#9fb4c8','#a3b18a'][k%3],shade(['#c9b38a','#9fb4c8','#a3b18a'][k%3],-.15),0))}
  if(Math.sin(t*.3)>-.4)D.add(x+W*.8,y+W*.85,()=>miniCar(c,x+W*.7,y+W*.82,W*.24,W*.1,'#3fa860',0));if(S>=14){D.add(x+W*.68,y+W*.4,()=>{const a=P(x+W*.9,y+W*.45,W*.02),b=P(x+W*.64,y+W*.35,W*.22);seg(c,a,b,'#4a5560',Math.max(1.5,S*.035));for(let k=0;k<4;k++){const f=(t*.3+k/4)%1;sdot(c,[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f-S*.015],Math.max(.8,S*.015),['#3d8bfd','#f5c518','#e5484d','#ffffff'][k])}});D.add(x+W*.9,y+W*.6,()=>{box3(c,x+W*.84,y+W*.52,W*.12,W*.12,0,W*.1,'#3d8bfd','#2f6fd0',0);sdot(c,P(x+W*.9,y+W*.58,W*.11),Math.max(1,S*.02),(t*2|0)%2?'#3fb85c':'#9be59b')})}D.run();
}
