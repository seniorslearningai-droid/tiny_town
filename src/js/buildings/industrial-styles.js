function drawManufacturingPlant(c,m,bx,by,bw,bd,S,t,sd,l){const lw2=Math.max(1,S*.02),h=S*(.24+l*.03);
 if(m==='saw'){box3(c,bx,by,bw*.6,bd,0,h,'#8a5a3c','#a0703f',1);gable(c,bx,by,bw*.6,bd,h,S*.1,'#5d6670','#4a5560','#a0703f');
  for(let r=0;r<3;r++)for(let k=0;k<4-r;k++){const px=bx+bw*(.68+k*.075+r*.04),py=by+bd*.75;box3(c,px,py-bd*.5,bw*.06,bd*.5,r*S*.05,S*.05,'#c9a27e','#8a5a3c',0)}
  const q=P(bx+bw*.3,by+bd,h*.5);scr(c,()=>{c.strokeStyle='#cfd5db';c.lineWidth=Math.max(1,S*.02);c.beginPath();const a=t*8;for(let k=0;k<6;k++){c.moveTo(q[0],q[1]);c.lineTo(q[0]+Math.cos(a+k)*S*.05,q[1]+Math.sin(a+k)*S*.05)}c.stroke()})}
 else if(m==='dairy'){const r=Math.min(bw,bd)*.16;for(let k=0;k<3;k++){cyl(c,bx+bw*(.18+k*.3),by+bd*.3,r,S*.5,'#f4f6f8',0);cyl(c,bx+bw*(.18+k*.3),by+bd*.3,r,S*.05,'#3d8bfd',1,S*.5)}
  box3(c,bx,by+bd*.55,bw,bd*.42,0,h*.8,'#dfe6ee','#ffffff',1);faceDo(c,bx,by+bd*.55,bw,bd*.42,()=>{c.fillStyle='#3d8bfd';c.fillRect(bx,by+bd*.97-h*.6,bw,h*.12)})}
 else if(m==='paint'){box3(c,bx,by,bw,bd*.55,0,h,'#b9c0c7','#e6e8ea',1);faceDo(c,bx,by,bw,bd*.55,()=>{const C=['#e5484d','#3d8bfd','#f5c518','#3fb85c','#7a5cd6'];for(let k=0;k<5;k++){c.fillStyle=C[k];c.fillRect(bx+bw*k/5,by+bd*.55-h*.9,bw/5,h*.14)}});
  for(let k=0;k<8;k++)cyl(c,bx+bw*(.1+(k%4)*.24),by+bd*(.68+(k>>2)*.16),Math.min(bw,bd)*.06,S*.08,['#e5484d','#3d8bfd','#f5c518','#3fb85c','#7a5cd6','#ff8a3c','#14a3a3','#ff5ac8'][k],0)}
 else if(m==='chip'){box3(c,bx,by,bw,bd,0,h*1.1,'#eef2f6','#ffffff',1);faceDo(c,bx,by,bw,bd,()=>{c.fillStyle='#3d8bfd';c.fillRect(bx,by+bd-h*.75,bw,h*.25);c.fillStyle='#9fd0ff';c.fillRect(bx+bw*.05,by+bd-h*.72,bw*.9,h*.18)});
  for(let k=0;k<3;k++)cyl(c,bx+bw*(.2+k*.3),by+bd*.4,Math.min(bw,bd)*.06,S*.12,'#cfd5db',0,h*1.1);box3(c,bx+bw*.1,by+bd*.65,bw*.3,bd*.25,h*1.1,S*.05,'#b9c0c7','#9aa3ab',0)}
 else if(m==='textile'){box3(c,bx,by,bw,bd*.7,0,h,'#d9c7b0','#efe1cc',1);saw(c,bx,by,bw,bd*.7,h,3,'#c96f4a','#bfe3f5','#efe1cc');
  for(let k=0;k<6;k++)box3(c,bx+bw*(.05+k*.15),by+bd*.78,bw*.12,bd*.16,0,S*.06,['#e5484d','#3d8bfd','#f5c518','#3fb85c','#7a5cd6','#ff8fa3'][k],shade(['#e5484d','#3d8bfd','#f5c518','#3fb85c','#7a5cd6','#ff8fa3'][k],-.2),0)}
 else{box3(c,bx,by,bw,bd*.6,0,h,'#9aa3ab','#c9d1d9',1);faceDo(c,bx,by,bw,bd*.6,()=>{c.fillStyle='#e5484d';c.fillRect(bx,by+bd*.6-h*.85,bw,h*.1)});
  for(let k=0;k<5;k++)cyl(c,bx+bw*(.1+k*.2),by+bd*.82,Math.min(bw,bd)*.08,S*.1,'#f4f4f4',0);seg(c,P(bx,by+bd*.72,S*.12),P(bx+bw,by+bd*.72,S*.12),'#5d6670',lw2)}}
