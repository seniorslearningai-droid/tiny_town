const IROOF=['#8f7f66','#7d8a96','#a0704f','#4f7a8a','#7a4f4f','#5f7a4f','#6b6b8a','#2f5d7a','#b85c4a','#3f6f5f','#c9a23a','#5a6f8f','#8a3f3f','#4a7a6a','#9a8a4a','#6a5a7a','#c0703a','#3a4a5a'],
 IROOF2=['#d8d2c4','#e6e8ea','#c9ccd1','#e0cfa8','#cfe0d8','#e8d0c8','#d0d8e8','#ddd8b8','#bfc6cc','#f0ece2'],
 IWALL=['#d9cbb0','#c9b08a','#b85c4a','#8f4a3a','#4f7a8a','#2f5d7a','#6b7f4f','#8a8f4f','#c9a23a','#7a3f4a','#e8dcc4','#9cb3a3','#5f6f8f','#d08c60','#7fb3a8','#a0a7ae','#c4b6d4','#e0a458','#5a8f7b','#b0b8a0','#cf6f5a','#3f5f6f','#e8e1d0','#8a6e5a'],
 IACC=['#e5484d','#3d8bfd','#f5c518','#3fb85c','#7a5cd6','#f28c28','#1fa3a3','#d94f8a','#ffffff','#333a44'];
const INDW=['lab','garage','bottle','furn','cold','data','nursery','mini','cement','smelt','tyre','pulp','glass','sphere','magnet','subst'];
/* sixteen more kinds of factory: eight light, eight heavy, each in its own colours */
function drawIndustrialFacilities(c,m,bx,by,bw,bd,S,t,sd,l){const pc=(k,A)=>A[(hh(sd,k)*A.length)|0],wl=pc(41,IWALL),rf=pc(42,IROOF2),ac=pc(43,IACC),lw=Math.max(.8,S*.015),D=createDrawQueue(),X=f=>bx+bw*f,Y=f=>by+bd*f;
 if(m==='lab'){const h=S*(.28+l*.06);D.add(X(.38),Y(.45),()=>{box3(c,X(.04),Y(.12),bw*.68,bd*.62,0,h,rf,wl,1);owins(c,X(.04),Y(.12),bw*.68,bd*.62,0,h,1,'#9fd3f0');cyl(c,X(.25),Y(.4),Math.min(bw,bd)*.12,S*.06,'#eef1f4',1,h);box3(c,X(.46),Y(.2),bw*.14,bd*.14,h,S*.06,'#cfd4d8','#9aa3ab',0)});
  D.add(X(.84),Y(.5),()=>{box3(c,X(.74),Y(.3),bw*.22,bd*.4,0,h*.7,'rgba(200,235,250,.7)','rgba(150,205,235,.7)',0)});D.add(X(.5),Y(.88),()=>{miniCar(c,X(.1),Y(.82),S*.1,S*.06,ac,0);miniCar(c,X(.35),Y(.82),S*.1,S*.06,pc(44,CARC),0)})}
 else if(m==='garage'){const h=S*(.2+l*.03);D.add(X(.45),Y(.35),()=>{box3(c,X(.04),Y(.06),bw*.9,bd*.5,0,h,rf,wl,1);doors(c,X(.04),Y(.06),bw*.9,bd*.5,h,3,'#5d6670');box3(c,X(.3),Y(.06),bw*.4,S*.01,h,S*.07,ac,ac,0)});
  const up=(Math.sin(t*.5+sd)*.5+.5)*S*.08;D.add(X(.25),Y(.75),()=>{for(const a of [.12,.36])seg(c,P(X(a),Y(.72),0),P(X(a),Y(.72),S*.12),'#e8c35a',lw);box3(c,X(.12),Y(.66),bw*.24,S*.07,up,S*.05,pc(45,CARC),shade(pc(45,CARC),.2),0)});
  D.add(X(.72),Y(.8),()=>{box3(c,X(.58),Y(.72),S*.16,S*.08,0,S*.05,pc(46,CARC),shade(pc(46,CARC),.2),0);for(let k=0;k<3;k++)cyl(c,X(.9),Y(.65+k*.0),S*.04,S*.02,'#222',0,k*S*.02)})}
 else if(m==='bottle'){const h=S*(.24+l*.05);D.add(X(.35),Y(.3),()=>{box3(c,X(.04),Y(.06),bw*.62,bd*.48,0,h,rf,wl,1);owins(c,X(.04),Y(.06),bw*.62,bd*.48,0,h,1,'#bfe0f5')});
  D.add(X(.82),Y(.3),()=>{for(let k=0;k<2;k++)cyl(c,X(.78+k*.12),Y(.25),Math.min(bw,bd)*.07,S*(.35+l*.05),'#e6e8ea',1)});
  D.add(X(.5),Y(.74),()=>{box3(c,X(.06),Y(.7),bw*.88,S*.05,0,S*.05,'#9aa3ab','#7d868f',0);const n=9;for(let k=0;k<n;k++){const u=((t*.15+k/n)%1);zDot(c,X(.08+u*.84),Y(.72),S*.07,S*.012,ac==='#ffffff'?'#3fa860':ac)}});
  D.add(X(.5),Y(.92),()=>truck(c,X(.3),Y(.84),S,pc(47,CONT),0))}
 else if(m==='furn'){const h=S*(.22+l*.04);D.add(X(.4),Y(.32),()=>saw(c,X(.04),Y(.06),bw*.7,bd*.5,h,Math.max(2,Math.round(bw/S*3)),pc(48,IROOF),0,wl));
  for(let k=0;k<3;k++){const px=X(.08+k*.22),py=Y(.66);D.add(px,py,()=>{for(let z=0;z<3+(k%2);z++)box3(c,px,py,bw*.18,bd*.2,z*S*.035,S*.03,z%2?'#d9b07a':'#c4935a','#a0703f',0)})}
  const f=Math.sin(t*.7+sd)*.5+.5;D.add(X(.8),Y(.75),()=>box3(c,X(.72+f*.1),Y(.7),S*.08,S*.06,0,S*.06,'#f5c518','#d9a800',0))}
 else if(m==='cold'){const h=S*(.32+l*.06);D.add(X(.45),Y(.35),()=>{box3(c,X(.04),Y(.06),bw*.9,bd*.55,0,h,'#f2f4f6','#dfe4e8',1);box3(c,X(.04),Y(.06)+bd*.55-S*.01,bw*.9,S*.01,h*.85,h*.1,ac,ac,0);
   for(let k=0;k<3;k++){cyl(c,X(.2+k*.28),Y(.33),S*.05,S*.03,'#5d6670',0,h);zDot(c,X(.2+k*.28),Y(.33),h+S*.032,S*.03,'#333a44')}});
  for(let k=0;k<2;k++)D.add(X(.25+k*.4),Y(.85),()=>truck(c,X(.12+k*.42),Y(.76),S,'#f2f2f2',0))}
 else if(m==='data'){const h=S*(.2+l*.03);D.add(X(.42),Y(.4),()=>{box3(c,X(.04),Y(.08),bw*.76,bd*.66,0,h,'#c9ccd1','#5d6670',1);for(let r=0;r<2;r++)for(let k=0;k<4;k++){const px=X(.1+k*.17),py=Y(.2+r*.25);box3(c,px,py,bw*.12,bd*.14,h,S*.05,'#e6e8ea','#aab3bd',0);zDot(c,px+bw*.06,py+bd*.07,h+S*.052,S*.022,'#333a44')}
   const q=P(X(.78),Y(.1),h+S*.02);scr(c,()=>{c.fillStyle=(t*3|0)%2?'#3fb85c':'#1f5f3a';c.fillRect(q[0]-1.5,q[1]-1.5,3,3)})});
  D.add(X(.88),Y(.6),()=>{for(let k=0;k<2;k++)box3(c,X(.84),Y(.3+k*.25),bw*.12,bd*.18,0,S*.1,'#e8c35a','#c9a227',0)});
  D.add(X(.5),Y(.92),()=>{for(let k=0;k<=10;k++)seg(c,P(X(.04+k*.09),Y(.94),0),P(X(.04+k*.09),Y(.94),S*.07),'#9aa3ab',lw*.8);seg(c,P(X(.04),Y(.94),S*.07),P(X(.94),Y(.94),S*.07),'#9aa3ab',lw*.8)})}
 else if(m==='nursery'){for(let k=0;k<2;k++)D.add(X(.25+k*.45),Y(.3),()=>{const gx=X(.06+k*.46),gy=Y(.08);box3(c,gx,gy,bw*.4,bd*.4,0,S*.12,'rgba(210,240,250,.65)','rgba(160,210,235,.65)',0);gable(c,gx,gy,bw*.4,bd*.4,S*.12,S*.08,'rgba(225,245,252,.8)','rgba(190,228,245,.8)','#bfe3f5');for(let m2=0;m2<4;m2++)zDot(c,gx+bw*(.06+m2*.09),gy+bd*.2,S*.05,S*.025,'#3fa860')});
  for(let r=0;r<3;r++)for(let k=0;k<8;k++)Ci(c,X(.08+k*.11),Y(.6+r*.12),S*.025,['#3fa860','#e5484d','#f5c518','#ff8fa3','#c38bff'][(k+r+sd)%5])}
 else if(m==='mini'){const n=2;for(let r=0;r<n;r++){const py=Y(.08+r*.45);D.add(X(.5),py+bd*.15,()=>{box3(c,X(.04),py,bw*.92,bd*.3,0,S*.13,rf,wl,1);faceDo(c,X(.04),py,bw*.92,bd*.3,()=>{const k2=Math.max(3,Math.round(bw/S*6));for(let k=0;k<k2;k++){c.fillStyle=ac==='#ffffff'?'#e5484d':ac;c.fillRect(X(.04)+bw*.92*(k+.15)/k2,py+bd*.3-S*.1,bw*.92/k2*.7,S*.09)}})})}}
 else if(m==='cement'){const h=S*(1+l*.2);D.add(X(.3),Y(.3),()=>{box3(c,X(.18),Y(.18),bw*.24,bd*.24,0,h,'#c9ccd1','#9aa3ab',1);for(let z=1;z<5;z++)box3(c,X(.16),Y(.16),bw*.28,bd*.28,h*z/5,S*.02,'#8a939c','#6f777f',0);
   const q=P(X(.3),Y(.3),h);scr(c,()=>smoke(c,q[0],q[1],S,t+sd,'#d8d2c4',1.2))});
  D.add(X(.65),Y(.6),()=>{seg(c,P(X(.36),Y(.42),S*.15),P(X(.92),Y(.82),S*.08),'#b8b1a7',Math.max(3,S*.09));for(const f of [.25,.55,.85]){const px=X(.36+.56*f),py=Y(.42+.4*f);seg(c,P(px,py,0),P(px,py,S*.1),'#6f777f',lw*2)}});
  D.add(X(.78),Y(.2),()=>{for(let k=0;k<2;k++)cyl(c,X(.7+k*.16),Y(.18),Math.min(bw,bd)*.08,S*(.5+l*.08),'#e0dcd2',1)})}
 else if(m==='smelt'){const h=S*(.22+l*.04);for(let r=0;r<2;r++){const py=Y(.08+r*.34);D.add(X(.4),py+bd*.12,()=>{box3(c,X(.04),py,bw*.7,bd*.25,0,h,rf,wl,1);for(let k=0;k<5;k++)box3(c,X(.08+k*.13),py+bd*.08,bw*.06,bd*.1,h,S*.04,'#8a939c','#6f777f',0)})}
  D.add(X(.86),Y(.3),()=>{cyl(c,X(.86),Y(.3),S*.06,S*(1.1+l*.15),'#b8b1a7');const q=P(X(.86),Y(.3),S*(1.1+l*.15));scr(c,()=>smoke(c,q[0],q[1],S,t+sd,'#8a8a8a',1.4))});
  D.add(X(.4),Y(.84),()=>{cyl(c,X(.25),Y(.84),Math.min(bw,bd)*.1,S*.4,'#c9ccd1',1);for(let k=0;k<3;k++)box3(c,X(.5+k*.12),Y(.8),S*.08,S*.08,0,S*.04,'#d9dde1','#aab3bd',0)})}
 else if(m==='tyre'){const h=S*(.26+l*.05);D.add(X(.38),Y(.32),()=>{saw(c,X(.04),Y(.06),bw*.66,bd*.52,h,Math.max(2,Math.round(bw/S*3)),pc(49,IROOF),0,wl);box3(c,X(.1),Y(.06),bw*.3,S*.01,h,S*.08,'#222','#222',0)});
  for(let k=0;k<5;k++){const px=X(.12+k*.17),py=Y(.78),n=2+((hh(sd,k+50)*4)|0);D.add(px,py,()=>{for(let z=0;z<n;z++){cyl(c,px,py,S*.05,S*.025,'#2a2a2a',0,z*S*.026);zDot(c,px,py,z*S*.026+S*.026,S*.02,'#555')}})}
  D.add(X(.85),Y(.3),()=>cyl(c,X(.85),Y(.3),S*.05,S*(.6+l*.1),pc(51,IWALL)))}
 else if(m==='pulp'){D.add(X(.2),Y(.25),()=>{for(let r=0;r<3;r++)box3(c,X(.04),Y(.08+r*.1),bw*.32,bd*.08,0,S*.07,'#a5774d','#8a5f3a',1)});
  D.add(X(.55),Y(.3),()=>{cyl(c,X(.55),Y(.3),Math.min(bw,bd)*.12,S*(.9+l*.15),'#d9dde1',1);const q=P(X(.55),Y(.3),S*(.95+l*.15));scr(c,()=>smoke(c,q[0],q[1],S,t+sd,'#f2f2f2',1.6))});
  D.add(X(.6),Y(.75),()=>{box3(c,X(.2),Y(.55),bw*.74,bd*.38,0,S*(.3+l*.05),rf,wl,1);owins(c,X(.2),Y(.55),bw*.74,bd*.38,0,S*(.3+l*.05),0,'#cfe8f8')});
  D.add(X(.85),Y(.2),()=>{for(let z=0;z<4;z++)box3(c,X(.78),Y(.1),bw*.16,bd*.18,z*S*.04,S*.035,'#f2efe8','#d9d4c8',0)})}
 else if(m==='glass'){const h=S*(.26+l*.05);D.add(X(.4),Y(.4),()=>{box3(c,X(.04),Y(.1),bw*.66,bd*.6,0,h,rf,wl,1);const g=Math.sin(t*4+sd)*.5+.5;faceDo(c,X(.04),Y(.1),bw*.66,bd*.6,()=>{c.fillStyle=g>.5?'#ff8a3d':'#ffb347';c.fillRect(X(.25),Y(.1)+bd*.6-h*.5,bw*.12,h*.5)})});
  D.add(X(.82),Y(.3),()=>{const cx=X(.82),cy=Y(.3),hh2=S*(.8+l*.15);cyl(c,cx,cy,S*.09,hh2*.3,'#b85c4a');cyl(c,cx,cy,S*.06,hh2*.7,'#a04a3a',0,hh2*.3);const q=P(cx,cy,hh2);scr(c,()=>smoke(c,q[0],q[1],S,t+sd,'#9a9a9a',1.1))});
  for(let k=0;k<3;k++)D.add(X(.15+k*.25),Y(.85),()=>{for(let z=0;z<4;z++)box3(c,X(.08+k*.25),Y(.8)+z*S*.006,bw*.18,S*.005,0,S*.1,'rgba(170,220,240,.7)','rgba(130,190,220,.7)',0)})}
 else if(m==='sphere'){const n=bw>S*.7?3:2;for(let k=0;k<n;k++){const px=X((k+.5)/n),py=Y(.4+(k%2)*.2),r=Math.min(bw/n,bd)*.32,lz=S*.12;D.add(px,py,()=>{for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])seg(c,P(px+a*r*.6,py+b*r*.6,0),P(px+a*r*.5,py+b*r*.5,lz+r*.3),'#7d868f',lw*1.4);
   cyl(c,px,py,r,r*.3,'#eef0f2',0,lz);cyl(c,px,py,r,r*.25,'#f6f7f8',1,lz+r*.3);box3(c,px-r*.05,py-r*.05,r*.1,r*.1,lz+r*.9,S*.02,ac,ac,0)})}
  D.add(X(.5),Y(.92),()=>seg(c,P(X(.06),Y(.92),S*.05),P(X(.94),Y(.92),S*.05),'#e8a91c',lw*2))}
 else if(m==='magnet'){for(let k=0;k<3;k++){const px=X(.2+k*.3),py=Y(.3+(k%2)*.35);D.add(px,py,()=>cyl(c,px,py,Math.min(bw,bd)*.16,S*.12,['#8a7a6a','#7d868f','#9a5b47'][k],1))}
  const a=t*.4+sd;D.add(X(.6),Y(.6),()=>{box3(c,X(.55),Y(.55),S*.14,S*.12,0,S*.1,'#f5c518','#d9a800',1);const tx=X(.62)+Math.cos(a)*bw*.3,ty=Y(.61)+Math.sin(a)*bd*.25;seg(c,P(X(.62),Y(.61),S*.12),P(tx,ty,S*.45),'#f5c518',Math.max(2,S*.04));
   seg(c,P(tx,ty,S*.45),P(tx,ty,S*.22),'#333',lw);cyl(c,tx,ty,S*.05,S*.03,'#555',0,S*.19)})}
 else if(m==='subst'){Rc(c,bx,by,bw,bd,'#b8b4a8');for(let r=0;r<2;r++)for(let k=0;k<3;k++){const px=X(.12+k*.3),py=Y(.15+r*.42);D.add(px,py,()=>{box3(c,px,py,bw*.16,bd*.18,0,S*.14,'#8a939c','#6f777f',1);for(let f=0;f<3;f++)box3(c,px+bw*(.02+f*.05),py-S*.015,bw*.03,S*.015,S*.02,S*.1,'#6f777f','#5d6670',0);
   for(const q of [.04,.12])seg(c,P(px+bw*q,py+bd*.09,S*.14),P(px+bw*q,py+bd*.09,S*.24),'#d9dde1',lw)})}
  D.add(X(.5),Y(.5),()=>{for(const a of [.06,.94])for(const b of [.08,.92])seg(c,P(X(a),Y(b),0),P(X(a),Y(b),S*.35),'#9aa3ab',lw);seg(c,P(X(.06),Y(.08),S*.35),P(X(.94),Y(.08),S*.35),'#9aa3ab',lw);seg(c,P(X(.06),Y(.92),S*.35),P(X(.94),Y(.92),S*.35),'#9aa3ab',lw)})}
 D.run()}
