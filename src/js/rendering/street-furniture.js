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
