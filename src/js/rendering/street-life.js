function pier(c,x,y,S,dx,dy){c.save();c.translate(x+S/2,y+S/2);c.rotate(Math.atan2(dy,dx));
 Rc(c,S*.5-S*.8,-S*.14,S*.8,S*.28,'#a87b4f');for(let k=0;k<5;k++)Rc(c,S*.5-S*.8+k*S*.16,-S*.14,Math.max(1,S*.02),S*.28,'#7a5238');
 for(const yy of [-.17,.13])for(const xx of [-.2,.1])Rc(c,S*xx,S*yy,S*.05,S*.05,'#5a3d28');Ci(c,-S*.25,0,S*.05,'#ffd66b');c.restore()}
function ship(c,x,y,S,t){const b=Math.sin(t*1.5)*S*.03;RR(c,x+S*.08,y+S*.3+b,S*.84,S*.4,S*.15,'#c94f3d');Rc(c,x+S*.18,y+S*.24+b,S*.5,S*.16,'#f4f2ec');
 for(let k=0;k<3;k++)Rc(c,x+S*(.2+k*.16),y+S*.12+b,S*.13,S*.12,['#3d8bfd','#f5c518','#3fb85c'][k])}
// small trees on the sidewalk corners of ordinary roads; back ones before the cars, front ones after
// backyard pools come in many shapes
function yardPool(c,x,y,S,t,i){const pv=(hh(i,24)*15)|0;if(pv>=7){bigPool(c,null,x+S*.06,y+S*.02,S*.58,S*.34,S,t,i*3+pv);return}const wat=['#47b3ea','#3fc6e0','#5ab8f0','#2fa7d6'][(hh(i,25)*4)|0],deck=['#e9e4da','#d9c4a0','#c9ccd1','#b98a62'][(hh(i,26)*4)|0];
 const wave=(x0,x1,yy)=>{c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1;c.beginPath();for(let k=0;k<=8;k++){const px=x0+(x1-x0)*k/8,py=yy+Math.sin(t*3+k)*S*.01;k?c.lineTo(px,py):c.moveTo(px,py)}c.stroke()};
 const ring=(fx,fy)=>{Ci(c,fx,fy,S*.03,['#ff6b4a','#f5c518','#ff8fa3','#3fb85c'][i%4]);Ci(c,fx,fy,S*.013,wat)};
 const chair=(cx,cy,col)=>{Rc(c,cx,cy,S*.05,S*.1,'#fff');Rc(c,cx+S*.005,cy+S*.005,S*.04,S*.06,col)};
 if(pv===0){RR(c,x+S*.2,y+S*.1,S*.3,S*.14,S*.04,deck);RR(c,x+S*.22,y+S*.115,S*.26,S*.11,S*.04,wat);wave(x+S*.23,y+S*.47,y+S*.17);ring(x+S*(.35+Math.sin(t*.7+i)*.08),y+S*.17)}
 else if(pv===1){c.fillStyle=deck;c.beginPath();c.ellipse(x+S*.34,y+S*.18,S*.2,S*.11,0,0,7);c.fill();c.fillStyle=wat;c.beginPath();c.ellipse(x+S*.3,y+S*.18,S*.13,S*.08,0,0,7);c.ellipse(x+S*.42,y+S*.19,S*.07,S*.06,0,0,7);c.fill();
  wave(x+S*.2,y+S*.4,y+S*.18);Rc(c,x+S*.48,y+S*.08,S*.04,S*.12,'#f5c518');Rc(c,x+S*.465,y+S*.06,S*.07,S*.03,'#e5484d')}
 else if(pv===2){Rc(c,x+S*.12,y+S*.08,S*.42,S*.2,deck);Rc(c,x+S*.14,y+S*.1,S*.26,S*.1,wat);Rc(c,x+S*.14,y+S*.1,S*.1,S*.16,wat);Ci(c,x+S*.47,y+S*.2,S*.055,'#d9d4c8');Ci(c,x+S*.47,y+S*.2,S*.04,'#8fe3f0');
  for(let k=0;k<4;k++){const a=t*4+k*1.6;Ci(c,x+S*(.47+Math.cos(a)*.02),y+S*(.2+Math.sin(a)*.02),S*.007,'#fff')}wave(x+S*.15,y+S*.39,y+S*.15)}
 else if(pv===3){Ci(c,x+S*.32,y+S*.18,S*.13,'#8a9aa8');Ci(c,x+S*.32,y+S*.18,S*.115,'#d6dde3');Ci(c,x+S*.32,y+S*.18,S*.1,wat);ring(x+S*(.32+Math.sin(t*.6+i)*.04),y+S*(.18+Math.cos(t*.6+i)*.03));
  Rc(c,x+S*.44,y+S*.15,S*.03,S*.07,'#9aa3ab');Rc(c,x+S*.445,y+S*.16,S*.02,S*.01,'#fff');Rc(c,x+S*.445,y+S*.19,S*.02,S*.01,'#fff')}
 else if(pv===4){Rc(c,x+S*.08,y+S*.08,S*.52,S*.12,deck);Rc(c,x+S*.1,y+S*.095,S*.48,S*.09,wat);for(const q of [.12,.14,.16])Rc(c,x+S*.1,y+S*q,S*.48,Math.max(.5,S*.004),'rgba(255,255,255,.55)');
  const sw=(t*.15+hh(i,27))%1;Ci(c,x+S*(.12+sw*.44),y+S*.13,S*.018,'#f0c8a0');chair(x+S*.14,y+S*.22,'#ff8fa3');chair(x+S*.24,y+S*.22,'#3d8bfd')}
 else if(pv===5){RR(c,x+S*.16,y+S*.08,S*.36,S*.16,S*.02,deck);RR(c,x+S*.18,y+S*.095,S*.32,S*.13,S*.02,'#2f8fd0');RR(c,x+S*.28,y+S*.095,S*.22,S*.13,S*.02,wat);wave(x+S*.2,y+S*.48,y+S*.16);
  Rc(c,x+S*.1,y+S*.15,S*.12,S*.025,'#f2f2f2');const bob=Math.sin(t*5)*S*.004;Rc(c,x+S*.2,y+S*.15+bob,S*.02,S*.025,'#3d8bfd');
  withBB(c,x+S*.56,y+S*.28,()=>{Rc(c,x+S*.555,y+S*.12,S*.01,S*.16,'#888');c.fillStyle=['#e5484d','#f5c518','#3fb85c'][i%3];c.beginPath();c.moveTo(x+S*.48,y+S*.13);c.quadraticCurveTo(x+S*.56,y+S*.05,x+S*.64,y+S*.13);c.fill()})}
 else{Rc(c,x+S*.1,y+S*.07,S*.46,S*.2,'#a0703f');for(let k=0;k<6;k++)Rc(c,x+S*.1,y+S*(.08+k*.033),S*.46,Math.max(.5,S*.004),'rgba(0,0,0,.15)');
  RR(c,x+S*.14,y+S*.1,S*.24,S*.13,S*.06,wat);wave(x+S*.15,y+S*.37,y+S*.16);c.fillStyle='rgba(120,200,140,.9)';Ci(c,x+S*.45,y+S*.14,S*.05,'#3fa860');Ci(c,x+S*.5,y+S*.21,S*.04,'#2f8a3f');chair(x+S*.42,y+S*.18,'#f5c518');ring(x+S*(.26+Math.sin(t*.7+i)*.06),y+S*.165)}}
function streetTrees(c,i,x,y,S,front){const v=hh(i,41);if(v<.15)return;const [mN,mE,mS,mW]=roadMerge(i);for(const [u,w] of v<.55?[[.13,.13],[.87,.87]]:[[.87,.13],[.13,.87]]){if((GM[1]*(u-.5)+GM[3]*(w-.5)>0)!==!!front)continue;if(w<.5&&mN||w>.5&&mS||u<.5&&mW||u>.5&&mE)continue; /* no trees in the middle of a wide road */treeAt(c,x+S*u,y+S*w,S*.075,hh(i,42)<.5?3:0)}}
function cars(c,x,y,S,t,i){const cg=M.cong[i]/50,xx=i%COLS,yy=(i/COLS)|0,jam=cg>1;
 const av=den[i],n=Math.min(av?14:8,Math.max(1,Math.round(cg*(av?9:5)))),hz=[[1,0],[-1,0]].some(([a,b])=>{const j=T(xx+a,yy+b);return j>=0&&kind[j]===1}),
  vt=[[0,1],[0,-1]].some(([a,b])=>{const j=T(xx+a,yy+b);return j>=0&&kind[j]===1}),sp=jam?.04:.7/(1+cg*2.5);
 /* highways are two squares wide: run along the longer stretch, each square one carriageway going one way */
 let hwH=-1,hwD=1;if(av===2){const run=(a,b)=>{let n=0;for(let k=1;k<5;k++){const j=T(xx+a*k,yy+b*k);if(j<0||kind[j]!==1||den[j]!==2)break;n++}return n};hwH=run(1,0)+run(-1,0)>=run(0,1)+run(0,-1)?1:0;
  const isH=j=>j>=0&&kind[j]===1&&den[j]===2,p1=hwH?T(xx,yy+1):T(xx+1,yy),p0=hwH?T(xx,yy-1):T(xx-1,yy);hwD=isH(p1)?-1:isH(p0)?1:0} /* a lone (old one-square) highway keeps both directions */
 if(jam){c.fillStyle='rgba(229,72,77,.18)';c.fillRect(x,y,S,S)} // jammed roads glow red
 for(let k=0;k<n;k++){const ln=k%2,h2=hwH>=0?hwH===1:hz&&(!vt||(k>>1)%2===0),dirn=hwH>=0&&hwD?hwD:ln?-1:1,jit=jam?Math.sin(t*2+k)*.01:0,
  f=((t*sp*dirn+(k>>1)/Math.ceil(n/2)+hh(i,k)*(jam?.1:1)+jit)%1+1)%1,col=['#e5484d','#3d8bfd','#f5c518','#f4f2ec','#3fb85c','#7a5cd6','#ff8a3d'][(i+k)%7];
  const q=(k>>2)%2,L=S*.18,Wd=S*.11,cx=h2?x+f*S:x+S*(hwH>=0&&hwD?(ln?.68:.32):av?(ln?.6+.2*q:.4-.2*q):(ln?.61:.39)),cy=h2?y+S*(hwH>=0&&hwD?(ln?.68:.32):av?(ln?.4-.2*q:.6+.2*q):(ln?.39:.61)):y+f*S,w=h2?L:Wd,hgt=h2?Wd:L,bx=cx-w/2,by=cy-hgt/2;
  c.fillStyle='rgba(0,0,0,.2)';c.fillRect(bx+S*.02,by+S*.03,w,hgt);c.fillStyle=col;c.fillRect(bx,by,w,hgt);
  c.fillStyle=shade(col,-.25);c.fillRect(h2?bx+w*.28:bx+w*.12,h2?by+hgt*.12:by+hgt*.28,h2?w*.44:w*.76,h2?hgt*.76:hgt*.44); // roof
  const fx=h2?(dirn>0?bx+w:bx):cx,fy=h2?cy:(dirn>0?by+hgt:by),rx=h2?(dirn>0?bx:bx+w):cx,ry=h2?cy:(dirn>0?by:by+hgt);
  const L2=S*.05;if(NIGHT){c.fillStyle='#fff6c2';c.fillRect(fx-L2/2,fy-L2/2,L2,L2)}
  if(jam||cg>.8){c.fillStyle=(t*3+k|0)%2||jam?'#ff2a2a':'#a33';c.fillRect(rx-L2/2,ry-L2/2,L2,L2)}}}
function poleAt(c,i,x,y,S){const xx=i%COLS,yy=(i/COLS)|0,pt=(a,b)=>{const p=P(a,b);return [p,[p[0],p[1]-S*.5*ZK]]},[b0,tp]=pt(x+S*.25,y+S*.25);setM(c,SCR);
 c.strokeStyle='#3a3a3a';c.lineWidth=Math.max(1,S*.025);
 for(const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]){const j=T(xx+dx,yy+dy);if(j<0)continue;
  if(pline[j]&&(dx>0||dy>0)){const q=pt(x+S*.25+dx*S,y+S*.25+dy*S)[1];c.beginPath();c.moveTo(tp[0],tp[1]);c.quadraticCurveTo((tp[0]+q[0])/2,(tp[1]+q[1])/2+S*.1,q[0],q[1]);c.stroke()}
  else if(!pline[j]&&(kind[j]===3||kind[j]===4)){const q=P(x+S*(.25+dx*.55),y+S*(.25+dy*.55),S*.28);c.beginPath();c.moveTo(tp[0],tp[1]);c.lineTo(q[0],q[1]);c.stroke()}}
 c.fillStyle='#7a5238';c.fillRect(tp[0]-S*.03,tp[1],S*.06,b0[1]-tp[1]);c.fillStyle='#5a3d28';c.fillRect(tp[0]-S*.12,tp[1]+S*.03,S*.24,S*.04);
 c.fillStyle='#9ad';c.fillRect(tp[0]-S*.11,tp[1]+S*.01,S*.03,S*.03);c.fillRect(tp[0]+S*.08,tp[1]+S*.01,S*.03,S*.03)}
