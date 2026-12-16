function drawSchoolBuilding(c,x,y,W,S,t){
lot(c,x,y,W,'#6bcb54');Rc(c,x+W*.52,y+W*.06,W*.44,W*.36,'#c96f4a');setM(c,GM);c.strokeStyle='#fff';c.lineWidth=Math.max(1,S*.015);c.strokeRect(x+W*.56,y+W*.1,W*.36,W*.28);c.beginPath();c.moveTo(x+W*.74,y+W*.1);c.lineTo(x+W*.74,y+W*.38);c.stroke();c.beginPath();c.arc(x+W*.74,y+W*.24,W*.06,0,7);c.stroke();CURM=null;
  const D=createDrawQueue(),bx=x+W*.06,by=y+W*.48,bw=W*.62,bd=W*.3,h=W*.3,wl=tc_('#f8e7c9');
  D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h,wl,wl,1);gable(c,bx,by,bw,bd,h,W*.1,'#c96f4a','#a8553a','#f8e7c9');owins(c,bx,by,bw,bd,0,h,1,'#9fc8ea');
   faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#f29b38';c.fillRect(bx,fy-h*.08,bw,h*.08);c.fillStyle='#5b4636';c.fillRect(bx+bw*.45,fy-h*.5,bw*.1,h*.5);c.fillStyle='#ffffff';c.beginPath();c.arc(bx+bw*.5,fy-h*.75,Math.max(2,W*.035),0,7);c.fill();c.strokeStyle='#333';c.lineWidth=1;const a=t*.5;c.beginPath();c.moveTo(bx+bw*.5,fy-h*.75);c.lineTo(bx+bw*.5+Math.cos(a)*W*.025,fy-h*.75+Math.sin(a)*W*.025);c.stroke()})});
  const wx=x+W*.06,wy=y+W*.14;D.add(wx+W*.12,wy+W*.17,()=>{box3(c,wx,wy,W*.24,W*.34,0,W*.26,wl,wl,1);gable(c,wx,wy,W*.24,W*.34,W*.26,W*.08,'#c96f4a','#a8553a','#f8e7c9');owins(c,wx,wy,W*.24,W*.34,0,W*.26,1,'#9fc8ea')});
  const sx=x+W*.82,sy=y+W*.62;D.add(sx,sy,()=>{box3(c,sx-W*.06,sy-W*.02,W*.12,W*.04,W*.12,W*.02,'#3d8bfd','#2f6fd0',0);seg(c,P(sx+W*.06,sy,W*.12),P(sx+W*.12,sy,0),'#f5c518',Math.max(1,S*.03))});
  if(Math.sin(t*.2)>-.3)D.add(x+W*.82,y+W*.9,()=>miniCar(c,x+W*.7,y+W*.86,W*.26,W*.09,'#f5c518',0));
  D.add(x+W*.04,y+W*.92,()=>cbFlag(c,x+W*.04,y+W*.92,W*.5,'#e5484d',t,S));D.run();
}
function drawLibraryBuilding(c,x,y,W,S){
if(W>=S*3){/* grand library: domed reading hall with a portico, two book wings, a reading garden, fountain, kids' corner and bike racks */
  lot(c,x,y,W,'#cfd6dd');const D=createDrawQueue(),X=f=>x+W*f,Y=f=>y+W*f,stone=tc_('#efe1cc'),trim='#d6c4a8',lw2=Math.max(.8,S*.015);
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
  D.run();return}
 {lot(c,x,y,W,'#cfd6dd');const D=createDrawQueue(),bx=x+W*.12,by=y+W*.16,bw=W*.76,bd=W*.5,h=W*.38,stone=tc_('#efe1cc');
  for(let k=0;k<3;k++)box3(c,bx-W*.04+k*W*.02,by+bd+W*.12-k*W*.04,bw+W*.08-k*W*.04,W*.05,k*W*.025,W*.025,'#e6dccb','#d6c4a8',0);
  D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h,stone,stone,1);gable(c,bx-W*.02,by-W*.02,bw+W*.04,bd+W*.04,h,W*.12,'#8a5a3c','#6b4430','#efe1cc');
   faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#d6c4a8';for(let k=0;k<5;k++)c.fillRect(bx+bw*(.06+k*.21),fy-h,bw*.06,h);c.fillStyle='#5b4636';c.fillRect(bx+bw*.43,fy-h*.6,bw*.14,h*.6);c.fillStyle='#f3e6c4';c.fillRect(bx+bw*.15,fy-h*.75,bw*.18,h*.35);c.fillRect(bx+bw*.67,fy-h*.75,bw*.18,h*.35)})});
  for(let k=0;k<4;k++){const px=x+W*(.2+k*.2),py=y+W*.9;D.add(px,py,()=>{seg(c,P(px,py,0),P(px,py,W*.2),'#555',Math.max(.8,S*.012));cbLamp(c,px,py,W*.22,'#ffe39a',NIGHT,S)})}
  D.add(x+W*.08,y+W*.08,()=>treeAt(c,x+W*.08,y+W*.08,W*.1));D.run();}
}
function drawMuseumBuilding(c,x,y,W){
lot(c,x,y,W,'#dcd6ca');const D=createDrawQueue(),bx=x+W*.08,by=y+W*.12,bw=W*.84,bd=W*.5,h=W*.36,st2=tc_('#f7f3ea');
  for(let k=0;k<3;k++)box3(c,bx+W*.1+k*W*.03,by+bd+W*.14-k*W*.04,bw-W*.2-k*W*.06,W*.05,k*W*.025,W*.025,'#e9e4da','#d9d1c2',0);
  D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h,st2,st2,1);faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#d9d1c2';for(let k=0;k<8;k++)c.fillRect(bx+bw*(.05+k*.125),fy-h,bw*.045,h);c.fillStyle='#4a3f35';c.fillRect(bx+bw*.45,fy-h*.55,bw*.1,h*.55);
    const bc=['#e5484d','#3d8bfd'];for(let k=0;k<2;k++){c.fillStyle=bc[k];c.fillRect(bx+bw*(k?.7:.22),fy-h*.9,bw*.07,h*.5)}});
   box3(c,bx-W*.02,by-W*.02,bw+W*.04,bd+W*.04,h,W*.04,'#e9e4da','#d9d1c2',0);gable(c,bx+bw*.1,by+bd*.1,bw*.8,bd*.8,h+W*.04,W*.12,'#cfc6b4','#bfb6a5','#e9e4da');cyl(c,bx+bw/2,by+bd/2,W*.13,W*.12,'#e9e4da',0,h+W*.1);cyl(c,bx+bw/2,by+bd/2,W*.13,W*.06,'#7aa0c4',1,h+W*.22)});
  for(const fx of [.12,.88]){const px=x+W*fx,py=y+W*.85;D.add(px,py,()=>{box3(c,px-W*.04,py-W*.04,W*.08,W*.08,0,W*.08,'#d9d1c2','#bfb6a5',0);cyl(c,px,py,W*.025,W*.1,'#9aa3ab',1,W*.08)})}D.run();
}
