function drawPoliceBuilding(c,x,y,W,S,t){
lot(c,x,y,W,'#cfd6dd');Rc(c,x+W*.62,y+W*.55,W*.34,W*.4,'#8f969d');for(let k=1;k<3;k++)Rc(c,x+W*(.62+k*.11),y+W*.57,W*.01,W*.36,'#e6e8ea');
  const D=createDrawQueue(),bx=x+W*.06,by=y+W*.1,bw=W*.54,bd=W*.48,h=W*.36;
  D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h,'#d5dde6','#e6ecf3',1);owins(c,bx,by,bw,bd,0,h,1,'#9fc8ea');faceDo(c,bx,by,bw,bd,()=>{c.fillStyle='#2f5ec4';c.fillRect(bx,by+bd-h*.62,bw,h*.1);c.fillStyle='#ffd23f';c.font='700 '+Math.max(6,W*.06)+'px Fredoka';c.textAlign='center';c.fillText('POLICE',bx+bw/2,by+bd-h*.53)});
   box3(c,bx-W*.01,by-W*.01,bw+W*.02,bd+W*.02,h,W*.03,'#9fb0c4','#8a9bb0',0);box3(c,bx+bw*.15,by+bd*.2,bw*.25,bd*.3,h+W*.03,W*.06,'#b9c0c7','#9aa3ab',0);
   seg(c,P(bx+bw*.8,by+bd*.3,h),P(bx+bw*.8,by+bd*.3,h+W*.28),'#7d868f',Math.max(1,S*.02));cbLamp(c,bx+bw*.8,by+bd*.3,h+W*.28,(t*3|0)%2?'#3d8bfd':'#e5484d',1,S)});
  D.add(bx+bw*.5,by+bd+W*.04,()=>box3(c,bx+bw*.38,by+bd,bw*.24,W*.08,h*.55,W*.03,'#2f5ec4','#2f5ec4',0));
  for(let k=0;k<2;k++){const cx=x+W*(.66+k*.15),cy=y+W*.62;D.add(cx,cy,()=>{miniCar(c,cx,cy,W*.09,W*.17,'#ffffff',1);cbLamp(c,cx+W*.045,cy+W*.08,W*.07,(t*4+k|0)%2?'#3d8bfd':'#e5484d',1,S)})}
  D.add(x+W*.9,y+W*.15,()=>cbFlag(c,x+W*.9,y+W*.15,W*.5,'#3d8bfd',t,S));D.run();
}
function drawFireStationBuilding(c,x,y,W,S,t){
lot(c,x,y,W,'#d6d0cb');Rc(c,x+W*.08,y+W*.66,W*.62,W*.32,'#b9b2aa');for(let k=0;k<3;k++)Rc(c,x+W*(.12+k*.2),y+W*.7,W*.01,W*.26,'#f5c518');
  const D=createDrawQueue(),bx=x+W*.06,by=y+W*.16,bw=W*.66,bd=W*.48,h=W*.34,out=Math.sin(t*.25)>.2;
  D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h,'#8f3b2b','#c0392b',1);gable(c,bx,by,bw,bd,h,W*.1,'#5d6670','#4a5560','#c0392b');
   faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;for(let k=0;k<3;k++){c.fillStyle=k===1&&out?'#2b2f36':'#e9e4da';c.fillRect(bx+bw*(.06+k*.32),fy-h*.62,bw*.26,h*.62);if(!(k===1&&out)){c.fillStyle='rgba(0,0,0,.18)';for(let r=1;r<4;r++)c.fillRect(bx+bw*(.06+k*.32),fy-h*.62+r*h*.15,bw*.26,Math.max(.6,S*.01))}}
    c.fillStyle='#ffffff';c.fillRect(bx,fy-h*.8,bw,h*.06);c.fillStyle='#f5c518';c.beginPath();c.arc(bx+bw/2,fy-h*.9,Math.max(2,W*.03),0,7);c.fill()})});
  const tx=x+W*.78,ty=y+W*.14;D.add(tx+W*.07,ty+W*.07,()=>{box3(c,tx,ty,W*.14,W*.14,0,W*.72,'#8f3b2b','#c0392b',1);owins(c,tx,ty,W*.14,W*.14,0,W*.72,2,'#f3e6c4');gable(c,tx-W*.01,ty-W*.01,W*.16,W*.16,W*.72,W*.06,'#5d6670','#4a5560','#c0392b')});
  if(out){const fx=bx+bw*.5,fy=y+W*.78;D.add(fx,fy,()=>{box3(c,fx-W*.07,fy-W*.12,W*.14,W*.26,W*.02,W*.1,'#e5484d','#c0392b',0);seg(c,P(fx,fy-W*.1,W*.13),P(fx,fy+W*.12,W*.16),'#e6e8ea',Math.max(1,S*.025));cbLamp(c,fx,fy-W*.1,W*.13,(t*4|0)%2?'#e5484d':'#ffd23f',1,S)})}
  D.run();
}
function drawClinicBuilding(c,x,y,W,S,t){
lot(c,x,y,W,'#d7dee4');Rc(c,x+W*.6,y+W*.62,W*.36,W*.34,'#8f969d');const D=createDrawQueue(),bx=x+W*.08,by=y+W*.08,bw=W*.5,bd=W*.5,h=W*.62;
  D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h,'#f4f6f8','#e3e8ee',1);owins(c,bx,by,bw,bd,0,h,0,'#9fc8ea');faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#e5484d';c.fillRect(bx+bw*.42,fy-h*.96,bw*.16,h*.14);c.fillRect(bx+bw*.36,fy-h*.92,bw*.28,h*.06)});
   setM(c,roofM(h));c.strokeStyle='#f5c518';c.lineWidth=Math.max(1,S*.02);c.beginPath();c.arc(bx+bw/2,by+bd/2,bw*.32,0,7);c.stroke();c.fillStyle='#e5484d';c.fillRect(bx+bw*.44,by+bd*.3,bw*.12,bd*.4);c.fillRect(bx+bw*.3,by+bd*.44,bw*.4,bd*.12);CURM=null});
  const wx=x+W*.6,wy=y+W*.1;D.add(wx+W*.16,wy+W*.22,()=>{box3(c,wx,wy,W*.32,W*.44,0,W*.3,'#eef2f6','#dfe6ee',1);owins(c,wx,wy,W*.32,W*.44,0,W*.3,1,'#9fc8ea');faceDo(c,wx,wy,W*.32,W*.44,()=>{c.fillStyle='#e5484d';c.fillRect(wx,wy+W*.44-W*.26,W*.32,W*.03)})});
  D.add(x+W*.35,y+W*.62,()=>box3(c,x+W*.22,y+W*.58,W*.26,W*.1,W*.14,W*.03,'#e5484d','#c0392b',0));
  const am=Math.sin(t*.3)>-.2;if(am){const ax=x+W*.72,ay=y+W*.7;D.add(ax,ay,()=>{miniCar(c,ax,ay,W*.1,W*.18,'#ffffff',1);cbLamp(c,ax+W*.05,ay+W*.08,W*.08,(t*5|0)%2?'#e5484d':'#3d8bfd',1,S)})}
  D.run();
}
