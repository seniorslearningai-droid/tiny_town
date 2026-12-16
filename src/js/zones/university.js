/* collegiate building parts shared by the university hall and its campus: a brick range on a stone plinth with quoins, two rows of arched sash windows, a stone cornice, an arched door with steps, chimneys and a small white cupola; plus lamp posts, benches and a bronze statue */
const UNI={stone:'#e9e1cf',slate:'#4a4e57',slate2:'#3a3f4a',win:'#f3e6c4'};
function uRange(c,bx,by,bw,bd,h,W,S,sd,door,cup){const {stone,slate,slate2,win}=UNI,brick=tc_('#a8503c'),pl=h*.1;
 box3(c,bx,by,bw,bd,0,pl,stone,shade(stone,-.12),1);box3(c,bx,by,bw,bd,pl,h-pl,brick,shade(brick,-.12),1);
 faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd,n=Math.max(3,Math.round(bw/(S*.2))),q=Math.max(1,S*.018);
  c.fillStyle=stone;c.fillRect(bx,fy-h*.55,bw,q*1.4);c.fillRect(bx,fy-h,bw,q*2.2);
  for(let k=0;k<6;k++){const zz=pl+(h-pl)*k/6;c.fillRect(bx,fy-zz-(h-pl)/12,bw*.035,(h-pl)/12);c.fillRect(bx+bw*.965,fy-zz-(h-pl)/12,bw*.035,(h-pl)/12)}
  const mid=door?Math.floor(n/2):-1;
  for(let k=0;k<n;k++){const wx=bx+bw*(k+.28)/n,ww=bw*.44/n;
   for(const [z0,z1] of [[.17,.47],[.62,.9]]){if(k===mid&&z0<.3)continue;const top=fy-h*z1,hh2=h*(z1-z0);c.fillStyle=stone;c.fillRect(wx-q,fy-h*z0,ww+q*2,q*1.2);
    c.fillStyle=win;c.fillRect(wx,top,ww,hh2);c.beginPath();c.arc(wx+ww/2,top,ww/2,Math.PI,0);c.fill();c.strokeStyle=stone;c.lineWidth=q*.8;c.beginPath();c.arc(wx+ww/2,top,ww/2+q*.4,Math.PI,0);c.stroke();
    c.strokeStyle='rgba(90,60,40,.55)';c.lineWidth=Math.max(.5,q*.5);c.beginPath();c.moveTo(wx+ww/2,top-ww/2);c.lineTo(wx+ww/2,top+hh2);c.moveTo(wx,top+hh2*.45);c.lineTo(wx+ww,top+hh2*.45);c.stroke()}}
  if(door){const dw=bw*.6/n,dx=bx+bw/2-dw/2;c.fillStyle=stone;c.fillRect(dx-q*2,fy-h*.5,dw+q*4,h*.5-pl*.2);c.beginPath();c.arc(dx+dw/2,fy-h*.5,dw/2+q*2,Math.PI,0);c.fill();c.fillStyle='#5b3a26';c.fillRect(dx,fy-h*.44,dw,h*.44-pl*.2);c.beginPath();c.arc(dx+dw/2,fy-h*.44,dw/2,Math.PI,0);c.fill();c.fillStyle='#d4a017';c.fillRect(dx+dw*.7,fy-h*.22,Math.max(1,q),Math.max(1,q))}
  c.fillStyle='rgba(70,140,60,.75)';for(let k=0;k<2;k++){const ix=bx+bw*(.12+.76*hh(sd+k,630+k));c.beginPath();c.ellipse(ix,fy-h*.28,bw*.05,h*.3,0,0,7);c.fill()}});
 if(door)box3(c,bx+bw/2-S*.12,by+bd,S*.24,S*.07,0,pl*.7,stone,shade(stone,-.12),0);
 gable(c,bx-S*.01,by-S*.01,bw+S*.02,bd+S*.02,h,W*.1,slate,slate2,brick);
 for(const f of [.12,.88])box3(c,bx+bw*f-S*.03,by+bd*.35,S*.06,S*.06,h,W*.11,brick,shade(brick,-.12),0);
 if(cup){const cx=bx+bw/2,cy=by+bd/2,z0=h+W*.07;box3(c,cx-S*.06,cy-S*.06,S*.12,S*.12,z0,S*.14,'#fbfbf6','#dcdcd4',0);cyl(c,cx,cy,S*.07,S*.06,'#6f9fb8',1,z0+S*.14);sdot(c,P(cx,cy,z0+S*.24),Math.max(1,S*.025),'#d4a017')}}
function uLamp(c,x,y,S,t){seg(c,P(x,y,0),P(x,y,S*.34),'#2b2f36',Math.max(1,S*.025));sdot(c,P(x,y,S*.36),Math.max(1.3,S*.045),'#ffe9a8');const p=P(x,y,S*.26);scr(c,()=>{c.fillStyle='#8c1d2b';c.fillRect(p[0]+S*.02,p[1]-S*.04,S*.06,S*.12)})}
function uBench(c,x,y,S){box3(c,x-S*.09,y-S*.025,S*.18,S*.05,S*.04,S*.02,'#8a5a3c','#6b4428',0);box3(c,x-S*.09,y-S*.03,S*.18,S*.01,S*.06,S*.05,'#8a5a3c','#6b4428',0)}
function uStatue(c,x,y,S){box3(c,x-S*.07,y-S*.07,S*.14,S*.14,0,S*.16,UNI.stone,shade(UNI.stone,-.12),0);cyl(c,x,y,S*.035,S*.16,'#5f7f6f',0,S*.16);sdot(c,P(x,y,S*.36),Math.max(1.2,S*.04),'#5f7f6f')}
/* a brick campus wall with stone caps round the university, with gate piers where it meets a road */
function zWall(c,C,i,px,py,S,front){const x=i%COLS,y=(i/COLS)|0,h=S*.16,e=0,tk=S*.05;
 for(const [dx,dy] of [[0,-1],[1,0],[0,1],[-1,0]]){const j=T(x+dx,y+dy);if(j>=0&&PCI[j]===PCI[i])continue;const fr=j<0||DEP[j]>DEP[i];if(fr!==front)continue;
  const ax=dx>0?px+S-e-tk:dx<0?px+e:px,ay=dy>0?py+S-e-tk:dy<0?py+e:py,w=dx?tk:S,d=dy?tk:S;
  if(j>=0&&kind[j]===1&&hh(i,621)<.5){for(const f of [.2,.8]){const gx=dx?ax:px+S*f-tk,gy=dy?ay:py+S*f-tk;box3(c,gx,gy,tk*2,tk*2,0,h*1.6,'#e9e1cf','#b8643f',0);box3(c,gx-S*.01,gy-S*.01,tk*2+S*.02,tk*2+S*.02,h*1.6,S*.03,'#f2ecdf','#d9d1c2',0)}continue}
  box3(c,ax,ay,w,d,0,h,'#e9e1cf','#b8643f',0);box3(c,ax-(dx?S*.01:0),ay-(dy?S*.01:0),w+(dx?S*.02:0),d+(dy?S*.02:0),h,S*.025,'#f2ecdf','#d9d1c2',0)}}
function drawUniversityModule(c,tp,v,x,y,W,S,t,sd,D,X,Y,lw2){Rc(c,X(.03),Y(.03),W*.94,W*.94,'#7fcf5f');const brick=tc_('#a8503c'),stone='#e9e1cf',slate='#4a4e57',slate2='#3a3f4a';
  /* collegiate helpers: a brick range with stone bands, tall arched windows and a steep slate roof; a crenellated tower; ivy */
  const range=(fx,fy,fw,fd,h)=>uRange(c,X(fx),Y(fy),W*fw,W*fd,h,W,S,sd,fw>.3,fw>.5);
  for(const f of [.06,.94])D.add(X(f),Y(.97),()=>uLamp(c,X(f),Y(.97),S,t));
  const tower=(fx,fy,tw,h,spire)=>{const bx=X(fx),by=Y(fy),w=W*tw;box3(c,bx,by,w,w,0,h,stone,shade(stone,-.12),1);faceDo(c,bx,by,w,w,()=>{const fy2=by+w;c.fillStyle='#f3e6c4';c.fillRect(bx+w*.35,fy2-h*.7,w*.3,h*.25);c.fillStyle='#ffffff';c.beginPath();c.arc(bx+w*.5,fy2-h*.86,w*.18,0,7);c.fill();c.strokeStyle='#333';c.lineWidth=Math.max(.8,S*.015);c.beginPath();c.moveTo(bx+w*.5,fy2-h*.86);c.lineTo(bx+w*.5,fy2-h*.86-w*.12);c.moveTo(bx+w*.5,fy2-h*.86);c.lineTo(bx+w*.6,fy2-h*.86);c.stroke()});
    if(spire){const p0=P(bx,by,h),p1=P(bx+w,by,h),p2=P(bx+w,by+w,h),p3=P(bx,by+w,h),ap=P(bx+w/2,by+w/2,h+w*2.2);scr(c,()=>{for(const [A,B2,col] of [[p3,p2,slate],[p2,p1,slate2]]){c.fillStyle=col;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B2[0],B2[1]);c.lineTo(ap[0],ap[1]);c.fill()}c.fillStyle='#d4a017';c.beginPath();c.arc(ap[0],ap[1],Math.max(1,S*.025),0,7);c.fill()})}
    else for(let q=0;q<4;q++)for(const [ex,ey] of [[q/3,0],[q/3,1],[0,q/3],[1,q/3]])box3(c,bx+w*ex*.85,by+w*ey*.85,w*.15,w*.15,h,S*.05,stone,shade(stone,-.12),0)};
  const kids=(n,r)=>{for(let k=0;k<n;k++){const an=t*.3+k*2.4+sd,px=X(.5)+Math.cos(an)*W*r,py=Y(.5)+Math.sin(an*1.3)*W*r*.8;D.add(px,py,()=>{sdot(c,P(px,py,S*.05),Math.max(1,S*.03),['#3d8bfd','#e5484d','#2b2f36','#f5c518'][k%4]);sdot(c,P(px,py,S*.1),Math.max(.8,S*.022),'#f1c27d')})}};
  if(v===0){/* collegiate hall with a central gate tower */Rc(c,X(.42),Y(.6),W*.16,W*.37,'#e9dcc0');D.add(X(.5),Y(.35),()=>{range(.06,.18,.88,.36,W*.24);tower(.4,.38,.2,W*.42,0)});for(const f of [.15,.85])D.add(X(f),Y(.85),()=>treeAt(c,X(f),Y(.85),S*.15));kids(4,.3)}
  else if(v===1){/* chapel with a tall spire and a rose window */Rc(c,X(.42),Y(.7),W*.16,W*.27,'#e9dcc0');D.add(X(.45),Y(.4),()=>{const bx=X(.25),by=Y(.12),bw=W*.4,bd=W*.56,h=W*.26;box3(c,bx,by,bw,bd,0,h,stone,shade(stone,-.12),1);
    faceDo(c,bx,by,bw,bd,()=>{const fy2=by+bd,cx=bx+bw/2;const cols=['#e5484d','#3d8bfd','#f5c518','#3fb85c','#7a5cd6','#f28c28'];for(let k=0;k<6;k++){c.fillStyle=cols[k];c.beginPath();c.moveTo(cx,fy2-h*.62);c.arc(cx,fy2-h*.62,bw*.16,k*1.047,(k+1)*1.047);c.fill()}c.strokeStyle='#5b4636';c.lineWidth=Math.max(1,S*.02);c.beginPath();c.arc(cx,fy2-h*.62,bw*.16,0,7);c.stroke();c.fillStyle='#5b4636';c.fillRect(cx-bw*.08,fy2-h*.32,bw*.16,h*.32);c.beginPath();c.arc(cx,fy2-h*.32,bw*.08,Math.PI,0);c.fill()});
    gable(c,bx-S*.01,by-S*.01,bw+S*.02,bd+S*.02,h,W*.18,slate,slate2,stone);tower(.62,.2,.16,W*.4,1)});for(const [fx,fy] of [[.15,.8],[.85,.8],[.85,.3]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.14,1))}
  else if(v===2){/* science building with an observatory dome */D.add(X(.4),Y(.4),()=>{range(.08,.12,.6,.4,W*.26);cyl(c,X(.38),Y(.3),W*.08,W*.06,brick,0,W*.36)});
   D.add(X(.78),Y(.72),()=>{cyl(c,X(.78),Y(.72),W*.13,W*.18,stone);cyl(c,X(.78),Y(.72),W*.13,W*.12,'#c9d1d8',1,W*.18);const p=P(X(.78),Y(.72),W*.26);scr(c,()=>{c.strokeStyle='#333';c.lineWidth=Math.max(1,S*.04);c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[0]+S*.15,p[1]-S*.12);c.stroke()})});D.add(X(.2),Y(.85),()=>treeAt(c,X(.2),Y(.85),S*.15));kids(3,.35)}
  else if(v===3){/* sports field with a running track, a stand and a boathouse-style pavilion */setM(c,GM);c.fillStyle='#c7743f';c.beginPath();c.ellipse(X(.5),Y(.5),W*.42,W*.3,0,0,7);c.fill();c.fillStyle='#5cb84a';c.beginPath();c.ellipse(X(.5),Y(.5),W*.33,W*.21,0,0,7);c.fill();CURM=null;
   seg(c,P(X(.5),Y(.3),0),P(X(.5),Y(.7),0),'#ffffff',lw2);D.add(X(.5),Y(.9),()=>{for(let k=0;k<3;k++)box3(c,X(.2),Y(.86)+k*W*.03,W*.6,W*.03,0,W*(.09-k*.03),'#d8d2c4','#9aa0a8',0)});D.add(X(.5),Y(.1),()=>{box3(c,X(.38),Y(.04),W*.24,W*.1,0,W*.12,stone,brick,1);gable(c,X(.38),Y(.04),W*.24,W*.1,W*.12,W*.06,'#2f6f2c','#245a22',brick)});
   for(let k=0;k<8;k++){const an=t*.6+k*.8;sdot(c,P(X(.5)+Math.cos(an)*W*.375,Y(.5)+Math.sin(an)*W*.255,S*.05),Math.max(1.2,S*.035),['#e5484d','#3d8bfd','#f5c518','#ffffff'][k%4])}}
  else if(v===4){if(W>=S*3){drawBuilding(c,'library',x+S*.07,y+S*.07,S,t,-1,W-S*.14);return}/* domed library rotunda with a columned porch */D.add(X(.5),Y(.45),()=>{cyl(c,X(.5),Y(.42),W*.3,W*.28,stone);for(let k=0;k<10;k++){const an=k*.628;if(Math.sin(an)<-.1)continue;cyl(c,X(.5)+Math.cos(an)*W*.31,Y(.42)+Math.sin(an)*W*.31,W*.02,W*.26,'#fbfbf6')}
    cyl(c,X(.5),Y(.42),W*.32,W*.03,shade(stone,-.1),0,W*.28);cyl(c,X(.5),Y(.42),W*.24,W*.2,'#6f9fb8',1,W*.31);cyl(c,X(.5),Y(.42),W*.03,W*.08,'#d4a017',0,W*.5);for(let k=0;k<3;k++)box3(c,X(.36)+k*W*.01,Y(.72)+W*.05-k*W*.025,W*.28-k*W*.02,W*.03,k*W*.012,W*.012,'#e6dccb','#d6c4a8',0)});for(const f of [.12,.88])D.add(X(f),Y(.88),()=>treeAt(c,X(f),Y(.88),S*.14));kids(3,.38)}
  else if(v===5){/* cloister: brick ranges with an arcade round a lawn and a fountain */Rc(c,X(.25),Y(.25),W*.5,W*.5,'#6fc455');Rc(c,X(.47),Y(.25),W*.06,W*.5,'#e9dcc0');Rc(c,X(.25),Y(.47),W*.5,W*.06,'#e9dcc0');
   D.add(X(.5),Y(.12),()=>range(.06,.06,.88,.18,W*.22));D.add(X(.14),Y(.5),()=>range(.06,.24,.18,.52,W*.2));D.add(X(.86),Y(.5),()=>range(.76,.24,.18,.52,W*.2));
   D.add(X(.5),Y(.5),()=>{cyl(c,X(.5),Y(.5),W*.08,W*.04,'#cfd6dc');cyl(c,X(.5),Y(.5),W*.06,W*.01,'#64b8ec',0,W*.04);cyl(c,X(.5),Y(.5),W*.012,W*.08,'#e8eef2',0,W*.04)});
   D.add(X(.5),Y(.88),()=>{for(let k=0;k<6;k++){cyl(c,X(.1+k*.16),Y(.9),W*.02,W*.12,stone)}box3(c,X(.06),Y(.86),W*.88,W*.08,W*.12,W*.04,brick,brick,0);gable(c,X(.06),Y(.86),W*.88,W*.08,W*.16,W*.04,slate,slate2,brick)});kids(3,.15)}
  else if(v===6){/* student union: two brick halls joined by a tall glass atrium, a paved plaza with a café terrace and a noticeboard */
   Rc(c,X(.06),Y(.6),W*.88,W*.34,'#d9d2c4');for(let k=0;k<6;k++)Rc(c,X(.06),Y(.6)+W*.34*k/6,W*.88,Math.max(.5,S*.01),'#c9c1b2');
   D.add(X(.2),Y(.3),()=>uRange(c,X(.04),Y(.1),W*.32,W*.4,W*.24,W,S,sd,1,0));D.add(X(.8),Y(.3),()=>uRange(c,X(.64),Y(.1),W*.32,W*.4,W*.24,W,S,sd+1,1,0));
   D.add(X(.5),Y(.36),()=>{const bx=X(.36),by=Y(.14),bw=W*.28,bd=W*.42,h=W*.34;box3(c,bx,by,bw,bd,0,h,'#bfe3f5','#8fc4de',1);
    faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=Math.max(.6,S*.012);for(let k=1;k<5;k++){c.beginPath();c.moveTo(bx+bw*k/5,fy);c.lineTo(bx+bw*k/5,fy-h);c.stroke()}for(let k=1;k<6;k++){c.beginPath();c.moveTo(bx,fy-h*k/6);c.lineTo(bx+bw,fy-h*k/6);c.stroke()}
     c.fillStyle='rgba(43,47,54,.85)';c.fillRect(bx+bw*.35,fy-h*.2,bw*.3,h*.2);c.fillStyle='#8c1d2b';c.fillRect(bx+bw*.1,fy-h*.9,bw*.8,h*.1);c.fillStyle='#ffffff';c.fillRect(bx+bw*.2,fy-h*.86,bw*.6,Math.max(.6,h*.02))});
    gable(c,bx,by,bw,bd,h,W*.06,'#cfe9f7','#a9d3ea','#bfe3f5')});
   for(let q=0;q<4;q++){const fx=.16+q*.22;D.add(X(fx),Y(.8),()=>zUmb(c,X(fx),Y(.8),S*.6,['#e5484d','#f5c518','#3d8bfd','#3fb85c'][q],t))}
   D.add(X(.9),Y(.66),()=>{box3(c,X(.86),Y(.64),S*.16,S*.03,0,S*.22,'#6b4428','#4d301c',0);const p=P(X(.86)+S*.08,Y(.67),S*.16);scr(c,()=>{for(let k=0;k<4;k++){c.fillStyle=['#fff','#f5c518','#ff8fa3','#bfe0f5'][k];c.fillRect(p[0]-S*.06+(k%2)*S*.06,p[1]-S*.08+(k>>1)*S*.05,S*.05,S*.04)}})});kids(7,.32)}
  else if(v===7){/* residence halls: two four-storey dorms in an L with lit rooms, a bike shelter and a volleyball court */
   const dorm=(bx,by,bw,bd,h,k)=>{const brick2=tc_(['#b86a4a','#9c4a38','#c7875e'][k%3]);box3(c,bx,by,bw,bd,0,h,brick2,shade(brick2,-.12),1);
    faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd,fl=4,n=Math.max(3,Math.round(Math.max(bw,bd)/(S*.16)));for(let r=0;r<fl;r++)for(let q=0;q<n;q++){const lit=hh(sd*13+r*7+q,640+k)<.45;c.fillStyle=lit?'#ffe39a':'#bfd9ea';c.fillRect(bx+bw*(q+.25)/n,fy-h*(r+.35)/fl-h*.12,bw*.5/n,h*.14);
      const cu=hh(sd+r*3+q,650);if(cu<.35){c.fillStyle=['#e5484d','#3d8bfd','#3fb85c','#7a5cd6'][(cu*12|0)%4];c.fillRect(bx+bw*(q+.25)/n,fy-h*(r+.35)/fl-h*.12,bw*.12/n,h*.14)}}
     c.fillStyle='#ece3d0';for(let r=1;r<fl;r++)c.fillRect(bx,fy-h*r/fl,bw,Math.max(.6,S*.015));c.fillStyle='#4a3428';c.fillRect(bx+bw*.45,fy-h*.2,bw*.1,h*.2)});
    box3(c,bx,by,bw,bd,h,S*.025,'#e9e1cf','#cfc6b3',0);box3(c,bx+bw*.7,by+bd*.3,S*.12,S*.12,h+S*.025,S*.08,'#9aa0a8','#7d868f',0)};
   D.add(X(.3),Y(.25),()=>dorm(X(.06),Y(.06),W*.56,W*.22,W*.32,0));D.add(X(.83),Y(.4),()=>dorm(X(.72),Y(.06),W*.22,W*.6,W*.36,1));
   Rc(c,X(.1),Y(.4),W*.46,W*.26,'#e3c48c');seg(c,P(X(.33),Y(.4),0),P(X(.33),Y(.66),0),'#ffffff',lw2);D.add(X(.33),Y(.53),()=>{seg(c,P(X(.33),Y(.42),S*.18),P(X(.33),Y(.64),S*.18),'#f2f2f2',lw2);for(const f of [.42,.64])seg(c,P(X(.33),Y(f),0),P(X(.33),Y(f),S*.18),'#888',lw2)});
   D.add(X(.35),Y(.86),()=>{box3(c,X(.12),Y(.8),W*.46,W*.1,S*.2,S*.02,'#9aa0a8','#7d868f',0);for(const f of [.12,.58])seg(c,P(X(f),Y(.9),0),P(X(f),Y(.9),S*.2),'#555',lw2);for(let k=0;k<7;k++){const bx=X(.15+k*.06);seg(c,P(bx,Y(.83),S*.03),P(bx,Y(.88),S*.03),['#e5484d','#3d8bfd','#f5c518','#2b2f36','#3fb85c'][k%5],Math.max(1,S*.03))}});
   for(const [fx,fy] of [[.85,.85],[.62,.75]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.15));kids(5,.25)}
  else if(v===8){/* gothic great hall: pale stone with buttresses, pinnacles, tall pointed windows and a big traceried end window */
   D.add(X(.5),Y(.4),()=>{const bx=X(.1),by=Y(.16),bw=W*.8,bd=W*.4,h=W*.3,gs='#ddd3bf';box3(c,bx,by,bw,bd,0,h,gs,shade(gs,-.12),1);
    faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd,n=6;for(let k=0;k<n;k++){const wx=bx+bw*(k+.3)/n,ww=bw*.4/n;c.fillStyle='#6f87a8';c.beginPath();c.moveTo(wx,fy-h*.15);c.lineTo(wx,fy-h*.7);c.lineTo(wx+ww/2,fy-h*.86);c.lineTo(wx+ww,fy-h*.7);c.lineTo(wx+ww,fy-h*.15);c.fill();
      c.strokeStyle='#ddd3bf';c.lineWidth=Math.max(.5,S*.01);c.beginPath();c.moveTo(wx+ww/2,fy-h*.15);c.lineTo(wx+ww/2,fy-h*.78);c.moveTo(wx,fy-h*.45);c.lineTo(wx+ww,fy-h*.45);c.stroke();c.fillStyle=shade(gs,-.2);c.fillRect(bx+bw*k/n-bw*.012,fy-h,bw*.024,h)}});
    for(let k=0;k<=6;k++){const px=bx+bw*k/6-S*.03;box3(c,px,by+bd,S*.06,S*.07,0,h*.8,gs,shade(gs,-.15),0);const ap=P(px+S*.03,by+bd+S*.035,h+W*.1);setM(c,SCR);poly(c,[P(px,by+bd,h*.8),P(px+S*.06,by+bd+S*.07,h*.8),ap],shade(gs,-.08));CURM=null}
    gable(c,bx-S*.01,by-S*.01,bw+S*.02,bd+S*.02,h,W*.16,'#5a6070','#474c5a',gs);
    for(const ex of [0,1]){const px=bx+bw*ex-S*.05;box3(c,px,by-S*.05,S*.1,S*.1,0,h+W*.12,gs,shade(gs,-.12),0);const ap=P(px+S*.05,by,h+W*.3);setM(c,SCR);poly(c,[P(px,by-S*.05,h+W*.12),P(px+S*.1,by+S*.05,h+W*.12),ap],'#5a6070');CURM=null}});
   Rc(c,X(.2),Y(.68),W*.6,W*.24,'#6fc455');for(const f of [.2,.8])D.add(X(f),Y(.8),()=>treeAt(c,X(f),Y(.8),S*.16,1));D.add(X(.5),Y(.8),()=>uStatue(c,X(.5),Y(.8),S));kids(4,.35)}
  else if(v===9){/* botanic garden: a white Victorian glasshouse with a curved roof, beds of flowers, a lily pond and a pergola */
   D.add(X(.5),Y(.3),()=>{const bx=X(.14),by=Y(.1),bw=W*.72,bd=W*.34,h=W*.18;box3(c,bx,by,bw,bd,0,h,'#d9f0f6','#b8dce8',1);
    faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.strokeStyle='#ffffff';c.lineWidth=Math.max(.6,S*.014);for(let k=0;k<=10;k++){c.beginPath();c.moveTo(bx+bw*k/10,fy);c.lineTo(bx+bw*k/10,fy-h);c.stroke()}c.beginPath();c.moveTo(bx,fy-h*.5);c.lineTo(bx+bw,fy-h*.5);c.stroke();c.fillStyle='rgba(70,150,70,.55)';for(let k=0;k<5;k++){c.beginPath();c.arc(bx+bw*(.1+k*.2),fy-h*.2,bw*.06,0,7);c.fill()}});
    cyl(c,X(.5),Y(.27),W*.17,W*.16,'#d9f0f6',1,h);for(let k=0;k<8;k++){const an=k*.785;seg(c,P(X(.5),Y(.27),h+W*.16),P(X(.5)+Math.cos(an)*W*.17,Y(.27)+Math.sin(an)*W*.17,h),'#ffffff',Math.max(.6,S*.012))}sdot(c,P(X(.5),Y(.27),h+W*.17),Math.max(1.2,S*.03),'#ffffff')});
   for(let k=0;k<4;k++){const bx=X(.08+(k%2)*.48),by=Y(.52+(k>>1)*.2);Rc(c,bx,by,W*.36,W*.14,'#7a5235');for(let q=0;q<8;q++)Ci(c,bx+W*.36*(q+.5)/8,by+W*.07+Math.sin(q*2+k)*W*.03,W*.022,['#ff8fa3','#f5c518','#c38bff','#ff6b4a','#ffffff'][(q+k)%5])}
   Ci(c,X(.5),Y(.9),W*.07,'#64b8ec');for(let q=0;q<3;q++)Ci(c,X(.47+q*.03),Y(.89+q%2*.02),W*.012,'#3fb85c');
   D.add(X(.85),Y(.9),()=>{for(const f of [.8,.92])for(const g of [.84,.96])seg(c,P(X(f),Y(g),0),P(X(f),Y(g),S*.22),'#ffffff',lw2);box3(c,X(.79),Y(.83),W*.14,W*.14,S*.22,S*.02,'#ffffff','#ddd',0);Ci(c,X(.86),Y(.9),W*.05,'rgba(80,170,70,.6)')});kids(4,.3)}
  else if(v===10){/* engineering building: modern concrete and glass with solar panels, a wind sensor mast and an outdoor amphitheatre */
   D.add(X(.5),Y(.3),()=>{const bx=X(.06),by=Y(.08),bw=W*.88,bd=W*.36,h=W*.26;box3(c,bx,by,bw,bd,0,h,'#d4d6d8','#b4b8bc',1);
    faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;for(let r=0;r<3;r++){c.fillStyle='#5f8fb3';c.fillRect(bx+bw*.04,fy-h*(r+1)/3+h*.06,bw*.92,h*.2);c.fillStyle='rgba(255,255,255,.35)';for(let q=0;q<12;q++)c.fillRect(bx+bw*(.04+q*.077),fy-h*(r+1)/3+h*.06,Math.max(.5,S*.008),h*.2)}c.fillStyle='#e5484d';c.fillRect(bx+bw*.08,fy-h,bw*.12,h)});
    box3(c,bx,by,bw,bd,h,S*.02,'#9aa0a8','#7d868f',0);for(let q=0;q<5;q++)box3(c,bx+bw*(.08+q*.18),by+bd*.2,bw*.14,bd*.6,h+S*.02,S*.03,'#2a3b52','#1f2b3d',0);
    const m=P(X(.86),Y(.2),h+W*.3);seg(c,P(X(.86),Y(.2),h),m,'#9aa0a8',lw2);scr(c,()=>{c.strokeStyle='#555';c.lineWidth=lw2;const a=t*4;c.beginPath();c.moveTo(m[0]-Math.cos(a)*S*.08,m[1]);c.lineTo(m[0]+Math.cos(a)*S*.08,m[1]);c.stroke()})});
   setM(c,GM);for(let k=0;k<4;k++){c.strokeStyle=k%2?'#c9c1b2':'#e0d8c8';c.lineWidth=W*.035;c.beginPath();c.arc(X(.5),Y(.98),W*(.12+k*.07),Math.PI*1.1,Math.PI*1.9);c.stroke()}CURM=null;Rc(c,X(.44),Y(.86),W*.12,W*.08,'#b8a88a');kids(6,.22)}
  else{/* bell tower quad: a tall campanile with an open belfry and swinging bell, hedged lawns, crossing paths and an arcade */
   Rc(c,X(.08),Y(.08),W*.84,W*.84,'#6fc455');setM(c,GM);c.strokeStyle='#e9dcc0';c.lineWidth=W*.06;c.beginPath();c.moveTo(X(.08),Y(.08));c.lineTo(X(.92),Y(.92));c.moveTo(X(.92),Y(.08));c.lineTo(X(.08),Y(.92));c.stroke();CURM=null;
   for(const [fx,fy,fw,fd] of [[.08,.08,.84,.03],[.08,.89,.36,.03],[.56,.89,.36,.03],[.08,.08,.03,.84],[.89,.08,.03,.84]])D.add(X(fx+fw/2),Y(fy+fd/2),()=>box3(c,X(fx),Y(fy),W*fw,W*fd,0,S*.08,'#3f8f3a','#2f7a30',0));
   for(const [fx,fy] of [[.25,.5],[.75,.5],[.5,.25]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.14,fx===.5?1:0));
   D.add(X(.5),Y(.55),()=>{const tw=W*.12,bx=X(.5)-tw/2,by=Y(.5)-tw/2,h=W*.62,br2=tc_('#a8503c');box3(c,bx,by,tw,tw,0,h*.75,br2,shade(br2,-.12),1);
    faceDo(c,bx,by,tw,tw,()=>{const fy=by+tw;c.fillStyle=UNI.stone;for(const z of [.25,.5,.75])c.fillRect(bx,fy-h*z,tw,Math.max(1,S*.02));c.fillStyle='#f3e6c4';c.fillRect(bx+tw*.4,fy-h*.45,tw*.2,h*.12)});
    for(const [ex,ey] of [[0,0],[1,0],[0,1],[1,1]])box3(c,bx+tw*ex*.8,by+tw*ey*.8,tw*.2,tw*.2,h*.75,h*.13,UNI.stone,shade(UNI.stone,-.12),0);
    const sw=Math.sin(t*2)*S*.025;sdot(c,P(X(.5)+sw,Y(.5),h*.8),Math.max(1.5,S*.05),'#c9a227');box3(c,bx-S*.01,by-S*.01,tw+S*.02,tw+S*.02,h*.88,S*.03,UNI.stone,shade(UNI.stone,-.12),0);
    const ap=P(X(.5),Y(.5),h+W*.1);setM(c,SCR);for(const [a2,b2] of [[[bx,by],[bx+tw,by]],[[bx+tw,by],[bx+tw,by+tw]],[[bx+tw,by+tw],[bx,by+tw]],[[bx,by+tw],[bx,by]]])poly(c,[P(a2[0],a2[1],h*.91),P(b2[0],b2[1],h*.91),ap],'#4a7a6a');CURM=null;sdot(c,ap,Math.max(1,S*.025),'#d4a017')});
   for(const [fx,fy] of [[.3,.7],[.7,.3]])D.add(X(fx),Y(fy),()=>uBench(c,X(fx),Y(fy),S));for(const [fx,fy] of [[.2,.2],[.8,.8]])D.add(X(fx),Y(fy),()=>uLamp(c,X(fx),Y(fy),S,t));kids(5,.3)}}
function drawUniversityBuilding(c,x,y,W,S,t){
lot(c,x,y,W,'#64c94c');setM(c,GM);c.strokeStyle='#e9dcc0';c.lineWidth=W*.05;c.beginPath();c.moveTo(x+W*.5,y+W);c.lineTo(x+W*.5,y+W*.45);c.moveTo(x+W*.08,y+W*.92);c.lineTo(x+W*.92,y+W*.62);c.moveTo(x+W*.92,y+W*.92);c.lineTo(x+W*.08,y+W*.62);c.stroke();CURM=null;
  for(let k=0;k<10;k++){const an=k*.628;Ci(c,x+W*.5+Math.cos(an)*W*.1,y+W*.77+Math.sin(an)*W*.07,W*.018,['#ff8fa3','#f5c518','#ff6b4a','#c38bff','#ffffff'][k%5])}
  Ci(c,x+W*.5,y+W*.77,W*.065,'#bfb6a5');Ci(c,x+W*.5,y+W*.77,W*.05,'#64b8ec');const D=createDrawQueue(),sd=hh(x*7+y,77);
  D.add(x+W*.5,y+W*.77,()=>{cyl(c,x+W*.5,y+W*.77,W*.012,W*.05,UNI.stone,0,0);const j=Math.abs(Math.sin(t*3))*W*.03;sdot(c,P(x+W*.5,y+W*.77,W*.07+j),Math.max(1.2,W*.012),'#e6f6ff')});
  /* two wings and a taller central hall with a columned portico */
  D.add(x+W*.17,y+W*.3,()=>uRange(c,x+W*.04,y+W*.12,W*.26,W*.36,W*.22,W,S,sd,1,0));D.add(x+W*.83,y+W*.3,()=>uRange(c,x+W*.7,y+W*.12,W*.26,W*.36,W*.22,W,S,sd+1,1,0));
  D.add(x+W*.5,y+W*.24,()=>{uRange(c,x+W*.3,y+W*.06,W*.4,W*.32,W*.3,W,S,sd+2,0,1);const py=y+W*.4,ch=W*.2;box3(c,x+W*.33,py-W*.02,W*.34,W*.06,0,W*.012,UNI.stone,shade(UNI.stone,-.12),0);
   for(let k=0;k<6;k++)cyl(c,x+W*(.35+k*.06),py+W*.01,W*.012,ch,'#fbfbf6',0,W*.012);box3(c,x+W*.33,py-W*.02,W*.34,W*.05,ch,W*.03,UNI.stone,shade(UNI.stone,-.12),0);
   faceDo(c,x+W*.33,py-W*.02,W*.34,W*.05,()=>{const fy=py+W*.03,z=ch+W*.03;c.fillStyle=UNI.stone;c.beginPath();c.moveTo(x+W*.33,fy-z);c.lineTo(x+W*.67,fy-z);c.lineTo(x+W*.5,fy-z-W*.07);c.fill();c.strokeStyle=shade(UNI.stone,-.25);c.lineWidth=Math.max(.6,W*.004);c.stroke();c.fillStyle='#d4a017';c.beginPath();c.arc(x+W*.5,fy-z-W*.025,W*.012,0,7);c.fill()})});
  /* clock tower with belfry, clock faces, spire, gold finial and a flag */
  const tx=x+W*.45,ty=y+W*.14,tw=W*.1,th=W*.72;D.add(tx+tw/2,ty+tw/2,()=>{const s2=tc_('#efe3d3');box3(c,tx,ty,tw,tw,0,th,s2,shade(s2,-.12),1);
   faceDo(c,tx,ty,tw,tw,()=>{const fy=ty+tw;c.fillStyle=shade(s2,-.18);for(const z of [.3,.55,.8])c.fillRect(tx,fy-th*z,tw,Math.max(1,W*.006));c.fillStyle='#ffffff';c.beginPath();c.arc(tx+tw/2,fy-th*.66,tw*.32,0,7);c.fill();c.strokeStyle='#5b4636';c.lineWidth=Math.max(.8,W*.005);c.stroke();
    const an=t*.2;c.strokeStyle='#222';c.beginPath();c.moveTo(tx+tw/2,fy-th*.66);c.lineTo(tx+tw/2+Math.cos(an)*tw*.22,fy-th*.66+Math.sin(an)*tw*.22);c.moveTo(tx+tw/2,fy-th*.66);c.lineTo(tx+tw/2,fy-th*.66-tw*.16);c.stroke();
    c.fillStyle='#3a2a20';for(const f of [.22,.58]){c.fillRect(tx+tw*f,fy-th*.95,tw*.2,th*.1);c.beginPath();c.arc(tx+tw*(f+.1),fy-th*.95,tw*.1,Math.PI,0);c.fill()}c.fillStyle='#f3e6c4';c.fillRect(tx+tw*.4,fy-th*.4,tw*.2,th*.12)});
   for(const [ex,ey] of [[0,0],[1,0],[0,1],[1,1]])box3(c,tx+tw*ex*.8,ty+tw*ey*.8,tw*.2,tw*.2,th,W*.04,s2,shade(s2,-.12),0);
   const ap=P(tx+tw/2,ty+tw/2,th+W*.22);setM(c,SCR);for(const [a2,b2] of [[[tx,ty],[tx+tw,ty]],[[tx+tw,ty],[tx+tw,ty+tw]],[[tx+tw,ty+tw],[tx,ty+tw]],[[tx,ty+tw],[tx,ty]]])poly(c,[P(a2[0],a2[1],th),P(b2[0],b2[1],th),ap],'#4a4e57');CURM=null;
   const fp=P(tx+tw/2,ty+tw/2,th+W*.3);seg(c,ap,fp,'#9aa0a8',Math.max(1,W*.004));sdot(c,ap,Math.max(1.2,W*.01),'#d4a017');const wv=Math.sin(t*3)*W*.008;scr(c,()=>{c.fillStyle='#8c1d2b';c.beginPath();c.moveTo(fp[0],fp[1]);c.lineTo(fp[0]+W*.05,fp[1]+W*.012+wv);c.lineTo(fp[0],fp[1]+W*.025);c.fill()})});
  for(const [fx,fy] of [[.14,.6],[.86,.58],[.2,.92],[.8,.94]])D.add(x+W*fx,y+W*fy,()=>treeAt(c,x+W*fx,y+W*fy,W*.06));
  for(const [fx,fy] of [[.44,.56],[.56,.56],[.44,.97],[.56,.97],[.3,.75],[.7,.75]])D.add(x+W*fx,y+W*fy,()=>uLamp(c,x+W*fx,y+W*fy,S,t));
  for(const [fx,fy] of [[.36,.86],[.64,.86],[.36,.66],[.64,.66]])D.add(x+W*fx,y+W*fy,()=>uBench(c,x+W*fx,y+W*fy,S));
  D.add(x+W*.5,y+W*.6,()=>uStatue(c,x+W*.5,y+W*.6,S));
  for(let k=0;k<8;k++){const p=(t*.05+k/8)%1,px=x+W*(.5+(k%2?1:-1)*.36*p),py=y+W*(.92-.3*p);D.add(px,py,()=>{sdot(c,P(px,py,W*.012),Math.max(1,W*.009),['#e5484d','#3d8bfd','#f5c518','#7a5cd6','#3fb85c','#2b2f36'][k%6]);sdot(c,P(px,py,W*.025),Math.max(.8,W*.007),'#f1c27d')})}D.run();
}
