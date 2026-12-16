function drawParkBuilding(c,x,y,W,t,id,k){
{const g=blds[id]?.stage||0;lot(c,x,y,W,PARKG); // parks grow new features every 3 years
  if(g>=2){c.strokeStyle='#d9774f';c.lineWidth=Math.max(1,W*.07);c.beginPath();c.roundRect(x+W*.07,y+W*.07,W*.86,W*.86,W*.3);c.stroke()}
  c.strokeStyle='#e7d7a6';c.lineWidth=W*.1;c.beginPath();c.moveTo(x,y+W*.7);c.quadraticCurveTo(x+W*.5,y+W*.3,x+W,y+W*.55);c.stroke();
  if(g>=1)for(let k=0;k<6;k++)Ci(c,x+W*(.36+(k%3)*.08),y+W*(.72+(k>2?.08:0)),W*.035,['#ff8fa3','#f5c518','#ff6b4a','#c38bff','#fff','#ff8fa3'][k]);
  if(g>=3){Ci(c,x+W*.5,y+W*.48,W*.09,'#bfb6a5');Ci(c,x+W*.5,y+W*.48,W*.065,'#64b8ec');Ci(c,x+W*.5,y+W*.46-Math.abs(Math.sin(t*3))*W*.04,W*.02,'#e6f6ff');
   Rc(c,x+W*.74,y+W*.6,W*.06,W*.16,'#e5484d');Rc(c,x+W*.8,y+W*.6,W*.08,W*.04,'#f5c518')}
  treeAt(c,x+W*.25,y+W*.28,W*.16);treeAt(c,x+W*.72,y+W*.22,W*.13);if(g<1)treeAt(c,x+W*.62,y+W*.82,W*.12);Rc(c,x+W*.14,y+W*.84,W*.18,W*.05,'#8a5a3c');}
}
function drawPlaygroundBuilding(c,x,y,W,t){
lot(c,x,y,W,'#8fd16a');RR(c,x+W*.06,y+W*.06,W*.88,W*.88,W*.12,'#ecd9a4');Rc(c,x+W*.18,y+W*.18,W*.14,W*.5,'#e5484d');Rc(c,x+W*.18,y+W*.18,W*.14,W*.1,'#c33a3e');
  c.strokeStyle='#3d8bfd';c.lineWidth=Math.max(1,W*.04);c.strokeRect(x+W*.48,y+W*.18,W*.36,W*.22);Rc(c,x+W*.56,y+W*.4,W*.06,W*.06,'#f5c518');Rc(c,x+W*.72,y+W*.4,W*.06,W*.06,'#f5c518');
  c.save();c.translate(x+W*.66,y+W*.7);c.rotate(t);Ci(c,0,0,W*.16,'#ff6b4a');Rc(c,-W*.16,-W*.02,W*.32,W*.04,'#fff');c.restore();
}
function drawFountainBuilding(c,x,y,W,t,k){
lot(c,x,y,W,'#ddd6c8');Ci(c,x+W*.5,y+W*.52,W*.4,'#bfb6a5');Ci(c,x+W*.5,y+W*.52,W*.32,'#64b8ec');Ci(c,x+W*.5,y+W*.52,W*.08,'#e9e4da');
  for(let k=0;k<6;k++){const a=k*1.047+t,p=(t*1.5+k/6)%1;Ci(c,x+W*.5+Math.cos(a)*W*.22*p,y+W*.52+Math.sin(a)*W*.22*p-W*.2*Math.sin(p*3.14),W*.03,'#e6f6ff')}
}
function drawPoolBuilding(c,x,y,W,t,k){
lot(c,x,y,W,'#e6e2d8');RR(c,x+W*.08,y+W*.08,W*.84,W*.5,W*.04,'#47b3ea');c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1;c.beginPath();
  for(let k=1;k<4;k++){c.moveTo(x+W*.1,y+W*(.08+k*.125));c.lineTo(x+W*.9,y+W*(.08+k*.125))}c.stroke();Ci(c,x+W*(.2+((t*.15)%1)*.6),y+W*.27,W*.025,'#f5c518');
  block(c,x+W*.1,y+W*.92,W*.8,W*.1,W*.18,'#2bb3a3','#eef1f4');
}
function drawGroveOrLawnBuilding(c,x,y,W,S,k){
{const x0=Math.round(x/S),y0=Math.round(y/S),i=x0*7+y0*131;lot(c,x,y,W,'#86cf62');for(let k=0;k<5;k++)Rc(c,x+W*hh(i+k,3)*.85,y+W*hh(i+k,4)*.85,W*.1,W*.07,'#7cc458');
  const pv=(a,b)=>{const j=T(x0+a,y0+b);return j>=0&&(kind[j]===1||kind[j]===4&&blds[bid[j]]?.pk||kind[j]===6)};const dirs=[[0,-1,.5,0],[1,0,1,.5],[0,1,.5,1],[-1,0,0,.5]].filter(d=>pv(d[0],d[1]));
  if(k==='lawn'||dirs.length>=2){c.strokeStyle='#e6d7a8';c.lineWidth=Math.max(1,W*.1);c.lineCap='round';c.beginPath();const use=dirs.length?dirs:[[0,0,0,.5],[0,0,1,.5]];for(const d of (k==='lawn'?use:use.slice(0,2))){c.moveTo(x+W*.5,y+W*.5);c.lineTo(x+W*d[2],y+W*d[3])}c.stroke();c.lineCap='butt'}
  if(k==='grove'){for(const [a,b,r] of [[.25,.28,.2],[.72,.3,.17],[.3,.74,.17],[.74,.72,.2]])if(hh(i,a*10+b*7)>.15)treeAt(c,x+W*a,y+W*b,W*r)}
  else{Ci(c,x+W*.2,y+W*.8,W*.04,'#f4f4f4');Ci(c,x+W*.8,y+W*.22,W*.04,'#f5c518');if(hh(i,5)>.5)treeAt(c,x+W*.78,y+W*.78,W*.15);block(c,x+W*.15,y+W*.2,W*.2,W*.07,W*.05,'#8a6a4a','#6d5238')}}
}
function drawMonumentBuilding(c,x,y,W,S){
{const i=Math.round(x/S)*7+Math.round(y/S)*131;lot(c,x,y,W,'#86cf62');RR(c,x+W*.15,y+W*.15,W*.7,W*.7,W*.08,'#e3dccb');Rc(c,x+W*.46,y+W*.85,W*.08,W*.15,'#e6d7a8');
  if(hh(i,2)>.5){box3(c,x+W*.38,y+W*.38,W*.24,W*.24,0,W*.08,'#cfc7b4','#b3ab97');box3(c,x+W*.43,y+W*.43,W*.14,W*.14,W*.08,W*.55,'#ece6d6','#cbc3b0');zCone(c,x+W*.5,y+W*.5,W*.08,W*.63,W*.12,'#ece6d6')}
  else{box3(c,x+W*.35,y+W*.35,W*.3,W*.3,0,W*.18,'#cfc7b4','#b3ab97');cyl(c,x+W*.5,y+W*.5,W*.07,W*.22,'#5f8f7a',0,W*.18);cyl(c,x+W*.5,y+W*.5,W*.06,W*.06,'#5f8f7a',1,W*.4)}
  for(const [a,b] of [[.2,.2],[.8,.2],[.2,.8],[.8,.8]])Ci(c,x+W*a,y+W*b,W*.04,'#e5484d');}
}
function drawMeadowBuilding(c,x,y,W,S,t,k){
{const x0=Math.round(x/S),y0=Math.round(y/S),i=x0*7+y0*131;lot(c,x,y,W,'#86cf62');for(let k=0;k<9;k++)Rc(c,x+W*hh(i+k,3)*.9,y+W*hh(i+k,4)*.9,W*.07,W*.05,k%3?'#7cc458':'#93d76e');
  const nbP=(a,b)=>{const j=T(x0+(a>0?2:a<0?-1:hh(i,a+b+3)>.5?1:0),y0+(b>0?2:b<0?-1:hh(i,a+b+4)>.5?1:0));return j>=0&&(kind[j]===1||kind[j]===6||kind[j]===4&&PKOPT.some(o=>o[0]===blds[bid[j]]?.t))}; /* paths lead to the roads and parks next door */
  Rc(c,x,y,1,1,'#86cf62');c.strokeStyle='#e6d7a8';c.lineWidth=Math.max(1,W*.07);c.lineCap='round';c.beginPath();const mx=x+W*.5,my=y+W*.52;
  for(const [a,b,ex,ey] of [[0,-1,.45,0],[1,0,1,.55],[0,1,.55,1],[-1,0,0,.45]])if(nbP(a,b)||(a===0&&b===1)||(a===-1)){c.moveTo(mx,my);c.quadraticCurveTo(x+W*(ex*.5+.3*hh(i,a+5)),y+W*(ey*.5+.3*hh(i,b+7)),x+W*ex,y+W*ey)}c.stroke();c.lineCap='butt';
  for(let k=0;k<5;k++)Ci(c,x+W*(.1+hh(i,k+20)*.8),y+W*(.1+hh(i,k+30)*.8),W*.025,['#f4f4f4','#f5c518','#e889b5'][k%3]);
  treeAt(c,x+W*.2,y+W*.25,W*.11);treeAt(c,x+W*.78,y+W*.7,W*.1);if(hh(i,9)>.4)treeAt(c,x+W*.25,y+W*.8,W*.09);
  block(c,x+W*.55,y+W*.3,W*.14,W*.05,W*.04,'#8a6a4a','#6d5238');}
}
function drawRosegardenBuilding(c,x,y,W,k){
{lot(c,x,y,W,'#7cc458');Rc(c,x+W*.45,y,W*.1,W,'#e6d7a8');Rc(c,x,y+W*.45,W,W*.1,'#e6d7a8');
  for(const [bx,by] of [[.06,.06],[.58,.06],[.06,.58],[.58,.58]]){RR(c,x+W*bx,y+W*by,W*.36,W*.36,W*.05,'#4f8f3a');for(let k=0;k<6;k++){const rx=x+W*(bx+.06+(k%3)*.12),ry=y+W*(by+.08+((k/3)|0)*.16);cyl(c,rx,ry,W*.045,W*.05,'#3f7d32',1);Ci(c,rx,ry,W*.028,['#e5484d','#f28ab2','#fff1f4','#c2185b'][(k+Math.round(bx*10))%4])}}
  Ci(c,x+W*.5,y+W*.5,W*.07,'#d8cfb8');for(const v of [.42,.58])box3(c,x+W*v-W*.015,y+W*.47,W*.03,W*.03,0,W*.28,'#f4f4f4','#cfd3d8');box3(c,x+W*.4,y+W*.47,W*.2,W*.03,W*.28,W*.03,'#e85d8a','#c2466f');}
}
function drawFormalBuilding(c,x,y,W,k){
{lot(c,x,y,W,'#ece3cc');const hd='#3d7a35',hs='#2f6229';
  for(const [bx,by] of [[.08,.08],[.56,.08],[.08,.56],[.56,.56]]){box3(c,x+W*bx,y+W*by,W*.36,W*.36,0,W*.035,hd,hs);Rc(c,x+W*(bx+.05),y+W*(by+.05),W*.26,W*.26,'#86cf62');
   for(let k=0;k<4;k++)Ci(c,x+W*(bx+.1+(k%2)*.16),y+W*(by+.1+((k/2)|0)*.16),W*.04,k%2?'#f5c518':'#e5484d')}
  for(const [tx,ty] of [[.06,.06],[.94,.06],[.06,.94],[.94,.94],[.5,.06],[.5,.94]])zCone(c,x+W*tx,y+W*ty,W*.035,0,W*.14,'#2f6a2b');
  cyl(c,x+W*.5,y+W*.5,W*.11,W*.04,'#d8d2c2');Ci(c,x+W*.5,y+W*.5,W*.085,'#4aa8de');cyl(c,x+W*.5,y+W*.5,W*.02,W*.12,'#d8d2c2',0,W*.04);Ci(c,x+W*.5,y+W*.5-W*.02,W*.025,'#bfe6fb');}
}
function drawBallfieldBuilding(c,x,y,W,k){
{lot(c,x,y,W,'#79c656');for(let k=0;k<8;k++)if(k%2)Rc(c,x,y+W*k/8,W,W/8,'#83cf5f');
  const hx=x+W*.2,hy=y+W*.8;c.fillStyle='#c79a63';Rc(c,hx,hy,1,1,'#c79a63');c.beginPath();c.moveTo(hx,hy);c.lineTo(hx+W*.3,hy);c.lineTo(hx+W*.3,hy-W*.3);c.lineTo(hx,hy-W*.3);c.closePath();c.fill();
  c.fillStyle='#79c656';c.beginPath();c.moveTo(hx+W*.05,hy-W*.05);c.lineTo(hx+W*.24,hy-W*.05);c.lineTo(hx+W*.24,hy-W*.24);c.lineTo(hx+W*.05,hy-W*.24);c.closePath();c.fill();
  c.strokeStyle='#fff';c.lineWidth=Math.max(.8,W*.008);c.beginPath();c.moveTo(hx,hy);c.lineTo(x+W*.95,hy);c.moveTo(hx,hy);c.lineTo(hx,y+W*.05);c.stroke();
  for(const [a,b] of [[0,0],[.3,0],[.3,-.3],[0,-.3]])Rc(c,hx+W*a-W*.015,hy+W*b-W*.015,W*.03,W*.03,'#fff');Ci(c,hx+W*.15,hy-W*.15,W*.03,'#c79a63');
  // a small soccer pitch in the far corner
  c.strokeStyle='rgba(255,255,255,.9)';c.strokeRect(x+W*.55,y+W*.08,W*.38,W*.5);c.beginPath();c.moveTo(x+W*.55,y+W*.33);c.lineTo(x+W*.93,y+W*.33);c.stroke();
  block(c,x+W*.04,y+W*.88,W*.4,W*.08,W*.07,'#c9ccd1','#9ea4ab');block(c,x+W*.04,y+W*.84,W*.4,W*.04,W*.12,'#d9dce0','#aab0b7');
  for(const [px,py] of [[.03,.03],[.97,.03],[.97,.97],[.5,.97]]){box3(c,x+W*px-W*.01,y+W*py-W*.01,W*.02,W*.02,0,W*.55,'#9aa0a8','#7d838b',0);box3(c,x+W*px-W*.035,y+W*py-W*.02,W*.07,W*.04,W*.55,W*.04,'#f4f4f4','#d0d4d9',0)}}
}
function drawTrackBuilding(c,x,y,W,S,t,k){
{const i=Math.round(x/S)*7+Math.round(y/S)*131;lot(c,x,y,W,'#7cc458');RR(c,x+W*.05,y+W*.12,W*.9,W*.76,W*.38,'#f4f4f4');RR(c,x+W*.055,y+W*.125,W*.89,W*.75,W*.375,'#c4553e');
  for(let k=1;k<4;k++){const e=W*(.055+k*.028);RR(c,x+e,y+W*.07+e,W-2*e,W*.86-2*e,W*.375-k*W*.028,'#f4f4f4');RR(c,x+e+.8,y+W*.07+e+.8,W-2*e-1.6,W*.86-2*e-1.6,W*.375-k*W*.028,'#c4553e')}
  const e2=W*.17;RR(c,x+e2,y+W*.07+e2,W-2*e2,W*.86-2*e2,W*.26,'#79c656');c.strokeStyle='#fff';c.lineWidth=Math.max(.8,W*.007);c.strokeRect(x+W*.27,y+W*.32,W*.46,W*.36);c.beginPath();c.moveTo(x+W*.5,y+W*.32);c.lineTo(x+W*.5,y+W*.68);c.stroke();
  for(let k=0;k<3;k++){const ph=(t*.05+k*.33+hh(i,k))%1,a=ph*Math.PI*2,rx=W*.4,ry=W*.33;Ci(c,x+W*.5+Math.cos(a)*rx,y+W*.5+Math.sin(a)*ry,W*.018,['#2f80ed','#f5c518','#e5484d'][k])}
  block(c,x+W*.25,y+W*.9,W*.5,W*.07,W*.09,'#c9ccd1','#9ea4ab');}
}
function drawRinkBuilding(c,x,y,W,t,k){
lot(c,x,y,W,'#d5dde3');RR(c,x+W*.06,y+W*.08,W*.88,W*.56,W*.2,'#7fb6d9');RR(c,x+W*.08,y+W*.1,W*.84,W*.52,W*.18,'#f4fbff');
  c.strokeStyle='#e5484d';c.lineWidth=1;c.beginPath();c.moveTo(x+W*.5,y+W*.1);c.lineTo(x+W*.5,y+W*.62);c.stroke();
  for(let k=0;k<4;k++){const a=t*.8+k*1.57;Ci(c,x+W*.5+Math.cos(a)*W*.3,y+W*.36+Math.sin(a)*W*.16,W*.025,['#e5484d','#3d8bfd','#7a5cd6','#3fb85c'][k])}
  block(c,x+W*.1,y+W*.94,W*.8,W*.1,W*.18,'#4a7fb0','#eef1f4');
}
