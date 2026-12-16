// small street-level details on homes and offices (drawn before the building so it hides them when in front)
/* small things in the side yard of a house: shed, barbecue, greenhouse, dog kennel, hot tub, chicken coop, vegetable beds, swing seat */
function yardExtra(c,x,y,S,i,t,l){const v=(hh(i,141)*9)|0,lw2=Math.max(.7,S*.012);if(hh(i,142)<.15)return;
 if(v===0){box3(c,x,y,S*.13,S*.1,0,S*.08,'#c9a27e','#a0703f',1);gable(c,x,y,S*.13,S*.1,S*.08,S*.05,'#6b4a30','#5a3d22','#a0703f')}
 else if(v===1){Rc(c,x,y,S*.18,S*.14,'#d9cfb8');cyl(c,x+S*.05,y+S*.05,S*.03,S*.07,'#333');for(let k=0;k<2;k++)box3(c,x+S*(.09+k*.05),y+S*.08,S*.035,S*.035,0,S*.035,'#f2f2f2','#ccc',0);if((t*2|0)%2){const q=P(x+S*.05,y+S*.05,S*.09);scr(c,()=>smoke(c,q[0],q[1],S*.5,t+i,'#bbb',.4))}}
 else if(v===2){box3(c,x,y,S*.16,S*.1,0,S*.08,'rgba(200,235,250,.7)','rgba(160,210,235,.7)',0);gable(c,x,y,S*.16,S*.1,S*.08,S*.04,'#dff4fb','#c6e8f5','#bfe3f5');for(let k=0;k<3;k++)Ci(c,x+S*(.03+k*.05),y+S*.05,S*.02,'#3fa860')}
 else if(v===3){box3(c,x,y,S*.08,S*.07,0,S*.05,'#c0392b','#a0302a',1);gable(c,x,y,S*.08,S*.07,S*.05,S*.03,'#6b4a30','#5a3d22','#c0392b');const dx=Math.sin(t*1.3+i)*S*.04;box3(c,x+S*.11+dx,y+S*.05,S*.05,S*.025,0,S*.03,['#8a5f3a','#f2e8d5','#333'][i%3],'#6b4a30',0)}
 else if(v===4&&l>=2){Rc(c,x,y,S*.18,S*.14,'#c9a27e');cyl(c,x+S*.09,y+S*.07,S*.06,S*.04,'#a0703f');Ci(c,x+S*.09,y+S*.07,S*.05,'#7fd3ff')}
 else if(v===5){box3(c,x,y,S*.1,S*.07,0,S*.07,'#e8d5a3','#c9a27e',1);gable(c,x,y,S*.1,S*.07,S*.07,S*.03,'#a0302a','#8a2a24','#c9a27e');for(let k=0;k<3;k++)Ci(c,x+S*(.12+Math.sin(t+k*2)*.02),y+S*(.03+k*.04),S*.015,k%2?'#fff':'#c97f5a')}
 else if(v===6){for(let k=0;k<3;k++){box3(c,x+k*S*.06,y,S*.05,S*.13,0,S*.025,'#8a5f3a','#6b4a30',0);for(let m=0;m<3;m++)Ci(c,x+k*S*.06+S*.025,y+S*(.025+m*.04),S*.012,['#3fa860','#e5484d','#f5c518'][(k+m)%3])}}
 else if(v===7){for(const [a,b] of [[0,0],[.14,0]])seg(c,P(x+S*a,y+S*.05,0),P(x+S*a,y+S*.05,S*.1),'#6b4a30',lw2);seg(c,P(x,y+S*.05,S*.1),P(x+S*.14,y+S*.05,S*.1),'#6b4a30',lw2);
  const sw=Math.sin(t*2+i)*S*.015;box3(c,x+S*.03,y+S*.04+sw,S*.08,S*.03,S*.04,S*.01,'#e5484d','#c0392b',0)}
 else{seg(c,P(x+S*.05,y+S*.05,0),P(x+S*.05,y+S*.05,S*.22),'#ddd',lw2);const fl=Math.sin(t*3+i)*S*.01;box3(c,x+S*.05,y+S*.05,S*.07,S*.005,S*.17+fl,S*.045,['#3d8bfd','#e5484d','#3fb85c','#f5c518'][i%4],['#3d8bfd','#e5484d','#3fb85c','#f5c518'][i%4],0)}}
/* little 3D street things around apartments, shops and offices */
const CARC=['#e5484d','#3d8bfd','#f5c518','#f2f2f2','#333a44','#3fb85c','#9aa3ab','#7a5cd6'];
function zDot(c,x,y,z,r,f){const q=P(x,y,z);scr(c,()=>{c.fillStyle=f;c.beginPath();c.arc(q[0],q[1],Math.max(.5,r),0,7);c.fill()})}
function zCar3(c,px,py,S,col,vert){const L=S*.16,Wd=S*.08,w=vert?Wd:L,d=vert?L:Wd;box3(c,px,py,w,d,S*.01,S*.04,col,shade(col,.2),1);box3(c,px+(vert?Wd*.12:L*.25),py+(vert?L*.25:Wd*.12),vert?Wd*.76:L*.5,vert?L*.5:Wd*.76,S*.05,S*.03,'#bfe0f5',shade(col,.1),0)}
function zUmb(c,px,py,S,col,t){seg(c,P(px,py,0),P(px,py,S*.11),'#ddd',Math.max(.6,S*.01));const pts=[];for(let k=0;k<8;k++){const a=k/8*Math.PI*2;pts.push(P(px+Math.cos(a)*S*.06,py+Math.sin(a)*S*.06,S*.1))}const tp=P(px,py,S*.13);scr(c,()=>{poly(c,pts,col);poly(c,[pts[0],pts[2],tp],shade(col,.12));poly(c,[pts[4],pts[6],tp],shade(col,-.05))});
 box3(c,px-S*.03,py-S*.03,S*.06,S*.06,S*.035,S*.008,'#f2f2f2','#ccc',0);for(const a of [-1,1])box3(c,px+a*S*.05-S*.012,py-S*.012,S*.024,S*.024,0,S*.03,'#8a5f3a','#6b4a30',0)}
function zStop(c,px,py,S){box3(c,px,py,S*.18,S*.05,0,S*.13,'rgba(190,225,245,.55)','rgba(150,200,230,.55)',0);box3(c,px-S*.01,py-S*.01,S*.2,S*.07,S*.13,S*.015,'#3d8bfd','#2f6fd0',0);seg(c,P(px+S*.22,py,0),P(px+S*.22,py,S*.16),'#777',Math.max(.6,S*.01));zDot(c,px+S*.22,py,S*.17,S*.025,'#3d8bfd')}
function zmore(c,k,x,y,S,i,t,l){const v=hh(i,151),v2=hh(i,152),v3=hh(i,153),cc=n=>CARC[(hh(i,160+n)*CARC.length)|0];
 if(k==='apt'){/* parking bay, playground corner, bus stop, laundry, bikes */
  if(v<.55){Rc(c,x+S*.04,y+S*.83,S*.5,S*.14,'#8c9096');for(let n=0;n<3;n++){Rc(c,x+S*(.05+n*.165),y+S*.83,S*.008,S*.14,'#f2f2f2');if(hh(i,170+n)<.75)zCar3(c,x+S*(.08+n*.165),y+S*.85,S,cc(n),1)}}
  else if(v<.8){RR(c,x+S*.05,y+S*.84,S*.3,S*.12,S*.03,'#ecd9a4');box3(c,x+S*.08,y+S*.86,S*.05,S*.05,0,S*.1,'#e5484d','#c0392b',0);seg(c,P(x+S*.13,y+S*.9,S*.1),P(x+S*.2,y+S*.92,0),'#f5c518',Math.max(1,S*.02));const sw=Math.sin(t*3+i)*.03;
   for(const a of [.24,.32])seg(c,P(x+S*a,y+S*.88,0),P(x+S*a,y+S*.88,S*.1),'#555',Math.max(.6,S*.01));seg(c,P(x+S*.28,y+S*.88,S*.1),P(x+S*(.28+sw),y+S*.92,S*.03),'#555',Math.max(.5,S*.008))}
  else zStop(c,x+S*.08,y+S*.86,S);
  if(v2<.4){seg(c,P(x+S*.9,y+S*.3,S*.1),P(x+S*.9,y+S*.7,S*.1),'#999',Math.max(.5,S*.006));for(let n=0;n<4;n++)box3(c,x+S*.895,y+S*(.33+n*.09),S*.01,S*.04,S*.05,S*.045,['#e5484d','#fff','#3d8bfd','#f5c518'][(n+i)%4],['#e5484d','#fff','#3d8bfd','#f5c518'][(n+i)%4],0)}
  if(v3<.5)for(let n=0;n<2;n++)zBike(c,x+S*(.62+n*.07),y+S*.92,S,cc(n+4))}
 else if(k==='shop'){/* café tables, sandwich board, delivery van, flower stall */
  if(v<.45){for(let n=0;n<2;n++)zUmb(c,x+S*(.15+n*.2),y+S*.93,S,['#e5484d','#3fb85c','#3d8bfd','#f5c518','#f28ab2'][(i+n)%5],t)}
  else if(v<.7){box3(c,x+S*.06,y+S*.88,S*.22,S*.09,0,S*.1,'#f2f2f2',cc(1),1);box3(c,x+S*.2,y+S*.88,S*.07,S*.09,0,S*.07,'#f2f2f2','#bfe0f5',0)}
  else{box3(c,x+S*.08,y+S*.9,S*.16,S*.06,0,S*.05,'#8a5f3a','#6b4a30',0);for(let n=0;n<6;n++)zDot(c,x+S*(.1+n*.025),y+S*.92,S*.06,S*.014,['#e5484d','#f5c518','#f28ab2','#fff'][n%4])}
  if(v2<.6){const bx=x+S*.62,by=y+S*.93;box3(c,bx,by,S*.04,S*.025,0,S*.07,'#333','#222',0);zDot(c,bx+S*.02,by,S*.05,S*.01,'#fff')}
  if(v3<.45)zCar3(c,x+S*.75,y+S*.88,S,cc(2),0)}
 else if(k==='office'){/* plaza fountain or sculpture, taxis, food truck, flags */
  if(v<.4){cyl(c,x+S*.5,y+S*.91,S*.07,S*.03,'#d8d2c2');zDot(c,x+S*.5,y+S*.91,S*.031,S*.045,'#4aa8de');seg(c,P(x+S*.5,y+S*.91,S*.03),P(x+S*.5,y+S*.91,S*(.08+Math.sin(t*6)*.01)),'#cfe8f8',Math.max(1,S*.015))}
  else if(v<.7){box3(c,x+S*.46,y+S*.88,S*.06,S*.06,0,S*.04,'#c9ccd1','#9ea4ab',0);const a=t*.3+i;for(let n=0;n<3;n++)box3(c,x+S*(.47+Math.cos(a+n*2)*.01),y+S*(.89+Math.sin(a+n*2)*.01),S*.04,S*.04,S*(.04+n*.05),S*.05,['#e5484d','#f5c518','#3d8bfd'][(n+i)%3],shade(['#e5484d','#f5c518','#3d8bfd'][(n+i)%3],.2),0)}
  else{box3(c,x+S*.42,y+S*.86,S*.2,S*.09,0,S*.1,cc(3),shade(cc(3),.2),1);box3(c,x+S*.44,y+S*.86,S*.12,S*.01,S*.05,S*.04,'#ffd23f','#ffd23f',0)}
  if(v2<.6)zCar3(c,x+S*.74,y+S*.9,S,'#f5c518',0);
  if(v3<.5)for(let n=0;n<3;n++){seg(c,P(x+S*(.08+n*.04),y+S*.9,0),P(x+S*(.08+n*.04),y+S*.9,S*.25),'#ddd',Math.max(.6,S*.01));box3(c,x+S*(.08+n*.04),y+S*.9,S*.035,S*.003,S*.2,S*.035,['#e5484d','#3d8bfd','#3fb85c'][n],['#e5484d','#3d8bfd','#3fb85c'][n],0)}}}
function zprops(c,kind2,x,y,S,i,t){const v=hh(i,131);
 if(kind2==='house'){seg(c,P(x+S*.66,y+S*.95,0),P(x+S*.66,y+S*.95,S*.07),'#6b4a30',Math.max(.8,S*.012));box3(c,x+S*.64,y+S*.93,S*.04,S*.03,S*.07,S*.03,'#e5484d','#c0392b',0);
  if(v>.3)zBins(c,x+S*.86,y+S*.9,S);if(v>.6)seg(c,P(x+S*.05,y+S*.97,S*.04),P(x+S*.6,y+S*.97,S*.04),'#ffffff',Math.max(.8,S*.012))}
 else if(kind2==='apt'){zBench(c,x+S*.08,y+S*.9,S);if(v>.25){zBike(c,x+S*.3,y+S*.93,S,'#e5484d');zBike(c,x+S*.38,y+S*.93,S,'#3d8bfd')}zLamp(c,x+S*.06,y+S*.08,S,S*.22);if(v>.5)zBins(c,x+S*.84,y+S*.08,S);if(v>.7)zPlanter(c,x+S*.5,y+S*.88,S,i)}
 else if(kind2==='office'){zPlanter(c,x+S*.06,y+S*.86,S,i);zPlanter(c,x+S*.86,y+S*.06,S,i+1);zLamp(c,x+S*.06,y+S*.08,S,S*.24);zLamp(c,x+S*.92,y+S*.92,S,S*.24);
  if(v>.4)for(let k=0;k<3;k++)cbFlag(c,x+S*(.3+k*.1),y+S*.95,S*.3,['#e5484d','#3d8bfd','#f5c518'][k],t+k,S)}}
function lhouseZ(c,x,y,w,d,h,wall,r0,r1,i,l,t,sty){const S2=S,wl=tc_(wall),fd=()=>GM[3]>0?y+d+w*.035:y-w*.035;
 if(sty===26){const wood=tc_('#a0703f');box3(c,x,y,w,d,0,h*.2,wood,wood,1);gable(c,x,y,w,d,h*.2,h*1.7,'#4a4e57','#3a3f4a','#a0703f');const fy=fd();setM(c,SCR);
  poly(c,[P(x+w*.25,fy,h*.25),P(x+w*.75,fy,h*.25),P(x+w*.5,fy,h*1.5)],'#9cc8e8');box3(c,x-w*.05,y+d,w*1.1,d*.35,0,h*.12,'#c9a27e','#a0703f',0)}
 else if(sty===27){box3(c,x,y,w,d,0,h*.8,wl,wl,1);box3(c,x-w*.1,y-d*.1,w*1.2,d*1.2,h*.8,h*.07,'#4a4e57','#3a3f4a',0);faceDo(c,x,y,w,d,()=>{c.fillStyle='#9cc8e8';c.fillRect(x+w*.08,y+d-h*.7,w*.55,h*.55);c.fillStyle='#e6a23c';c.fillRect(x+w*.72,y+d-h*.6,w*.16,h*.6)});
  for(const [a,b] of [[1.05,.1],[1.45,.1],[1.05,.9],[1.45,.9]])seg(c,P(x+w*a,y+d*b,0),P(x+w*a,y+d*b,h*.65),'#7d868f',Math.max(.8,S2*.01));box3(c,x+w*1.02,y,w*.48,d,h*.65,h*.05,'#5d6670','#4a5560',0)}
 else if(sty===28){const tw=w*.65;box3(c,x,y,tw,d,0,h*.9,wl,wl,1);setM(c,SCR);poly(c,[P(x,y,h*.9),P(x+tw,y,h*1.25),P(x+tw,y+d,h*1.25),P(x,y+d,h*.9)],tc_(r0));faceDo(c,x,y,tw,d,()=>{c.fillStyle='#9cc8e8';c.fillRect(x+tw*.15,y+d-h*.7,tw*.35,h*.4);c.fillStyle='#6b4a30';c.fillRect(x+tw*.62,y+d-h*.7,tw*.22,h*.7)});
  box3(c,x+tw,y+d*.1,w*.45,d*.8,0,h*.12,'#c9a27e','#a0703f',0);for(let k=0;k<5;k++)if((t*2+k)%3<2||!NIGHT)cbLamp(c,x+tw+w*.08*k,y+d*.12,h*.55,['#ffd23f','#ff8fa3','#7fd3ff'][k%3],1,S2)}
 else if(sty===29){const D=DS();D.add(x+w/2,y+d/2,()=>{box3(c,x,y,w,d,0,h,wl,wl,1);gable(c,x,y,w,d,h,h*.7,r0,r1,wall);owins(c,x,y,w,d,0,h,1,'#f3e6c4');faceDo(c,x,y,w,d,()=>{c.fillStyle='#fff';c.fillRect(x,y+d-h*.52,w,Math.max(1,h*.05));c.fillRect(x,y+d-h,w,Math.max(1,h*.05))})});
  const tr=Math.min(w,d)*.22,tx=x+w+tr*.2,ty=y+d+tr*.2;D.add(tx,ty+tr,()=>{cyl(c,tx,ty,tr,h*1.25,wl);zCone(c,tx,ty,tr*1.15,h*1.25,h*.7,r0)});
  D.add(x+w*.3,y+d+d*.2,()=>{box3(c,x+w*.05,y+d,w*.55,d*.25,h*.45,h*.05,'#fff','#e6e8ea',0);for(const a of [.07,.58])seg(c,P(x+w*a,y+d*1.22,0),P(x+w*a,y+d*1.22,h*.45),'#fff',Math.max(.8,S2*.012))});D.run()}
 else if(sty===30){box3(c,x,y,w,d,0,h*.7,wl,wl,1);gable(c,x,y,w,d,h*.7,h*.75,r0,r1,wall);owins(c,x,y,w,d,0,h*.7,1,'#9cc8e8');
  for(const a of [.2,.62]){const dx=x+w*a,dw=w*.18,dz=h*.85;box3(c,dx,y+d*.62,dw,d*.24,h*.7,dz-h*.7+h*.2,wl,wl,0);gable(c,dx,y+d*.62,dw,d*.24,dz+h*.2,h*.15,r0,r1,wall)}box3(c,x+w*.85,y+d*.3,w*.1,d*.15,h*.9,h*.5,'#9a5a3c','#7d4a30',0)}
 else if(sty===31){for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]])seg(c,P(x+w*a,y+d*b,0),P(x+w*a,y+d*b,h*.5),'#8a5a3c',Math.max(1,S2*.02));box3(c,x,y,w,d,h*.5,h*.75,wl,wl,1);gable(c,x,y,w,d,h*1.25,h*.45,r0,r1,wall);owins(c,x,y,w,d,h*.5,h*.75,1,'#9cc8e8');
  seg(c,P(x+w*.8,y+d*1.4,0),P(x+w*.8,y+d,h*.5),'#a0703f',Math.max(1,S2*.025));box3(c,x-w*.02,y+d,w*1.04,d*.2,h*.5,h*.03,'#c9a27e','#a0703f',0)}
 else if(sty===32){const st2=tc_('#b8ad9a');box3(c,x,y,w,d,0,h*.6,'#6fbf4a',st2,1);faceDo(c,x,y,w,d,()=>{c.fillStyle='#9cc8e8';for(const a of [.25,.75]){c.beginPath();c.arc(x+w*a,y+d-h*.32,h*.15,0,7);c.fill()}c.fillStyle='#6b4a30';c.fillRect(x+w*.45,y+d-h*.5,w*.1,h*.5)});
  for(let k=0;k<4;k++)cyl(c,x+w*(.2+k*.2),y+d*(.3+(k%2)*.4),w*.07,h*.04,['#3fa860','#2f8a3f','#f5c518','#ff8fa3'][k],1,h*.6)}
 else{const D=DS(),w2=w*.52,c2=tc_(['#c97f5a','#7fa8c9','#e0c97a','#9db59a'][(hh(i,34)*4)|0]);for(const [ox,col] of [[0,wl],[w2,c2]])D.add(x+ox+w2/2,y+d/2,()=>{box3(c,x+ox,y,w2,d,0,h*1.1,col,col,1);gable(c,x+ox,y,w2,d,h*1.1,h*.5,r0,r1,col===wl?wall:'#c97f5a');owins(c,x+ox,y,w2,d,0,h*1.1,1,'#f3e6c4');
   box3(c,x+ox+w2*.7,y+d*.25,w2*.16,d*.18,h*1.3,h*.45,'#8a5a3c','#6b4430',0);const q=P(x+ox+w2*.78,y+d*.34,h*1.8);scr(c,()=>smoke(c,q[0],q[1],S2,t+ox,'#e8e8e8',.25))});D.run()}}
function aptZ(c,bx,by,bw,bd,th,seed,l,t,sty){const S2=S,br=ABR[(hh(seed,94)*ABR.length)|0],rf=ARF[(hh(seed,93)*ARF.length)|0];
 const blink=(px,py,z)=>{if(l>=3&&(t*1.5+seed|0)%2){const q=P(px,py,z);scr(c,()=>{c.fillStyle='#ff3b30';c.fillRect(q[0]-1.5,q[1]-1.5,3,3)})}};
 if(sty===25){const n=Math.max(3,Math.round(th/S2*2.2)),fh=th/n,cA=tc_(br),cB=tc_(shade(br,.15));for(let k=0;k<n;k++){const o=(k%2?1:-1)*bw*.07;box3(c,bx+o,by-o,bw,bd,k*fh,fh*.96,rf,k%2?cA:cB,1);owins(c,bx+o,by-o,bw,bd,k*fh,fh*.9,1,'#cfe8f8')}}
 else if(sty===26){const cx=bx+bw/2,cy=by+bd/2,r=Math.min(bw,bd)*.5,col=tc_(br);cyl(c,cx,cy,r,th,col);const n=Math.max(3,Math.round(th/(r*1.2)));for(let k=1;k<n;k++)zRing(c,cx,cy,r*1.01,th*k/n,'#f2f4f6',Math.max(1.5,S2*.05));
  cyl(c,cx,cy,r*.6,S2*.1,rf,1,th);blink(cx,cy,th+S2*.12)}
 else if(sty===27){const n=4,fh=th/n;for(let k=0;k<n;k++){const dd=bd*(1-k*.2);box3(c,bx,by,bw,dd,k*fh,fh,rf,tc_(br),1);owins(c,bx,by,bw,dd,k*fh,fh,1,'#cfe8f8');if(k<n-1)box3(c,bx,by+dd-bd*.2,bw,bd*.06,(k+1)*fh,S2*.03,'#3fa860','#2f8a3f',0)}}
 else if(sty===28){const con=tc_('#a9a59c');box3(c,bx,by,bw,bd,0,th,'#8f8b82',con,1);faceDo(c,bx,by,bw,bd,()=>{const rows=Math.max(2,Math.round(th/S2*4)),cols=4;for(let r=0;r<rows;r++)for(let q=0;q<cols;q++){c.fillStyle='#4a4a48';c.fillRect(bx+bw*(q+.15)/cols,by+bd-th*(r+.75)/rows,bw*.7/cols,th*.5/rows);c.fillStyle=NIGHT&&hh(seed+r,q)>.5?'#ffd66b':'#7f98b3';c.fillRect(bx+bw*(q+.22)/cols,by+bd-th*(r+.7)/rows,bw*.56/cols,th*.36/rows)}});
  box3(c,bx+bw*.15,by+bd*.2,bw*.3,bd*.3,th,S2*.14,'#8f8b82',con,0);box3(c,bx+bw*.6,by+bd*.5,bw*.25,bd*.3,th,S2*.08,'#8f8b82',con,0)}
 else if(sty===29){const wood=tc_('#c9a27e');box3(c,bx,by,bw,bd,0,th,rf,wood,1);owins(c,bx,by,bw,bd,0,th,1,'#cfe8f8');faceDo(c,bx,by,bw,bd,()=>{const n=Math.max(2,Math.round(th/S2*3));for(let k=1;k<=n;k++){const yy=by+bd-th*k/n+th*.02;c.fillStyle='#ffffff';c.fillRect(bx,yy,bw,Math.max(1,S2*.02));
   for(let m=0;m<6;m++){c.fillStyle=['#3fa860','#2f8a3f','#6ccd52'][(m+k)%3];c.beginPath();c.arc(bx+bw*(m+.5)/6,yy-S2*.015,Math.max(1.2,S2*.03),0,7);c.fill()}}});box3(c,bx+bw*.1,by+bd*.1,bw*.8,bd*.8,th,S2*.03,'#6fbf4a','#3fa860',0)}
 else if(sty===30){const D=DS(),tw=bw*.4,h2=th*.85;for(const [ox,hh3] of [[0,th],[bw-tw,h2]])D.add(bx+ox+tw/2,by+bd/2,()=>{box3(c,bx+ox,by,tw,bd,0,hh3,rf,tc_(br),1);owins(c,bx+ox,by,tw,bd,0,hh3,0,'#cfe8f8');blink(bx+ox+tw/2,by+bd/2,hh3+S2*.05)});
  D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx+tw,by+bd*.3,bw-2*tw,bd*.4,th*.55,S2*.16,'#dfe6ee','#9fc8ea',1)});D.run()}
 else if(sty===31){const brick=tc_('#a0583f');box3(c,bx,by,bw,bd,0,th,rf,brick,1);owins(c,bx,by,bw,bd,0,th,1,'#f3e6c4');faceDo(c,bx,by,bw,bd,()=>{const n=Math.max(2,Math.round(th/S2*3));c.strokeStyle='#222';c.lineWidth=Math.max(.8,S2*.012);c.beginPath();
   for(let k=0;k<n;k++){const y1=by+bd-th*k/n,y2=by+bd-th*(k+1)/n;c.moveTo(bx+bw*.62,y1-th*.02);c.lineTo(bx+bw*.9,y1-th*.02);c.moveTo(bx+bw*(k%2?.62:.9),y1-th*.02);c.lineTo(bx+bw*(k%2?.9:.62),y2)}c.stroke()});
  const wx=bx+bw*.3,wy=by+bd*.4;for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])seg(c,P(wx+a*bw*.07,wy+b*bd*.07,th),P(wx+a*bw*.07,wy+b*bd*.07,th+S2*.12),'#555',Math.max(.8,S2*.012));cyl(c,wx,wy,bw*.1,S2*.16,'#8a5a3c',0,th+S2*.12);zCone(c,wx,wy,bw*.11,th+S2*.28,S2*.07,'#6b4430')}
 else{const gl=tc_('#7fb4d8');box3(c,bx,by,bw,bd,0,th,rf,gl,1);faceDo(c,bx,by,bw,bd,()=>{c.strokeStyle='#e6ecf3';c.lineWidth=Math.max(1,S2*.02);const n=Math.max(2,Math.round(th/(bw*.6)));c.beginPath();for(let k=-n;k<=n*2;k++){const y0=by+bd-th*k/n;c.moveTo(bx,y0);c.lineTo(bx+bw,y0-th/n*1.2);c.moveTo(bx+bw,y0);c.lineTo(bx,y0-th/n*1.2)}c.save();c.rect(bx,by+bd-th,bw,th);c.clip();c.stroke();c.restore()});
  setM(c,SCR);poly(c,[P(bx,by,th),P(bx+bw,by,th+S2*.15),P(bx+bw,by+bd,th+S2*.15),P(bx,by+bd,th)],tc_('#dfe6ee'));blink(bx+bw,by+bd/2,th+S2*.2)}}
function shopZ(c,x,y,S,i,l,t,sty){const hf=l===2?1.5:1,aw=SHOPA[(hh(i,62)*SHOPA.length)|0],rf=SHOPR[(hh(i,65)*SHOPR.length)|0];lotSurface(c,x+S*.03,y+S*.03,S*.94,S*.94,'#e4e0d6');
 const D=DS(),bx=x+S*.14,by=y+S*.24,bw=S*.72,bd=S*.46,h=S*.26*hf,front=(fn)=>faceDo(c,bx,by,bw,bd,fn),fy=by+bd;
 const base=(top,side,glass)=>{box3(c,bx,by,bw,bd,0,h,top,tc_(side),1);front(()=>{c.fillStyle=glass||'#bfe0f5';c.fillRect(bx+bw*.08,fy-h*.6,bw*.5,h*.45);c.fillStyle='#5b4636';c.fillRect(bx+bw*.7,fy-h*.62,bw*.16,h*.62)})};
 const sign=(txt,col,bg)=>front(()=>{c.fillStyle=bg;c.fillRect(bx+bw*.05,fy-h*.95,bw*.9,h*.22);c.fillStyle=col;c.font='700 '+Math.max(5,h*.17)+'px Fredoka';c.textAlign='center';c.fillText(txt,bx+bw/2,fy-h*.79)});
 if(sty===25){D.add(bx+bw/2,by+bd/2,()=>{base(rf,'#f4f6f8');sign('PHARMACY','#fff','#2f8a3f')});const px=x+S*.88,py=y+S*.9;D.add(px,py,()=>{seg(c,P(px,py,0),P(px,py,S*.38),'#7d868f',Math.max(.8,S*.012));const q=P(px,py,S*.42);scr(c,()=>{c.fillStyle=(t*2|0)%2?'#3fb85c':'#2f8a3f';const u=Math.max(2,S*.03);c.fillRect(q[0]-u,q[1]-u*3,u*2,u*6);c.fillRect(q[0]-u*3,q[1]-u,u*6,u*2)})})}
 else if(sty===26){D.add(bx+bw/2,by+bd/2,()=>{base(rf,'#e8c9a0','#ffe8b8');front(()=>{for(let k=0;k<8;k++){c.fillStyle=k%2?'#fff':'#c96f4a';c.fillRect(bx+bw*k/8,fy-h*.78,bw/8,h*.14)}c.fillStyle='#d9a45a';c.beginPath();c.ellipse(bx+bw/2,fy-h*.9,bw*.14,h*.09,0,0,7);c.fill()});
  box3(c,bx+bw*.8,by+bd*.2,bw*.1,bd*.18,h,h*.5,'#a0583f','#8b4a35',0);const q=P(bx+bw*.85,by+bd*.3,h*1.55);scr(c,()=>smoke(c,q[0],q[1],S,t+i,'#f0f0f0',.35))})}
 else if(sty===27){D.add(bx+bw/2,by+bd/2,()=>{base(rf,'#bfe3d5');sign('PETS','#fff','#14a3a3');front(()=>{c.fillStyle='#64b8ec';c.beginPath();c.arc(bx+bw*.33,fy-h*.35,h*.14,0,7);c.fill();c.fillStyle='#ff8a3c';const f=Math.sin(t*2+i)*h*.06;c.beginPath();c.ellipse(bx+bw*.33+f,fy-h*.35,h*.05,h*.03,0,0,7);c.fill()})})}
 else if(sty===28){D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h*1.2,rf,tc_('#d9d2c4'),1);faceDo(c,bx,by,bw,bd,()=>{c.fillStyle='#e8762c';c.fillRect(bx,fy-h*1.2,bw,h*.25);c.fillStyle='#fff';c.font='700 '+Math.max(5,h*.18)+'px Fredoka';c.textAlign='center';c.fillText('HARDWARE',bx+bw/2,fy-h*1.02);c.fillStyle='#5a6a7a';c.fillRect(bx+bw*.3,fy-h*.6,bw*.4,h*.6)})});
  for(let k=0;k<3;k++){const lx=x+S*(.1+k*.06),ly=y+S*.8;D.add(lx,ly,()=>box3(c,lx,ly,S*.05,S*.14,0,S*(.05+k*.02),'#e0c08a','#c9a27e',0))}}
 else if(sty===29){D.add(bx+bw/2,by+bd/2,()=>{base(rf,'#e6f0fa','#ffffff');sign('LAUNDRY','#3d8bfd','#ffffff');front(()=>{for(let k=0;k<4;k++){const cx=bx+bw*(.12+k*.15),cy=fy-h*.35;c.fillStyle='#9aa3ab';c.beginPath();c.arc(cx,cy,h*.1,0,7);c.fill();c.fillStyle='#64b8ec';c.beginPath();c.arc(cx,cy,h*.07,0,7);c.fill();c.fillStyle='#fff';const a=t*6+k;c.beginPath();c.arc(cx+Math.cos(a)*h*.04,cy+Math.sin(a)*h*.04,h*.02,0,7);c.fill()}})})}
 else if(sty===30){D.add(bx+bw/2,by+bd/2,()=>{base(rf,'#f6eedd','#ffd88a');front(()=>{for(let k=0;k<8;k++){c.fillStyle=k%2?'#fff':'#e5484d';c.fillRect(bx+bw*k/8,fy-h*.78,bw/8,h*.14)}});const q=P(bx+bw*.3,by+bd*.5,h+S*.12);
  box3(c,bx+bw*.75,by+bd*.15,bw*.12,bd*.2,h,h*.45,'#a0583f','#8b4a35',0);cyl(c,bx+bw*.3,by+bd*.5,bw*.14,S*.02,'#f5c518',0,h+S*.06);scr(c,()=>{c.fillStyle='#e5484d';for(let k=0;k<5;k++){c.beginPath();c.arc(q[0]+Math.cos(k*1.3)*S*.05,q[1]+Math.sin(k*1.3)*S*.025,Math.max(1,S*.012),0,7);c.fill()}})});
  const sx=x+S*.82,sy=y+S*.86,dr=Math.sin(t*.4+i)>0;if(dr)D.add(sx,sy,()=>{box3(c,sx,sy,S*.04,S*.1,S*.02,S*.05,'#e5484d','#c0392b',0);box3(c,sx,sy+S*.06,S*.05,S*.05,S*.07,S*.05,'#ffffff','#e6e8ea',0)})}
 else if(sty===31){D.add(bx+bw/2,by+bd/2,()=>{base(rf,'#ffe1b0');sign('BIKES','#222','#f5c518')});for(let k=0;k<3;k++){const px=x+S*(.12+k*.12),py=y+S*.86;D.add(px,py,()=>zBike(c,px,py,S,['#e5484d','#3d8bfd','#3fb85c'][k]))}}
 else{const on=(t*4|0)%2;lotSurface(c,x+S*.03,y+S*.03,S*.94,S*.94,'#3a2d52');D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h*1.15,'#2b2140',tc_('#3a2d52'),1);faceDo(c,bx,by,bw,bd,()=>{const cols=['#ff5ac8','#00e5ff','#ffe600','#7cff5a'];
   for(let k=0;k<4;k++){c.fillStyle=cols[(k+(t*3|0))%4];c.fillRect(bx,fy-h*(.2+k*.25),bw,Math.max(1,h*.04))}c.fillStyle=on?'#ff5ac8':'#00e5ff';c.font='700 '+Math.max(5,h*.2)+'px Fredoka';c.textAlign='center';c.fillText('ARCADE',bx+bw/2,fy-h*.9);c.fillStyle='#111';c.fillRect(bx+bw*.4,fy-h*.5,bw*.2,h*.5)})})}
 D.run()}
function otowerZ(c,bx,by,bw,bd,th,seed,l,t,sty){const gl=OGL[(hh(seed,52)*OGL.length)|0],fr=OFR[(hh(seed,54)*OFR.length)|0],ac=SHOPA[(hh(seed,57)*SHOPA.length)|0],S2=S;
 const blink=(px,py,z)=>{if(l>=3&&(t*1.5+seed|0)%2){const q=P(px,py,z);scr(c,()=>{c.fillStyle='#ff3b30';c.fillRect(q[0]-1.5,q[1]-1.5,3,3)})}};
 if(sty===22){box3(c,bx,by,bw,bd,0,th,fr,gl,1);owins(c,bx,by,bw,bd,0,th,0,'#cfe8f8');zPyr(c,bx,by,bw,bd,th,Math.min(bw,bd)*.7,gl);blink(bx+bw/2,by+bd/2,th+Math.min(bw,bd)*.72)}
 else if(sty===23){const cx=bx+bw/2,cy=by+bd/2,r=Math.min(bw,bd)*.5;cyl(c,cx,cy,r,th,tc_(gl));const n=Math.max(3,Math.round(th/(r*1.4)));for(let k=1;k<n;k++)zRing(c,cx,cy,r*1.01,th*k/n,fr,Math.max(1,S2*.025));cyl(c,cx,cy,r*.9,S2*.05,fr,0,th);
  seg(c,P(cx,cy,th),P(cx,cy,th+S2*.4),'#cfd5db',Math.max(1,S2*.015));blink(cx,cy,th+S2*.4)}
 else if(sty===24){box3(c,bx,by,bw,bd,0,th,fr,gl,1);owins(c,bx,by,bw,bd,0,th,0,'#cfe8f8');faceDo(c,bx,by,bw,bd,()=>{const ph=(t*.3+hh(seed,3))%1;for(let k=0;k<3;k++){const yy=by+bd-th*((ph+k/3)%1);c.fillStyle=['#ff5ac8','#00e5ff','#ffe600'][k];c.fillRect(bx,yy,bw,Math.max(1.2,S2*.03))}})}
 else if(sty===25){const D=DS(),h1=th*.55,ox=bw*.25;D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h1,fr,gl,1);owins(c,bx,by,bw,bd,0,h1,0,'#cfe8f8')});
  D.add(bx+bw/2+ox,by+bd/2,()=>{box3(c,bx+ox,by,bw,bd,h1,th-h1,fr,tc_(ac),1);owins(c,bx+ox,by,bw,bd,h1,th-h1,1,'#cfe8f8');blink(bx+ox+bw/2,by+bd/2,th+S2*.05)});D.run()}
 else if(sty===26){const D=DS(),tw=bw*.48;for(const [ox,hf] of [[0,1],[bw-tw,.78]])D.add(bx+ox+tw/2,by+bd/2,()=>{box3(c,bx+ox,by,tw,bd,0,th*hf,fr,gl,1);owins(c,bx+ox,by,tw,bd,0,th*hf,0,'#cfe8f8');faceDo(c,bx+ox,by,tw,bd,()=>{c.fillStyle=ac;c.fillRect(bx+ox,by+bd-th*hf*.55,tw,Math.max(1.5,S2*.06))})});D.run()}
 else{let z=0,w=bw,d=bd,x0=bx,y0=by;const segs=[.55,.2,.12,.08];for(const f of segs){const hh3=th*f;box3(c,x0,y0,w,d,z,hh3,fr,gl,1);owins(c,x0,y0,w,d,z,hh3,0,'#cfe8f8');z+=hh3;x0+=w*.12;y0+=d*.12;w*=.76;d*=.76}
  seg(c,P(bx+bw/2,by+bd/2,z),P(bx+bw/2,by+bd/2,z+th*.3),'#dfe6ee',Math.max(1.2,S2*.025));blink(bx+bw/2,by+bd/2,z+th*.3)}}
function indModZ(c,m,bx,by,bw,bd,S,t,sd,l){const lw2=Math.max(1,S*.02),h=S*(.24+l*.03);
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
function lhouseX(c,x,y,w,d,h,wall,r0,r1,i,l,t,sty){const S2=S,wl=tc_(wall);
 if(sty===5){box3(c,x,y,w,d,0,h*.25,wl,wl);gable(c,x,y,w,d,h*.25,h*1.5,r0,r1,wall);const fy=GM[3]>0?y+d+w*.035:y-w*.035;
  poly(c,[P(x+w*.3,fy,h*.3),P(x+w*.7,fy,h*.3),P(x+w*.5,fy,h*1.2)],'#9cc8e8')}
 else if(sty===6){const ww=w*1.3;box3(c,x-w*.15,y,ww,d,0,h*.7,wl,wl);gable(c,x-w*.15,y,ww,d,h*.7,h*.35,r0,r1,wall);
  faceDo(c,x-w*.15,y,ww,d,()=>{c.fillStyle='#8fc3e8';for(let k=0;k<3;k++)c.fillRect(x-w*.1+k*ww*.32,y+d-h*.55,ww*.16,h*.25)});
  const cx2=x+w*1.18;for(const [px,py] of [[cx2,y+d*.1],[cx2+w*.3,y+d*.1],[cx2,y+d],[cx2+w*.3,y+d]])seg(c,P(px,py,0),P(px,py,h*.6),'#e6e1d6',Math.max(1,S2*.015));box3(c,cx2-w*.02,y,w*.34,d*1.05,h*.6,h*.06,shade(r0,-.1),r1,0)}
 else if(sty===7){const w2=HWALL[(hh(i,31)*HWALL.length)|0];box3(c,x,y,w/2,d,0,h,wl,wl);box3(c,x+w/2,y,w/2,d,0,h,tc_(w2),tc_(w2));gable(c,x,y,w,d,h,Math.min(d*.5,w*.35),r0,r1,wall);
  faceDo(c,x,y,w,d,()=>{c.fillStyle='#7a5238';c.fillRect(x+w*.2,y+d-h*.6,w*.1,h*.6);c.fillRect(x+w*.7,y+d-h*.6,w*.1,h*.6);c.fillStyle='#8fc3e8';c.fillRect(x+w*.05,y+d-h*.8,w*.1,h*.3);c.fillRect(x+w*.85,y+d-h*.8,w*.1,h*.3)})}
 else if(sty===8){const tx=x+w*.9,ty=y+d*.75,tr=Math.min(w,d)*.22,th2=h*1.4,D=DS();
  D.add(x+w/2,y+d/2,()=>house(c,x,y,w*.85,d,h,wall,r0,r1));
  D.add(tx,ty,()=>{cyl(c,tx,ty,tr,th2,wall);const p=P(tx,ty,th2);scr(c,()=>{c.fillStyle=tc_(r0);c.beginPath();c.moveTo(p[0]-tr*1.2,p[1]);c.lineTo(p[0],p[1]-tr*2.4);c.lineTo(p[0]+tr*1.2,p[1]);c.fill()})});D.run()}
 else if(sty===9){const D=DS(),bx=x+w*1.05,by=y-d*.9,bw=w*.55,bd=d*.7,red=['#b5432f','#8f3b2b','#c96f4a','#5b6b8a'][(hh(i,32)*4)|0];
  D.add(x+w/2,y+d/2,()=>house(c,x,y,w,d,h,wall,r0,r1));
  D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h*.8,tc_(red),tc_(red));gable(c,bx,by,bw,bd,h*.8,h*.5,'#6b6b6b','#555',red);faceDo(c,bx,by,bw,bd,()=>{c.fillStyle='#fff';c.fillRect(bx+bw*.3,by+bd-h*.6,bw*.4,h*.6)})});
  D.add(bx-w*.15,by+bd*.4,()=>cyl(c,bx-w*.15,by+bd*.4,Math.min(w,d)*.1,h*1.6,'#c9c2b0',1));D.run()}
 else if(sty===11){for(const [px,py] of [[x+w*.08,y+d*.1],[x+w*.92,y+d*.1],[x+w*.08,y+d*.95],[x+w*.92,y+d*.95]])seg(c,P(px,py,0),P(px,py,h*.45),'#8a6e5c',Math.max(1,S2*.02));
  box3(c,x-w*.05,y-d*.05,w*1.1,d*1.1,h*.42,h*.05,'#c9a27e','#a0703f',0);box3(c,x+w*.05,y+d*.05,w*.9,d*.85,h*.47,h*.6,wl,wl,0);gable(c,x+w*.05,y+d*.05,w*.9,d*.85,h*1.07,h*.35,r0,r1,wall);
  faceDo(c,x+w*.05,y+d*.05,w*.9,d*.85,()=>{c.fillStyle='#8fc3e8';c.fillRect(x+w*.15,y+d*.9-h*.95,w*.25,h*.3);c.fillRect(x+w*.6,y+d*.9-h*.95,w*.25,h*.3)})}
 else if(sty===12){const wd=tc_('#a0703f');box3(c,x,y+d*.1,w*.7,d*.9,0,h*.6,'#f4f4f4','#f4f4f4');box3(c,x+w*.25,y,w*.8,d*.85,h*.6,h*.5,'#3a3f4a',wd,0);
  faceDo(c,x,y+d*.1,w*.7,d*.9,()=>{c.fillStyle='#8fc3e8';c.fillRect(x+w*.06,y+d-h*.5,w*.4,h*.4)});
  faceDo(c,x+w*.25,y,w*.8,d*.85,()=>{c.fillStyle='rgba(0,0,0,.25)';for(let k=1;k<8;k++)c.fillRect(x+w*.25+k*w*.1,y+d*.85-h*1.1,Math.max(.6,w*.012),h*.5);c.fillStyle='#8fc3e8';c.fillRect(x+w*.55,y+d*.85-h*1.0,w*.4,h*.3)})}
 else if(sty===13){house(c,x,y,w,d,h*.85,wall,r0,r1);box3(c,x+w*.72,y+d*.3,w*.12,d*.14,h*.85,h*.75,'#b5654a','#8f4a35',0);
  faceDo(c,x,y,w,d,()=>{c.fillStyle='#fff';c.fillRect(x+w*.12,y+d-h*.62,w*.22,h*.3);c.fillRect(x+w*.66,y+d-h*.62,w*.22,h*.3);c.fillStyle='#8fc3e8';c.fillRect(x+w*.14,y+d-h*.6,w*.18,h*.26);c.fillRect(x+w*.68,y+d-h*.6,w*.18,h*.26);c.fillStyle='#e5484d';c.fillRect(x+w*.12,y+d-h*.32,w*.22,h*.06);c.fillStyle='#f5c518';c.fillRect(x+w*.66,y+d-h*.32,w*.22,h*.06)});
  if(GM[3]>0){const fy=y+d+S2*.18,n=Math.max(4,Math.round(w/S2*14)),lw2=Math.max(.6,S2*.008);for(let k=0;k<=n;k++){const px=x-w*.05+k*w*1.1/n;if(Math.abs(px-(x+w/2))<w*.1)continue;seg(c,P(px,fy,0),P(px,fy,S2*.06),'#ffffff',Math.max(.8,S2*.012))}seg(c,P(x-w*.05,fy,S2*.04),P(x+w*.4,fy,S2*.04),'#ffffff',lw2);seg(c,P(x+w*.6,fy,S2*.04),P(x+w*1.05,fy,S2*.04),'#ffffff',lw2)}}
 else if(sty===14){const g=tc_('#f4f4f2'),g2=tc_('#d9dde1');box3(c,x,y,w*.7,d,0,h*.8,g,g);box3(c,x+w*.3,y+d*.1,w*.75,d*.8,h*.8,h*.7,g2,g2,0); // modern cubes
  faceDo(c,x,y,w*.7,d,()=>{c.fillStyle='#8fc3e8';c.fillRect(x+w*.05,y+d-h*.7,w*.42,h*.55);c.fillStyle='#5b4636';c.fillRect(x+w*.52,y+d-h*.6,w*.1,h*.6)});
  faceDo(c,x+w*.3,y+d*.1,w*.75,d*.8,()=>{c.fillStyle='#8fc3e8';c.fillRect(x+w*.36,y+d*.9-h*1.4,w*.62,h*.35)});
  const rz=h*.8;for(let k=0;k<=4;k++){const px=x+k*w*.06;seg(c,P(px,y+d,rz),P(px,y+d,rz+h*.2),'#9aa3ab',Math.max(.6,S2*.01))}seg(c,P(x,y+d,rz+h*.2),P(x+w*.25,y+d,rz+h*.2),'#9aa3ab',Math.max(.8,S2*.012))}
 else if(sty===15){house(c,x-w*.15,y,w*1.3,d,h*.7,wall,r0,r1);box3(c,x+w*.05,y+d*.3,w*.1,d*.15,h*.7,h*.6,'#8f4a35','#b5654a',0)} // wide bungalow
 else if(sty===16){house(c,x,y,w,d,h*1.25,wall,r0,r1);const fy=GM[3]>0?y+d*.62:y+d*.2; // dormers
  for(const fx of [.22,.62]){box3(c,x+w*fx,fy,w*.16,d*.18,h*1.25,h*.3,shade(r0,-.1),wall,0);faceDo(c,x+w*fx,fy,w*.16,d*.18,()=>{c.fillStyle='#8fc3e8';c.fillRect(x+w*(fx+.04),fy+d*.18-h*1.48,w*.08,h*.16)})}}
 else if(sty===17){house(c,x,y,w,d,h*1.1,'#f3ead8',r0,r1);faceDo(c,x,y,w,d,()=>{c.fillStyle='#4a3426';const lw2=Math.max(.8,w*.035),fy=y+d; // timber frame
   for(const k of [0,.33,.67,1])c.fillRect(x+w*k-lw2/2,fy-h*1.1,lw2,h*1.1);c.fillRect(x,fy-h*.55,w,lw2);c.fillRect(x,fy-h*1.1,w,lw2)})}
 else if(sty===18){house(c,x,y,w*.65,d,h,wall,r0,r1);const gx=x+w*.62,gy=y-d*.35,gw=w*.4,gd=d*1.35,gh=h*.75,gr=tc_('#7cc36a'); // L-shape with a green roof wing
  box3(c,gx,gy,gw,gd,0,gh,gr,wl);faceDo(c,gx,gy,gw,gd,()=>{c.fillStyle='#8fc3e8';c.fillRect(gx+gw*.15,gy+gd-gh*.7,gw*.7,gh*.4)})}
 else if(sty===19){const wh=tc_('#fbf7ef');box3(c,x,y,w,d,0,h*.9,tc_('#c96f4a'),wh);box3(c,x-w*.03,y-d*.03,w*1.06,d*1.06,h*.9,h*.06,tc_('#c96f4a'),tc_('#b5654a'),0); // villa
  box3(c,x+w*.62,y+d*.1,w*.3,d*.35,h*.96,h*.55,tc_('#c96f4a'),wh,0);faceDo(c,x,y,w,d,()=>{c.fillStyle='#3d5a80';for(const k of [.1,.4,.7]){c.fillRect(x+w*k,y+d-h*.65,w*.16,h*.5);c.beginPath();c.arc(x+w*(k+.08),y+d-h*.65,w*.08,Math.PI,0);c.fill()}})}
 else if(sty===20){box3(c,x,y,w,d,0,h,wl,wl);const rz=h;box3(c,x-w*.04,y-d*.04,w*1.08,d*1.08,rz,h*.08,'#e8e8e8','#cfcfcf',0); // flat roof with solar panels
  setM(c,roofM(rz+h*.08));for(let k=0;k<3;k++)for(let m=0;m<2;m++){c.fillStyle='#243b6b';c.fillRect(x+w*(.08+k*.3),y+d*(.12+m*.42),w*.26,d*.34);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(x+w*(.08+k*.3),y+d*(.12+m*.42),w*.26,d*.06)}CURM=null;
  faceDo(c,x,y,w,d,()=>{c.fillStyle='#8fc3e8';c.fillRect(x+w*.1,y+d-h*.75,w*.3,h*.4);c.fillRect(x+w*.6,y+d-h*.75,w*.3,h*.4)})}
 else if(sty===21){const fv=GM[3]>0,hb=h*1.35;box3(c,x,y,w,d,0,hb,wl,wl);gable(c,x,y,w,d,hb,Math.min(d*.5,w*.38),r0,r1,wall); // two storeys with a balcony
  faceDo(c,x,y,w,d,()=>{c.fillStyle='#8fc3e8';c.fillRect(x+w*.12,y+d-hb*.85,w*.22,hb*.25);c.fillRect(x+w*.66,y+d-hb*.85,w*.22,hb*.25);c.fillRect(x+w*.12,y+d-hb*.4,w*.22,hb*.25);c.fillStyle='#5b4636';c.fillRect(x+w*.62,y+d-hb*.45,w*.14,hb*.45)});
  const by2=fv?y+d:y-S2*.08;box3(c,x+w*.3,by2,w*.4,S2*.08,hb*.5,S2*.02,'#ffffff','#e0e0e0',0);for(let k=0;k<=4;k++){const px=x+w*(.3+k*.1);seg(c,P(px,by2+(fv?S2*.08:0),hb*.52),P(px,by2+(fv?S2*.08:0),hb*.66),'#ffffff',Math.max(.6,S2*.01))}}
 else if(sty===22){box3(c,x,y,w,d,0,h*.75,wl,wl);gable(c,x-w*.05,y-d*.05,w*1.1,d*1.1,h*.75,Math.min(d*.6,w*.45),tc_('#d9b76a'),tc_('#c4a052'),wall); // thatched cottage
  faceDo(c,x,y,w,d,()=>{c.fillStyle='#8fc3e8';for(const k of [.2,.75]){c.beginPath();c.arc(x+w*k,y+d-h*.45,Math.min(w*.08,h*.18),0,7);c.fill()}c.fillStyle='#5b4636';c.beginPath();c.arc(x+w*.48,y+d-h*.3,w*.07,Math.PI,0);c.fill();c.fillRect(x+w*.41,y+d-h*.3,w*.14,h*.3)})}
 else if(sty===23){const bk=tc_('#2b2f36');box3(c,x,y,w,d,0,h,bk,bk);gable(c,x,y,w,d,h,Math.min(d*.6,w*.45),tc_('#3a3f4a'),tc_('#2b2f36'),'#2b2f36'); // black modern barn
  faceDo(c,x,y,w,d,()=>{c.fillStyle='#ffd88a';c.fillRect(x+w*.3,y+d-h*.85,w*.4,h*.85);c.strokeStyle='#ffffff';c.lineWidth=Math.max(.6,S2*.01);c.strokeRect(x+w*.3,y+d-h*.85,w*.4,h*.85)})}
 else if(sty===24){const w2=tc_(HWALL[(hh(i,34)*HWALL.length)|0]);box3(c,x-w*.1,y,w*.6,d,0,h,wl,wl);box3(c,x+w*.5,y,w*.6,d,0,h,w2,w2);gable(c,x-w*.1,y,w*1.2,d,h,Math.min(d*.5,w*.35),r0,r1,wall); // duplex
  faceDo(c,x-w*.1,y,w*1.2,d,()=>{c.fillStyle='#5b4636';c.fillRect(x+w*.05,y+d-h*.6,w*.12,h*.6);c.fillRect(x+w*.83,y+d-h*.6,w*.12,h*.6);c.fillStyle='#8fc3e8';c.fillRect(x+w*.22,y+d-h*.75,w*.18,h*.35);c.fillRect(x+w*.6,y+d-h*.75,w*.18,h*.35)});
  for(const fx of [.05,.85])box3(c,x+w*fx,y+d*.3,w*.08,d*.14,h,h*.55,'#8f4a35','#b5654a',0)}
 else if(sty===25){const wd=tc_('#b08a5a');box3(c,x,y,w*.55,d,0,h*1.3,wd,wd);box3(c,x+w*.5,y+d*.15,w*.55,d*.85,0,h*.7,wl,wl); // split level with flat roofs
  box3(c,x-w*.03,y-d*.03,w*.61,d*1.06,h*1.3,h*.06,'#4a4e57','#3a3f4a',0);box3(c,x+w*.48,y+d*.12,w*.6,d*.91,h*.7,h*.06,'#4a4e57','#3a3f4a',0);
  faceDo(c,x,y,w*.55,d,()=>{c.fillStyle='#8fc3e8';c.fillRect(x+w*.06,y+d-h*1.15,w*.4,h*.4)});faceDo(c,x+w*.5,y+d*.15,w*.55,d*.85,()=>{c.fillStyle='#8fc3e8';c.fillRect(x+w*.58,y+d-h*.55,w*.38,h*.35)})}
 else{const lg=['#8a5a3c','#a0703f','#6b4a30'][(hh(i,33)*3)|0];box3(c,x,y,w,d,0,h,tc_(lg),tc_(lg));faceDo(c,x,y,w,d,()=>{c.fillStyle='rgba(0,0,0,.22)';for(let k=1;k<6;k++)c.fillRect(x,y+d-h*k/6,w,Math.max(.6,h*.03))});
  gable(c,x,y,w,d,h,Math.min(d*.55,w*.42),'#3f7a4a','#2f5e38',lg);faceDo(c,x,y,w,d,()=>{c.fillStyle='#ffd88a';c.fillRect(x+w*.15,y+d-h*.7,w*.18,h*.3);c.fillRect(x+w*.65,y+d-h*.7,w*.18,h*.3)});
  box3(c,x+w*.75,y+d*.3,w*.1,d*.2,h,h*.7,'#9a8a7a','#7d6e60',0)}}
function aptX(c,bx,by,bw,bd,th,seed,l,t,sty){const S2=S,br=ABR[(hh(seed,94)*ABR.length)|0],rf=ARF[(hh(seed,93)*ARF.length)|0];
 const blink=(px,py,z)=>{if(l>=3&&(t*1.5+seed|0)%2){const q=P(px,py,z);scr(c,()=>{c.fillStyle='#ff3b30';c.fillRect(q[0]-1.5,q[1]-1.5,3,3)})}};
 if(sty===6){const ax=bw>=bd,n=ax?Math.max(3,Math.round(bw/S2*4)):Math.max(3,Math.round(bd/S2*4)),D=DS(),hb=Math.min(th,S2*.7);
  for(let k=0;k<n;k++){const qx=ax?bx+k*bw/n:bx,qy=ax?by:by+k*bd/n,qw=ax?bw/n:bw,qd=ax?bd:bd/n,col=['#8b4a35','#a0583f','#7a4a3a','#b5654a','#c9a27e','#6b5b4b','#9b6b5a','#d9b48f'][(hh(seed,k+40)*8)|0],h2=hb*(.85+hh(seed,k+50)*.3);
   D.add(qx+qw/2,qy+qd/2,()=>{box3(c,qx,qy,qw,qd,0,h2,'#6b5b4b',col,1);owins(c,qx,qy,qw,qd,0,h2,0,'#f3e6c4');box3(c,qx-qw*.03,qy-qd*.03,qw*1.06,qd*1.06,h2,S2*.025,'#e6dccb','#cfc3ae',0)})}D.run();return}
 if(sty===7){box3(c,bx,by,bw,bd,0,th,rf,'#f2f2f2',1);const P2=['#e5484d','#3d8bfd','#3fb85c','#e8a91c','#7a5cd6','#14a3a3','#ff8fa3','#f5c518','#ff6b4a'],rows=Math.max(2,Math.round(th/S2*5)),cols=Math.max(2,Math.round(Math.max(bw,bd)/S2*3));
  faceDo(c,bx,by,bw,bd,(m)=>{const y0=by+bd-th,gw=bw/cols,gh=th/rows;for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const hv=hh(seed*3+r*7+k*13,60);c.fillStyle=hv<.35?P2[(hv*25|0)%P2.length]:'#8fc3e8';c.fillRect(bx+k*gw+gw*.12,y0+r*gh+gh*.15,gw*.76,gh*.7)}});blink(bx+bw/2,by+bd/2,th);return}
 if(sty===8){const gl=OGL[(hh(seed,96)*OGL.length)|0];box3(c,bx,by,bw,bd,0,th,'#e6ecf2',gl,1);owins(c,bx,by,bw,bd,0,th,2,'#d8ecf8');const fl=Math.max(1,Math.round(th/S2*5)),fh=th/fl,o=S2*.06;
  for(const [nx,ny] of [[0,1],[1,0],[0,-1],[-1,0]]){if(GM[1]*nx+GM[3]*ny<=.001)continue;for(let k=1;k<fl;k++){const z=k*fh;if(ny)box3(c,bx,ny>0?by+bd:by-o,bw,o,z,S2*.02,'#ffffff','#e0e6ec',0);else box3(c,nx>0?bx+bw:bx-o,by,o,bd,z,S2*.02,'#ffffff','#e0e6ec',0)}}
  blink(bx+bw/2,by+bd/2,th);return}
 if(sty===10){box3(c,bx,by,bw,bd,0,th,rf,br,1);owins(c,bx,by,bw,bd,0,th,0,'#f3e6c4');const fl=Math.max(2,Math.round(th/S2*5)),fh=th/fl;
  faceDo(c,bx,by,bw,bd,()=>{const fx=bx+bw*.62,fw=bw*.3,fy=by+bd,lw2=Math.max(.6,S2*.012);c.fillStyle='#2b2b2b';c.strokeStyle='#2b2b2b';c.lineWidth=lw2;for(let k=1;k<fl;k++){const z=k*fh;c.fillRect(fx,fy-z,fw,Math.max(.8,S2*.02));c.beginPath();c.moveTo(fx+(k%2?0:fw),fy-z);c.lineTo(fx+(k%2?fw:0),fy-z-fh);c.stroke()}c.fillRect(fx,fy-th+fh*.2,lw2,th-fh*1.2);c.fillRect(fx+fw,fy-th+fh*.2,lw2,th-fh*1.2)});
  const px=bx+bw*.3,py=by+bd*.4;for(const [ox,oy] of [[-1,-1],[1,-1],[-1,1],[1,1]])seg(c,P(px+ox*S2*.05,py+oy*S2*.05,th),P(px+ox*S2*.05,py+oy*S2*.05,th+S2*.1),'#5a4a3a',Math.max(.8,S2*.015));cyl(c,px,py,S2*.08,S2*.13,'#9c7a5a',0,th+S2*.1);
  const pz=P(px,py,th+S2*.23);scr(c,()=>{c.fillStyle=tc_('#6b4a30');c.beginPath();c.moveTo(pz[0]-S2*.09,pz[1]);c.lineTo(pz[0],pz[1]-S2*.06);c.lineTo(pz[0]+S2*.09,pz[1]);c.fill()});blink(bx+bw/2,by+bd/2,th);return}
 if(sty===11){const gl=OGL[(hh(seed,97)*OGL.length)|0];box3(c,bx,by,bw,bd,0,th,'#f4f4f4',gl,1);owins(c,bx,by,bw,bd,0,th,1,'#e3f2fb');const fl=Math.max(2,Math.round(th/S2*5)),fh=th/fl;
  faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;for(let k=1;k<=fl;k++){const z=k*fh-fh*.1;c.fillStyle='#ffffff';c.fillRect(bx,fy-z,bw,Math.max(.8,fh*.08));const n=Math.max(3,Math.round(bw/S2*8));for(let j=0;j<n;j++){if(hh(seed+k*17+j,71)<.45)continue;c.fillStyle=['#3fa860','#2f8a3f','#7cc36a','#e85d8a'][(hh(seed+j,k+3)*4)|0];c.beginPath();c.arc(bx+(j+.5)*bw/n,fy-z,Math.max(.8,fh*.16),Math.PI,0);c.fill()}}});
  setM(c,roofM(th));c.fillStyle='#8fd16a';c.fillRect(bx+bw*.1,by+bd*.1,bw*.8,bd*.8);for(let k=0;k<4;k++){c.fillStyle=k%2?'#2f8a3f':'#3fa860';c.beginPath();c.arc(bx+bw*(.2+hh(seed,k+60)*.6),by+bd*(.2+hh(seed,k+70)*.6),Math.min(bw,bd)*.1,0,7);c.fill()}CURM=null;blink(bx+bw/2,by+bd/2,th);return}
 if(sty===12){const h0=Math.min(th*.3,S2*.22),sw=SHOPW[(hh(seed,98)*SHOPW.length)|0],aw=SHOPA[(hh(seed,99)*SHOPA.length)|0];box3(c,bx,by,bw,bd,0,h0,rf,sw,1);
  faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd,n=Math.max(2,Math.round(bw/S2*4));for(let k=0;k<n;k++){c.fillStyle='#bfe3f5';c.fillRect(bx+(k+.12)*bw/n,fy-h0*.75,bw/n*.76,h0*.6);for(let j=0;j<4;j++){c.fillStyle=j%2?'#fff':aw;c.fillRect(bx+(k+.05+j*.225)*bw/n,fy-h0*.95,bw/n*.225,h0*.18)}}});
  box3(c,bx+bw*.03,by+bd*.03,bw*.94,bd*.94,h0,th-h0,rf,br,0);owins(c,bx+bw*.03,by+bd*.03,bw*.94,bd*.94,h0,th-h0,0,'#8fc3e8');box3(c,bx,by,bw,bd,th,S2*.03,shade(br,-.15),shade(br,-.15),0);blink(bx+bw/2,by+bd/2,th);return}
 const pyr=(x,y,w,d,z,h2,col)=>{const ap=[x+w/2,y+d/2],cs=[[x,y],[x+w,y],[x+w,y+d],[x,y+d]],fs=[];for(let k=0;k<4;k++){const a=cs[k],b=cs[(k+1)%4];fs.push([GM[1]*(a[0]+b[0])+GM[3]*(a[1]+b[1]),a,b,k])}fs.sort((p,q)=>p[0]-q[0]);setM(c,SCR);for(const [,a,b,k] of fs)poly(c,[P(a[0],a[1],z),P(b[0],b[1],z),P(ap[0],ap[1],z+h2)],shade(col,k%2?-.12:.05))};
 if(sty===13){const cx=bx+bw/2,cy=by+bd/2,r=Math.min(bw,bd)*.5,fl=Math.max(2,Math.round(th/S2*5)),fh=th/fl,gl=OGL[(hh(seed,71)*OGL.length)|0]; // round tower with ring balconies
  cyl(c,cx,cy,r*.9,th,gl);for(let k=1;k<=fl;k++)cyl(c,cx,cy,r,S2*.025,'#f4f4f4',0,k*fh-S2*.02);cyl(c,cx,cy,r*.4,S2*.12,'#dfe3e8',0,th+S2*.005);blink(cx,cy,th+S2*.12);return}
 if(sty===14){const D=DS(),cols=['#f4a261','#e9c46a','#2a9d8f','#e76f51','#8ecae6','#f1faee','#a8dadc'],n=3+((hh(seed,72)*3)|0),bh=Math.min(th/2.2,S2*.35); // stacked boxes
  for(let k=0;k<n*2;k++){const lvl=k%2?Math.min(2,(k>>1)%3):0,w2=bw*(.4+hh(seed,k+73)*.2),d2=bd*(.4+hh(seed,k+83)*.2),x2=bx+(bw-w2)*hh(seed,k+93),y2=by+(bd-d2)*hh(seed,k+103),z0=lvl*bh*.95,col=cols[(hh(seed,k+113)*cols.length)|0];
   if(z0+bh>th*1.05)continue;D.add(x2+w2/2,y2+d2/2+z0*.01,()=>{box3(c,x2,y2,w2,d2,z0,bh,'#f4f4f4',col,z0?0:1);owins(c,x2,y2,w2,d2,z0,bh,1,'#cfe8f8')})}D.run();return}
 if(sty===15){const ax=bw>=bd,n=Math.max(3,Math.round((ax?bw:bd)/S2*5)),D=DS(),pal=['#f6bd60','#f7ede2','#f5cac3','#84a59d','#f28482','#b8c0ff','#ffd6a5','#caffbf','#9bf6ff','#cdb4db'],hb=Math.min(th,S2*.8); // canal houses
  for(let k=0;k<n;k++){const qx=ax?bx+k*bw/n:bx,qy=ax?by:by+k*bd/n,qw=ax?bw/n:bw,qd=ax?bd:bd/n,col=pal[(hh(seed,k+120)*pal.length)|0],h2=hb*(.85+hh(seed,k+130)*.3);
   D.add(qx+qw/2,qy+qd/2,()=>{box3(c,qx,qy,qw,qd,0,h2,col,col,1);owins(c,qx,qy,qw,qd,0,h2,0,'#ffffff');gable(c,qx,qy,qw,qd,h2,Math.min(qw,qd)*.45,'#5e503f','#4a3f32',col)})}D.run();return}
 if(sty===16){box3(c,bx,by,bw,bd,0,th,'#b9b4aa','#a8a399',1);owins(c,bx,by,bw,bd,0,th,0,'#4a4e57');faceDo(c,bx,by,bw,bd,()=>{c.fillStyle='rgba(0,0,0,.18)';const fl=Math.max(2,Math.round(th/S2*5));for(let k=1;k<fl;k++)c.fillRect(bx,by+bd-th*k/fl,bw,Math.max(1,th/fl*.18))}); // brutalist
  box3(c,bx+bw*.15,by+bd*.2,bw*.35,bd*.4,th,S2*.14,'#9a958c','#8a857c',0);box3(c,bx+bw*.6,by+bd*.3,bw*.2,bd*.3,th,S2*.08,'#9a958c','#8a857c',0);blink(bx+bw*.3,by+bd*.4,th+S2*.14);return}
 if(sty===17){box3(c,bx,by,bw,bd,0,th,rf,br,1);owins(c,bx,by,bw,bd,0,th,2,'#f3e6c4');box3(c,bx-bw*.03,by-bd*.03,bw*1.06,bd*1.06,th,S2*.04,shade(br,-.1),shade(br,-.1),0); // pointed crown
  pyr(bx,by,bw,bd,th+S2*.04,Math.min(bw,bd)*.7,'#3d6b5a');blink(bx+bw/2,by+bd/2,th+S2*.04+Math.min(bw,bd)*.7);return}
 if(sty===18){const D=DS(),h2=Math.min(th,S2*.9); // L-block around a courtyard garden
  setM(c,GM);Rc(c,bx+bw*.45,by,bw*.55,bd*.55,'#7cc36a');for(let k=0;k<3;k++)treeAt(c,bx+bw*(.6+k*.12),by+bd*(.15+(k%2)*.2),S2*.07);
  D.add(bx+bw*.22,by+bd/2,()=>{box3(c,bx,by,bw*.45,bd,0,h2,rf,br,1);owins(c,bx,by,bw*.45,bd,0,h2,0,'#8fc3e8')});
  D.add(bx+bw*.72,by+bd*.78,()=>{box3(c,bx+bw*.45,by+bd*.55,bw*.55,bd*.45,0,h2*.8,rf,br,1);owins(c,bx+bw*.45,by+bd*.55,bw*.55,bd*.45,0,h2*.8,0,'#8fc3e8')});D.run();return}
 if(sty===19){const wd=tc_('#c49a6c');box3(c,bx,by,bw,bd,0,th,'#8a6a4a',wd,1);owins(c,bx,by,bw,bd,0,th,1,'#dcefd8'); // timber tower with planted balconies
  faceDo(c,bx,by,bw,bd,()=>{const fl=Math.max(2,Math.round(th/S2*5));for(let k=1;k<=fl;k++){const yy=by+bd-th*k/fl+th/fl*.75;for(let j=0;j<6;j++){c.fillStyle=(j+k)%3?'#3fa860':'#2f8a3f';c.beginPath();c.arc(bx+bw*(.08+j*.17),yy,Math.max(.8,S2*.03),0,7);c.fill()}}});
  setM(c,roofM(th));c.fillStyle='#8fd16a';c.fillRect(bx+bw*.1,by+bd*.1,bw*.8,bd*.8);CURM=null;treeAt(c,bx+bw*.5,by+bd*.5,S2*.09);return}
 if(sty===20){const gl=OGL[(hh(seed,74)*OGL.length)|0];box3(c,bx,by,bw,bd,0,th,'#eef2f6',gl,1);owins(c,bx,by,bw,bd,0,th,2,'#d8ecf8'); // colourful pop-out balconies
  const fl=Math.max(2,Math.round(th/S2*5)),fh=th/fl,P3=['#e5484d','#f5c518','#3fb85c','#3d8bfd','#ff8fa3','#ff6b4a'],fv=GM[3]>0,o=S2*.07,yb=fv?by+bd:by-o;
  for(let k=0;k<fl;k++)for(let j=0;j<2;j++){if(hh(seed*5+k*3+j,75)<.35)continue;const col=P3[(hh(seed+k*7+j,76)*P3.length)|0];box3(c,bx+bw*((k+j)%2?.12:.55),yb,bw*.3,o,k*fh+fh*.1,fh*.35,shade(col,.15),col,0)}blink(bx+bw/2,by+bd/2,th);return}
 if(sty===21){const brk=['#8f4a35','#a0583f','#7a4a3a'][(hh(seed,77)*3)|0];box3(c,bx,by,bw,bd,0,th,'#5e503f',brk,1); // brick loft with arched windows and water tanks
  faceDo(c,bx,by,bw,bd,()=>{const fl=Math.max(2,Math.round(th/S2*4)),fh=th/fl,n=Math.max(2,Math.round(bw/S2*4)),fy=by+bd;for(let r=0;r<fl;r++)for(let k=0;k<n;k++){const wx=bx+bw*(k+.2)/n,ww=bw/n*.6,wy=fy-(r+1)*fh+fh*.25,wh=fh*.55;c.fillStyle='#f3e6c4';c.fillRect(wx,wy+ww*.5,ww,wh-ww*.5);c.beginPath();c.arc(wx+ww/2,wy+ww*.5,ww/2,Math.PI,0);c.fill()}});
  for(const fx of [.25,.7]){const px=bx+bw*fx,py=by+bd*.4;for(const [a,b] of [[-1,-1],[1,1],[-1,1],[1,-1]])seg(c,P(px+a*S2*.04,py+b*S2*.04,th),P(px+a*S2*.04,py+b*S2*.04,th+S2*.1),'#5a4a3a',Math.max(.6,S2*.012));cyl(c,px,py,S2*.07,S2*.12,'#9c7a5a',0,th+S2*.1)}return}
 if(sty===22){const D=DS(),h2=Math.min(th,S2*.85); // U-shaped block around a pool
  setM(c,GM);RR(c,bx+bw*.38,by+bd*.12,bw*.24,bd*.5,S2*.03,'#47b3ea');CURM=null;
  for(const [fx,fy,fw,fd] of [[0,0,.32,1],[.68,0,.32,1],[.32,.7,.36,.3]])D.add(bx+bw*(fx+fw/2),by+bd*(fy+fd/2),()=>{box3(c,bx+bw*fx,by+bd*fy,bw*fw,bd*fd,0,h2,rf,br,1);owins(c,bx+bw*fx,by+bd*fy,bw*fw,bd*fd,0,h2,1,'#cfe8f8')});D.run();return}
 if(sty===23){const pc=['#fde2e4','#e2f0cb','#cdeac0','#ffe5c4','#d6ecfa','#f2d7ee'][(hh(seed,78)*6)|0],r=Math.min(bw,bd)*.18; // pastel deco with round corners
  box3(c,bx+r,by,bw-2*r,bd,0,th,pc,pc,1);box3(c,bx,by+r,bw,bd-2*r,0,th,pc,pc,1);for(const [a,b] of [[bx+r,by+r],[bx+bw-r,by+r],[bx+r,by+bd-r],[bx+bw-r,by+bd-r]])cyl(c,a,b,r,th,pc);
  owins(c,bx+r,by,bw-2*r,bd,0,th,1,'#8fc3e8');box3(c,bx+bw*.3,by+bd*.3,bw*.4,bd*.4,th,S2*.1,shade(pc,-.1),shade(pc,-.15),0);return}
 if(sty===24){box3(c,bx,by,bw*.82,bd,0,th,rf,br,1);owins(c,bx,by,bw*.82,bd,0,th,0,'#8fc3e8'); // tower with a glass lift running up the side
  const ex=bx+bw*.82,ez=(Math.sin(t*.4+seed)*.5+.5)*(th-S2*.15);box3(c,ex,by+bd*.35,bw*.16,bd*.3,0,th,'rgba(200,235,255,.45)','rgba(160,210,240,.45)',0);box3(c,ex+bw*.02,by+bd*.38,bw*.12,bd*.24,ez,S2*.12,'#f5c518','#e8a91c',0);blink(bx+bw/2,by+bd/2,th);return}
 // art-deco setbacks with vertical piers
 const D=DS();for(const [ins,z0,h2] of [[0,0,th*.6],[.14,th*.6,th*.25],[.28,th*.85,th*.15]]){const x2=bx+bw*ins,y2=by+bd*ins,w2=bw*(1-2*ins),d2=bd*(1-2*ins);
  D.add(x2+w2/2,y2+d2/2+z0*.001,()=>{box3(c,x2,y2,w2,d2,z0,h2,'#d9c9a8',br,z0?0:1);owins(c,x2,y2,w2,d2,z0,h2,2,'#f3e6c4')})}D.run();
 const tp=P(bx+bw/2,by+bd/2,th);seg(c,tp,P(bx+bw/2,by+bd/2,th+S2*.25),'#d9b44a',Math.max(1,S2*.025));blink(bx+bw/2,by+bd/2,th+S2*.25)}
function shopX(c,x,y,S,i,l,t,sty){const hf=l===2?1.5:1,sw=SHOPW[(hh(i,61)*SHOPW.length)|0],aw=SHOPA[(hh(i,62)*SHOPA.length)|0],aw2=SHOPA[(hh(i,64)*SHOPA.length)|0],rf=SHOPR[(hh(i,65)*SHOPR.length)|0];
 lotSurface(c,x+S*.03,y+S*.03,S*.94,S*.94,'#e4e0d6');
 if(sty===8){const h=S*.3*hf,bx=x+S*.14,by=y+S*.3,bw=S*.72,bd=S*.4;block(c,bx,by,bw,bd,h,'#d8d2c4','#f2efe8');for(let k=0;k<5;k++)Rc(c,bx+bw*(.08+k*.2),by+bd-h*.85,bw*.06,h*.85,'#ffffff');
  Rc(c,bx-S*.02,by+bd-h-S*.03,bw+S*.04,S*.04,'#e6e0d2');A(c,bx+bw/2,by-h-S*.05);c.fillStyle=tc_('#ece6d8');c.beginPath();c.moveTo(bx,by-h);c.lineTo(bx+bw/2,by-h-S*.14);c.lineTo(bx+bw,by-h);c.fill();Rc(c,bx+bw*.3,by+bd-h*.95,bw*.4,S*.03,'#d9b44a')}
 else if(sty===9){const h=S*.26*hf;block(c,x+S*.12,y+S*.36,S*.76,S*.42,h,'#e6f2ea','#ffffff');wins(c,x+S*.18,y+S*.78-h*.6,S*.64,h*.35,4,1);Rc(c,x+S*.12,y+S*.78-h*.95,S*.76,S*.04,'#3fb85c');
  cross(c,x+S*.5,y+S*.36-h-S*.18,S*.1,'#3fb85c')}
 else if(sty===10){const h=S*.26*hf;block(c,x+S*.12,y+S*.2,S*.66,S*.4,h,rf,'#b5654a');wins(c,x+S*.18,y+S*.6-h*.6,S*.54,h*.3,3,1);awn(c,x+S*.12,y+S*.6-h*.72,S*.66,S*.07,'#3fb85c');chim(c,x+S*.7,y+S*.05,S*.6,t);
  for(let k=0;k<2;k++){const ux=x+S*(.25+k*.4),uy=y+S*.82;withBB(c,ux,uy,()=>{Rc(c,ux-S*.07,uy-S*.06,S*.14,S*.02,'#fff');Rc(c,ux-S*.006,uy-S*.06,S*.012,S*.06,'#666');Ci(c,ux,uy-S*.08,S*.015,'#e5484d')})}}
 else if(sty===11){const h=S*.2*hf,D=DS(),dc=['#e5484d','#3d8bfd','#3fb85c','#f5c518','#7a5cd6'];
  D.add(x+S*.5,y+S*.2,()=>{block(c,x+S*.08,y+S*.08,S*.84,S*.24,h,rf,sw);for(let k=0;k<5;k++)Rc(c,x+S*(.12+k*.16),y+S*.32-h*.75,S*.06,h*.75,dc[(i+k)%5]);BOXES=[]});
  D.add(x+S*.2,y+S*.6,()=>{block(c,x+S*.08,y+S*.34,S*.24,S*.5,h,rf,sw);BOXES=[]});
  RR(c,x+S*.45,y+S*.45,S*.36,S*.22,S*.04,'#47b3ea');D.run();const sx=x+S*.9,sy=y+S*.9;withBB(c,sx,sy,()=>{Rc(c,sx-S*.01,sy-S*.45,S*.02,S*.45,'#888');Rc(c,sx-S*.1,sy-S*.56,S*.2,S*.12,aw);Rc(c,sx-S*.07,sy-S*.52,S*.14,S*.04,'#fff')})}
 else if(sty===12){const h=S*.24*hf,bx=x+S*.25,by=y+S*.25,bw=S*.5,bd=S*.5;block(c,bx,by,bw,bd,h,aw,'#e6f2fa');Rc(c,bx+bw*.2,by+bd-h*.7,bw*.6,h*.7,'#5a6a7a');
  const u=(t*.12+hh(i,5))%1;miniCar(c,bx+bw*.38,y+S*.05+u*S*.85,S*.1,S*.16,CONT[i%8],1);for(let k=0;k<5;k++){const p=(t*.7+k/5)%1;withBB(c,bx+bw/2,by+bd,()=>{c.globalAlpha=1-p;Ci(c,bx+bw*(.3+k*.1),by+bd-h*.3-p*S*.3,S*.025+p*S*.02,'#e8f6ff');c.globalAlpha=1})}}
 else if(sty===14){const h=S*.2*hf,bx=x+S*.1,by=y+S*.28,bw=S*.78,bd=S*.34;block(c,bx,by,bw,bd,h,'#d9dde2','#eef1f4');Rc(c,bx,by+bd-h*.5,bw,h*.12,aw);wins(c,bx+bw*.06,by+bd-h*.9,bw*.88,h*.32,6,1);Rc(c,bx+bw*.44,by+bd-h*.36,bw*.12,h*.36,'#5b4636');
  const sx=x+S*.88,sy=y+S*.22;withBB(c,sx,sy,()=>{Rc(c,sx-S*.01,sy-S*.5,S*.02,S*.5,'#888');RR(c,sx-S*.12,sy-S*.66,S*.24,S*.14,S*.03,aw);Rc(c,sx-S*.08,sy-S*.61,S*.16,S*.04,(t*2|0)%2?'#fff':'#ffe066')});
  for(let k=0;k<3;k++)if(hh(i,k+20)>.35)miniCar(c,x+S*(.08+k*.28),y+S*.72,S*.22,S*.12,CONT[(i+k)%CONT.length],0)}
 else if(sty===15){const h=S*.4*hf,bx=x+S*.14,by=y+S*.24,bw=S*.72,bd=S*.4,w2=SHOPW[(hh(i,66)*SHOPW.length)|0];block(c,bx,by,bw/2,bd,h,rf,sw);block(c,bx+bw/2,by,bw/2,bd,h*.85,rf,w2);
  for(const [ox,h2] of [[0,h],[bw/2,h*.85]]){wins(c,bx+ox+bw*.06,by+bd-h2*.85,bw*.38,h2*.25,2,1);Rc(c,bx+ox+bw*.04,by+bd-h2*.5,bw*.42,h2*.04,'#fff');wins(c,bx+ox+bw*.08,by+bd-h2*.42,bw*.34,h2*.3,1,1)}
  awn(c,bx,by+bd-h*.48,bw/2,S*.05,aw);awn(c,bx+bw/2,by+bd-h*.85*.48,bw/2,S*.05,aw2);
  for(let k=0;k<4;k++){const fx=x+S*(.2+k*.18),fy=y+S*.76;withBB(c,fx,fy,()=>{Rc(c,fx-S*.025,fy-S*.04,S*.05,S*.04,'#c9785a');Ci(c,fx,fy-S*.06,S*.03,['#3fa860','#e85d8a','#f5c518','#7a5cd6'][k])})}}
 else if(sty===16){const h=S*.18*hf,bx=x+S*.56,by=y+S*.14,bw=S*.32,bd=S*.3;Rc(c,x+S*.08,y+S*.08,S*.84,S*.84,'#efe6d6');block(c,bx,by,bw,bd,h,aw,'#fff7ea');Rc(c,bx+bw*.15,by+bd-h*.75,bw*.7,h*.4,'#bfe3f5');awn(c,bx,by+bd-h*.95,bw,S*.05,aw2);
  const U=[[.25,.3],[.25,.7],[.62,.7]];for(let k=0;k<3;k++){const ux=x+S*U[k][0],uy=y+S*U[k][1],uc=[aw,aw2,'#3fb85c'][k];withBB(c,ux,uy,()=>{Rc(c,ux-S*.1,uy-S*.015,S*.2,S*.03,'#fff');Rc(c,ux-S*.006,uy-S*.2,S*.012,S*.2,'#777');c.fillStyle=uc;c.beginPath();c.moveTo(ux-S*.15,uy-S*.18);c.quadraticCurveTo(ux,uy-S*.3,ux+S*.15,uy-S*.18);c.fill()})}}
 else if(sty===17){const h=S*.22*hf,bx=x+S*.12,by=y+S*.3,bw=S*.76,bd=S*.38; // diner
  box3(c,bx,by,bw,bd,0,h,'#e6e8ea','#cfd5db',1);faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#e5484d';c.fillRect(bx,fy-h*.35,bw,h*.12);c.fillStyle='#bfe3f5';c.fillRect(bx+bw*.06,fy-h*.85,bw*.88,h*.42);c.fillStyle='#5a6a7a';c.fillRect(bx+bw*.44,fy-h*.6,bw*.12,h*.6)});
  const q=P(bx+bw/2,by+bd*.5,h+S*.12);scr(c,()=>{c.font='700 '+Math.max(7,S*.13)+'px Fredoka';c.textAlign='center';c.fillStyle=(t*2|0)%2?'#ff6b9a':'#ff3b7a';c.fillText('DINER',q[0],q[1])});
  for(let k=0;k<2;k++)if(hh(i,k+30)>.3)miniCar(c,x+S*(.15+k*.4),y+S*.78,S*.2,S*.11,CONT[(i+k)%CONT.length],0)}
 else if(sty===18){const h=S*.2; // gas station
  for(const [a,b] of [[.12,.5],[.62,.5],[.12,.85],[.62,.85]])seg(c,P(x+S*a+S*.1,y+S*b,0),P(x+S*a+S*.1,y+S*b,h),'#f2f2f2',Math.max(1,S*.025));
  box3(c,x+S*.12,y+S*.42,S*.72,S*.5,h,S*.05,'#ffffff',aw,0);for(const a of [.3,.6])box3(c,x+S*a,y+S*.64,S*.06,S*.08,0,S*.1,'#e6e8ea',aw,0);
  box3(c,x+S*.2,y+S*.06,S*.6,S*.3,0,S*.18,rf,'#f4f4f4',1);faceDo(c,x+S*.2,y+S*.06,S*.6,S*.3,()=>{c.fillStyle='#bfe3f5';c.fillRect(x+S*.25,y+S*.36-S*.14,S*.3,S*.1)});
  const sx=x+S*.92,sy=y+S*.2;seg(c,P(sx,sy,0),P(sx,sy,S*.4),'#888',Math.max(1,S*.02));box3(c,sx-S*.06,sy-S*.02,S*.12,S*.04,S*.4,S*.14,aw,aw,0);if(hh(i,31)>.4)miniCar(c,x+S*.32,y+S*.6,S*.1,S*.18,CONT[i%CONT.length],1)}
 else if(sty===19){const h=S*.42*hf,bx=x+S*.12,by=y+S*.2,bw=S*.76,bd=S*.5; // cinema
  box3(c,bx,by,bw,bd,0,h,'#4a4e69','#5e548e',1);faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#ffd23f';c.fillRect(bx+bw*.05,fy-h*.62,bw*.9,h*.18);c.fillStyle='#22223b';c.font='700 '+Math.max(6,S*.09)+'px Fredoka';c.textAlign='center';c.fillText('CINEMA',bx+bw/2,fy-h*.48);
   for(let k=0;k<12;k++){c.fillStyle=((t*4|0)+k)%3?'#fff3a0':'#ff8a3d';c.fillRect(bx+bw*(.06+k*.075),fy-h*.66,Math.max(1,S*.015),Math.max(1,S*.015))}
   c.fillStyle='#e5484d';c.fillRect(bx+bw*.08,fy-h*.4,bw*.18,h*.3);c.fillStyle='#3d8bfd';c.fillRect(bx+bw*.74,fy-h*.4,bw*.18,h*.3);c.fillStyle='#2d3440';c.fillRect(bx+bw*.38,fy-h*.35,bw*.24,h*.35)})}
 else if(sty===20){const h=S*.24*hf,bx=x+S*.14,by=y+S*.14,bw=S*.72,bd=S*.36; // café with outdoor tables
  box3(c,bx,by,bw,bd,0,h,rf,sw,1);faceDo(c,bx,by,bw,bd,()=>{c.fillStyle='#bfe3f5';c.fillRect(bx+bw*.08,by+bd-h*.7,bw*.5,h*.45);c.fillStyle='#5b4636';c.fillRect(bx+bw*.68,by+bd-h*.7,bw*.16,h*.7)});
  for(let k=0;k<6;k++){faceDo(c,bx,by,bw,bd,()=>{c.fillStyle=k%2?'#ffffff':aw;c.fillRect(bx+bw*k/6,by+bd-h*.95,bw/6,h*.14)})}
  for(let k=0;k<3;k++){const tx=x+S*(.22+k*.28),ty=y+S*.72;seg(c,P(tx,ty,0),P(tx,ty,S*.2),'#888',Math.max(.8,S*.012));const q=P(tx,ty,S*.2);scr(c,()=>{c.fillStyle=[aw,aw2,'#ffffff'][k];c.beginPath();c.ellipse(q[0],q[1],S*.11,S*.045,0,0,7);c.fill()});Ci(c,tx,ty,S*.05,'#f4f4f4')}}
 else if(sty===21){const h=S*.26*hf,bx=x+S*.1,by=y+S*.1,bw=S*.8,bd=S*.42; // car showroom
  box3(c,bx,by,bw,bd,0,h,'#e6ecf2','#9fd3f5',1);faceDo(c,bx,by,bw,bd,()=>{c.fillStyle='rgba(255,255,255,.5)';for(let k=1;k<5;k++)c.fillRect(bx+bw*k/5,by+bd-h,Math.max(.6,S*.01),h);c.fillStyle=aw;c.fillRect(bx,by+bd-h*.95,bw,h*.12)});
  for(let k=0;k<3;k++)miniCar(c,x+S*(.12+k*.27),y+S*.66,S*.2,S*.12,['#e5484d','#3d8bfd','#f5c518','#ffffff','#3a3f4a'][(i+k)%5],0);
  for(const fx of [.08,.92]){const fx2=x+S*fx,fy=y+S*.92;seg(c,P(fx2,fy,0),P(fx2,fy,S*.45),'#ccc',Math.max(.8,S*.012));const q=P(fx2,fy,S*.45),w=Math.sin(t*3+fx*9)*S*.02;scr(c,()=>{c.fillStyle=aw2;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0]+S*.12,q[1]+S*.03+w);c.lineTo(q[0],q[1]+S*.08);c.fill()})}}
 else if(sty===22){const h=S*.26*hf,bx=x+S*.14,by=y+S*.22,bw=S*.72,bd=S*.46; // flower shop with greenhouse
  box3(c,bx,by,bw*.45,bd,0,h,rf,sw,1);faceDo(c,bx,by,bw*.45,bd,()=>{c.fillStyle='#bfe3f5';c.fillRect(bx+bw*.05,by+bd-h*.7,bw*.3,h*.45)});
  box3(c,bx+bw*.47,by,bw*.53,bd,0,h*.75,'rgba(220,245,255,.7)','rgba(180,225,245,.6)',1);gable(c,bx+bw*.47,by,bw*.53,bd,h*.75,S*.1,'#d6f0fb','#bfe3f5','#bfe3f5');
  for(let k=0;k<6;k++)Ci(c,bx+bw*(.52+(k%3)*.15),by+bd*(.3+(k>2?.4:0)),S*.04,['#3fa860','#e85d8a','#f5c518','#ff8fa3','#7a5cd6','#3fa860'][k]);
  for(let k=0;k<5;k++){const fx=x+S*(.16+k*.15),fy=y+S*.8;Rc(c,fx-S*.04,fy-S*.02,S*.08,S*.05,'#a0703f');Ci(c,fx,fy,S*.035,['#ff8fa3','#f5c518','#e5484d','#c38bff','#ff6b4a'][k])}}
 else if(sty===23){const h=S*.42*hf,bx=x+S*.18,by=y+S*.24,bw=S*.64,bd=S*.44; // two-storey bookshop with a bay window
  box3(c,bx,by,bw,bd,0,h,'#5e503f','#8f4a35',1);gable(c,bx,by,bw,bd,h,S*.12,'#3a3f4a','#2b2f36','#8f4a35');
  faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#2f5e38';c.fillRect(bx,fy-h*.5,bw,h*.08);c.fillStyle='#f3e6c4';c.fillRect(bx+bw*.1,fy-h*.9,bw*.2,h*.25);c.fillRect(bx+bw*.7,fy-h*.9,bw*.2,h*.25);c.fillStyle='#2d3440';c.fillRect(bx+bw*.7,fy-h*.4,bw*.15,h*.4)});
  const fy=GM[3]>0?by+bd:by-S*.08;box3(c,bx+bw*.1,fy,bw*.45,S*.08,0,h*.4,'#f3e6c4','#2f5e38',0)}
 else if(sty===24){const cx=x+S*.5,cy=y+S*.45; // ice-cream kiosk
  cyl(c,cx,cy,S*.18,S*.2,'#fde2e4');cyl(c,cx,cy,S*.2,S*.03,aw,0,S*.2);const q=P(cx,cy,S*.23);scr(c,()=>{c.fillStyle='#e0a96d';c.beginPath();c.moveTo(q[0]-S*.06,q[1]-S*.1);c.lineTo(q[0]+S*.06,q[1]-S*.1);c.lineTo(q[0],q[1]+S*.02);c.fill();
   for(const [dx,col] of [[-.03,'#ff8fa3'],[.03,'#c9f0e1'],[0,'#fff3b0']]){c.fillStyle=col;c.beginPath();c.arc(q[0]+S*dx,q[1]-S*(.12+(dx?0:.04)),S*.04,0,7);c.fill()}});
  for(let k=0;k<4;k++){const a=k/4*6.28+.4,bx2=cx+Math.cos(a)*S*.32,by2=cy+Math.sin(a)*S*.3;Rc(c,bx2-S*.03,by2-S*.02,S*.06,S*.04,'#c9785a')}}
 else{const h=S*.22*hf;block(c,x+S*.15,y+S*.25,S*.6,S*.36,h,rf,sw);wins(c,x+S*.2,y+S*.61-h*.6,S*.5,h*.4,2,1);awn(c,x+S*.15,y+S*.61-h*.7,S*.6,S*.06,aw2);
  for(let k=0;k<7;k++){const fx=x+S*(.15+k*.1),fy=y+S*(.72+(k%2)*.08);withBB(c,fx,fy,()=>{Rc(c,fx-S*.03,fy-S*.04,S*.06,S*.04,'#a0703f');Ci(c,fx,fy-S*.06,S*.03,['#ff8fa3','#f5c518','#c38bff','#ff6b4a','#fff','#e5484d','#3d8bfd'][k])})}
  withBB(c,x+S*.85,y+S*.85,()=>{c.strokeStyle='#333';c.lineWidth=1;Ci(c,x+S*.8,y+S*.83,S*.03,'#333');Ci(c,x+S*.9,y+S*.83,S*.03,'#333');Rc(c,x+S*.8,y+S*.8,S*.1,S*.01,aw)})}}
function shopLotX(c,a,x,y,W,H,S,t,sty){const l=lv[a],aw=SHOPA[(hh(a,62)*SHOPA.length)|0],aw2=SHOPA[(hh(a,64)*SHOPA.length)|0],rf=SHOPR[(hh(a,65)*SHOPR.length)|0],sw=SHOPW[(hh(a,61)*SHOPW.length)|0];
 lotSurface(c,x+S*.03,y+S*.03,W-S*.06,H-S*.06,'#d9d2c3');
 if(sty===3){const h=S*(.36+l*.05),bx=x+W*.08,by=y+H*.08,bw=W*.84,bd=H*.5;box3(c,bx,by,bw,bd,0,h,rf,sw,1);
  for(const [fx,col] of [[.02,aw],[.78,aw2]])box3(c,bx+bw*fx,by+bd*.1,bw*.2,bd*.9,0,h*1.25,shade(col,.1),col,0);
  const n=4;for(let k=0;k<n;k++){const ins=k*.08;box3(c,bx+bw*(.35+ins/2),by+bd*(.25+ins),bw*(.3-ins),bd*(.5-2*ins),h+k*S*.05,S*.05,'#cfe8f8','#9cc8e8',0)}
  for(let r=0;r<Math.max(1,Math.round(H/S));r++)for(let k=0;k<Math.round(W/S*3);k++){const py=y+H*.66+r*S*.25;if(py>y+H-S*.15||hh(a+k,r+9)<.3)continue;miniCar(c,x+W*.06+k*S*.33,py,S*.24,S*.13,CONT[(a+k+r)%8],0)}}
 else{const h=S*(.8+l*.12),bx=x+W*.15,by=y+H*.12,bw=W*.7,bd=H*.36;box3(c,bx-S*.04,by-S*.04,bw+S*.08,bd+S*.08,0,S*.12,'#f2efe8',aw,1);box3(c,bx,by,bw,bd,S*.12,h-S*.12,rf,sw,0);owins(c,bx,by,bw,bd,S*.12,h-S*.12,0,'#8fc3e8');
  RR(c,x+W*.25,y+H*.62,W*.5,H*.2,S*.05,'#47b3ea');for(let k=0;k<3;k++){const fx=x+W*(.2+k*.3),fy=y+H*.92;withBB(c,fx,fy,()=>{Rc(c,fx-S*.008,fy-S*.4,S*.016,S*.4,'#bbb');const wv=Math.sin(t*3+k)*S*.02;c.fillStyle=[aw,aw2,'#3d8bfd'][k];c.beginPath();c.moveTo(fx,fy-S*.4);c.lineTo(fx+S*.14,fy-S*.36+wv);c.lineTo(fx,fy-S*.31);c.fill()})}}}
function otowerX(c,bx,by,bw,bd,th,seed,l,t,sty){const gl=OGL[(hh(seed,52)*OGL.length)|0],fr=OFR[(hh(seed,54)*OFR.length)|0],ac=SHOPA[(hh(seed,57)*SHOPA.length)|0],S2=S;
 const blink=(px,py,z)=>{if(l>=3&&(t*1.5+seed|0)%2){const q=P(px,py,z);scr(c,()=>{c.fillStyle='#ff3b30';c.fillRect(q[0]-1.5,q[1]-1.5,3,3)})}};
 if(sty===9){box3(c,bx,by,bw,bd,0,th,fr,gl,1);owins(c,bx,by,bw,bd,0,th,1,'#cfe8f8');const nb=Math.max(2,Math.round(th/S2*1.5));faceDo(c,bx,by,bw,bd,()=>{c.fillStyle=ac;for(let k=1;k<=nb;k++)c.fillRect(bx,by+bd-th*k/nb,bw,Math.max(1,S2*.035))})}
 else if(sty===10){const h1=th*.85;box3(c,bx,by,bw,bd,0,h1,fr,gl,1);owins(c,bx,by,bw,bd,0,h1,0,'#cfe8f8');const r=th*.3,R=[[bx,by,h1],[bx+bw,by,h1],[bx+bw,by+bd,h1+r],[bx,by+bd,h1+r]];
  poly(c,R.map(q=>P(q[0],q[1],q[2])),tc_(fr));for(const [a2,b2] of [[1,2],[3,0]]){const A2=R[a2],B2=R[b2];const nx=a2===1?1:-1;if(GM[1]*nx>0)poly(c,[P(A2[0],A2[1],h1),P(A2[0],A2[1],A2[2]),P(B2[0],B2[1],B2[2]),P(B2[0],B2[1],h1)],shade(tc_(gl),-.15))}
  if(GM[3]>0)poly(c,[P(bx,by+bd,h1),P(bx+bw,by+bd,h1),P(bx+bw,by+bd,h1+r),P(bx,by+bd,h1+r)],shade(tc_(gl),-.05))}
 else if(sty===11){box3(c,bx,by,bw,bd,0,th,fr,gl,1);owins(c,bx,by,bw,bd,0,th,0,'#cfe8f8');const nb=Math.max(1,Math.round(th/(bw*1.2)));
  faceDo(c,bx,by,bw,bd,()=>{c.strokeStyle='#3a3f4a';c.lineWidth=Math.max(1,S2*.03);c.beginPath();const y0=by+bd-th,sh=th/nb;for(let k=0;k<nb;k++){c.moveTo(bx,y0+k*sh);c.lineTo(bx+bw,y0+(k+1)*sh);c.moveTo(bx+bw,y0+k*sh);c.lineTo(bx,y0+(k+1)*sh)}c.stroke()})}
 else if(sty===13){const n=Math.max(3,Math.min(6,Math.round(th/S2*1.6))),gl2=OGL[(hh(seed,59)*OGL.length)|0],hs=th/n;for(let k=0;k<n;k++){const o=(k%2?1:-1)*.07,x2=bx+bw*(.08+o),y2=by+bd*(.08-o),w2=bw*.84,d2=bd*.84,col=k%2?gl2:gl;box3(c,x2,y2,w2,d2,k*hs,hs,fr,col,k?0:1);owins(c,x2,y2,w2,d2,k*hs,hs,k%2?1:0,'#cfe8f8')}}
 else if(sty===14){const h1=th*.88;box3(c,bx,by,bw,bd,0,h1,fr,gl,1);owins(c,bx,by,bw,bd,0,h1,2,'#cfe8f8');const cx=bx+bw/2,cy=by+bd/2,az=th+S2*.2,C=[[bx,by],[bx+bw,by],[bx+bw,by+bd],[bx,by+bd]],F=[];
  for(let k=0;k<4;k++){const a=C[k],b=C[(k+1)%4];F.push([GM[1]*(a[0]+b[0])/2+GM[3]*(a[1]+b[1])/2,a,b,k])}F.sort((u,v)=>u[0]-v[0]);
  for(const [,a,b,k] of F)poly(c,[P(a[0],a[1],h1),P(b[0],b[1],h1),P(cx,cy,az)],shade(tc_(ac),k%2?-.12:.05));seg(c,P(cx,cy,az),P(cx,cy,az+S2*.25),'#d9b44a',Math.max(1,S2*.025))}
 else if(sty===15){box3(c,bx,by,bw,bd,0,th,fr,gl,1);owins(c,bx,by,bw,bd,0,th,0,'#cfe8f8');const fl=Math.max(2,Math.round(th/S2*5)),fh=th/fl;
  faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd,n=Math.max(4,Math.round(bw/S2*7));for(let k=1;k<fl;k++)for(let j=0;j<n;j++){if(hh(seed+k*13+j,77)<.4)continue;c.fillStyle=['#3fa860','#2f8a3f','#5fbf6a','#7cc36a'][(hh(seed+j*7,k)*4)|0];c.beginPath();c.arc(bx+(j+.5)*bw/n,fy-k*fh,Math.max(.8,Math.min(bw/n*.55,fh*.35)),Math.PI,0);c.fill()}});
  setM(c,roofM(th));for(let k=0;k<5;k++){c.fillStyle=k%2?'#2f8a3f':'#3fa860';c.beginPath();c.arc(bx+bw*(.2+hh(seed,k+60)*.6),by+bd*(.2+hh(seed,k+70)*.6),Math.min(bw,bd)*.13,0,7);c.fill()}CURM=null}
 else if(sty===16){const fl=Math.max(3,Math.round(th/S2*2.5)),fh=th/fl,D=DS(); // zig-zag stacked slabs
  for(let k=0;k<fl;k++){const o=(k%2?1:-1)*bw*.08,x2=bx+bw*.08+o,z=k*fh;D.add(x2+bw*.42,by+bd/2+k*.001,()=>{box3(c,x2,by,bw*.84,bd,z,fh*.96,fr,gl,k?0:1);owins(c,x2,by,bw*.84,bd,z,fh*.96,1,'#cfe8f8')})}D.run();blink(bx+bw/2,by+bd/2,th)}
 else if(sty===17){box3(c,bx,by,bw,bd,0,th,fr,gl,1);owins(c,bx,by,bw,bd,0,th,2,'#d8ecf8'); // diagonal-braced facade
  faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd,seg2=Math.max(2,Math.round(th/bw)),sh=th/seg2;c.strokeStyle=ac;c.lineWidth=Math.max(1,S2*.03);c.beginPath();for(let k=0;k<seg2;k++){const z0=fy-k*sh,z1=z0-sh;c.moveTo(bx,z0);c.lineTo(bx+bw,z1);c.moveTo(bx+bw,z0);c.lineTo(bx,z1)}c.stroke()});blink(bx+bw/2,by+bd/2,th)}
 else if(sty===18){const D=DS();for(const [ins,z0,h2] of [[0,0,th*.55],[.12,th*.55,th*.22],[.24,th*.77,th*.13],[.36,th*.9,th*.1]]){const x2=bx+bw*ins,y2=by+bd*ins,w2=bw*(1-2*ins),d2=bd*(1-2*ins); // setbacks with a glowing crown
   D.add(x2+w2/2,y2+d2/2+z0*.001,()=>{box3(c,x2,y2,w2,d2,z0,h2,fr,gl,z0?0:1);owins(c,x2,y2,w2,d2,z0,h2,1,'#cfe8f8')})}D.run();
  const tp=P(bx+bw/2,by+bd/2,th);seg(c,tp,P(bx+bw/2,by+bd/2,th+S2*.45),'#d9dde1',Math.max(1,S2*.03));if(NIGHT){const q=P(bx+bw/2,by+bd/2,th+S2*.05);scr(c,()=>{c.fillStyle='rgba(255,230,140,.5)';c.beginPath();c.arc(q[0],q[1],S2*.18,0,7);c.fill()})}blink(bx+bw/2,by+bd/2,th+S2*.45)}
 else if(sty===19){const z1=th*.5,gh=S2*.18; // sky garden half way up
  box3(c,bx,by,bw,bd,0,z1,fr,gl,1);owins(c,bx,by,bw,bd,0,z1,0,'#cfe8f8');box3(c,bx+bw*.1,by+bd*.1,bw*.8,bd*.8,z1,gh,'#7cc36a','#3fa860',0);
  for(const [a,b] of [[.25,.3],[.7,.6]]){const q=P(bx+bw*a,by+bd*b,z1+gh);scr(c,()=>{c.fillStyle='#2f8a3f';c.beginPath();c.arc(q[0],q[1]-S2*.06,S2*.07,0,7);c.fill()})}
  box3(c,bx,by,bw,bd,z1+gh,th-z1-gh,fr,gl,0);owins(c,bx,by,bw,bd,z1+gh,th-z1-gh,0,'#cfe8f8');blink(bx+bw/2,by+bd/2,th)}
 else if(sty===20){box3(c,bx+bw*.1,by+bd*.1,bw*.8,bd*.8,0,th,fr,gl,1);owins(c,bx+bw*.1,by+bd*.1,bw*.8,bd*.8,0,th,2,'#d8ecf8'); // helipad on the roof
  box3(c,bx,by,bw,bd,th,S2*.04,'#5d6670','#4a5560',0);setM(c,roofM(th+S2*.04));c.strokeStyle='#f5c518';c.lineWidth=Math.max(1,S2*.02);c.beginPath();c.arc(bx+bw/2,by+bd/2,Math.min(bw,bd)*.36,0,7);c.stroke();
  c.fillStyle='#ffffff';const hw=Math.min(bw,bd)*.08;c.fillRect(bx+bw/2-hw*1.5,by+bd/2-hw*2,hw*.7,hw*4);c.fillRect(bx+bw/2+hw*.8,by+bd/2-hw*2,hw*.7,hw*4);c.fillRect(bx+bw/2-hw*1.5,by+bd/2-hw*.35,hw*3,hw*.7);CURM=null;blink(bx,by,th+S2*.04)}
 else if(sty===21){const gold=['#c9a227','#b87333','#d4af37','#a67c52'][(hh(seed,58)*4)|0];box3(c,bx,by,bw,bd,0,th,gold,gl,1); // metal tower with vertical fins
  faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd,n=Math.max(4,Math.round(bw/S2*8));c.fillStyle=tc_(gold);for(let k=0;k<=n;k++)c.fillRect(bx+bw*k/n-Math.max(.6,S2*.012),fy-th,Math.max(1.2,S2*.025),th);c.fillStyle='rgba(0,0,0,.15)';const fl=Math.max(2,Math.round(th/S2*5));for(let k=1;k<fl;k++)c.fillRect(bx,fy-th*k/fl,bw,Math.max(.6,S2*.01))});
  box3(c,bx+bw*.2,by+bd*.2,bw*.6,bd*.6,th,S2*.12,gold,shade(gold,-.15),0);blink(bx+bw/2,by+bd/2,th+S2*.12)}
 else{const px=bx+bw/2,py=by+bd/2,r=Math.min(bw,bd)*.48;cyl(c,px,py,r,th,gl);const b=P(px,py);scr(c,()=>{c.fillStyle='rgba(220,240,255,.55)';const n=Math.max(3,Math.round(th/S2*5));for(let k=1;k<n;k++){c.fillRect(b[0]-r*.95,b[1]-th*ZK*k/n,r*1.9,Math.max(1,S2*.02))}});
  const tp=P(px,py,th);scr(c,()=>{c.fillStyle=tc_(fr);c.beginPath();c.ellipse(tp[0],tp[1],r*.6,r*.33,0,0,7);c.fill()});seg(c,tp,P(px,py,th+S2*.3),'#b8c0c8',Math.max(1,S2*.025))}
 if(l>=2&&(t*1.5+seed|0)%2){const q=P(bx+bw/2,by+bd/2,th+(sty===12?S2*.3:0));scr(c,()=>{c.fillStyle='#ff3b30';c.fillRect(q[0]-1.5,q[1]-1.5,3,3)})}}
const IROOF=['#8f7f66','#7d8a96','#a0704f','#4f7a8a','#7a4f4f','#5f7a4f','#6b6b8a','#2f5d7a','#b85c4a','#3f6f5f','#c9a23a','#5a6f8f','#8a3f3f','#4a7a6a','#9a8a4a','#6a5a7a','#c0703a','#3a4a5a'],
 IROOF2=['#d8d2c4','#e6e8ea','#c9ccd1','#e0cfa8','#cfe0d8','#e8d0c8','#d0d8e8','#ddd8b8','#bfc6cc','#f0ece2'],
 IWALL=['#d9cbb0','#c9b08a','#b85c4a','#8f4a3a','#4f7a8a','#2f5d7a','#6b7f4f','#8a8f4f','#c9a23a','#7a3f4a','#e8dcc4','#9cb3a3','#5f6f8f','#d08c60','#7fb3a8','#a0a7ae','#c4b6d4','#e0a458','#5a8f7b','#b0b8a0','#cf6f5a','#3f5f6f','#e8e1d0','#8a6e5a'],
 IACC=['#e5484d','#3d8bfd','#f5c518','#3fb85c','#7a5cd6','#f28c28','#1fa3a3','#d94f8a','#ffffff','#333a44'];
const INDW=['lab','garage','bottle','furn','cold','data','nursery','mini','cement','smelt','tyre','pulp','glass','sphere','magnet','subst'];
/* sixteen more kinds of factory: eight light, eight heavy, each in its own colours */
function indModW(c,m,bx,by,bw,bd,S,t,sd,l){const pc=(k,A)=>A[(hh(sd,k)*A.length)|0],wl=pc(41,IWALL),rf=pc(42,IROOF2),ac=pc(43,IACC),lw=Math.max(.8,S*.015),D=DS(),X=f=>bx+bw*f,Y=f=>by+bd*f;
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
const TGLASS=['#5aa2e6','#2bb3a3','#7f98b3','#3f78b8','#6fc3c9','#8a7fd0','#4a90a4','#9fc9e8','#5fb08a','#c98ad0'];
/* a big clean-tech lot is one campus for one industry, with large connected buildings that fill the lot */
function sdot(c,p,r,col){scr(c,()=>{c.fillStyle=col;c.beginPath();c.arc(p[0],p[1],r,0,7);c.fill()})}
// Keep the van bays and the loading doors clear of the employee garden.
function farmPlaza(c,D,x,y,W,H,S,t){
 const X=f=>x+f*W,Y=f=>y+f*H;
 const ground=(u,v,w,d,col)=>Rc(c,X(u),Y(v),W*w,H*d,col);
 ground(.105,.095,.55,.51,'#ccc9b9');
 ground(.645,.095,.305,.43,'#babfc0');
 ground(.085,.68,.83,.18,'#858e92');
 ground(.085,.635,.83,.046,'#efdfb9');
 ground(.575,.48,.061,.44,'#e6ded0');
 ground(.64,.69,.23,.205,'#d7cbb6');
 surfaceFinish(c,X(.64),Y(.69),W*.23,H*.205,0,'stone');
 // Zebra crossing, stops, parking lines, and striped equipment pad.
 for(let k=0;k<6;k++)ground(.579,.689+k*.03,.053,.014,'#fffceb');
 for(let k=0;k<3;k++){
  const u=.116+k*.2;
  ground(u,.712,.09,.137,'#697579');
  for(const du of [0,.087])ground(u+du,.712,.004,.14,'#fdf9ea');
  ground(u+.003,.711,.084,.005,'#fdf9ea');
  ground(u+.022,.726,.046,.011,'#f9cf59')
 }
 ground(.67,.551,.255,.087,'#9ea7a7');
 for(let j=0;j<12;j++)ground(.674+j*.021,.551,.011,.011,'#ffd560');
 for(let j=0;j<7;j++)ground(.1+j*.066,.69,.038,.005,'#ffd560');
 for(let k=0;k<3;k++){
  const u=.14+.15*k;
  ground(u,.61,.1,.018,'#537d46');
  for(let j=0;j<4;j++)D.add(X(u+.012+j*.025),Y(.619),()=>shrub(c,X(u+.012+j*.025),Y(.619),S*.06,j%2?'#ffd366':'#e98368'))
 }
 for(const u of [.12,.35,.52]){
  D.add(X(u),Y(.905),()=>uBench(c,X(u),Y(.905),S*1.25));
  D.add(X(u+.042),Y(.91),()=>treeAt(c,X(u+.042),Y(.91),S*.115))
 }
 for(let j=0;j<3;j++)D.add(X(.605),Y(.58+j*.137),()=>zPpl(c,X(.604),Y(.58+j*.137),S,['#2976b8','#ffbc38','#376f58'][j]))
}
function techLot(c,a,x,y,W,H,S,l,t){IHD=3;try{techLot0(c,a,x,y,W,H,S,l,t)}finally{IHD=0}if(W>=S*2||H>=S*2)techYard(c,a,x,y,W,H,S,t)}
function techLot0(c,a,x,y,W,H,S,l,t){const pc=(k,A)=>A[(hh(a,k)*A.length)|0],gl=pc(204,TGLASS),wl=pc(205,IWALL),ac=pc(206,IACC),rf=pc(207,IROOF2),lw2=Math.max(.8,S*.015),D=DS(),X=f=>x+W*f,Y=f=>y+H*f,
 m=Math.min(W,H),k=Math.sqrt(W*H)/S,h0=S*(.32+l*.1)*(1+k*.08),th=(hh(a,208)*14)|0;
 lotSurface(c,x+S*.03,y+S*.03,W-S*.06,H-S*.06,'#cfd8cc');
 const wing=(fx,fy,fw,fd,h,green)=>D.add(X(fx+fw/2),Y(fy+fd/2),()=>{box3(c,X(fx),Y(fy),W*fw,H*fd,0,h,rf,gl,1);owins(c,X(fx),Y(fy),W*fw,H*fd,0,h,1,shade(gl,-.18));if(green)box3(c,X(fx)+S*.03,Y(fy)+S*.03,W*fw-S*.06,H*fd-S*.06,h,S*.02,'#7fcf5f','#5fae4a',0)});
 const cars=(fx,fy,fw,fd)=>{Rc(c,X(fx),Y(fy),W*fw,H*fd,'#8a8f96');const n=Math.max(2,Math.round(W*fw/(S*.16)));for(let r=0;r<2;r++)for(let q=0;q<n;q++)if(hh(a,240+q+r*20)<.75)D.add(X(fx)+W*fw*(q+.5)/n,Y(fy)+H*fd*(.3+r*.4),()=>miniCar(c,X(fx)+W*fw*(q+.2)/n,Y(fy)+H*fd*(.15+r*.45),S*.1,S*.06,CARC[(q*3+r*5+a)%CARC.length],0))};
 if(th===0){/* headquarters: a U of glass wings round a garden courtyard, a taller corner block, solar car park in front */
  Rc(c,X(.3),Y(.3),W*.4,H*.36,'#7fcf5f');Ci(c,X(.5),Y(.48),m*.08,'#64b8ec');for(const [fx,fy] of [[.36,.36],[.62,.38],[.4,.6],[.6,.6]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.1));
  wing(.08,.08,.84,.2,h0,1);wing(.08,.28,.2,.42,h0*.9,1);wing(.72,.28,.2,.42,h0*.9,1);D.add(X(.17),Y(.17),()=>{box3(c,X(.08),Y(.08),W*.18,H*.18,h0,h0*.9,rf,gl,0);owins(c,X(.08),Y(.08),W*.18,H*.18,h0,h0*.9,1,shade(gl,-.18));box3(c,X(.08),Y(.08),W*.18,H*.18,h0*1.9,S*.03,ac,ac,0)});
  cars(.08,.76,.84,.18);for(let q=0;q<3;q++)D.add(X(.5),Y(.85),()=>box3(c,X(.1),Y(.77+q*.06),W*.8,S*.02,S*.12,S*.01,'#2b4c86','#1e3a6b',0))}
 else if(th===1){/* chip fab: one huge white clean-room block with rows of roof vents, a glass office wing and gas tanks */
  const hf=h0*.85;D.add(X(.38),Y(.4),()=>{box3(c,X(.05),Y(.08),W*.64,H*.64,0,hf,'#f4f6f8','#dfe4e8',1);faceDo(c,X(.05),Y(.08),W*.64,H*.64,()=>{c.fillStyle=ac;c.fillRect(X(.05),Y(.08)+H*.64-hf*.8,W*.64,Math.max(1,S*.03))});
   const nx=Math.max(3,Math.round(W*.6/(S*.22))),ny=Math.max(2,Math.round(H*.6/(S*.25)));for(let r=0;r<ny;r++)for(let q=0;q<nx;q++)box3(c,X(.08)+W*.58*(q+.15)/nx,Y(.11)+H*.58*(r+.2)/ny,W*.58/nx*.6,H*.58/ny*.5,hf,S*.05,'#c9ccd1','#9aa3ab',0)});
  wing(.72,.08,.22,.4,h0*1.3,0);for(let q=0;q<4;q++)D.add(X(.76+(q%2)*.1),Y(.56+(q>>1)*.14),()=>cyl(c,X(.76+(q%2)*.1),Y(.56+(q>>1)*.14),m*.05,S*.45,['#9fd8d2','#eef1f4','#f2c9a0'][(hh(a,209)*3)|0],1));cars(.05,.78,.64,.16)}
 else if(th===2){/* electric car gigafactory: one long hall with solar roof and a test track with cars going round */
  const hf=h0*.75;D.add(X(.5),Y(.3),()=>{saw(c,X(.05),Y(.06),W*.9,H*.48,hf,Math.max(3,Math.round(W/S*2)),'#2b4c86',0,wl);faceDo(c,X(.05),Y(.06),W*.9,H*.48,()=>{const fy=Y(.54);c.fillStyle=ac;c.fillRect(X(.4),fy-hf*.75,W*.2,hf*.35);c.fillStyle='#ffffff';c.fillRect(X(.42),fy-hf*.62,W*.16,hf*.06);c.fillRect(X(.42),fy-hf*.52,W*.1,hf*.04);
    c.fillStyle='rgba(200,235,250,.95)';c.fillRect(X(.64),fy-hf*.6,W*.28,hf*.6);c.fillStyle='rgba(255,255,255,.8)';for(let k=1;k<6;k++)c.fillRect(X(.64)+W*.28*k/6,fy-hf*.6,Math.max(.6,S*.01),hf*.6);
    for(let k=0;k<3;k++){const cc=CARC[(a+k*3)%CARC.length],cx=X(.66)+k*W*.09;c.fillStyle=cc;c.fillRect(cx,fy-hf*.16,W*.06,hf*.1);c.fillRect(cx+W*.012,fy-hf*.24,W*.035,hf*.08);c.fillStyle='#2b2f36';c.fillRect(cx+W*.006,fy-hf*.07,S*.04,hf*.05);c.fillRect(cx+W*.045,fy-hf*.07,S*.04,hf*.05)}
    c.fillStyle='#3d4450';for(let k=0;k<3;k++)c.fillRect(X(.08)+k*W*.09,fy-hf*.55,W*.07,hf*.55);c.fillStyle='#f5c518';for(let k=0;k<3;k++)c.fillRect(X(.08)+k*W*.09,fy-hf*.6,W*.07,hf*.04)})});
  for(let k=0;k<7;k++){const px=X(.08)+k*W*.11;if(hh(a+k,800)<.85)D.add(px,Y(.56),()=>miniCar(c,px,Y(.545),S*.16,S*.08,CARC[(a+k)%CARC.length],0))}
  const tx=X(.08),ty=Y(.6),tw2=W*.84,td=H*.34;Rc(c,tx,ty,tw2,td,'#5f6670');Rc(c,tx+S*.14,ty+S*.14,tw2-S*.28,td-S*.28,'#7fcf5f');
  {const ix=tx+S*.14,iy=ty+S*.14,iw=tw2-S*.28,id=td-S*.28,kl=S*.06;for(let k=0;k<iw/kl;k++){Rc(c,ix+k*kl,iy-S*.025,kl,S*.025,k%2?'#ffffff':'#e5484d');Rc(c,ix+k*kl,iy+id,kl,S*.025,k%2?'#ffffff':'#e5484d')}for(let k=0;k<id/kl;k++){Rc(c,ix-S*.025,iy+k*kl,S*.025,kl,k%2?'#ffffff':'#e5484d');Rc(c,ix+iw,iy+k*kl,S*.025,kl,k%2?'#ffffff':'#e5484d')}
   for(let r=0;r<4;r++)for(let k=0;k<2;k++)Rc(c,tx+tw2*.5+k*S*.035,ty+r*S*.035,S*.035,S*.035,(r+k)%2?'#ffffff':'#2b2f36');
   for(let k=0;k<5;k++)Rc(c,tx+S*.2+k*S*.25,ty+S*.065,S*.12,Math.max(.6,S*.01),'#ffffff');
   const cx=ix+iw*.5,cy=iy+id*.5;Ci(c,cx,cy,Math.min(iw,id)*.32,'#6fbf4f');Ci(c,cx,cy,Math.min(iw,id)*.22,ac);Ci(c,cx,cy,Math.min(iw,id)*.12,'#ffffff');
   for(let k=0;k<4;k++){const px=ix+iw*.12+k*S*.15,py=iy+id*.6;D.add(px,py,()=>{box3(c,px,py,S*.04,S*.03,0,S*.12,'#f2f4f6','#cfd5db',0);sdot(c,P(px+S*.02,py+S*.03,S*.09),Math.max(1,S*.016),(t*2+k|0)%2?'#3fb85c':'#3d8bfd');if(k%2===0)miniCar(c,px-S*.02,py+S*.06,S*.15,S*.08,CARC[(a+k+5)%CARC.length],0)})}
   D.add(ix+iw*.85,iy+id*.3,()=>{const px=ix+iw*.8,py=iy+id*.2;box3(c,px,py,S*.1,S*.1,0,S*.4,'#f2f4f6','#cfd5db',0);box3(c,px-S*.02,py-S*.02,S*.14,S*.14,S*.4,S*.1,'rgba(170,220,240,.9)','rgba(120,190,225,.9)',0);box3(c,px-S*.03,py-S*.03,S*.16,S*.16,S*.5,S*.02,'#e5484d','#c0392b',0)});
   for(let k=0;k<4;k++){const px=tx+S*.25+k*S*.3;D.add(px,ty+td+S*.02,()=>{const b=P(px,ty+td+S*.04,0);scr(c,()=>{c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(b[0],b[1],S*.03,S*.015,0,0,7);c.fill();c.fillStyle=['#2b2f36','#e5484d','#3d8bfd','#ffffff'][k];c.fillRect(b[0]-S*.02,b[1]-S*.1,S*.04,S*.08);c.fillStyle='#e8b88a';c.beginPath();c.arc(b[0],b[1]-S*.12,S*.022,0,7);c.fill()})})}}
  for(let q=0;q<4;q++){const u=((t*.08+q/4)%1),per=2*(tw2+td),d=u*per;let px,py;if(d<tw2){px=tx+d;py=ty+S*.07}else if(d<tw2+td){px=tx+tw2-S*.07;py=ty+d-tw2}else if(d<2*tw2+td){px=tx+tw2-(d-tw2-td);py=ty+td-S*.07}else{px=tx+S*.07;py=ty+td-(d-2*tw2-td)}
   D.add(px,py,()=>miniCar(c,px-S*.08,py-S*.05,S*.16,S*.1,CARC[(q*4+a)%CARC.length],0))}}
 else if(th===3){/* data centre campus: long data halls with rooftop coolers, a substation and backup generators inside a fence */
  const n=Math.max(2,Math.min(3,Math.round(H/S)));for(let r=0;r<n;r++){const fy=.08+r*(.84/n),fd=.84/n-.06;D.add(X(.36),Y(fy+fd/2),()=>{box3(c,X(.05),Y(fy),W*.62,H*fd,0,h0*.55,'#5d6670','#3f4852',1);
   const q2=Math.max(3,Math.round(W*.6/(S*.2)));for(let q=0;q<q2;q++){box3(c,X(.07)+W*.58*(q+.2)/q2,Y(fy)+H*fd*.25,W*.58/q2*.55,H*fd*.5,h0*.55,S*.05,'#e6e8ea','#aab3bd',0)}})}
  for(let r=0;r<2;r++)for(let q=0;q<2;q++)D.add(X(.76+q*.1),Y(.12+r*.14),()=>box3(c,X(.74+q*.1),Y(.1+r*.14),W*.07,H*.08,0,S*.14,'#8a939c','#6f777f',0));
  for(let q=0;q<3;q++)D.add(X(.84),Y(.5+q*.13),()=>box3(c,X(.74),Y(.46+q*.13),W*.2,H*.08,0,S*.1,'#e8c35a','#c9a227',0));
  D.add(X(.5),Y(.99),()=>{for(const [p,q,r2,s2] of [[.03,.03,.97,.03],[.03,.97,.97,.97],[.03,.03,.03,.97],[.97,.03,.97,.97]])seg(c,P(X(p),Y(q),S*.08),P(X(r2),Y(s2),S*.08),'#9aa3ab',lw2*.8)})}
 else if(th===5){/* biotech campus: a ribbed glass lab tower with rooftop plant, a second lab block with fume stacks, a glass greenhouse dome on a podium, pond, lawn, bike racks and nitrogen tanks */
  Rc(c,X(.05),Y(.5),W*.46,H*.44,'#7fcf5f');Ci(c,X(.3),Y(.8),m*.08,'#64b8ec');Rc(c,X(.05),Y(.46),W*.9,H*.04,'#e4e1da');Rc(c,X(.5),Y(.05),W*.04,H*.9,'#e4e1da');
  for(const [fx,fy] of [[.1,.58],[.44,.9],[.12,.9],[.44,.6]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.09));
  D.add(X(.27),Y(.25),()=>{box3(c,X(.08),Y(.08),W*.38,H*.34,0,S*.14,'#e8ebee','#cfd5db',1);owins(c,X(.08),Y(.08),W*.38,H*.34,0,S*.14,0,'#8fc3e8');
   cyl(c,X(.27),Y(.25),m*.15,S*.08,'#dfe9ee',0,S*.14);cyl(c,X(.27),Y(.25),m*.14,S*.18,'rgba(170,220,240,.85)',1,S*.22);
   const p=P(X(.27),Y(.25),S*.22);scr(c,()=>{c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=Math.max(.6,S*.012);for(let k=-2;k<=2;k++){c.beginPath();c.ellipse(p[0]+k*m*.05,p[1],Math.max(1,m*.03*(3-Math.abs(k))),m*.08,0,Math.PI,0);c.stroke()}})}); // greenhouse dome on a podium
  D.add(X(.73),Y(.24),()=>{const th2=h0*2.2,bx=X(.58),by=Y(.08),bw=W*.3,bd=H*.3;box3(c,bx,by,bw,bd,0,th2,rf,gl,1);owins(c,bx,by,bw,bd,0,th2,1,shade(gl,-.18));
   faceDo(c,bx,by,bw,bd,()=>{c.fillStyle='rgba(255,255,255,.5)';for(let k=1;k<6;k++)c.fillRect(bx+bw*k/6,by+bd-th2,Math.max(.8,S*.02),th2)}); // vertical fins
   box3(c,bx+bw*.15,by+bd*.15,bw*.45,bd*.5,th2,S*.1,'#c9ced3','#9aa3ab',0);for(let k=0;k<2;k++)cyl(c,bx+bw*(.75),by+bd*(.3+k*.35),S*.04,S*.12,'#9aa3ab',0,th2);
   box3(c,bx,by+bd-S*.02,bw,S*.04,th2*.3,S*.03,ac,ac,0)}); // lab tower with fins, roof plant and a coloured band
  D.add(X(.75),Y(.74),()=>{const bx=X(.6),by=Y(.56),bw=W*.32,bd=H*.34,h2=h0*1.1;box3(c,bx,by,bw,bd,0,h2,'#f4f6f8',shade(gl,.25),1);owins(c,bx,by,bw,bd,0,h2,1,shade(gl,-.1));
   for(let k=0;k<4;k++){const px=bx+bw*(.15+k*.22),py=by+bd*.3;seg(c,P(px,py,h2),P(px,py,h2+S*.22),'#9aa3ab',Math.max(1,S*.035));sdot(c,P(px,py,h2+S*.22),Math.max(.8,S*.02),'#5d6670')}}); // lab block with fume stacks
  for(let k=0;k<2;k++)D.add(X(.56+k*.06),Y(.5),()=>cyl(c,X(.56+k*.06),Y(.5),S*.05,S*.22,'#eef1f4',1)); // nitrogen tanks
  for(let k=0;k<5;k++)D.add(X(.08+k*.04),Y(.47),()=>seg(c,P(X(.08+k*.04),Y(.47),0),P(X(.08+k*.04),Y(.47),S*.06),'#5d6670',Math.max(.6,S*.015)))}
 else if(th===6){/* aerospace and drone works: a big hangar with open doors and a drone inside, a test apron with markings, a landing pad, a control tower, antenna mast and drones flying circuits */
  const hh2=h0*.8;D.add(X(.38),Y(.34),()=>{box3(c,X(.06),Y(.08),W*.64,H*.5,0,hh2,wl,shade(wl,-.08),1);gable(c,X(.06),Y(.08),W*.64,H*.5,hh2,h0*.5,'#3d6fb0','#2f5a90',wl);
   faceDo(c,X(.06),Y(.08),W*.64,H*.5,()=>{const fy=Y(.58);c.fillStyle='#2b2f36';c.fillRect(X(.16),fy-hh2*.85,W*.44,hh2*.85);c.fillStyle='#dfe3e8';c.fillRect(X(.3),fy-hh2*.35,W*.16,hh2*.1);c.fillRect(X(.36),fy-hh2*.45,W*.04,hh2*.3);c.fillStyle=ac;c.fillRect(X(.06),fy-hh2*.98,W*.64,Math.max(1,S*.03))});
   for(let k=0;k<4;k++)box3(c,X(.12+k*.15),Y(.15),W*.05,H*.05,hh2+h0*.35,S*.04,'#c9ced3','#9aa3ab',0)}); // hangar with open doors, a craft inside and roof vents
  Rc(c,X(.06),Y(.64),W*.64,H*.3,'#9aa0a6');for(let q=0;q<4;q++)Rc(c,X(.1+q*.15),Y(.78),W*.08,Math.max(.6,S*.015),'#f5c518');Rc(c,X(.06),Y(.64),W*.64,Math.max(.6,S*.015),'#f5c518');
  for(let k=0;k<3;k++){const px=X(.14+k*.2),py=Y(.86);D.add(px,py,()=>{box3(c,px-S*.06,py-S*.06,S*.12,S*.12,0,S*.03,'#2f3a45','#3a434d',0);for(const [a2,b2] of [[-1,-1],[1,-1],[-1,1],[1,1]])sdot(c,P(px+a2*S*.07,py+b2*S*.07,S*.04),Math.max(1,S*.03),'rgba(40,40,40,.5)')})} // parked drones
  Ci(c,X(.84),Y(.78),m*.11,'#5d636a');Ci(c,X(.84),Y(.78),m*.08,'#f5c518');Ci(c,X(.84),Y(.78),m*.06,'#5d636a');
  for(let k=0;k<8;k++){const an=k/8*6.283,px=X(.84)+Math.cos(an)*m*.12,py=Y(.78)+Math.sin(an)*m*.12;D.add(px,py,()=>sdot(c,P(px,py,S*.01),Math.max(1,S*.018),((t*4|0)%8)===k?'#ffffff':'#3fb85c'))}
  for(let k=0;k<12;k++){const px=X(.07)+W*.62*k/11;D.add(px,Y(.645),()=>sdot(c,P(px,Y(.645),S*.01),Math.max(1,S*.016),((t*6|0)%12)===k?'#ffffff':'#3d8bfd'))}
  D.add(X(.45),Y(.74),()=>{const px=X(.45),py=Y(.72);box3(c,px-S*.05,py-S*.04,S*.32,S*.08,S*.06,S*.07,'#f2f4f6','#cfd5db',0);box3(c,px+S*.18,py-S*.035,S*.07,S*.07,S*.13,S*.05,'rgba(120,190,225,.95)','rgba(90,160,200,.95)',0);seg(c,P(px+S*.08,py-S*.25,S*.12),P(px+S*.08,py+S*.25,S*.12),'#f2f4f6',Math.max(1.5,S*.04));seg(c,P(px-S*.04,py-S*.12,S*.13),P(px-S*.04,py+S*.12,S*.13),'#f2f4f6',Math.max(1,S*.03));box3(c,px-S*.07,py-S*.005,S*.04,S*.01,S*.13,S*.1,ac,shade(ac,-.2),0);
   for(const [ox,oy] of [[.08,-.25],[.08,.25],[-.04,-.12],[-.04,.12]]){const p=P(px+S*ox,py+S*oy,S*.16);scr(c,()=>{c.fillStyle='rgba(60,60,60,.35)';c.beginPath();c.ellipse(p[0],p[1],S*.07,S*.035,0,0,7);c.fill();const an=t*20;c.strokeStyle='#2b2f36';c.lineWidth=Math.max(.8,S*.012);c.beginPath();c.moveTo(p[0]-Math.cos(an)*S*.07,p[1]-Math.sin(an)*S*.035);c.lineTo(p[0]+Math.cos(an)*S*.07,p[1]+Math.sin(an)*S*.035);c.stroke()})}
   for(let k=0;k<3;k++){const b=P(px+S*(-.1+k*.18),py+S*.16,0);scr(c,()=>{c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(b[0],b[1],S*.03,S*.015,0,0,7);c.fill();c.fillStyle=['#f28c28','#f28c28','#ffffff'][k];c.fillRect(b[0]-S*.02,b[1]-S*.1,S*.04,S*.08);c.fillStyle='#e8b88a';c.beginPath();c.arc(b[0],b[1]-S*.12,S*.022,0,7);c.fill()})}});
  D.add(X(.2),Y(.72),()=>{const px=X(.12),py=Y(.69);box3(c,px,py,S*.3,S*.1,S*.03,S*.1,'#e5484d','#c0392b',0);box3(c,px+S*.3,py,S*.09,S*.1,S*.03,S*.12,'#f2f4f6','#cfd5db',0);faceDo(c,px,py,S*.3,S*.1,()=>{c.fillStyle='#ffffff';c.fillRect(px+S*.04,py+S*.1-S*.11,S*.22,S*.03)});for(const f of [.15,.55,.9])cyl(c,px+S*.39*f,py+S*.1,S*.025,S*.02,'#2b2f36',0,0)});
  {const u=(t*.05)%1,tx2=X(.1)+W*.5*(u<.5?u*2:2-u*2);D.add(tx2,Y(.92),()=>{box3(c,tx2,Y(.89),S*.12,S*.07,S*.02,S*.05,'#f5c518','#d9a90f',0);box3(c,tx2+S*.02,Y(.9),S*.05,S*.05,S*.07,S*.05,'rgba(120,190,225,.9)','#d9a90f',0)})}
  D.add(X(.74),Y(.62),()=>{const b=P(X(.74),Y(.62),S*.5);seg(c,P(X(.74),Y(.62),0),b,'#9aa3ab',Math.max(.8,S*.015));scr(c,()=>{const wv=Math.sin(t*4)*S*.015;for(let k=0;k<4;k++){c.fillStyle=k%2?'#ffffff':'#f28c28';c.beginPath();c.moveTo(b[0]+k*S*.035,b[1]-S*.025+k*S*.004);c.lineTo(b[0]+(k+1)*S*.035,b[1]-S*.022+(k+1)*S*.004+wv*(k+1)/4);c.lineTo(b[0]+(k+1)*S*.035,b[1]+S*.022-(k+1)*S*.004+wv*(k+1)/4);c.lineTo(b[0]+k*S*.035,b[1]+S*.025-k*S*.004);c.fill()}})});
  D.add(X(.85),Y(.28),()=>{box3(c,X(.78),Y(.12),W*.14,H*.14,0,h0*1.6,'#e8ebee','#cfd5db',1);box3(c,X(.76),Y(.1),W*.18,H*.18,h0*1.6,S*.14,'rgba(170,220,240,.9)','rgba(120,190,225,.9)',0);box3(c,X(.76),Y(.1),W*.18,H*.18,h0*1.6+S*.14,S*.03,'#5d6670','#3f4852',0);
   seg(c,P(X(.85),Y(.19),h0*1.6+S*.17),P(X(.85),Y(.19),h0*1.6+S*.6),'#9aa3ab',Math.max(1,S*.025));if((t*1.5|0)%2){const q=P(X(.85),Y(.19),h0*1.6+S*.6);scr(c,()=>{c.fillStyle='#e5484d';c.fillRect(q[0]-1.5,q[1]-1.5,3,3)})}}); // control tower with a blinking mast
  for(let q=0;q<4;q++){const an=t*.7+q*1.57,px=X(.5+.32*Math.cos(an)),py=Y(.6+.3*Math.sin(an)),dz=S*(.6+.15*Math.sin(t*2.3+q*2));D.add(px,py,()=>{box3(c,px-S*.04,py-S*.04,S*.08,S*.08,dz,S*.025,'#2f3a45','#3a434d',0);const p=P(px,py,dz+S*.03);scr(c,()=>{c.fillStyle='rgba(60,60,60,.35)';for(const [a2,b2] of [[-1,-1],[1,-1],[-1,1],[1,1]]){c.beginPath();c.arc(p[0]+a2*S*.06,p[1]+b2*S*.03,Math.max(1,S*.035),0,7);c.fill()}c.fillStyle=(t*3|0)%2?'#3fb85c':'#e5484d';c.fillRect(p[0]-1,p[1]-1,2,2)})})}}
 else if(th===7){/* battery and solar plant: assembly hall with a panelled roof, loading docks and office, battery container yard, substation with transformers, tilted solar field, two wind turbines */
  const hf=h0*.6,pv='#2b4c86',pvl='#9cc3ff';
  Rc(c,X(.04),Y(.42),W*.92,H*.05,'#a9afb5');Rc(c,X(.72),Y(.42),W*.05,H*.54,'#a9afb5'); // service roads
  D.add(X(.36),Y(.22),()=>{box3(c,X(.05),Y(.06),W*.6,H*.3,0,hf,'#d6dade',wl,1);
   faceDo(c,X(.05),Y(.06),W*.6,H*.3,()=>{const fy=Y(.06)+H*.3;c.fillStyle=ac;c.fillRect(X(.05),fy-hf*.9,W*.6,Math.max(1,S*.03));for(let q=0;q<4;q++){c.fillStyle='#5d6670';c.fillRect(X(.1+q*.13),fy-hf*.55,W*.08,hf*.55);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(X(.1+q*.13),fy-hf*.55,W*.08,Math.max(.6,S*.01))}});
   setM(c,roofM(hf));const nr=Math.max(3,Math.round(H*.26/(S*.14))),nc=Math.max(4,Math.round(W*.56/(S*.2)));for(let r=0;r<nr;r++)for(let q=0;q<nc;q++){c.fillStyle=pv;c.fillRect(X(.07)+W*.56*q/nc+S*.01,Y(.08)+H*.26*r/nr+S*.01,W*.56/nc-S*.02,H*.26/nr-S*.03);c.fillStyle=pvl;c.fillRect(X(.07)+W*.56*q/nc+S*.01,Y(.08)+H*.26*r/nr+S*.01,W*.56/nc-S*.02,Math.max(.5,S*.012))}CURM=null;
   for(let q=0;q<3;q++)box3(c,X(.1+q*.2),Y(.31),W*.06,H*.03,hf,S*.06,'#c9ced3','#9aa3ab',0)}); // hall with solar roof, dock doors, roof vents
  D.add(X(.82),Y(.18),()=>{box3(c,X(.7),Y(.06),W*.25,H*.24,0,h0*1.2,rf,gl,1);owins(c,X(.7),Y(.06),W*.25,H*.24,0,h0*1.2,1,shade(gl,-.18));box3(c,X(.73),Y(.09),W*.19,H*.18,h0*1.2,S*.02,'#7fcf5f','#5fae4a',0)}); // office with green roof
  for(let q=0;q<2;q++)D.add(X(.2+q*.25),Y(.39),()=>truck(c,X(.12+q*.25),Y(.37),S,['#e5484d','#3f7fd0'][q],0)); // lorries at the docks
  const nb=Math.max(3,Math.round(W*.3/(S*.22)));for(let r=0;r<2;r++)for(let q=0;q<nb;q++)D.add(X(.06)+W*.3*(q+.5)/nb,Y(.56+r*.1),()=>{const bx=X(.06)+W*.3*q/nb+S*.02,by=Y(.52+r*.1),bw=W*.3/nb-S*.04,bd=H*.07;box3(c,bx,by,bw,bd,0,S*.14,'#f4f6f8','#dfe4e8',1);
   faceDo(c,bx,by,bw,bd,()=>{c.fillStyle='#9aa3ab';for(let v=1;v<4;v++)c.fillRect(bx+bw*v/4,by+bd-S*.12,Math.max(.5,S*.01),S*.09);c.fillStyle=(t*2+q+r)%2<1.6?'#5fd36a':'#2f7a30';c.fillRect(bx+bw*.08,by+bd-S*.12,S*.025,S*.025)});box3(c,bx+bw*.3,by+bd*.3,bw*.4,bd*.4,S*.14,S*.03,'#9aa3ab','#6f777f',0)}); // battery containers with status lights
  Rc(c,X(.4),Y(.51),W*.3,H*.2,'#b8bcb4');D.add(X(.55),Y(.61),()=>{for(let q=0;q<2;q++){box3(c,X(.43+q*.13),Y(.54),W*.09,H*.09,0,S*.16,'#7d8a94','#5d6670',1);for(let k=0;k<3;k++)seg(c,P(X(.45+q*.13+k*.025),Y(.58),S*.16),P(X(.45+q*.13+k*.025),Y(.58),S*.26),'#c9a227',lw2)}
   const px=X(.66),py=Y(.6),hz=S*.75;seg(c,P(px-S*.05,py,0),P(px,py,hz),'#8a939c',lw2);seg(c,P(px+S*.05,py,0),P(px,py,hz),'#8a939c',lw2);seg(c,P(px-S*.12,py,hz*.85),P(px+S*.12,py,hz*.85),'#8a939c',lw2);seg(c,P(px-S*.08,py,hz*.65),P(px+S*.08,py,hz*.65),'#8a939c',lw2);
   for(const v of [-.12,.12])seg(c,P(px+S*v,py,hz*.85),P(X(.98),Y(.6)+S*v,hz*.75),'rgba(60,60,60,.5)',Math.max(.5,lw2*.5));
   seg(c,P(X(.4),Y(.51),S*.1),P(X(.7),Y(.51),S*.1),'#9aa3ab',lw2*.8);seg(c,P(X(.4),Y(.71),S*.1),P(X(.7),Y(.71),S*.1),'#9aa3ab',lw2*.8)}); // substation: transformers, insulators, pylon, fence
  for(let r=0;r<2;r++)for(let q=0;q<3;q++)D.add(X(.13+q*.2),Y(.82+r*.08),()=>{const bx=X(.05+q*.2),by=Y(.78+r*.08),bw=W*.18,bd=H*.05,z0=S*.04,z1=S*.11;
   seg(c,P(bx+bw*.15,by+bd,0),P(bx+bw*.15,by+bd,z0),'#5d6670',lw2*.7);seg(c,P(bx+bw*.85,by+bd,0),P(bx+bw*.85,by+bd,z0),'#5d6670',lw2*.7);
   const p=[P(bx,by+bd,z0),P(bx+bw,by+bd,z0),P(bx+bw,by,z1),P(bx,by,z1)];c.fillStyle=pv;c.beginPath();p.forEach((v,j)=>j?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]));c.fill();c.strokeStyle=pvl;c.lineWidth=Math.max(.5,lw2*.5);
   for(let v=1;v<5;v++){const u=v/5,s0=P(bx+bw*u,by+bd,z0),s1=P(bx+bw*u,by,z1);c.beginPath();c.moveTo(s0[0],s0[1]);c.lineTo(s1[0],s1[1]);c.stroke()}c.beginPath();c.moveTo(p[3][0],p[3][1]);c.lineTo(p[2][0],p[2][1]);c.stroke()}); // tilted solar panels on legs
  for(const [fx,fy,hk,ph] of [[.86,.74,1,0],[.86,.92,.8,1.3]])D.add(X(fx),Y(fy),()=>{const hz=S*(1.6+l*.15)*hk,q=P(X(fx),Y(fy),hz);cyl(c,X(fx),Y(fy),S*.07,S*.05,'#c9ced3');seg(c,P(X(fx),Y(fy),0),q,'#eef1f4',Math.max(1.5,S*.05));
   scr(c,()=>{c.fillStyle='#e6e9ec';c.fillRect(q[0]-S*.04,q[1]-S*.03,S*.1,S*.05);c.strokeStyle='#f4f6f8';c.lineWidth=Math.max(1.2,S*.035);for(let b2=0;b2<3;b2++){const an=t*2+ph+b2*2.094;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0]+Math.cos(an)*S*.6*hk,q[1]+Math.sin(an)*S*.6*hk);c.stroke()}c.fillStyle='#c9d2da';c.beginPath();c.arc(q[0],q[1],Math.max(1.5,S*.05),0,7);c.fill();
    if((t*1.2|0)%2){c.fillStyle='#e5484d';c.beginPath();c.arc(q[0]+S*.05,q[1]-S*.04,Math.max(1,S*.02),0,7);c.fill()}})})} // two turbines with nacelles and blinking lights
 else if(th===8){/* robotics: a stepped building with planted terraces and an orange robot arm working in the yard */
  D.add(X(.41),Y(.38),()=>{for(let q=0;q<3;q++){const f=q*.09,bx2=X(.06+f),by2=Y(.08+f),bw2=W*(.7-2*f),bd2=H*(.6-2*f),z0=h0*.5*q;box3(c,bx2,by2,bw2,bd2,z0,h0*.5,rf,wl,1);owins(c,bx2,by2,bw2,bd2,z0,h0*.5,1,shade(gl,-.1));
   faceDo(c,bx2,by2,bw2,bd2,()=>{const fy=by2+bd2-z0,hh2=h0*.5,nf=Math.max(4,Math.round(bw2/(S*.12)));c.fillStyle='rgba(255,255,255,.75)';for(let k=0;k<=nf;k++)c.fillRect(bx2+bw2*k/nf-S*.006,fy-hh2,Math.max(.8,S*.012),hh2);
    c.fillStyle='rgba(255,233,168,.8)';for(let k=0;k<nf;k++)for(let r=0;r<2;r++)if(hh(a+q*5+r,k+770)<.22)c.fillRect(bx2+bw2*(k+.2)/nf,fy-hh2*(.8-r*.4),bw2*.6/nf,hh2*.18);
    if(q===0){const gx=bx2+bw2*.72,gw=bw2*.2;c.fillStyle='#4f9a3f';c.fillRect(gx,fy-hh2*.95,gw,hh2*.9);for(let k=0;k<40;k++){c.fillStyle=['#6fbf4f','#3d7f32','#8ad06a','#ff8fa3','#f5c518'][k%5];c.beginPath();c.arc(gx+gw*hh(a+k,780),fy-hh2*(.1+.8*hh(a+k,781)),Math.max(1,S*.018),0,7);c.fill()}
     const ex=bx2+bw2*.4,ew=bw2*.14;c.fillStyle='#2b3a4a';c.fillRect(ex,fy-hh2*.7,ew,hh2*.7);c.fillStyle='rgba(190,230,250,.9)';c.fillRect(ex+ew*.08,fy-hh2*.62,ew*.84,hh2*.62);c.fillStyle='#2b3a4a';const rd=Date.now()/600;for(let k=0;k<2;k++){const w2=Math.abs(Math.cos(rd+k*1.57))*ew*.3;c.fillRect(ex+ew*.5-w2,fy-hh2*.55+k*S*.002,w2*2,Math.max(.8,S*.012))}c.fillRect(ex+ew*.49,fy-hh2*.62,Math.max(.8,S*.012),hh2*.62);
     c.fillStyle='#ffffff';c.fillRect(ex-ew*.25,fy-hh2*.78,ew*1.5,hh2*.08);c.fillStyle='#f08a24';c.fillRect(ex-ew*.25,fy-hh2*.7,ew*1.5,Math.max(1,S*.012))}});box3(c,bx2,by2,bw2,bd2,z0+h0*.5,S*.015,'#7fcf5f','#5fae4a',0)}
   for(let q=0;q<3;q++){const f=q*.09,bx2=X(.06+f),by2=Y(.08+f),bw2=W*(.7-2*f),bd2=H*(.6-2*f),zt2=h0*.5*(q+1)+S*.015,fy2=by2+bd2-H*.03,rx2=bx2+bw2-W*.03;
    seg(c,P(bx2,by2+bd2,zt2+S*.05),P(bx2+bw2,by2+bd2,zt2+S*.05),'rgba(200,235,250,.9)',Math.max(1,S*.02));seg(c,P(bx2+bw2,by2,zt2+S*.05),P(bx2+bw2,by2+bd2,zt2+S*.05),'rgba(200,235,250,.9)',Math.max(1,S*.02));
    if(q<2){const n=Math.max(4,Math.round(bw2/(S*.3)));for(let k=0;k<n;k++){const px=bx2+bw2*(k+.5)/n;if(k%3===1)box3(c,px-S*.08,fy2-S*.02,S*.16,S*.04,zt2,S*.04,'#a0703f','#7d5530',0);else{cyl(c,px,fy2,S*.05,S*.03,'#5fae4a',1,zt2);sdot(c,P(px,fy2,zt2+S*.07),Math.max(1.5,S*.05),k%2?'#4f9a3f':'#7fcf5f');if(hh(a+k,760)<.3)sdot(c,P(px+S*.03,fy2,zt2+S*.07),Math.max(1,S*.025),['#ff8fa3','#f5c518','#c38bff'][k%3])}}
     const m2=Math.max(2,Math.round(bd2/(S*.4)));for(let k=0;k<m2;k++){const py=by2+bd2*(k+.5)/m2;cyl(c,rx2,py,S*.05,S*.03,'#5fae4a',1,zt2);sdot(c,P(rx2,py,zt2+S*.07),Math.max(1.5,S*.05),'#6fbf4f')}
     for(let k=0;k<2;k++){const u=(t*.03+hh(a+q,761+k))%1,px=bx2+bw2*(.1+.8*u),b=P(px,fy2-H*.02,zt2);scr(c,()=>{c.fillStyle=['#3d8bfd','#e5484d','#2b2f36','#7a5cd6'][(q*2+k)%4];c.fillRect(b[0]-S*.02,b[1]-S*.1,S*.04,S*.08);c.fillStyle='#e8b88a';c.beginPath();c.arc(b[0],b[1]-S*.12,S*.022,0,7);c.fill()})}}
    else{const cx2=bx2+bw2*.3,cy2=by2+bd2*.5;cyl(c,cx2,cy2,S*.2,S*.005,'#3a3f4a',0,zt2);scr(c,()=>{const p=P(cx2,cy2,zt2+S*.01);c.strokeStyle='#f5c518';c.lineWidth=Math.max(1,S*.02);c.beginPath();c.ellipse(p[0],p[1],S*.14,S*.077,0,0,7);c.stroke();c.fillStyle='#ffffff';c.font='bold '+Math.max(6,S*.12|0)+'px sans-serif';c.textAlign='center';c.fillText('H',p[0],p[1]+S*.04)});
     const hz=zt2+S*(.35+.08*Math.sin(t*2)),dx=cx2+Math.sin(t*.7)*S*.1,dp=P(dx,cy2,hz);scr(c,()=>{c.fillStyle='rgba(0,0,0,.2)';const sp=P(dx,cy2,zt2);c.beginPath();c.ellipse(sp[0],sp[1],S*.08,S*.04,0,0,7);c.fill();c.fillStyle='#2b2f36';c.fillRect(dp[0]-S*.05,dp[1]-S*.02,S*.1,S*.03);c.strokeStyle='#9aa3ab';c.lineWidth=Math.max(.8,S*.012);for(const o of [-1,1]){c.beginPath();c.ellipse(dp[0]+o*S*.08,dp[1]-S*.03,S*.05,S*.015,0,0,7);c.stroke()}if((t*3|0)%2){c.fillStyle='#3fb85c';c.beginPath();c.arc(dp[0],dp[1]-S*.005,Math.max(1,S*.015),0,7);c.fill()}});
     box3(c,bx2+bw2*.6,by2+bd2*.2,bw2*.3,bd2*.35,zt2,S*.16,'rgba(220,245,255,.8)','rgba(170,220,240,.85)',0)}}});
  D.add(X(.85),Y(.8),()=>{const bx2=X(.85),by2=Y(.8),a1=t*1.2,ex=bx2+Math.cos(a1)*S*.18,ey=by2+Math.sin(a1)*S*.18,lw3=Math.max(1.5,S*.05);box3(c,bx2-S*.08,by2-S*.08,S*.16,S*.16,0,S*.08,'#f5c518','#d9a800',0);
   seg(c,P(bx2,by2,S*.08),P(bx2,by2,S*.42),'#f08a24',lw3);seg(c,P(bx2,by2,S*.42),P(ex,ey,S*.5+Math.sin(t*2.4)*S*.08),'#f08a24',lw3)});
  D.add(X(.8),Y(.32),()=>{box3(c,X(.74),Y(.1),W*.2,H*.44,0,h0*1.2,'rgba(200,235,250,.85)','rgba(150,205,235,.85)',1);for(let k=1;k<4;k++)seg(c,P(X(.74),Y(.54),h0*1.2*k/4),P(X(.94),Y(.54),h0*1.2*k/4),'rgba(255,255,255,.6)',Math.max(.6,S*.012));
   {const rb=P(X(.84),Y(.5),0),hr=h0*.9*ZK;scr(c,()=>{c.fillStyle='rgba(240,138,36,.85)';c.fillRect(rb[0]-S*.06,rb[1]-hr*.45,S*.12,hr*.3);c.fillRect(rb[0]-S*.05,rb[1]-hr*.15,S*.035,hr*.15);c.fillRect(rb[0]+S*.015,rb[1]-hr*.15,S*.035,hr*.15);c.fillRect(rb[0]-S*.1,rb[1]-hr*.44,S*.035,hr*.22);c.fillRect(rb[0]+S*.065,rb[1]-hr*.44,S*.035,hr*.22);c.fillStyle='rgba(245,246,248,.9)';c.fillRect(rb[0]-S*.045,rb[1]-hr*.6,S*.09,hr*.13);c.fillStyle='rgba(61,139,253,.95)';c.fillRect(rb[0]-S*.03,rb[1]-hr*.56,S*.06,hr*.04)});
    for(let k=0;k<4;k++){const u=(t*.04+k*.25)%1,pb=P(X(.76)+W*.16*u,Y(.52),h0*1.2*(k%2)/4);scr(c,()=>{c.fillStyle='rgba(43,47,54,.7)';c.fillRect(pb[0]-S*.015,pb[1]-S*.08,S*.03,S*.07);c.beginPath();c.arc(pb[0],pb[1]-S*.1,S*.018,0,7);c.fill()})}
    {const gz=h0*1.2*(.15+.7*(.5+.5*Math.sin(t*.3)));seg(c,P(X(.8),Y(.54),h0*1.2),P(X(.8),Y(.54),gz+S*.08),'#555',Math.max(.6,S*.008));seg(c,P(X(.88),Y(.54),h0*1.2),P(X(.88),Y(.54),gz+S*.08),'#555',Math.max(.6,S*.008));box3(c,X(.79),Y(.54),W*.1,S*.05,gz,S*.06,'#f5c518','#d9a90f',0);sdot(c,P(X(.83),Y(.56),gz+S*.12),Math.max(1,S*.022),'#e8b88a');sdot(c,P(X(.86),Y(.56),gz+S*.12),Math.max(1,S*.022),'#e8b88a')}
    faceDo(c,X(.74),Y(.1),W*.2,H*.44,()=>{const fy=Y(.54);c.fillStyle='rgba(240,138,36,.9)';c.fillRect(X(.75),fy-h0*.75,S*.06,h0*.5);c.fillStyle='#ffffff';for(let k=0;k<4;k++)c.fillRect(X(.75)+S*.015,fy-h0*.7+k*h0*.1,S*.03,h0*.04)});
    faceDo(c,X(.74),Y(.1),W*.2,H*.44,()=>{const lx=X(.76),ly=Y(.54)-h0*1.12;c.fillStyle='#f08a24';c.beginPath();c.arc(lx+S*.06,ly+S*.06,S*.06,0,7);c.fill();c.fillStyle='#ffffff';c.fillRect(lx+S*.035,ly+S*.04,S*.05,S*.04);c.fillStyle='#2b2f36';c.fillRect(lx+S*.15,ly+S*.035,W*.1,S*.05)})}}); // glass atrium
  for(let k=0;k<5;k++){const u=(t*.08+k*.2)%1,px=X(.06+u*.6),py=Y(.72);D.add(px,py,()=>{box3(c,px,py,S*.07,S*.05,0,S*.05,'#f4f6f8','#cfd5db',1);sdot(c,P(px+S*.035,py+S*.025,S*.065),Math.max(.8,S*.015),'#f5c518')})} // little delivery robots trundling along
  D.add(X(.7),Y(.9),()=>{const bx2=X(.7),by2=Y(.9),a1=-t*.9+1,ex=bx2+Math.cos(a1)*S*.14,ey=by2+Math.sin(a1)*S*.14,lw3=Math.max(1.2,S*.04);box3(c,bx2-S*.06,by2-S*.06,S*.12,S*.12,0,S*.06,'#3d8bfd','#2a6cd0',0);seg(c,P(bx2,by2,S*.06),P(bx2,by2,S*.32),'#9aa3ab',lw3);seg(c,P(bx2,by2,S*.32),P(ex,ey,S*.38+Math.cos(t*2)*S*.06),'#9aa3ab',lw3)});
  Rc(c,X(.66),Y(.62),W*.3,H*.35,'#8a939c');D.add(X(.6),Y(.6),()=>{const pts=[[.66,.62],[.96,.62],[.96,.97],[.66,.97],[.66,.62]];for(let k=0;k<4;k++)seg(c,P(X(pts[k][0]),Y(pts[k][1]),S*.003),P(X(pts[k+1][0]),Y(pts[k+1][1]),S*.003),k%2?'#f5c518':'#2b2f36',Math.max(1.5,S*.03))});
  for(const [fx,fy] of [[.67,.63],[.95,.63],[.67,.96],[.95,.96]])D.add(X(fx),Y(fy),()=>{const b=P(X(fx),Y(fy),0);scr(c,()=>{c.fillStyle='#f28c28';c.beginPath();c.moveTo(b[0]-S*.03,b[1]);c.lineTo(b[0],b[1]-S*.09);c.lineTo(b[0]+S*.03,b[1]);c.fill();c.fillStyle='#ffffff';c.fillRect(b[0]-S*.015,b[1]-S*.05,S*.03,S*.012)})});
  {const u=(t*.06)%1,per=2*(.26+.31),d=u*per;let fx,fy;if(d<.26){fx=.68+d;fy=.64}else if(d<.57){fx=.94;fy=.64+(d-.26)}else if(d<.83){fx=.94-(d-.57);fy=.95}else{fx=.68;fy=.95-(d-.83)}
   D.add(X(fx),Y(fy),()=>{const b=P(X(fx),Y(fy),0),st=Math.sin(t*12)*S*.01;scr(c,()=>{c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(b[0],b[1],S*.06,S*.025,0,0,7);c.fill();c.strokeStyle='#2b2f36';c.lineWidth=Math.max(1,S*.015);for(const o of [-1,1]){c.beginPath();c.moveTo(b[0]+o*S*.04,b[1]-S*.05);c.lineTo(b[0]+o*S*.04+st,b[1]);c.stroke()}c.fillStyle='#f2f2f2';c.fillRect(b[0]-S*.055,b[1]-S*.08,S*.11,S*.04);c.fillStyle='#2b2f36';c.fillRect(b[0]+S*.045,b[1]-S*.1,S*.035,S*.03);c.fillStyle='#3d8bfd';c.fillRect(b[0]+S*.06,b[1]-S*.095,S*.015,S*.01)})})}
  for(let k=0;k<3;k++){const px=X(.06)+k*S*.12,py=Y(.7);D.add(px,py,()=>{box3(c,px,py-S*.04,S*.09,S*.03,0,S*.1,'#3a3f4a','#2b2f36',0);sdot(c,P(px+S*.045,py-S*.01,S*.08),Math.max(1,S*.018),(t*2+k|0)%2?'#3fb85c':'#1d5f2f')})}
  for(let k=0;k<4;k++){const px=X(.1)+k*W*.15,py=Y(.77);D.add(px,py,()=>{box3(c,px,py,S*.04,S*.03,0,S*.12,'#f2f4f6','#cfd5db',0);sdot(c,P(px+S*.02,py+S*.03,S*.09),Math.max(1,S*.015),'#3d8bfd')})}
  D.add(X(.4),Y(.66),()=>{const u=(t*.05)%1,mx=X(.08)+W*.66*(u<.5?u*2:2-u*2),mz=h0*.5+S*.015,my=Y(.65);box3(c,mx,my,S*.08,S*.05,mz,S*.03,'#3fb85c','#2f8f45',0);sdot(c,P(mx+S*.04,my+S*.025,mz+S*.045),Math.max(.8,S*.015),'#ffffff')});
  for(const [fx,fy,col] of [[.8,.7,'#3d8bfd'],[.9,.86,'#ffffff'],[.74,.94,'#7a5cd6']])D.add(X(fx),Y(fy),()=>{const b=P(X(fx),Y(fy),0);scr(c,()=>{c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(b[0],b[1],S*.03,S*.015,0,0,7);c.fill();c.fillStyle=col;c.fillRect(b[0]-S*.02,b[1]-S*.1,S*.04,S*.08);c.fillStyle='#e8b88a';c.beginPath();c.arc(b[0],b[1]-S*.12,S*.022,0,7);c.fill();c.fillStyle='#f5c518';c.beginPath();c.arc(b[0],b[1]-S*.135,S*.022,Math.PI,0);c.fill();c.fillStyle='#2b2f36';c.fillRect(b[0]+S*.02,b[1]-S*.08,S*.03,S*.025)})});
  D.add(X(.56),Y(.73),()=>{box3(c,X(.5),Y(.7),S*.22,S*.12,0,S*.16,'#f2f4f6','#cfd5db',0);box3(c,X(.49),Y(.69),S*.24,S*.15,S*.16,S*.02,'#f08a24','#c96f1c',0);faceDo(c,X(.5),Y(.7),S*.22,S*.12,()=>{c.fillStyle='#2b3a4a';c.fillRect(X(.5)+S*.03,Y(.7)+S*.12-S*.13,S*.16,S*.07);const ap=X(.5)+S*.06+Math.sin(t*2)*S*.04;c.fillStyle='#f08a24';c.fillRect(ap,Y(.7)+S*.12-S*.11,S*.02,S*.04)})});
  for(let k=0;k<3;k++)D.add(X(.52)+k*S*.07,Y(.76),()=>{const b=P(X(.52)+k*S*.07,Y(.75)+S*.06,0);scr(c,()=>{c.fillStyle=['#e5484d','#3fb85c','#2b2f36'][k];c.fillRect(b[0]-S*.018,b[1]-S*.09,S*.036,S*.075);c.fillStyle='#e8b88a';c.beginPath();c.arc(b[0],b[1]-S*.11,S*.02,0,7);c.fill()})});
  {const u=(t*.04)%1,sx=x+S*.2+(W-S*.6)*u,sy=y+H-S*.16;D.add(sx,sy+S*.1,()=>{box3(c,sx,sy,S*.26,S*.12,S*.02,S*.14,'#f2f4f6','#d6dbe0',0);box3(c,sx+S*.02,sy+S*.01,S*.22,S*.1,S*.08,S*.05,'rgba(140,200,235,.9)','rgba(110,175,215,.9)',0);for(const f of [.15,.85])cyl(c,sx+S*.26*f,sy+S*.12,S*.025,S*.02,'#2b2f36',0,0);sdot(c,P(sx+S*.26,sy+S*.06,S*.1),Math.max(.8,S*.02),'#ffe9a8')})}
  for(let k=0;k<5;k++){const px=X(.06)+k*S*.07,py=Y(.6)+H*.005;D.add(px,py+H*.08,()=>{seg(c,P(px,py+H*.08,0),P(px,py+H*.08,S*.07),'#3a3f4a',Math.max(.8,S*.015));if(hh(a+k,790)<.7)scr(c,()=>{const p=P(px,py+H*.08+S*.03,S*.04);c.strokeStyle='#3fb85c';c.lineWidth=Math.max(.8,S*.012);c.beginPath();c.arc(p[0]-S*.025,p[1],S*.022,0,7);c.arc(p[0]+S*.025,p[1],S*.022,0,7);c.stroke()})})}
  cars(.06,.78,.6,.16)}
 else if(th===9){/* media and games studio: bright cube pavilions of different heights, some with a cube stacked on top, round a plaza */
  Rc(c,X(.04),Y(.04),W*.92,H*.92,'#e4e1da');const CC=['#e5484d','#f5c518','#3d8bfd','#3fb85c','#7a5cd6','#f08a24','#1fb5b0'];
  for(let q=0;q<6;q++){const fx=.07+(q%3)*.3,fy=.08+((q/3)|0)*.46,fw=.24,fd=.32,col=CC[(hh(a,250+q)*CC.length)|0],col2=CC[(hh(a,280+q)*CC.length)|0],hq=h0*(.5+hh(a,260+q)*1.3);
   D.add(X(fx+fw/2),Y(fy+fd/2),()=>{box3(c,X(fx),Y(fy),W*fw,H*fd,0,hq,shade(col,.2),col,1);owins(c,X(fx),Y(fy),W*fw,H*fd,0,hq,1,'#dff0fb');if(hh(a,270+q)<.5){box3(c,X(fx+.03),Y(fy+.06),W*fw*.85,H*fd*.7,hq,h0*.45,shade(col2,.2),col2,0);owins(c,X(fx+.03),Y(fy+.06),W*fw*.85,H*fd*.7,hq,h0*.45,1,'#dff0fb')}})}
  for(const [fx,fy] of [[.5,.45],[.2,.46],[.8,.46]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.09));
  D.add(X(.95),Y(.46),()=>{const px=X(.95),py=Y(.46),hz=h0*1.4;seg(c,P(px,py-S*.1,0),P(px,py-S*.1,hz),'#5d6670',Math.max(1,S*.03));seg(c,P(px,py+S*.1,0),P(px,py+S*.1,hz),'#5d6670',Math.max(1,S*.03));
   const p0=P(px,py-S*.3,hz),p1=P(px,py+S*.3,hz),p2=P(px,py+S*.3,hz+S*.4),p3=P(px,py-S*.3,hz+S*.4),hue=(t*40)%360;scr(c,()=>{c.fillStyle='#1f232a';c.beginPath();[p0,p1,p2,p3].forEach((v,j)=>j?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]));c.fill();
    const g=c.createLinearGradient(p0[0],p0[1],p2[0],p2[1]);g.addColorStop(0,'hsl('+hue+',80%,60%)');g.addColorStop(1,'hsl('+((hue+120)%360)+',80%,55%)');c.fillStyle=g;const k2=.1;c.beginPath();c.moveTo(p0[0]+(p1[0]-p0[0])*k2,p0[1]+(p3[1]-p0[1])*k2+(p1[1]-p0[1])*k2);
    c.lineTo(p1[0]-(p1[0]-p0[0])*k2,p1[1]+(p2[1]-p1[1])*k2-(p1[1]-p0[1])*k2);c.lineTo(p2[0]-(p1[0]-p0[0])*k2,p2[1]-(p2[1]-p1[1])*k2-(p1[1]-p0[1])*k2);c.lineTo(p3[0]+(p1[0]-p0[0])*k2,p3[1]-(p2[1]-p1[1])*k2+(p1[1]-p0[1])*k2);c.fill()})}); // giant video wall with shifting colours
  for(let q=0;q<6;q++)if(hh(a,290+q)<.45){const fx=.07+(q%3)*.3+.08,fy=.08+((q/3)|0)*.46+.1,hq=h0*(.5+hh(a,260+q)*1.3)+(hh(a,270+q)<.5?h0*.45:0);D.add(X(fx+.1),Y(fy+.2),()=>{const p=P(X(fx),Y(fy),hq+S*.08);seg(c,P(X(fx),Y(fy),hq),P(X(fx),Y(fy),hq+S*.08),'#9aa3ab',Math.max(.8,S*.02));scr(c,()=>{c.fillStyle='#eef1f4';c.strokeStyle='#9aa3ab';c.lineWidth=Math.max(.6,S*.012);c.beginPath();c.ellipse(p[0],p[1]-S*.04,S*.1,S*.06,-.5,0,7);c.fill();c.stroke()})})} // rooftop satellite dishes
  for(let q=0;q<6;q++)if(hh(a,300+q)<.5){const fx=.07+(q%3)*.3,fy=.08+((q/3)|0)*.46;D.add(X(fx+.12),Y(fy+.33),()=>faceDo(c,X(fx),Y(fy),W*.24,H*.32,()=>{c.fillStyle='rgba(255,255,255,.9)';c.fillRect(X(fx)+W*.04,Y(fy)+H*.32-h0*.42,W*.16,h0*.08)}))}}
 else if(th>=10&&th<=13&&(TINT=null,0)){}
 else if(th===10){/* rocket works: a tall vehicle assembly hall with a huge door, a rocket on a test stand with a service tower, fuel spheres and a mission-control block */
  lotSurface(c,X(.03),Y(.03),W*.94,H*.94,'#d6d0c4');const hv=h0*2.4;
  D.add(X(.28),Y(.35),()=>{box3(c,X(.06),Y(.08),W*.42,H*.5,0,hv,'#eef1f4','#cfd6dc',1);faceDo(c,X(.06),Y(.08),W*.42,H*.5,()=>{const fy=Y(.58);c.fillStyle='#8a949e';c.fillRect(X(.16),fy-hv*.85,W*.2,hv*.85);c.fillStyle='#3d8bfd';c.fillRect(X(.06),fy-hv,W*.42,hv*.06);c.fillStyle='#e5484d';c.fillRect(X(.08),fy-hv*.95,W*.1,hv*.06)});for(let k=0;k<3;k++)box3(c,X(.12+k*.12),Y(.2),W*.06,H*.06,hv,S*.06,'#aab4be','#8a949e',0)});
  D.add(X(.76),Y(.3),()=>{const cx=X(.76),cy=Y(.3),rh=h0*3.4;box3(c,cx-W*.1,cy-H*.1,W*.2,H*.2,0,S*.08,'#9aa0a8','#7d868f',0);for(let k=0;k<6;k++){const z=S*.08+k*rh/6;box3(c,cx+W*.05,cy-H*.04,W*.04,H*.08,z,rh/6,'rgba(0,0,0,0)','#e5484d',0)}
   cyl(c,cx,cy,W*.04,rh,'#f6f6f6',0,S*.08);cyl(c,cx,cy,W*.04,S*.25,'#2b2f36',1,rh+S*.08);for(const d2 of [-1,1])cyl(c,cx+d2*W*.055,cy,W*.022,rh*.45,'#f6f6f6',1,S*.08);
   if((t*.15)%1<.25){const p=P(cx,cy,S*.05);scr(c,()=>{const g=c.createRadialGradient(p[0],p[1],0,p[0],p[1],S*.6);g.addColorStop(0,'rgba(255,240,180,.95)');g.addColorStop(.4,'rgba(255,150,60,.7)');g.addColorStop(1,'rgba(200,200,200,0)');c.fillStyle=g;c.beginPath();c.arc(p[0],p[1],S*.6,0,7);c.fill()})}});
  for(const [fx,fy] of [[.62,.66],[.78,.7]])D.add(X(fx),Y(fy),()=>{for(let k=0;k<4;k++)seg(c,P(X(fx)+Math.cos(k*1.57)*m*.06,Y(fy)+Math.sin(k*1.57)*m*.06,0),P(X(fx)+Math.cos(k*1.57)*m*.06,Y(fy)+Math.sin(k*1.57)*m*.06,S*.2),'#9aa3ab',Math.max(1,S*.025));cyl(c,X(fx),Y(fy),m*.08,m*.13,'#f2f2f2',1,S*.16)});
  D.add(X(.25),Y(.82),()=>{box3(c,X(.08),Y(.7),W*.34,H*.2,0,h0*.8,rf,gl,1);owins(c,X(.08),Y(.7),W*.34,H*.2,0,h0*.8,1,shade(gl,-.2));for(let k=0;k<2;k++){cyl(c,X(.15+k*.14),Y(.78),S*.1,S*.04,'#e8eef2',0,h0*.8);cyl(c,X(.15+k*.14),Y(.78),S*.08,S*.04,'#dfe6ec',1,h0*.8+S*.04)}});
  D.add(X(.5),Y(.92),()=>truck(c,X(.45),Y(.88),S,'#f5c518',0))}
 else if(th===11){/* vertical farm: a glass growing tower with green floors, rooftop wind turbines, a packing shed, rainwater tanks and delivery vans */
  lotSurface(c,X(.03),Y(.03),W*.94,H*.94,'#cfe3b8');const ht=h0*3;
  if(S>=DETAIL_ZOOM&&!FLATV&&Math.min(W,H)>=S*2)farmPlaza(c,D,x,y,W,H,S,t);
  D.add(X(.35),Y(.35),()=>{const n=8,fh=ht/n;for(let k=0;k<n;k++){box3(c,X(.12),Y(.12),W*.46,H*.46,k*fh,fh*.15,'#e6eaee','#cfd6dc',0);box3(c,X(.13),Y(.13),W*.44,H*.44,k*fh+fh*.15,fh*.85,'rgba(150,215,120,.9)','rgba(110,190,90,.85)',0);
    faceDo(c,X(.13),Y(.13),W*.44,H*.44,()=>{const fy0=Y(.57)-k*fh,cr=['#4fae3a','#e5484d','#f5c518','#2f7a4a','#8ad06a'][(k+a)%5];c.fillStyle='rgba(200,120,255,.45)';c.fillRect(X(.13),fy0-fh*.98,W*.44,fh*.08);
     for(let r=0;r<2;r++){c.fillStyle='#8a6a4a';c.fillRect(X(.13),fy0-fh*(.18+r*.34),W*.44,fh*.05);c.fillStyle=cr;const nq=Math.max(6,Math.round(W*.44/(S*.035)));for(let q=0;q<nq;q++){c.beginPath();c.arc(X(.13)+W*.44*(q+.5)/nq,fy0-fh*(.23+r*.34),fh*.07,0,7);c.fill()}}
     c.fillStyle='rgba(255,255,255,.55)';for(let q=1;q<6;q++)c.fillRect(X(.13)+W*.44*q/6,fy0-fh*.85,Math.max(.5,S*.008),fh*.85);
     if(hh(a+k,740)<.5){const wx=X(.13)+W*.44*(.2+.6*((t*.05+hh(a+k,741))%1));c.fillStyle='#ffffff';c.fillRect(wx,fy0-fh*.7,S*.03,fh*.45);c.fillStyle='#e8b88a';c.beginPath();c.arc(wx+S*.015,fy0-fh*.76,S*.018,0,7);c.fill()}})}
   box3(c,X(.58),Y(.2),W*.06,H*.08,0,ht,'rgba(200,235,250,.75)','rgba(150,205,235,.8)',0);{const lz=ht*(.5+.45*Math.sin(t*.4));box3(c,X(.585),Y(.21),W*.05,H*.06,lz,S*.08,'#f5c518','#d9a90f',0)}
   box3(c,X(.12),Y(.12),W*.46,H*.46,ht,S*.03,'#e6eaee','#cfd6dc',0);const rz=ht+S*.03;
   if(S>=DETAIL_ZOOM&&!FLATV)surfaceFinish(c,X(.12),Y(.12),W*.46,H*.46,rz,'stone');
   for(let r=0;r<3;r++){
    box3(c,X(.15),Y(.36+r*.07),W*.18,H*.04,rz,S*.04,'#5fae4a','#8a6a4a',0);
    if(S>=DETAIL_ZOOM&&!FLATV)for(let j=0;j<7;j++)sdot(c,P(X(.165+j*.025),Y(.38+r*.07),rz+.06*S),S*.043,(j+r)%2?'#346f3e':'#a9d96a')
   }
   box3(c,X(.34),Y(.3),W*.2,H*.24,rz,S*.2,'rgba(220,245,255,.55)','rgba(170,220,240,.7)',0);{const g0=P(X(.34),Y(.3),rz+S*.2),g1=P(X(.54),Y(.3),rz+S*.2),g2=P(X(.54),Y(.54),rz+S*.2),g3=P(X(.34),Y(.54),rz+S*.2);scr(c,()=>{c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=Math.max(.6,S*.01);c.beginPath();c.moveTo(g0[0],g0[1]);c.lineTo(g1[0],g1[1]);c.lineTo(g2[0],g2[1]);c.lineTo(g3[0],g3[1]);c.closePath();c.stroke()});for(let q=0;q<4;q++)sdot(c,P(X(.37+q*.045),Y(.44),rz+S*.06),Math.max(1,S*.03),'#4fae3a')}
   for(const [fx,fy] of [[.2,.2],[.5,.48]]){const p0=P(X(fx),Y(fy),ht),p1=P(X(fx),Y(fy),ht+S*.7);seg(c,p0,p1,'#ffffff',Math.max(1.2,S*.035));scr(c,()=>{c.fillStyle='#e6eaee';c.fillRect(p1[0]-S*.05,p1[1]-S*.03,S*.1,S*.06);c.strokeStyle='#ffffff';c.lineWidth=Math.max(1.2,S*.03);for(let q=0;q<3;q++){const an=t*3+fx*9+q*2.09;c.beginPath();c.moveTo(p1[0],p1[1]);c.lineTo(p1[0]+Math.cos(an)*S*.3,p1[1]+Math.sin(an)*S*.3);c.stroke()}c.fillStyle='#e5484d';c.beginPath();c.arc(p1[0],p1[1],Math.max(1,S*.025),0,7);c.fill()})}});
  D.add(X(.78),Y(.3),()=>{box3(c,X(.66),Y(.12),W*.28,H*.36,0,h0*.6,'#d8d2c4','#3fb85c',1);doors(c,X(.66),Y(.12),W*.28,H*.36,h0*.6,2,'#5d6670')});
  for(let k=0;k<3;k++)D.add(X(.72+k*.08),Y(.62),()=>cyl(c,X(.72+k*.08),Y(.62),m*.035,S*.3,'#5fa8d3',1));
  for(let k=0;k<3;k++)D.add(X(.2+k*.2),Y(.82),()=>miniCar(c,X(.14+k*.2),Y(.78),S*.22,S*.12,'#ffffff',0));for(const fx of [.08,.92])D.add(X(fx),Y(.92),()=>treeAt(c,X(fx),Y(.92),S*.12));
  D.add(X(.75),Y(.82),()=>{box3(c,X(.66),Y(.76),W*.16,H*.08,0,S*.14,'#f2e2c4','#c9a27a',0);box3(c,X(.65),Y(.75),W*.18,H*.1,S*.14,S*.02,'#3fb85c','#2f8f45',0);for(let q=0;q<4;q++)box3(c,X(.66)+q*S*.09,Y(.86),S*.07,S*.05,0,S*.05,'#c9a27a','#a8845c',0)});for(let q=0;q<4;q++)D.add(X(.66)+q*S*.09,Y(.87),()=>sdot(c,P(X(.66)+q*S*.09+S*.035,Y(.86)+S*.025,S*.06),Math.max(1,S*.03),['#e5484d','#4fae3a','#f28c28','#f5c518'][q]))}
 else if(th===12){/* fusion research lab: a ring-shaped reactor hall with a glowing torus, cooling towers, a magnet test building, power lines and a visitor centre */
  lotSurface(c,X(.03),Y(.03),W*.94,H*.94,'#d9dde2');const hr=h0*1.1;
  D.add(X(.38),Y(.38),()=>{cyl(c,X(.38),Y(.38),m*.3,hr,'#eef1f4');cyl(c,X(.38),Y(.38),m*.3,m*.12,'#cfd6dc',1,hr);const p=P(X(.38),Y(.38),hr+m*.13);scr(c,()=>{const k=.6+.4*Math.sin(t*2);c.strokeStyle='rgba(180,120,255,'+k+')';c.lineWidth=Math.max(2,S*.07);c.beginPath();c.ellipse(p[0],p[1],m*.14*VG[0]*1.2+S*.15,m*.07+S*.06,0,0,7);c.stroke();c.strokeStyle='rgba(255,255,255,'+k*.8+')';c.lineWidth=Math.max(1,S*.025);c.stroke()})});
  for(const [fx,fy] of [[.8,.2],[.82,.5]])D.add(X(fx),Y(fy),()=>{cyl(c,X(fx),Y(fy),m*.09,h0*1.3,'#cfd6dc');const q=P(X(fx),Y(fy),h0*1.4);scr(c,()=>smoke(c,q[0],q[1],S,t+fx*7,'#ffffff',.9))});
  D.add(X(.3),Y(.85),()=>{box3(c,X(.06),Y(.75),W*.5,H*.18,0,h0*.6,rf,gl,1);owins(c,X(.06),Y(.75),W*.5,H*.18,0,h0*.6,1,shade(gl,-.2));box3(c,X(.06),Y(.75),W*.5,H*.18,h0*.6,S*.03,'#7fcf5f','#5fae4a',0)});
  D.add(X(.8),Y(.82),()=>{box3(c,X(.66),Y(.7),W*.28,H*.24,0,h0*.9,'#8a949e','#5d6670',1);for(let k=0;k<3;k++)cyl(c,X(.7+k*.08),Y(.8),S*.05,S*.15,'#b87333',0,h0*.9)});
  for(let k=0;k<3;k++){const fx=.62+k*.12;D.add(X(fx),Y(.6),()=>{seg(c,P(X(fx),Y(.6),0),P(X(fx),Y(.6),h0*1.2),'#8a939c',Math.max(1,S*.03));seg(c,P(X(fx)-S*.12,Y(.6),h0*1.15),P(X(fx)+S*.12,Y(.6),h0*1.15),'#8a939c',Math.max(1,S*.025))})}}
 else if(th===13){/* wind turbine works: a long blade hall, giant blades on trailers, finished nacelles, towers lying in the yard and a test turbine turning */
  lotSurface(c,X(.03),Y(.03),W*.94,H*.94,'#d6d0c4');const hb=h0*1.2;
  D.add(X(.5),Y(.2),()=>{box3(c,X(.05),Y(.06),W*.9,H*.28,0,hb,'#eef1f4',wl,1);doors(c,X(.05),Y(.06),W*.9,H*.28,hb,4,'#5d6670');faceDo(c,X(.05),Y(.06),W*.9,H*.28,()=>{c.fillStyle=ac;c.fillRect(X(.1),Y(.34)-hb*.95,W*.3,hb*.15)});box3(c,X(.05),Y(.06),W*.9,H*.28,hb,S*.01,'#2a3b52','#2a3b52',0)});
  {const u=(t*.03)%1,gx=X(.1)+W*.5*(u<.5?u*2:2-u*2);D.add(gx,Y(.76),()=>{for(const gy of [.42,.74]){seg(c,P(gx,Y(gy),0),P(gx,Y(gy),S*.55),'#f5c518',Math.max(1.5,S*.04));seg(c,P(gx+S*.15,Y(gy),0),P(gx+S*.15,Y(gy),S*.55),'#f5c518',Math.max(1.5,S*.04))}box3(c,gx-S*.02,Y(.42),S*.19,H*.32,S*.55,S*.06,'#f5c518','#d9a90f',0);const hy=Y(.5+.14*(.5+.5*Math.sin(t*.5)));box3(c,gx+S*.03,hy,S*.09,S*.08,S*.48,S*.07,'#2b2f36','#1d2026',0);seg(c,P(gx+S*.075,hy+S*.04,S*.48),P(gx+S*.075,hy+S*.04,S*.15),'#333',Math.max(.6,S*.01))})}
  for(let k=0;k<3;k++){const px=X(.2+k*.17),py=Y(.57);D.add(px,py,()=>{const b=P(px,py,0);scr(c,()=>{c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(b[0],b[1],S*.03,S*.015,0,0,7);c.fill();c.fillStyle=['#f28c28','#f28c28','#ffffff'][k];c.fillRect(b[0]-S*.02,b[1]-S*.1,S*.04,S*.08);c.fillStyle='#e8b88a';c.beginPath();c.arc(b[0],b[1]-S*.12,S*.022,0,7);c.fill()})})}
  for(let k=0;k<2;k++){const ty2=Y(.78+k*.08);D.add(X(.6),ty2,()=>{seg(c,P(X(.5),ty2,S*.07),P(X(.7),ty2,S*.07),'#e3e8ec',Math.max(3,S*.13));for(let q=0;q<4;q++){const qx=X(.5)+W*.2*q/3;seg(c,P(qx,ty2,S*.01),P(qx,ty2,S*.13),'#b9c0c7',Math.max(.8,S*.015))}box3(c,X(.49),ty2-S*.04,S*.05,S*.08,0,S*.03,'#5d6670','#4a525a',0);box3(c,X(.69),ty2-S*.04,S*.05,S*.08,0,S*.03,'#5d6670','#4a525a',0)})}
  for(let k=0;k<2;k++){const fy=.48+k*.16;D.add(X(.4),Y(fy),()=>{box3(c,X(.08),Y(fy),W*.6,H*.04,S*.05,S*.04,'#ffffff','#e3e8ec',0);box3(c,X(.62),Y(fy),W*.06,H*.04,S*.05,S*.041,'#e5484d','#c0392b',0);box3(c,X(.08),Y(fy),W*.12,H*.05,0,S*.05,'#5d6670','#4a525a',0);box3(c,X(.56),Y(fy),W*.12,H*.05,0,S*.05,'#5d6670','#4a525a',0)})}
  for(let k=0;k<3;k++)D.add(X(.15+k*.14),Y(.84),()=>{box3(c,X(.08+k*.14),Y(.8),W*.1,H*.08,0,S*.12,'#ffffff','#dfe6ec',0);cyl(c,X(.18+k*.14),Y(.84),S*.04,S*.04,'#dfe6ec',1,S*.04)});
  D.add(X(.78),Y(.6),()=>{for(let k=0;k<2;k++)cyl(c,X(.74+k*.1),Y(.6),m*.04,S*.06,'#f2f2f2',0,0)});
  D.add(X(.85),Y(.85),()=>{const px=X(.85),py=Y(.85),ht=h0*3;seg(c,P(px,py,0),P(px,py,ht),'#f2f2f2',Math.max(2,S*.08));const hub=P(px,py,ht);box3(c,px-S*.05,py-S*.04,S*.12,S*.08,ht-S*.03,S*.07,'#ffffff','#dfe6ec',0);scr(c,()=>{c.strokeStyle='#ffffff';c.lineWidth=Math.max(1.5,S*.04);for(let q=0;q<3;q++){const an=t*1.4+q*2.094;c.beginPath();c.moveTo(hub[0],hub[1]);c.lineTo(hub[0]+Math.cos(an)*ht*.55,hub[1]+Math.sin(an)*ht*.55);c.stroke();c.strokeStyle='#e5484d';c.beginPath();c.moveTo(hub[0]+Math.cos(an)*ht*.47,hub[1]+Math.sin(an)*ht*.47);c.lineTo(hub[0]+Math.cos(an)*ht*.55,hub[1]+Math.sin(an)*ht*.55);c.stroke();c.strokeStyle='#ffffff'}c.fillStyle=(t*1.3|0)%2?'#ff3b30':'#7a1f1f';c.beginPath();c.arc(hub[0]+S*.03,hub[1]-S*.07,Math.max(1,S*.02),0,7);c.fill()});box3(c,px-S*.15,py+S*.08,S*.12,S*.1,0,S*.1,'#8a939c','#6f777f',0)})}
 else{/* research park: three lab buildings joined by glass sky-bridges round a green, with a tall research tower */
  Rc(c,X(.3),Y(.3),W*.4,H*.4,'#7fcf5f');for(const [fx,fy] of [[.4,.45],[.58,.55]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.1));
  wing(.06,.06,.4,.22,h0*.8,0);wing(.56,.06,.38,.22,h0*.8,1);wing(.06,.72,.4,.22,h0*.8,1);
  D.add(X(.51),Y(.17),()=>box3(c,X(.46),Y(.12),W*.1,H*.08,h0*.45,S*.08,'rgba(200,235,250,.8)','rgba(150,205,235,.8)',0));
  D.add(X(.17),Y(.5),()=>box3(c,X(.12),Y(.28),W*.08,H*.44,h0*.45,S*.08,'rgba(200,235,250,.8)','rgba(150,205,235,.8)',0));
  D.add(X(.75),Y(.8),()=>{box3(c,X(.62),Y(.66),W*.26,H*.26,0,h0*2,rf,gl,1);owins(c,X(.62),Y(.66),W*.26,H*.26,0,h0*2,1,shade(gl,-.2));box3(c,X(.66),Y(.7),W*.18,H*.18,h0*2,h0*.4,rf,shade(gl,.1),0);cyl(c,X(.75),Y(.79),m*.05,S*.04,'#eef1f4',1,h0*2.4)})}
 D.run()}
/* four more single-square clean-tech kinds: a startup with solar canopies and car chargers, an AI server hall with spinning fans, a drone delivery hub and a 3D-printing workshop */
function techCellX(c,bx,by,bw,bd,S,t,sd,l,v){const T0=TINT;TINT=null;const D=DS(),X=f=>bx+bw*f,Y=f=>by+bd*f,pc=(k,A)=>A[(hh(sd,k)*A.length)|0],gl=pc(204,TGLASS),ac=pc(206,IACC),rf=pc(207,IROOF2),h=S*(.3+l*.1),lw=Math.max(.8,S*.015);
 if(v===10){Rc(c,X(.02),Y(.02),bw*.96,bd*.96,'#8a8f96');D.add(X(.35),Y(.3),()=>{box3(c,X(.06),Y(.06),bw*.56,bd*.44,0,h,'#f2f4f6',gl,1);owins(c,X(.06),Y(.06),bw*.56,bd*.44,0,h,1,shade(gl,-.2));faceDo(c,X(.06),Y(.06),bw*.56,bd*.44,()=>{c.fillStyle=ac;c.fillRect(X(.08),Y(.5)-h*.98,bw*.25,h*.12)});for(let k=0;k<4;k++)box3(c,X(.09+k*.13),Y(.1),bw*.11,bd*.14,h,S*.01,'#2a3b52','#2a3b52',0)});
  for(let k=0;k<3;k++){const fx=.1+k*.28;D.add(X(fx+.1),Y(.8),()=>{for(const e of [0,1])seg(c,P(X(fx)+e*bw*.22,Y(.78),0),P(X(fx)+e*bw*.22,Y(.78),S*.18),'#9aa3ab',lw);box3(c,X(fx),Y(.64),bw*.24,bd*.3,S*.18,S*.015,'#2a3b52','#1f2b3d',0);miniCar(c,X(fx+.03),Y(.7),S*.16,S*.1,CARC[(k+sd)%CARC.length|0],1);box3(c,X(fx+.2),Y(.86),S*.03,S*.03,0,S*.08,'#3fb85c','#2f8a45',0)})}
  D.add(X(.82),Y(.3),()=>treeAt(c,X(.82),Y(.3),S*.12))}
 else if(v===11){Rc(c,X(.02),Y(.02),bw*.96,bd*.96,'#d6dbe1');D.add(X(.4),Y(.45),()=>{box3(c,X(.06),Y(.1),bw*.66,bd*.7,0,h*.9,'#3a4250','#2b313c',1);faceDo(c,X(.06),Y(.1),bw*.66,bd*.7,()=>{for(let k=0;k<5;k++){c.fillStyle=((t*3+k*1.7)|0)%3?'#3fd68a':'#1f6f4a';c.fillRect(X(.1+k*.12),Y(.8)-h*.5,S*.03,S*.03)}c.fillStyle=ac;c.fillRect(X(.06),Y(.8)-h*.9,bw*.66,h*.06)});
   for(let r=0;r<2;r++)for(let k=0;k<3;k++){const cx=X(.16+k*.2),cy=Y(.25+r*.3);box3(c,cx-S*.07,cy-S*.07,S*.14,S*.14,h*.9,S*.04,'#9aa0a8','#7d868f',0);const p=P(cx,cy,h*.9+S*.045);scr(c,()=>{c.strokeStyle='#5d6670';c.lineWidth=Math.max(1,S*.02);for(let q=0;q<3;q++){const an=t*8+q*2.09+k;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[0]+Math.cos(an)*S*.055,p[1]+Math.sin(an)*S*.03);c.stroke()}})}});
  D.add(X(.86),Y(.5),()=>{box3(c,X(.78),Y(.15),bw*.16,bd*.3,0,S*.18,'#c9d1d8','#9aa3ab',0);box3(c,X(.78),Y(.55),bw*.16,bd*.3,0,S*.18,'#c9d1d8','#9aa3ab',0)});for(let k=0;k<4;k++)seg(c,P(X(.1+k*.2),Y(.95),0),P(X(.1+k*.2),Y(.95),S*.12),'#7d868f',lw)}
 else if(v===12){Rc(c,X(.02),Y(.02),bw*.96,bd*.96,'#cfd8cc');D.add(X(.3),Y(.3),()=>{box3(c,X(.06),Y(.06),bw*.46,bd*.46,0,h*.8,rf,'#f2f4f6',1);doors(c,X(.06),Y(.06),bw*.46,bd*.46,h*.8,2,'#5d6670');box3(c,X(.1),Y(.1),bw*.38,bd*.38,h*.8,S*.01,'#f5c518','#f5c518',0)});
  D.add(X(.72),Y(.7),()=>{cyl(c,X(.72),Y(.7),S*.2,S*.02,'#5d6670');const p=P(X(.72),Y(.7),S*.025);scr(c,()=>{c.strokeStyle='#ffffff';c.lineWidth=Math.max(1,S*.02);c.beginPath();c.ellipse(p[0],p[1],S*.13,S*.07,0,0,7);c.stroke();c.fillStyle='#fff';c.font='700 '+Math.max(6,S*.12)+'px sans-serif';c.textAlign='center';c.fillText('D',p[0],p[1]+S*.04)})});
  for(let k=0;k<3;k++){const an=t*.9+k*2.09,ph=(t*.25+k/3)%1,px=X(.6)+Math.cos(an)*bw*.3,py=Y(.6)+Math.sin(an)*bd*.3,z=S*(.35+.25*Math.sin(ph*6.28));D.add(px,py,()=>{const p=P(px,py,z);scr(c,()=>{c.fillStyle='#2b2f36';c.fillRect(p[0]-S*.05,p[1]-S*.012,S*.1,S*.024);for(const d2 of [-1,1]){c.fillStyle=(t*20|0)%2?'rgba(200,200,200,.8)':'rgba(120,120,120,.6)';c.beginPath();c.ellipse(p[0]+d2*S*.05,p[1]-S*.015,S*.03,S*.01,0,0,7);c.fill()}c.fillStyle='#f28c28';c.fillRect(p[0]-S*.02,p[1]+S*.012,S*.04,S*.03)})})}
  for(let k=0;k<4;k++)D.add(X(.1+k*.1),Y(.85),()=>box3(c,X(.06+k*.1),Y(.8),S*.08,S*.08,0,S*.06,'#c9a27a','#a7896b',0))}
 else{Rc(c,X(.02),Y(.02),bw*.96,bd*.96,'#e4e1da');D.add(X(.4),Y(.35),()=>{box3(c,X(.06),Y(.08),bw*.6,bd*.5,0,h,'#ffffff',gl,1);owins(c,X(.06),Y(.08),bw*.6,bd*.5,0,h,0,shade(gl,-.15));
   const p0=P(X(.36),Y(.33),h);box3(c,X(.24),Y(.2),bw*.24,bd*.24,h,S*.18,'rgba(220,235,245,.6)','rgba(180,205,225,.6)',0);const ph=(t*.5)%1;cyl(c,X(.36),Y(.32),S*.05,S*.12*ph,ac,0,h);seg(c,P(X(.26),Y(.32),h+S*.15),P(X(.46),Y(.32),h+S*.15),'#5d6670',lw)});
  D.add(X(.82),Y(.62),()=>{for(let k=0;k<3;k++){const z=k*S*.08;box3(c,X(.72),Y(.5),bw*.2,bd*.24,z,S*.07,pc(240+k,IACC),shade(pc(240+k,IACC),-.2),0)}});D.add(X(.3),Y(.85),()=>{zUmb(c,X(.3),Y(.85),S*.8,ac,t);treeAt(c,X(.7),Y(.88),S*.1)})}
 D.run();TINT=T0}
/* one clean-tech building: glass offices, biotech lab, data centre, battery farm, chip fab, robot plant, wind-turbine works, electric car plant, research tower or vertical farm */
function techV(i){const x=i%COLS,y=(i/COLS)|0,near=new Set();for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){if(!a&&!b)continue;const j=T(x+a,y+b);if(j>=0&&kind[j]===3&&zt[j]===3&&tech[j]&&lw[anc[j]]*lh[anc[j]]===1)near.add((hh(j*7+3,201)*14)|0)}
 return pickAvoid(i*7+3,201,14,near)}
/* roll a variant 0..n-1, re-rolling (up to 8 times) while it is in 'used'; a clash is kept 15% of the time */
function pickAvoid(sd,k,n,used){let v=(hh(sd,k)*n)|0;for(let r=1;r<8&&used.has(v)&&hh(sd,k+500+r)>=.15;r++)v=(hh(sd,k+r*13)*n)|0;return v}
function techCell(c,bx,by,bw,bd,S,t,sd,l,big,vF){const v=vF!=null?vF:big?[0,8,4,7][(hh(sd,203)*4)|0]:(hh(sd,201)*14)|0;if(v>=10){techCellX(c,bx,by,bw,bd,S,t,sd,l,v);return}const pc=(k,A)=>A[(hh(sd,k)*A.length)|0],gl=pc(204,TGLASS),wl=pc(205,IWALL),ac=pc(206,IACC),rf=pc(207,IROOF2),lw=Math.max(.8,S*.015),D=DS(),X=f=>bx+bw*f,Y=f=>by+bd*f,u=Math.min(bw,bd)/S;
 if(v===1){indModW(c,'lab',bx,by,bw,bd,S,t,sd,l);return}if(v===2){indModW(c,'data',bx,by,bw,bd,S,t,sd,l);return}if(v===5){indMod(c,'robot',bx,by,bw,bd,S,t,sd,l);return}
 if(v===0){Rc(c,X(.02),Y(.02),bw*.96,bd*.96,'#8fd16a');const h=S*(.3+l*.1)*(big?1.4:1);D.add(X(.32),Y(.32),()=>{box3(c,X(.06),Y(.08),bw*.5,bd*.46,0,h,rf,gl,1);owins(c,X(.06),Y(.08),bw*.5,bd*.46,0,h,1,shade(gl,-.15));box3(c,X(.06),Y(.08),bw*.5,bd*.46,h,S*.03,'#7fcf5f','#5fae4a',0)});
  D.add(X(.75),Y(.7),()=>{box3(c,X(.6),Y(.52),bw*.34,bd*.4,0,h*.7,rf,wl,1);owins(c,X(.6),Y(.52),bw*.34,bd*.4,0,h*.7,1,gl)});D.add(X(.25),Y(.82),()=>{treeAt(c,X(.2),Y(.8),S*.08);zUmb(c,X(.4),Y(.82),S*.8,ac,t)})}
 else if(v===3){Rc(c,X(.02),Y(.02),bw*.96,bd*.96,'#b9bdb0');for(let r=0;r<2;r++)for(let k=0;k<3;k++){const px=X(.06+k*.3),py=Y(.08+r*.24);D.add(px,py,()=>{box3(c,px,py,bw*.26,bd*.16,0,S*.1,'#f2f4f6','#dfe4e8',0);box3(c,px,py+bd*.16-S*.005,bw*.26,S*.005,S*.03,S*.02,ac,ac,0)})}
  for(let r=0;r<3;r++)for(let k=0;k<4;k++)D.add(X(.08+k*.22),Y(.62+r*.12),()=>box3(c,X(.06+k*.22),Y(.58+r*.12),bw*.18,bd*.08,S*.03,S*.012,'#2b4c86','#1e3a6b',0))}
 else if(v===4){const h=S*(.22+l*.04)*(big?1.3:1);D.add(X(.4),Y(.4),()=>{box3(c,X(.04),Y(.06),bw*.72,bd*.66,0,h,'#f4f6f8',wl,1);for(let k=0;k<4;k++)box3(c,X(.1+k*.15),Y(.2),bw*.08,bd*.36,h,S*.05,'#c9ccd1','#9aa3ab',0);
   faceDo(c,X(.04),Y(.06),bw*.72,bd*.66,()=>{c.fillStyle=ac;c.fillRect(X(.04),Y(.06)+bd*.66-h*.85,bw*.72,Math.max(1,S*.025))})});
  D.add(X(.88),Y(.4),()=>{for(let k=0;k<3;k++)cyl(c,X(.88),Y(.14+k*.24),Math.min(bw,bd)*.06,S*(.4+l*.06),'#eef1f4',1)});D.add(X(.4),Y(.88),()=>{for(let k=0;k<3;k++)miniCar(c,X(.08+k*.2),Y(.82),S*.1,S*.06,pc(210+k,CARC),0)})}
 else if(v===6){const h=S*(.26+l*.05);D.add(X(.35),Y(.3),()=>{box3(c,X(.04),Y(.06),bw*.62,bd*.46,0,h,rf,wl,1);doors(c,X(.04),Y(.06),bw*.62,bd*.46,h,2,'#5d6670')});
  for(let k=0;k<3;k++)D.add(X(.4),Y(.62+k*.1),()=>box3(c,X(.06),Y(.6+k*.1),bw*.6,S*.04,0,S*.025,'#f6f7f8','#d9dde1',0));
  D.add(X(.82),Y(.72),()=>{const cx=X(.82),cy=Y(.72),hz=S*(.7+l*.1);seg(c,P(cx,cy,0),P(cx,cy,hz),'#eef1f4',Math.max(1.5,S*.03));box3(c,cx-S*.03,cy-S*.02,S*.06,S*.04,hz,S*.04,'#eef1f4','#d9dde1',0);
   const a0=t*1.2+sd;for(let k=0;k<3;k++){const a=a0+k*2.094;seg(c,P(cx,cy+S*.03,hz+S*.02),P(cx+Math.cos(a)*S*.28,cy+S*.03,hz+S*.02+Math.sin(a)*S*.28),'#f6f7f8',Math.max(1,S*.02))}})}
 else if(v===7){const h=S*(.24+l*.04);D.add(X(.38),Y(.3),()=>saw(c,X(.04),Y(.06),bw*.7,bd*.46,h,Math.max(2,Math.round(bw/S*3)),gl,0,wl));
  for(let r=0;r<2;r++)for(let k=0;k<5;k++)if(hh(sd+k,r+220)<.8)D.add(X(.1+k*.17),Y(.64+r*.15),()=>miniCar(c,X(.06+k*.17),Y(.6+r*.15),S*.1,S*.06,pc(230+k+r*5,CARC),0));
  D.add(X(.92),Y(.75),()=>{for(let k=0;k<3;k++){box3(c,X(.9),Y(.58+k*.13),S*.025,S*.025,0,S*.08,'#f2f2f2','#ccc',0);zDot(c,X(.9)+S*.012,Y(.58+k*.13),S*.07,S*.01,'#3fb85c')}})}
 else if(v===8){const h=S*(.7+l*.18)*(big?1.5:1)*Math.max(.8,u);Rc(c,X(.02),Y(.02),bw*.96,bd*.96,'#e6e2d8');D.add(X(.45),Y(.45),()=>{box3(c,X(.2),Y(.2),bw*.5,bd*.5,0,h*.75,rf,gl,1);owins(c,X(.2),Y(.2),bw*.5,bd*.5,0,h*.75,1,shade(gl,-.2));
   box3(c,X(.28),Y(.28),bw*.34,bd*.34,h*.75,h*.25,rf,shade(gl,.08),0);owins(c,X(.28),Y(.28),bw*.34,bd*.34,h*.75,h*.25,1,shade(gl,-.2));box3(c,X(.28),Y(.28),bw*.34,bd*.34,h,S*.04,ac,ac,0)});
  D.add(X(.15),Y(.85),()=>{treeAt(c,X(.12),Y(.85),S*.08);treeAt(c,X(.85),Y(.15),S*.08)})}
 else{const h=S*(.55+l*.12);D.add(X(.35),Y(.4),()=>{box3(c,X(.12),Y(.18),bw*.46,bd*.46,0,h,rf,'rgba(200,235,250,.75)',1);faceDo(c,X(.12),Y(.18),bw*.46,bd*.46,()=>{const n=Math.max(3,Math.round(h/S*6));for(let k=0;k<n;k++){c.fillStyle=k%2?'#5fae4a':'#7fcf5f';c.fillRect(X(.12),Y(.18)+bd*.46-h*(k+.6)/n,bw*.46,h/n*.4)}})});
  D.add(X(.78),Y(.75),()=>{box3(c,X(.64),Y(.6),bw*.3,bd*.3,0,S*.1,'rgba(210,240,250,.65)','rgba(160,210,235,.65)',0);gable(c,X(.64),Y(.6),bw*.3,bd*.3,S*.1,S*.06,'rgba(225,245,252,.8)','rgba(190,228,245,.8)','#bfe3f5')});
  for(let k=0;k<5;k++)Ci(c,X(.1+k*.1),Y(.85),S*.025,['#3fa860','#e5484d','#f5c518'][k%3])}
 D.run()}
const INDN=['dock','pallets','wtower','yardco','column','fuel','blast'];
function indModN(c,m,bx,by,bw,bd,S,t,sd,l){const lw2=Math.max(.8,S*.02),cl=['#8f7f66','#7d8a96','#a0704f','#4f7a8a','#7a4f4f','#5f7a4f','#6b6b8a','#b38b5a'][(hh(sd,4)*8)|0];
 if(m==='dock'){/* distribution warehouse: long shed, roll-up doors, a truck backed up to each bay */const h=S*(.2+l*.04);box3(c,bx,by,bw,bd*.62,0,h,'#d9d6cf',cl,1);box3(c,bx,by,bw,bd*.62,h,S*.02,'#b9bcc0','#9aa0a8',0);
  for(let k=0;k<3;k++)box3(c,bx+bw*(.1+k*.3),by+bd*.08,bw*.12,bw*.1,h+S*.02,S*.04,'#c9ced3','#aab0b7',0);
  faceDo(c,bx,by,bw,bd*.62,()=>{for(let k=0;k<4;k++){c.fillStyle='#6b7580';c.fillRect(bx+bw*(.06+k*.24),by+bd*.62-h*.75,bw*.16,h*.75)}});
  for(let k=0;k<2+(l>1?1:0);k++){const tx=bx+bw*(.08+k*.3);box3(c,tx,by+bd*.66,bw*.18,bd*.28,0,S*.13,'#f2f2f2',['#e5484d','#3d8bfd','#3fb85c'][(k+sd)%3],0)}return}
 if(m==='pallets'){/* stacked pallets and crates, with a forklift shuttling between them */Rc(c,bx,by,bw,bd,'#b5ad98');
  for(let r=0;r<2;r++)for(let k=0;k<3;k++){const px=bx+bw*(.06+k*.3),py=by+bd*(.08+r*.45),n=1+((hh(sd+r*3+k,6)*3)|0);for(let z=0;z<n;z++)box3(c,px,py,bw*.22,bd*.3,z*S*.07,S*.06,z%2?'#c79a63':'#a87a45','#8a5f3a',z?0:1)}
  const f=Math.sin(t*.8+sd)*.5+.5,fx=bx+bw*(.1+f*.7),fy=by+bd*.42;box3(c,fx,fy,S*.1,S*.07,0,S*.06,'#f5c518','#d9a800',0);seg(c,P(fx+S*.1,fy,0),P(fx+S*.1,fy,S*.14),'#333',lw2);seg(c,P(fx+S*.1,fy+S*.07,0),P(fx+S*.1,fy+S*.07,S*.14),'#333',lw2);return}
 if(m==='wtower'){/* a tall industrial water tower on legs */const cx=bx+bw/2,cy=by+bd/2,lz=S*(.5+l*.08),r=Math.min(bw,bd)*.32;
  for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])seg(c,P(cx+a*r*.9,cy+b*r*.9,0),P(cx+a*r*.6,cy+b*r*.6,lz),'#7d868f',lw2);for(const z of [lz*.4,lz*.75]){seg(c,P(cx-r*.8,cy-r*.8,z),P(cx+r*.8,cy+r*.8,z),'#9aa3ab',lw2*.7);seg(c,P(cx+r*.8,cy-r*.8,z),P(cx-r*.8,cy+r*.8,z),'#9aa3ab',lw2*.7)}
  cyl(c,cx,cy,r,S*.22,['#e6e8ea','#e5484d','#3d8bfd'][(hh(sd,5)*3)|0],0,lz);cyl(c,cx,cy,r*1.02,S*.06,'#9aa3ab',1,lz+S*.22);return}
 if(m==='yardco'){/* a builder's yard: sand and gravel heaps, a small digger and a site office */Rc(c,bx,by,bw,bd,'#c2b59b');for(const [a,b,r2,col] of [[.25,.3,.2,'#e0c27a'],[.6,.28,.18,'#9a9a9a'],[.3,.72,.16,'#8a6a4a']]){cyl(c,bx+bw*a,by+bd*b,bw*r2,S*.12,col,1)}
  const dx2=bx+bw*.62,dy2=by+bd*.62;box3(c,dx2,dy2,bw*.18,bd*.14,0,S*.1,'#f5c518','#d9a800',0);seg(c,P(dx2+bw*.18,dy2+bd*.07,S*.1),P(dx2+bw*.32,dy2+bd*.07,S*(.18+Math.sin(t+sd)*.04)),'#d9a800',lw2*1.5);
  box3(c,bx+bw*.06,by+bd*.82,bw*.3,bd*.14,0,S*.12,'#f2f2f2','#3d8bfd',0);return}
 if(m==='column'){/* refinery: tall distillation columns with platforms and pipe racks */const n=bw>S*.6?3:2;
  for(let k=0;k<n;k++){const cx=bx+bw*(.2+k*.6/(n-1||1)),cy=by+bd*(.35+(k%2)*.3),h=S*(.9+hh(sd+k,7)*.5),r=Math.min(bw,bd)*.1;cyl(c,cx,cy,r,h,'#d9dde1');for(let z=1;z<4;z++)cyl(c,cx,cy,r*1.35,S*.02,'#9aa3ab',0,h*z/4);
   if(k===0){const q=P(cx,cy,h+S*.05);scr(c,()=>smoke(c,q[0],q[1],S,t+sd,'#c8c8c8',.6))}}
  for(const z of [S*.15,S*.25])seg(c,P(bx+bw*.1,by+bd*.9,z),P(bx+bw*.9,by+bd*.9,z),'#7d868f',lw2*1.5);return}
 if(m==='fuel'){/* fuel depot: big round tanks inside a containment wall */Rc(c,bx,by,bw,bd,'#a8a69e');box3(c,bx,by,bw,bd,0,S*.03,'#bdbab0','#9a978e',0);
  for(const [a,b] of [[.28,.3],[.72,.3],[.5,.72]]){const r=Math.min(bw,bd)*.2;cyl(c,bx+bw*a,by+bd*b,r,S*(.26+l*.04),'#eef0f2',0,S*.03);cyl(c,bx+bw*a,by+bd*b,r*1.01,S*.03,'#e5484d',0,S*(.14+l*.02))}return}
 if(m==='blast'){/* blast furnace: a tall tapering tower, hot-blast stoves and a glowing tap */const cx=bx+bw*.4,cy=by+bd*.5,h=S*(1+l*.15),r=Math.min(bw,bd)*.2;
  box3(c,bx+bw*.1,by+bd*.2,bw*.6,bd*.6,0,S*.18,'#7a6a5a','#5f5246',1);cyl(c,cx,cy,r,h,'#4a4e57',0,S*.18);cyl(c,cx,cy,r*.7,S*.25,'#5d6670',0,S*.18+h);
  for(let k=0;k<3;k++)cyl(c,bx+bw*.82,by+bd*(.2+k*.3),Math.min(bw,bd)*.09,S*.7,'#8a939c',1);seg(c,P(cx,cy,S*.18+h),P(bx+bw*.82,by+bd*.2,S*.7),'#5d6670',lw2*2);
  const g=(Math.sin(t*3+sd)*.5+.5);Rc(c,bx+bw*.25,by+bd*.82,bw*.3,bd*.06,g>.5?'#ff8a3d':'#ffb347');const q=P(cx,cy,S*.43+h);scr(c,()=>smoke(c,q[0],q[1],S,t+sd,'#8a8a8a',1));return}}
const INDY=["brew","steel","gas","conv","robot","quarry","kiln","flare","bake","recy"],INDZ=["saw","dairy","paint","chip","textile","print"];
// more industry: brewery, steel mill, gas spheres, conveyor, robot factory, gravel quarry, brick kilns, refinery flare, food plant, recycling yard
function indModY(c,m,bx,by,bw,bd,S,t,sd,l){const lw2=Math.max(1,S*.02),mn=Math.min(bw,bd);
 if(m==='brew'){const hw=bw*.55,h=S*(.26+l*.03);box3(c,bx,by+bd*.2,hw,bd*.8,0,h,'#8f4a35','#a0583f',1);gable(c,bx,by+bd*.2,hw,bd*.8,h,S*.1,'#4a4e57','#3a3f4a','#a0583f');doors(c,bx,by+bd*.2,hw,bd*.8,h,1,'#5d4030');
  const kr=Math.min(bw*.12,bd*.18);for(let k=0;k<3;k++){const kx=bx+hw+kr*1.3+(k%2)*kr*1.6,ky=by+bd*(.22+k*.28);cyl(c,kx,ky,kr,S*.3,'#c9783a',1)}
  seg(c,P(bx+hw,by+bd*.4,S*.2),P(bx+hw+kr*1.3,by+bd*.22,S*.2),'#b0b8c0',lw2);const sp=P(bx+hw*.3,by+bd*.5,h+S*.1);scr(c,()=>smoke(c,sp[0],sp[1],S,t+sd,'#e8e8e8',.5));return}
 if(m==='steel'){const h=S*(.38+l*.05);box3(c,bx,by+bd*.25,bw*.8,bd*.75,0,h,'#3a3f4a','#4a4e57',1);
  faceDo(c,bx,by+bd*.25,bw*.8,bd*.75,()=>{const fy=by+bd,g=.6+.4*Math.sin(t*7+sd);c.fillStyle=`rgba(255,${120+60*g|0},40,1)`;c.fillRect(bx+bw*.25,fy-h*.5,bw*.3,h*.5);c.fillStyle='#2b2f36';c.fillRect(bx,fy-h*.75,bw*.8,h*.04)});
  for(let k=0;k<4;k++){const ph=(t*1.3+k*.25+sd)%1,q=P(bx+bw*(.3+k*.06),by+bd+S*.05*ph,h*.2+S*.25*ph*(1-ph)*2);scr(c,()=>{c.fillStyle='#ffcf5a';c.fillRect(q[0]-1,q[1]-1,2,2)})}
  for(const fx of [.86,.95]){cyl(c,bx+bw*fx,by+bd*.3,S*.045,S*(.85+l*.1),'#5d6670');const q=P(bx+bw*fx,by+bd*.3,S*(.85+l*.1));scr(c,()=>smoke(c,q[0],q[1],S,t+fx*5+sd,'#6b6b6b',.7))}return}
 if(m==='gas'){const r=mn*.28;for(const [fx,fy] of [[.3,.32],[.7,.68]]){const cx=bx+bw*fx,cy=by+bd*fy,zc=r*1.15;
   for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])seg(c,P(cx+a*r*.6,cy+b*r*.6,0),P(cx+a*r*.5,cy+b*r*.5,zc),'#8a939c',lw2);
   const q=P(cx,cy,zc),e=P(cx+r,cy,zc),rr=Math.hypot(e[0]-q[0],e[1]-q[1])*1.05;scr(c,()=>{const g=c.createRadialGradient(q[0]-rr*.35,q[1]-rr*.4,rr*.1,q[0],q[1],rr);g.addColorStop(0,'#ffffff');g.addColorStop(1,tc_(hh(sd,3)<.5?'#cfd8e0':'#9fd3c7'));c.fillStyle=g;c.beginPath();c.arc(q[0],q[1],rr,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=1;c.stroke()})}return}
 if(m==='conv'){const ax=bw>=bd,L=ax?bw:bd;box3(c,bx+bw*.62,by+bd*.05,bw*.34,bd*.4,0,S*.35,'#b0b8c0','#8a939c',1);
  const pts=[P(bx+bw*.1,by+bd*.85,0),P(bx+bw*.35,by+bd*.85,0),P(bx+bw*.22,by+bd*.85,S*.22)];setM(c,SCR);poly(c,pts,'#a39887');
  const z=S*.12,x0=bx+bw*.15,y0=by+bd*.6,x1=bx+bw*.75,y1=by+bd*.3;seg(c,P(x0,y0,z),P(x1,y1,z+S*.2),'#3a3f4a',Math.max(2,S*.05));
  for(let k=0;k<4;k++){const f=(t*.15+k/4)%1,px=x0+(x1-x0)*f,py=y0+(y1-y0)*f,q=P(px,py,z+S*.2*f+S*.02);scr(c,()=>{c.fillStyle='#8a5f3a';c.fillRect(q[0]-2,q[1]-3,4,3)})}
  for(const f of [0,.5,1])seg(c,P(x0+(x1-x0)*f,y0+(y1-y0)*f,0),P(x0+(x1-x0)*f,y0+(y1-y0)*f,z+S*.2*f),'#8a939c',lw2);return}
 if(m==='robot'){const h=S*(.3+l*.04);box3(c,bx,by,bw,bd*.62,0,h,'#f4f6f8','#e3e8ee',1);setM(c,roofM(h));c.fillStyle='#8fc3e8';const n=Math.max(2,Math.round(bw/S*4));for(let k=0;k<n;k++)c.fillRect(bx+bw*(k+.2)/n,by+bd*.08,bw/n*.4,bd*.46);CURM=null;
  faceDo(c,bx,by,bw,bd*.62,()=>{c.fillStyle='#3d8bfd';c.fillRect(bx,by+bd*.62-h*.85,bw,h*.08);c.fillStyle='#2d3440';c.fillRect(bx+bw*.6,by+bd*.62-h*.6,bw*.25,h*.6)});
  const ax2=bx+bw*.3,ay=by+bd*.82,a1=Math.sin(t*1.6+sd)*.6,j=[ax2+Math.cos(a1)*S*.12,ay,S*.2+Math.sin(a1)*S*.05];cyl(c,ax2,ay,S*.05,S*.06,'#555');
  seg(c,P(ax2,ay,S*.06),P(j[0],j[1],j[2]),'#ff8a3d',Math.max(1.5,S*.035));seg(c,P(j[0],j[1],j[2]),P(j[0]+S*.1,j[1],j[2]-S*.1-Math.abs(a1)*S*.05),'#ff8a3d',Math.max(1.2,S*.028));box3(c,bx+bw*.5,by+bd*.75,bw*.2,bd*.15,0,S*.06,'#9fb4c8','#7d8a96',0);return}
 if(m==='quarry'){Rc(c,bx,by,bw,bd,'#cdb98f');const cols=['#a39887','#c2a878','#8e8a80'];for(let k=0;k<3;k++){const cx=bx+bw*(.25+k*.25),cy=by+bd*(.3+(k%2)*.35),r=mn*.18,hh3=S*(.18+hh(sd,k)*.1);
   const L0=P(cx-r,cy,0),R0=P(cx+r,cy,0),T0=P(cx,cy,hh3);setM(c,SCR);poly(c,[L0,R0,T0],tc_(cols[k]));poly(c,[P(cx,cy+r*.6,0),R0,T0],shade(cols[k],-.15))}
  const ex=bx+bw*.75,ey=by+bd*.78;box3(c,ex-S*.08,ey-S*.06,S*.16,S*.12,S*.03,S*.1,'#f5c518','#d9a800',0);const sw=Math.sin(t+sd)*.3;seg(c,P(ex,ey,S*.12),P(ex-S*.15,ey-S*.1*sw,S*.25),'#d9a800',Math.max(1.2,S*.03));seg(c,P(ex-S*.15,ey-S*.1*sw,S*.25),P(ex-S*.25,ey,S*.08),'#d9a800',Math.max(1.2,S*.03));return}
 if(m==='kiln'){const r=mn*.17;for(let k=0;k<3;k++){const cx=bx+bw*(.22+k*.28),cy=by+bd*(.4+(k%2)*.25);cyl(c,cx,cy,r,S*.1,'#b5654a',1)}
  cyl(c,bx+bw*.85,by+bd*.2,S*.05,S*.7,'#8f4a35');const q=P(bx+bw*.85,by+bd*.2,S*.7);scr(c,()=>smoke(c,q[0],q[1],S,t+sd,'#8a8a8a',.6));
  for(let k=0;k<4;k++)box3(c,bx+bw*(.1+k*.15),by+bd*.82,bw*.12,bd*.12,0,S*.06,'#c9785a','#a0583f',0);return}
 if(m==='flare'){const cx=bx+bw*.5,cy=by+bd*.5,h=S*(1+l*.15);for(const [dx,dy] of [[-1,0],[1,0],[0,1]])seg(c,P(cx+dx*mn*.35,cy+dy*mn*.35,0),P(cx,cy,h*.6),'#9aa3ab',lw2);
  cyl(c,cx,cy,S*.05,h,'#c9ced4');for(const f of [.35,.7])cyl(c,cx,cy,S*.09,S*.02,'#e5484d',0,h*f);const q=P(cx,cy,h);scr(c,()=>flame(c,q[0],q[1]-S*.05,S*.12,t+sd));
  box3(c,bx+bw*.05,by+bd*.7,bw*.3,bd*.25,0,S*.12,'#d9dde1','#b9c0c7',1);return}
 if(m==='bake'){const h=S*(.24+l*.03);box3(c,bx,by,bw,bd*.6,0,h,'#fffaf0','#f1e6d2',1);gable(c,bx,by,bw,bd*.6,h,S*.06,'#e8a91c','#c98d10','#f1e6d2');
  faceDo(c,bx,by,bw,bd*.6,()=>{c.fillStyle='#e5484d';c.fillRect(bx+bw*.08,by+bd*.6-h*.88,bw*.84,h*.16);c.fillStyle='#8fc3e8';for(let k=0;k<3;k++)c.fillRect(bx+bw*(.1+k*.3),by+bd*.6-h*.6,bw*.18,h*.3)});
  for(let k=0;k<2;k++){if(Math.sin(t*.3+sd+k*2)<-.3)continue;miniCar(c,bx+bw*(.2+k*.4),by+bd*.72,S*.16,S*.1,'#ffffff',0)}const q=P(bx+bw*.8,by+bd*.3,h+S*.12);scr(c,()=>smoke(c,q[0],q[1],S,t+sd,'#f4f4f4',.4));return}
 if(m==='recy'){box3(c,bx+bw*.45,by,bw*.55,bd*.55,0,S*.28,'#3fb85c','#2f8a3f',1);faceDo(c,bx+bw*.45,by,bw*.55,bd*.55,()=>{c.fillStyle='#ffffff';c.font='700 '+Math.max(6,S*.14)+'px Fredoka';c.textAlign='center';c.fillText('♻',bx+bw*.72,by+bd*.55-S*.08)});
  const bc=['#3fb85c','#3d8bfd','#f5c518','#e5484d'];for(let k=0;k<8;k++){const px=bx+bw*(.05+(k%4)*.1),py=by+bd*(.2+(k>>2)*.25);box3(c,px,py,bw*.08,bd*.12,0,S*.08,shade(bc[k%4],.2),bc[k%4],0)}
  const pts=[P(bx+bw*.5,by+bd*.9,0),P(bx+bw*.9,by+bd*.9,0),P(bx+bw*.7,by+bd*.9,S*.16)];setM(c,SCR);poly(c,pts,'#8a7f6e');return}}
function indModX(c,m,bx,by,bw,bd,S,t,sd,l){
 if(m==='pump'){const px=bx+bw/2,py=by+bd/2,h=S*.22;box3(c,bx+bw*.1,by+bd*.35,bw*.8,bd*.3,0,S*.04,'#7d868f','#5d5a55',1);seg(c,P(px,py,0),P(px,py,h),'#3a3f4a',Math.max(1,S*.04));
  const an=Math.sin(t*1.6+sd)*.35,dx=Math.cos(an)*bw*.4,dz=Math.sin(an)*bw*.4;const A2=P(px-dx,py,h-dz),B2=P(px+dx,py,h+dz);seg(c,A2,B2,'#e8a91c',Math.max(1.5,S*.05));
  scr(c,()=>{c.fillStyle=tc_('#e8a91c');c.beginPath();c.arc(B2[0],B2[1]+S*.03,S*.05,0,7);c.fill()});seg(c,P(px+dx,py,h+dz),P(px+bw*.4,py,S*.03),'#333',Math.max(.7,S*.012));
  box3(c,px-bw*.42,py-S*.04,S*.08,S*.08,0,S*.1,'#5d5a55','#3a3f4a',0)}
 else if(m==='solar'){const h=S*(.2+l*.04);box3(c,bx,by,bw,bd,0,h,'#d8d2c4','#c9cfd6',1);doors(c,bx,by,bw,bd,h,Math.max(1,Math.round(bw/S*2)),'#5d5a55');setM(c,roofM(h));
  const nx=Math.max(2,Math.round(bw/S*4)),ny=Math.max(1,Math.round(bd/S*3));for(let a=0;a<nx;a++)for(let b=0;b<ny;b++){c.fillStyle='#2b4c86';c.fillRect(bx+bw*(a+.1)/nx,by+bd*(b+.12)/ny,bw*.8/nx,bd*.76/ny);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(bx+bw*(a+.1)/nx,by+bd*(b+.12)/ny,bw*.8/nx,bd*.1/ny)}CURM=null}
 else if(m==='vats'){const n=Math.max(2,Math.round(bw/S*3)),r=Math.min(bw/n*.4,bd*.4),D=DS();for(let k=0;k<n;k++){const px=bx+bw*(k+.5)/n,py=by+bd*.5;D.add(px,py,()=>cyl(c,px,py,r,S*(.3+l*.05),['#c87533','#d9a066','#b8b1a7'][k%3],1))}D.run();
  seg(c,P(bx,by+bd*.5,S*.25),P(bx+bw,by+bd*.5,S*.25),'#8a8580',Math.max(1,S*.025))}
 else if(m==='green'){const h=S*.18;Rc(c,bx,by,bw,bd,'#7fbf6a');const rows=Math.max(2,Math.round(bd/S*4));setM(c,GM);for(let r=0;r<rows;r++){c.fillStyle=r%2?'#4f9e3a':'#6fb85a';c.fillRect(bx+bw*.05,by+bd*(r+.2)/rows,bw*.9,bd*.5/rows)}CURM=null;
  c.globalAlpha=.55;box3(c,bx,by,bw,bd,0,h,'#e8f6ef','#cfeedd',0);gable(c,bx,by,bw,bd,h,h*.5,'#e8f6ef','#d6efe2','#cfeedd');c.globalAlpha=1}
 else if(m==='mill'){const h=S*(.26+l*.04);box3(c,bx+bw*.45,by+bd*.1,bw*.5,bd*.5,0,h,'#9a7b4f','#b48a52',1);gable(c,bx+bw*.45,by+bd*.1,bw*.5,bd*.5,h,h*.4,'#6b6b6b','#555','#b48a52');
  indMod(c,'logs',bx,by+bd*.62,bw,bd*.36,S,t,sd,l);seg(c,P(bx+bw*.1,by+bd*.35,S*.02),P(bx+bw*.45,by+bd*.35,h*.6),'#5d5a55',Math.max(1,S*.035));
  const sm=P(bx+bw*.8,by+bd*.3,h+h*.4);scr(c,()=>smoke(c,sm[0],sm[1],S,t+sd,'#d8d2c4',1))}
 else if(m==='chem'){const D=DS();for(let k=0;k<3;k++){const px=bx+bw*(.2+k*.3),py=by+bd*(.3+(k%2)*.35),hc=S*(.6+k*.15+l*.05);D.add(px,py,()=>{cyl(c,px,py,S*.06,hc,['#e6e8ea','#c4ccd3','#f2f2f2'][k]);
   for(let q=1;q<4;q++){const b=P(px,py,hc*q/4);scr(c,()=>{c.fillStyle='#7d868f';c.fillRect(b[0]-S*.075,b[1]-1,S*.15,2)})}})}
  const fx=bx+bw*.9,fy=by+bd*.15,fh=S*(1+l*.1);D.add(fx,fy,()=>{seg(c,P(fx,fy,0),P(fx,fy,fh),'#5d5a55',Math.max(1,S*.03));const tp=P(fx,fy,fh);scr(c,()=>{const fl=S*(.1+.05*Math.sin(t*9+sd));c.fillStyle='#ff8a1f';c.beginPath();c.moveTo(tp[0]-S*.03,tp[1]);c.quadraticCurveTo(tp[0],tp[1]-fl*2,tp[0]+S*.03,tp[1]);c.fill();c.fillStyle='#ffd34a';c.beginPath();c.moveTo(tp[0]-S*.015,tp[1]);c.quadraticCurveTo(tp[0],tp[1]-fl,tp[0]+S*.015,tp[1]);c.fill()})});D.run()}}
// ---------- airports and seaports grown from zones ----------
let PCOMP=[],PCI=new Int16Array(0),SHIPAT=new Map();
const PZK={3:'univ',4:'zoo',5:'theme',6:'casino',7:'stadium',8:'coal',9:'pump',11:'recycle'},PNAME={8:['Power zone (empty)','Power station','Power plant','Power complex','Power park'],9:['Water zone (empty)','Water station','Waterworks','Big waterworks','Water park works'],11:['Waste zone (empty)','Waste station','Waste center','Waste works','Waste complex'],3:['University zone (empty)','College','University','Campus university','Grand university'],4:['Zoo zone (empty)','Animal park','Zoo','City zoo','Safari zoo'],5:['Theme park zone (empty)','Funfair','Theme park','Big theme park','Mega resort park'],1:['Airport zone (empty)','Grass airstrip','Regional airport','City airport','International airport'],2:['Seaport zone (empty)','Fishing dock','Cargo wharf','Container port','Mega port']};
function portsScan(){PCOMP=[];PCI=new Int16Array(N).fill(-1);SHIPAT=new Map();
 for(let i=0;i<N;i++){if(kind[i]!==5||PCI[i]>=0)continue;const type=pz[i],k=PCOMP.length,q=[i],tiles=[];PCI[i]=k;
  while(q.length){const j=q.pop();tiles.push(j);const x=j%COLS,y=(j/COLS)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){if(x+dx<0||x+dx>=COLS||y+dy<0||y+dy>=ROWS)continue;const n=T(x+dx,y+dy);if(kind[n]===5&&pz[n]===type&&PCI[n]<0){PCI[n]=k;q.push(n)}}}
  let x0=99,y0=99,x1=-1,y1=-1,stg=0,ag=1e9,cn=0,pw=0,rd=9;for(const j of tiles){const x=j%COLS,y=(j/COLS)|0;x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);stg=Math.max(stg,lv[j]);ag=Math.min(ag,age[j]);cn=Math.max(cn,cons[j]);if(pow&&pow[j])pw=1;rd=Math.min(rd,M.rd[j])}
  const horiz=x1-x0>=y1-y0,L=horiz?x1-x0+1:y1-y0+1,W=horiz?y1-y0+1:x1-x0+1,quay=[];
  if(type===2)for(const j of tiles){const x=j%COLS,y=(j/COLS)|0;for(const [dx,dy] of [[0,1],[1,0],[0,-1],[-1,0]]){if(x+dx<0||x+dx>=COLS||y+dy<0||y+dy>=ROWS)continue;const n=T(x+dx,y+dy);if(ter[n]===1&&kind[n]!==5){quay.push([j,dx,dy]);break}}}
  const C={type,tiles,x0,y0,x1,y1,horiz,L,W,stage:stg,age:ag,cons:cn,pw,rd,quay,k};for(const j of tiles)lv[j]=stg;PCOMP.push(C);if(type>=3)zLayout(C);
  if(type===2&&stg>=1&&quay.length){const ships=stg>=4&&quay.length>=4?2:1;for(let n=0;n<ships;n++){const [j,dx,dy]=quay[Math.floor(quay.length*(n+1)/(ships+1))];const w=T(j%COLS+dx,((j/COLS)|0)+dy);if(w>=0)SHIPAT.set(w,{C,j,dx,dy,n,path:seaPath(w,n)})}}}}
function seaPath(w,n){const par=new Int32Array(N).fill(-2),dist=new Int16Array(N),q=[w];par[w]=-1;let best=-1,bs=-1;
 for(let h=0;h<q.length;h++){const j=q[h],x=j%COLS,y=(j/COLS)|0;if(dist[j]>=4){let o=0;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const k=T(x+a,y+b);if(k>=0&&ter[k]===1&&kind[k]!==5)o++}const sc=Math.min(dist[j],18)+(o===8?5:0)+hh(j+n*31,9)*3;if(sc>bs){bs=sc;best=j}}
  if(dist[j]>=22)continue;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){if(x+a<0||x+a>=COLS||y+b<0||y+b>=ROWS)continue;const k=T(x+a,y+b);if(ter[k]===1&&kind[k]!==5&&par[k]===-2&&!SHIPAT.has(k)){par[k]=j;dist[k]=dist[j]+1;q.push(k)}}}
 if(best<0)return null;const p=[];for(let j=best;j>=0;j=par[j])p.push(j);return p.reverse()}