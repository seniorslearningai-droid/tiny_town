// Close-up utility details use the same zoom threshold as the property inspector.
function utilityDetail(){return S>=DETAIL_ZOOM&&!FLATV}
function servicePad(c,x,y,w,type){
 if(!utilityDetail())return;
 const accent=type===8?'#ffd260':type===9?'#80d7ff':'#a3dc82';
 outdoorPlane(c,x,y,w,w,0,()=>{
  const edge=Math.min(w*.08,S*.14);
  c.lineWidth=edge;c.strokeStyle='#848b8e';c.strokeRect(edge/2,edge/2,w-edge,w-edge);
  c.lineWidth=Math.max(.7,edge*.15);c.strokeStyle=accent;
  c.setLineDash([edge*1.6,edge*1.15]);c.strokeRect(edge/2,edge/2,w-edge,w-edge);
  c.setLineDash([]);c.strokeStyle='rgba(48,54,60,.28)';c.strokeRect(edge,edge,w-2*edge,w-2*edge);
  c.fillStyle='#515a60';
  for(let j=0;j<4;j++)c.fillRect(w*.19+j*edge*.34,w-edge*.85,edge*.18,edge*.7)
 })
}
// Each section follows the actual direction of the pipe, including its collars.
function servicePipe(c,x,y,w,points,col){
 const thick=Math.min(S*.082,w*.026);
 for(let j=1;j<points.length;j++){
  const [a,b]=points[j-1],[u,v]=points[j],pt=(p,h)=>P(x+w*(a+p*(u-a)),y+w*(b+p*(v-b)),h*thick);
  seg(c,pt(0,0),pt(1,0),'rgba(34,47,58,.3)',thick*1.4);
  seg(c,pt(0,1),pt(1,1),col,thick);
  seg(c,pt(0,1.28),pt(1,1.28),'rgba(244,253,255,.65)',thick*.26);
  for(const p of [.18,.78])seg(c,pt(p,1),pt(p+.045,1),'#616d74',thick*1.27)
 }
}
function utilityRail(c,x,y,w,d,z){
 const h=Math.min(S*.105,w*.2),p=(u,v,l)=>P(x+w*u,y+d*v,z+l*h);
 for(const [a,b,f,g] of [[0,0,1,0],[1,0,1,1],[1,1,0,1],[0,1,0,0]]){
  for(const k of [0,.5])seg(c,p(a+(f-a)*k,b+(g-b)*k,0),p(a+(f-a)*k,b+(g-b)*k,1),'#59646c',1);
  seg(c,p(a,b,1),p(f,g,1),'#f5bb43',Math.max(1,S*.021))
 }
}
function tankWalk(c,x,y,r,h){
 const ring=(a,z)=>P(x+r*Math.cos(a),y+r*Math.sin(a),h+z);
 const rail=Math.min(r*.33,S*.09);
 scr(c,()=>{
  c.beginPath();
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6;
   c.moveTo(...ring(a,0));c.lineTo(...ring(a,rail))
  }
  c.strokeStyle='#56636a';c.lineWidth=.9;c.stroke();
  c.beginPath();
  for(let i=0;i<12;i++)c.lineTo(...ring(i*Math.PI/6,rail));
  c.closePath();c.strokeStyle='#f8bd47';c.lineWidth=Math.max(.9,S*.018);c.stroke()
 })
}
/* the odd squares between the big blocks: pylons, pipes, tanks, gravel */
function utilFill(c,C,i,px,py,S,t,v){const tp=C.type===11&&i%2?10:C.type,X=f=>px+S*f,Y=f=>py+S*f,lw2=Math.max(.8,S*.02);Rc(c,X(.06),Y(.06),S*.88,S*.88,['#c9c6bd','#cdd7d9','#c3c9b2','#c9bda4'][tp-8]);
 if(utilityDetail()){
  servicePad(c,px,py,S,tp);
  if(tp===9||tp===10)servicePipe(c,px,py,S,[[.12,.82],[.49,.82],[.49,.55]],tp===9?'#3b95c5':'#539982');
  if(tp===8&&v<.5){
   for(const h of [.12,.28,.44])for(const f of [-1,1]){
    const off=.15*(1-h/.7),end=.15*(1-(h+.16)/.7);
    seg(c,P(X(.5+f*off),Y(.5+off),S*h),P(X(.5-f*end),Y(.5+end),S*(h+.16)),'#636d74',.9)
   }
   for(const u of [.28,.72])for(let j=0;j<3;j++)sdot(c,P(X(u),Y(.5),S*(.54-j*.04)),S*.026,'#45778a')
  }
 }
 if(tp===8){if(v<.5){const h=S*.7;for(const [a,b] of [[.35,.35],[.65,.35],[.35,.65],[.65,.65]])seg(c,P(X(a),Y(b),0),P(X(.5),Y(.5),h),'#8a929a',lw2);seg(c,P(X(.25),Y(.5),h*.8),P(X(.75),Y(.5),h*.8),'#8a929a',lw2);for(const f of [.25,.75])seg(c,P(X(f),Y(.5),h*.8),P(X(f+(f<.5?-.3:.3)),Y(.5),h*.7),'#3a3f45',1)}
  else{for(let k=0;k<2;k++){box3(c,X(.15+k*.4),Y(.3),S*.3,S*.3,0,S*.22,'#8a9a8a','#6f7f6f',0);for(let q=0;q<3;q++)seg(c,P(X(.2+k*.4+q*.1),Y(.45),S*.22),P(X(.2+k*.4+q*.1),Y(.45),S*.34),'#c9a96a',Math.max(1,S*.03))}if(ETIER&&Math.sin(t*3+i)>0)sdot(c,P(X(.5),Y(.8),S*.05),Math.max(1,S*.03),'#3fb85c')}}
 else if(tp===9){if(v<.5){cyl(c,X(.5),Y(.5),S*.25,S*.3,'#d9e6ee',0,0);cyl(c,X(.5),Y(.5),S*.26,S*.02,'#2a8fd0',0,S*.3)}else{for(let k=0;k<2;k++)box3(c,X(.1),Y(.3+k*.25),S*.8,S*.08,S*.05,S*.08,'#2a8fd0','#1f6fa8',0);box3(c,X(.4),Y(.25),S*.2,S*.5,0,S*.18,'#9aa0a8','#7d868f',0)}}
 else if(tp===10){if(v>=.5&&v<.7){/* pipe gallery: pipes on low supports with red valve wheels */for(let q=0;q<3;q++){seg(c,P(X(.1),Y(.3+q*.2),S*.08),P(X(.9),Y(.3+q*.2),S*.08),['#8a929a','#3d8bfd','#7a8a5a'][q],Math.max(1.5,S*.05));for(const f of [.2,.8])seg(c,P(X(f),Y(.3+q*.2),0),P(X(f),Y(.3+q*.2),S*.08),'#5d6670',Math.max(1,S*.02))}for(let q=0;q<2;q++)sdot(c,P(X(.5),Y(.3+q*.4),S*.13),Math.max(1.2,S*.035),'#e5484d')}
  else if(v>=.85){/* pump hut with a tanker backed up to it */box3(c,X(.12),Y(.15),S*.35,S*.3,0,S*.22,'#d9dde1','#b9bfc6',1);box3(c,X(.12),Y(.15),S*.35,S*.3,S*.22,S*.02,'#2f8a8a','#256f6f',0);box3(c,X(.55),Y(.55),S*.32,S*.12,S*.02,S*.08,'#9aa0a8','#7d868f',0);cyl(c,X(.67),Y(.61),S*.06,S*.22,'#e8ebee',0,S*.06);box3(c,X(.55),Y(.55),S*.08,S*.12,S*.02,S*.12,'#f5c518','#c9a00f',0)}
  else if(v<.5){Ci(c,X(.5),Y(.5),S*.32,'#9aa0a8');Ci(c,X(.5),Y(.5),S*.27,'#7a8a5a');const an=t*.6+i;seg(c,P(X(.5),Y(.5),S*.03),P(X(.5)+Math.cos(an)*S*.27,Y(.5)+Math.sin(an)*S*.27,S*.03),'#e8e8e8',lw2)}else{Rc(c,X(.12),Y(.12),S*.76,S*.76,'#6fa64a');for(let k=0;k<12;k++){const fx=.18+(k%4)*.2,fy=.2+((k/4)|0)*.25;seg(c,P(X(fx),Y(fy),0),P(X(fx)+S*.02,Y(fy),S*.15),'#4f8a3a',1)}}}
 else{if(v<.4){for(let k=0;k<4;k++){const col=['#3d8bfd','#3fb85c','#f5c518','#e5484d'][k];box3(c,X(.1+k*.2),Y(.35),S*.17,S*.3,0,S*.16,col,shade(col,-.2),0)}}else if(v<.7){cyl(c,X(.5),Y(.5),S*.32,S*.16,'#8a6a40',1,0)}else{for(let k=0;k<3;k++)box3(c,X(.15+k*.25),Y(.3),S*.2,S*.2,0,S*.2,'#c9b48a','#a8946a',0)}}}
