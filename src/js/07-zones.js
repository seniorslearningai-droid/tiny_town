const APN=[0,30,48,60,84];
function portCap(C){if(C.type>=3){const a=C.tiles.length;return a>=36?4:a>=25?3:a>=16?2:a>=9?1:0}if(C.type===1){const a=C.tiles.length,W=C.W-2,L=C.L-2;if(L<4||W<2)return 0;let k=0;for(let s2=1;s2<=4;s2++)if(a>=APN[s2]&&(s2<2||W>=3))k=s2;return k}
 if(!C.quay.length)return 0;const a=C.tiles.length;return a>=20?4:a>=12?3:a>=6?2:a>=2?1:0}
const PGATE={1:[0,0,600,2500,7000],2:[0,0,500,2000,6000],3:[0,1500,4000,9000,20000],4:[0,1500,4000,9000,18000],5:[0,3000,7000,14000,30000],6:[0,1000,3000,8000,16000],7:[0,2000,5000,11000,22000],8:[0,0,0,0,0],9:[0,0,0,0,0],10:[0,0,0,0,0],11:[0,0,0,0,0]},PWAIT=[0,3,18,24,36],UWAIT=[0,1,3,5,7];
function portHint(C){const cap=portCap(C),s=C.stage,nm=PNAME[C.type];
 if(s>=4)return C.type>=3?['','','','Fully grown. Students come from all over the country.','Fully grown. Visitors come from far away to see the animals.','Fully grown. Tourists pour in for the rides.','Fully grown. High rollers fly in from all over.','Fully grown. Big games fill the city with fans.'][C.type]||'Fully grown: running at full output.':'Fully grown. Planes and ships keep the town busy.';
 if(C.rd>5)return 'Needs a road within 5 tiles.';if(!C.pw&&C.type!==8)return 'Needs power.';
 if(C.type>=3&&cap<=s)return C.tiles.length<9?'Make the zone at least 3x3 to open.':'Make the zone bigger to grow: the next stage needs '+[9,16,25,36][s]+' squares (now '+C.tiles.length+').';
 if(C.type>=3&&PGATE[C.type][s+1]>st.pop)return nm[s+1]+' needs '+PGATE[C.type][s+1].toLocaleString('en-US')+' people.';
 if(cap<=s)return C.type===1?((C.L<6||C.W<(s>=1?5:4))?'Make the zone at least 6 tiles long and '+(s>=1?5:4)+' wide (the outer ring is a fenced grass buffer).':'Make the zone bigger to grow: '+nm[s+1]+' needs '+APN[s+1]+' squares (now '+C.tiles.length+').'):(!C.quay.length?'Must touch the water.':'Make the zone bigger to grow into a '+nm[s+1].toLowerCase()+'.');
 const need=PGATE[C.type][s+1];if(need>st.pop&&C.type===1)return nm[s+1]+' needs '+need.toLocaleString('en-US')+' people.';
 return C.cons?'Under construction!':'Growing: '+nm[s+1].toLowerCase()+' coming soon.'}
function portGrow(pop,ji){for(const C of PCOMP){if(C.cons||C.rd>5||(!C.pw&&C.type!==8))continue;const cap=portCap(C);if(C.stage>=cap)continue;const s=C.stage+1;
  const gate=C.type===2?pop+ji*3:pop;if(gate<PGATE[C.type][s]||C.age<(C.type>=8?UWAIT:PWAIT)[s]||Math.random()>.18)continue;
  for(const j of C.tiles){lv[j]=s;cons[j]=4+s*2;age[j]=0}C.stage=s;C.cons=4+s*2;
  news(C.type>=3?{8:['','A power station starts up in the power zone.','The power zone grows into a power plant.','More generators come online in the power zone.','The power zone is now a huge power park!'],9:['','A water station starts pumping.','The water zone grows into a waterworks.','The waterworks adds reservoirs and towers.','The water zone is now a huge waterworks!'],11:['','A waste station opens.','The waste center expands treatment capacity.','The waste works adds recycling and composting.','The city now has a major waste complex!'],3:['','A college opens its doors round a green quad!','The college becomes a university, with new lecture halls and labs!','The university campus keeps growing!','We have a grand university, famous far and wide!'],4:['','A small animal park opens. Children love it!','The animal park grows into a proper zoo!','The zoo adds new enclosures: it is now a city zoo!','The zoo becomes a safari zoo with animals from every continent!'],6:['','A card club opens its doors. Place your bets!','The card club grows into a real casino!','Our casino becomes a resort with a hotel and a show!','A whole casino strip lights up the night!'],7:['','A sports ground opens: the first match is on!','The sports ground grows into a stadium!','The stadium becomes a sports park with arenas and pitches!','We have a mega stadium complex. Fans pour in on game day!'],5:['','A funfair opens with its first rides!','The funfair grows into a theme park!','New roller coasters: our theme park is getting big!','The theme park is now a mega resort park. Tourists pour in!']}[C.type][s]:C.type===1?['','A grass airstrip opens. Small planes are flying in!','Our airport gets a paved runway and a terminal!','Jets arrive: the airport is now a city airport!','The airport goes international!'][s]:['','Fishing boats tie up at the new dock.','A cargo wharf opens with its first crane!','Container ships arrive: we have a container port!','The port is now a mega port!'][s])}}

/* ---------- university, zoo and theme park zones: they grow in stages like the ports ---------- */
const zScale=C=>C.stage/4*Math.min(1.8,Math.max(.6,Math.sqrt(C.tiles.length/16)));
function zoneFx(){for(const C of PCOMP){if(C.type<3||!C.stage)continue;const d=C.type>=8?utilFx(C):B[PZK[C.type]];let sx=0,sy=0;for(const j of C.tiles){sx+=j%COLS+.5;sy+=((j/COLS)|0)+.5}const n=C.tiles.length,cx=sx/n,cy=sy/n;
 const sz=Math.min(1.7,Math.max(.8,Math.sqrt(n/16))),r=d.r*(.7+.1*C.stage)*sz,k=.45+.15*C.stage;for(const f in d.fx)(d.soft?stampSoft:stamp)(M[f],cx,cy,r,d.fx[f]*k)}}
/* split the zone into squares: one main attraction first, then smaller ones; leftover squares become paths and gardens */
/* a mega zoo (64 squares or more) is laid out like a big real zoo: two main paths cross it, and each quarter is a themed area with its own animals */
/* each area has its own exhibits and none is shared, so a mega zoo shows each exhibit once (its showpiece first) */
const ZAREA=[{n:'AFRICA',col:'#e8a91c',v:[13,0,1,6,10,19,26,24,20]},{n:'ASIA & AUSTRALIA',col:'#e5484d',v:[11,7,9,25,18,3]},{n:'OCEANS',col:'#3d8bfd',v:[16,2,4,15,21,8]},{n:'AMERICAS',col:'#3fb85c',v:[17,22,23,14,12,27,5]}];
const zArea=(C,x,y)=>ZAREA[((x>C.zq.mx?1:0)+(y>C.zq.my?2:0)+C.zq.rot)%4];
/* the main paths of a mega zoo: lamps with banners in the colour of the area beside them, benches, kiosks and visitors; where they cross, a fountain and a signpost to the four areas */
function zooPath(c,C,i,px,py,S,t){const x=i%COLS,y=(i/COLS)|0,{mx,my}=C.zq;
 if(x===mx&&y===my){cyl(c,px+S*.5,py+S*.5,S*.34,S*.06,'#cfd6dc');cyl(c,px+S*.5,py+S*.5,S*.28,S*.02,'#64b8ec',0,S*.06);cyl(c,px+S*.5,py+S*.5,S*.06,S*.2,'#e9eef2',0,S*.06);const j=Math.abs(Math.sin(t*3))*S*.1;sdot(c,P(px+S*.5,py+S*.5,S*.3+j),Math.max(1.2,S*.035),'#e6f6ff');
  const sx=px+S*.85,sy=py+S*.85;seg(c,P(sx,sy,0),P(sx,sy,S*.5),'#6b4a30',Math.max(1,S*.03));[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b],k)=>{const A=zArea(C,mx+a,my+b),q=P(sx,sy,S*(.46-k*.09));scr(c,()=>{/* the area's name only shows when zoomed in far enough to read it; otherwise just its coloured flag */const big=S>=55,fs=S*.075;c.font='700 '+fs+'px Fredoka';const bw=big?Math.max(S*.3,c.measureText(A.n).width+S*.06):S*.3,bh=big?fs*1.4:S*.07;c.fillStyle=A.col;c.fillRect(q[0]+(a<0?-bw:0),q[1]-bh/2,bw,bh);if(!big)return;c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(A.n,q[0]+(a<0?-bw/2:bw/2),q[1]+fs*.05)})});return}
 const vert=x===mx,A1=vert?zArea(C,x-1,y):zArea(C,x,y-1),A2=vert?zArea(C,x+1,y):zArea(C,x,y+1),k=hh(i,84);
 for(const [f,A] of [[.1,A1],[.9,A2]])if((x+y)%2===0){const lx=vert?px+S*f:px+S*.5,ly=vert?py+S*.5:py+S*f;uLamp(c,lx,ly,S,t);const q=P(lx,ly,S*.32);scr(c,()=>{c.fillStyle=A.col;c.fillRect(q[0]+S*.01,q[1]-S*.02,S*.06,S*.1)})}
 if(k<.25){const bx=vert?px+S*.12:px+S*.4,by=vert?py+S*.4:py+S*.12;box3(c,bx,by,S*.2,S*.2,0,S*.18,'#ffffff','#e8eef2',1);box3(c,bx-S*.02,by-S*.02,S*.24,S*.24,S*.18,S*.04,A1.col,shade(A1.col,-.2),0)}else if(k<.5)uBench(c,vert?px+S*.12:px+S*.5,vert?py+S*.5:py+S*.12,S);
 for(let q=0;q<2;q++){const u=((t*.05*(q?1:-1)+hh(i+q,85))%1+1)%1,wx=vert?px+S*(.38+q*.24):px+u*S,wy=vert?py+u*S:py+S*(.38+q*.24);zPpl(c,wx,wy,S,CROWD[(i+q)%CROWD.length])}}
/* a picnic spot: tables with benches on the grass, umbrellas, a barbecue and families */
function zPicnic(c,px,py,S,t,i){Rc(c,px+S*.04,py+S*.04,S*.92,S*.92,'#7fcf5f');for(const [fx,fy] of [[.28,.3],[.7,.62]]){const tx=px+S*fx,ty=py+S*fy;box3(c,tx-S*.14,ty-S*.13,S*.28,S*.04,0,S*.05,'#a0703f','#7d5530',0);box3(c,tx-S*.14,ty+S*.09,S*.28,S*.04,0,S*.05,'#a0703f','#7d5530',0);box3(c,tx-S*.14,ty-S*.07,S*.28,S*.14,S*.09,S*.02,'#b8844f','#8a5f3a',0);zUmb(c,tx,ty,S*.5,['#e5484d','#3d8bfd','#f5c518'][(i+fx*10|0)%3],t);for(let q=0;q<2;q++)zPpl(c,tx-S*.08+q*S*.16,ty+S*.16,S,CROWD[(i+q)%CROWD.length])}
 box3(c,px+S*.68,py+S*.18,S*.1,S*.1,0,S*.1,'#2b2f36','#1d2026',0);for(let q=0;q<3;q++){const pp=P(px+S*.73,py+S*.22,S*.14+((t*.6+q/3)%1)*S*.3);c.globalAlpha=.4;sdot(c,pp,Math.max(1,S*.03),'#dddddd');c.globalAlpha=1}treeAt(c,px+S*.15,py+S*.82,S*.12)}
function zLayout(C){const set=new Set(C.tiles),used=new Set(),B2=[];C.mainP=null;
 if(C.type===4&&C.tiles.length>=64){let x0=1e9,x1=-1,y0=1e9,y1=-1;for(const j of C.tiles){const x=j%COLS,y=(j/COLS)|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  const mx=(x0+x1)>>1,my=(y0+y1)>>1;C.zq={mx,my,rot:(hh(C.tiles[0],83)*4)|0};C.mainP=new Set();for(const j of C.tiles){const x=j%COLS,y=(j/COLS)|0;if(x===mx||y===my){used.add(j);C.mainP.add(j)}}}const fit=(x,y,k)=>{for(let dy=0;dy<k;dy++)for(let dx=0;dx<k;dx++){const j=T(x+dx,y+dy);if(j<0||x+dx>=COLS||!set.has(j)||used.has(j))return false}return true};
 const take=(x,y,k)=>{const b={x,y,k,tiles:[]};for(let dy=0;dy<k;dy++)for(let dx=0;dx<k;dx++){const j=T(x+dx,y+dy);used.add(j);b.tiles.push(j)}B2.push(b)};
 const ord=[...C.tiles].sort((a,b)=>a-b);let main=0;const n0=C.tiles.length,mk=C.type>=6?(n0>=64?[6,5,4,3]:n0>=36?[5,4,3]:[4,3]):C.mainP?[3]:[4,3];for(const k of mk)if(!main)for(const j of ord){const x=j%COLS,y=(j/COLS)|0;if(fit(x,y,k)){take(x,y,k);main=1;break}}
 for(const k of [3,2])for(const j of ord){const x=j%COLS,y=(j/COLS)|0;if(fit(x,y,k)&&(k===2||hh(j,77)<.5))take(x,y,k)}
 B2.forEach((b,n)=>{b.main=n===0;b.v=(hh(b.x*31+b.y*17,78)*6)|0});const mods=B2.slice(1);const NV=C.type===4&&mods.length>=6?(C.mainP?18:16):C.type===11?20:C.type===3||C.type===4||C.type===5?12:C.type>=6?8:6;mods.forEach((b,n)=>{b.v=(n+((hh(C.tiles[0],79)*NV)+rbn[b.tiles[0]]|0))%NV;// Interleave treatment modules (12-19) with solid waste modules (0-11).
  if(C.type===11)b.v=(b.v*9)%20;
  b.redo=rdv[b.tiles[0]]>0});
 if(C.mainP){const cnt=new Map();for(const b of mods){const A=zArea(C,b.x+(b.k-1)/2,b.y+(b.k-1)/2),n=cnt.get(A)||0;cnt.set(A,n+1);const m=n+rbn[b.tiles[0]];b.v=A.v[m<A.v.length?m:1+(m-1)%(A.v.length-1)]}}
 const built=C.stage?1+Math.ceil(mods.length*(C.stage-1)/3):0;C.blocks=B2;C.bAt=new Map();B2.forEach((b,n)=>{b.on=n<built;for(const j of b.tiles)C.bAt.set(j,b)})}
const ZGR={8:['#b9bcb4','#d9d2c0'],9:['#a9cfe0','#d9d2c0'],10:['#a8b48a','#d9d2c0'],11:['#b8a98a','#d9d2c0'],3:['#7fcf5f','#e9dcc0'],4:['#d8bd68','#b9773f'],5:['#8bd46a','#e8d5b0'],6:['#5b4a7a','#d9c38a'],7:['#8fcf6a','#c9ccd1']},ZEM={8:['#fff3c4','#c99a00'],9:['#dff1fb','#2a8fd0'],10:['#e8eedb','#6b7a3a'],11:['#efe6d6','#8a6a3a'],3:['#dde8f6','#3d6fb8'],4:['#f6e7bf','#b9773f'],5:['#fbe3ef','#d6457a'],6:['#efe3fb','#7a3fbf'],7:['#e3f1fb','#2a6cd0']};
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
/* theme park helpers */
const TPC=['#e5484d','#3d8bfd','#f5c518','#3fb85c','#7a5cd6','#f28c28','#ffffff','#14a3a3'];
function tpCrowd(c,cx,cy,rx,ry,n,t,sd,S){for(let k=0;k<n;k++){const sp=.25+hh(sd+k,700)*.3,an=t*sp*(k%2?1:-1)+hh(sd+k,701)*6.3,px=cx+Math.cos(an)*rx*(.4+.6*hh(sd+k,702)),py=cy+Math.sin(an)*ry*(.4+.6*hh(sd+k,703));sdot(c,P(px,py,S*.04),Math.max(1,S*.03),TPC[(sd+k)%TPC.length]);sdot(c,P(px,py,S*.08),Math.max(.8,S*.022),'#f1c27d')}}
function tpQueue(c,x,y,w,d,S,t,sd){Rc(c,x,y,w,d,'#d6cdbd');const rows=Math.max(2,Math.round(d/(S*.1)));for(let r=1;r<rows;r++){const ry=y+d*r/rows;seg(c,P(r%2?x:x+w*.15,ry,S*.06),P(r%2?x+w*.85:x+w,ry,S*.06),'#9aa0a8',Math.max(.6,S*.012))}
 for(let k=0;k<rows*3;k++){const r=k%rows,f=((k*.37+t*.05)%1),px=x+w*(.08+.84*f),py=y+d*(r+.5)/rows;sdot(c,P(px,py,S*.04),Math.max(.9,S*.026),TPC[(sd+k)%TPC.length]);sdot(c,P(px,py,S*.07),Math.max(.7,S*.019),'#f1c27d')}}
function tpKiosk(c,x,y,S,col,kind){box3(c,x,y,S*.22,S*.16,0,S*.16,'#ffffff','#e6e6e6',1);faceDo(c,x,y,S*.22,S*.16,()=>{c.fillStyle='rgba(43,47,54,.8)';c.fillRect(x+S*.03,y+S*.16-S*.12,S*.16,S*.06)});for(let k=0;k<4;k++)box3(c,x-S*.01+k*S*.06,y-S*.01,S*.06,S*.2,S*.16,S*.03,k%2?'#ffffff':col,k%2?'#e6e6e6':shade(col,-.2),0);
 if(kind===1){const p=P(x+S*.11,y+S*.08,S*.32);sdot(c,p,Math.max(2,S*.07),'#f5c518');sdot(c,P(x+S*.11,y+S*.08,S*.36),Math.max(1.2,S*.04),'#e5484d')}else if(kind===2){const p=P(x+S*.11,y+S*.08,S*.3);sdot(c,p,Math.max(2,S*.06),'#ff8fa3')}}
function tpLamp(c,x,y,S,t){seg(c,P(x,y,0),P(x,y,S*.34),'#2b2f36',Math.max(1,S*.025));sdot(c,P(x,y,S*.36),Math.max(1.3,S*.045),'#ffe9a8');for(const s2 of [-1,1])sdot(c,P(x+s2*S*.05,y,S*.26),Math.max(1.2,S*.04),'#ff8fa3')}
function zGround(c,C,i,px,py,S){if(!C.stage){const [f,s2]=ZEM[C.type];Rc(c,px,py,S+.5,S+.5,f);c.strokeStyle=s2;c.lineWidth=Math.max(1,S*.06);c.setLineDash([S*.15,S*.1]);setM(c,GM);c.strokeRect(px+S*.12,py+S*.12,S*.76,S*.76);c.setLineDash([]);CURM=null;return}
 const [g,p]=ZGR[C.type];Rc(c,px,py,S+.5,S+.5,g);const b=C.bAt.get(i);if(b&&b.on)return;
 if(C.mainP&&C.mainP.has(i)){Rc(c,px,py,S+.5,S+.5,'#e9dcb8');const x=i%COLS,y=(i/COLS)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const j=T(x+dx,y+dy);if(j>=0&&C.mainP.has(j))continue;Rc(c,dx>0?px+S*.94:px,dy>0?py+S*.94:py,dx?S*.06:S+.5,dy?S*.06:S+.5,'#7fc65a')}if((x+y)%2)Rc(c,px+S*.3,py+S*.3,S*.4,S*.4,'#e2d2a8');return}const x=i%COLS,y=(i/COLS)|0,inn=(dx,dy)=>{const j=T(x+dx,y+dy);return j>=0&&PCI[j]===PCI[i]};
 Rc(c,px+S*.38,py+S*.38,S*.24,S*.24,p);if(inn(1,0))Rc(c,px+S*.5,py+S*.38,S*.5+.5,S*.24,p);if(inn(-1,0))Rc(c,px,py+S*.38,S*.5,S*.24,p);if(inn(0,1))Rc(c,px+S*.38,py+S*.5,S*.24,S*.5+.5,p);if(inn(0,-1))Rc(c,px+S*.38,py,S*.24,S*.5,p)}
/* a brick campus wall with stone caps round the university, with gate piers where it meets a road */
function zWall(c,C,i,px,py,S,front){const x=i%COLS,y=(i/COLS)|0,h=S*.16,e=0,tk=S*.05;
 for(const [dx,dy] of [[0,-1],[1,0],[0,1],[-1,0]]){const j=T(x+dx,y+dy);if(j>=0&&PCI[j]===PCI[i])continue;const fr=j<0||DEP[j]>DEP[i];if(fr!==front)continue;
  const ax=dx>0?px+S-e-tk:dx<0?px+e:px,ay=dy>0?py+S-e-tk:dy<0?py+e:py,w=dx?tk:S,d=dy?tk:S;
  if(j>=0&&kind[j]===1&&hh(i,621)<.5){for(const f of [.2,.8]){const gx=dx?ax:px+S*f-tk,gy=dy?ay:py+S*f-tk;box3(c,gx,gy,tk*2,tk*2,0,h*1.6,'#e9e1cf','#b8643f',0);box3(c,gx-S*.01,gy-S*.01,tk*2+S*.02,tk*2+S*.02,h*1.6,S*.03,'#f2ecdf','#d9d1c2',0)}continue}
  box3(c,ax,ay,w,d,0,h,'#e9e1cf','#b8643f',0);box3(c,ax-(dx?S*.01:0),ay-(dy?S*.01:0),w+(dx?S*.02:0),d+(dy?S*.02:0),h,S*.025,'#f2ecdf','#d9d1c2',0)}}
function zObj(c,C,i,px,py,S,t){if(!C.stage)return;const b=C.bAt.get(i),inB=C.type===3&&b&&b.on;if(C.type===3)zWall(c,C,i,px,py,S,false);zObj2(c,C,i,px,py,S,t);if(C.type===3&&!inB)zWall(c,C,i,px,py,S,true);
 if(inB&&i===frontT(b.x,b.y,b.k,b.k))for(const fr of [true])for(const j of b.tiles)zWall(c,C,j,(j%COLS)*S,((j/COLS)|0)*S,S,fr)}
function zObj2(c,C,i,px,py,S,t){const b=C.bAt.get(i);
 if(b&&b.on){if(i!==frontT(b.x,b.y,b.k,b.k))return;const x=b.x*S,y=b.y*S,W=b.k*S;if(b.redo||C.cons&&b===C.blocks[Math.min(C.blocks.length-1,C.blocks.filter(q=>q.on).length-1)]){zBuild(c,x,y,W,S,t);return}
  if(b.main){if(C.type===3){Rc(c,x,y,W,W,'#7fcf5f');bld(c,'univ',x+S*.07,y+S*.07,S,t,-1,W-S*.14)}else bld(c,C.type>=8?utilMain(C):PZK[C.type],x,y,S,t,-1,W);return}zMod(c,C.type,b.v,x,y,W,S,t,b.x*7+b.y);return}
 if(b&&!b.on){if(i===frontT(b.x,b.y,b.k,b.k)){const x=b.x*S,y=b.y*S,W=b.k*S;Rc(c,x+S*.08,y+S*.08,W-S*.16,W-S*.16,'#c9b98a');yardFence(c,x,y,W,W,S,5,x+W*.4,x+W*.6)}return}
 if(C.type===4&&C.mainP){if(C.mainP.has(i)){zooPath(c,C,i,px,py,S,t);return}if(hh(i,82)<.45){zPicnic(c,px,py,S,t,i);return}}
 const v=hh(i,81),cx=px+S*.18,cy=py+S*.2;if(C.type===3){
  if(v<.3){treeAt(c,cx,cy,S*.14);uLamp(c,px+S*.8,py+S*.8,S,t);shrub(c,px+S*.75,py+S*.25,S*.06)}
  else if(v<.48){treeAt(c,px+S*.2,py+S*.8,S*.12);uBench(c,px+S*.66,py+S*.22,S);uLamp(c,px+S*.85,py+S*.15,S,t);sdot(c,P(px+S*.6,py+S*.22,S*.08),Math.max(1,S*.03),'#3d8bfd')}
  else if(v<.62){for(let k=0;k<5;k++){const bx=px+S*(.62+k*.06);seg(c,P(bx,py+S*.72,S*.03),P(bx,py+S*.84,S*.03),['#e5484d','#3d8bfd','#f5c518','#2b2f36','#3fb85c'][k],Math.max(1,S*.03))}seg(c,P(px+S*.6,py+S*.78,S*.05),P(px+S*.92,py+S*.78,S*.05),'#888',Math.max(.6,S*.012));treeAt(c,cx,cy,S*.12)}
  else if(v<.78){Rc(c,px+S*.12,py+S*.12,S*.3,S*.3,'#6fc455');for(const [fx,fy,fw,fd] of [[.1,.1,.34,.04],[.1,.1,.04,.34]])box3(c,px+S*fx,py+S*fy,S*fw,S*fd,0,S*.07,'#3f8f3a','#2f7a30',0);for(let k=0;k<5;k++)Ci(c,px+S*(.2+k*.04),py+S*.3,S*.02,['#ff8fa3','#f5c518','#c38bff','#ff6b4a','#fff'][k]);treeAt(c,px+S*.78,py+S*.78,S*.12)}
  else if(v<.9){box3(c,px+S*.66,py+S*.2,S*.18,S*.03,0,S*.2,'#6b4428','#4d301c',0);box3(c,px+S*.64,py+S*.18,S*.22,S*.06,S*.2,S*.06,'#8c1d2b','#6b1520',0);treeAt(c,px+S*.22,py+S*.78,S*.12);for(let k=0;k<3;k++){const an=t*.4+k*2+i;sdot(c,P(px+S*(.5+Math.cos(an)*.12),py+S*(.6+Math.sin(an)*.1),S*.06),Math.max(1,S*.03),['#e5484d','#3d8bfd','#f5c518'][k])}}
  else{for(let k=0;k<3;k++)treeAt(c,px+S*(.25+k*.25),py+S*(.3+(k%2)*.4),S*.11,k===1?1:0)}}
 else if(C.type>=8)utilFill(c,C,i,px,py,S,t,v);
 else if(C.type===6){if(v<.3){zPalm(c,cx,cy,S,t);tpLamp(c,px+S*.8,py+S*.8,S,t)}else if(v<.5){Ci(c,px+S*.5,py+S*.5,S*.3,'#bfb6a5');Ci(c,px+S*.5,py+S*.5,S*.25,'#3f8fd0');for(let k=0;k<5;k++){const an=k/5*6.283;seg(c,P(px+S*.5+Math.cos(an)*S*.12,py+S*.5+Math.sin(an)*S*.12,0),P(px+S*.5+Math.cos(an)*S*.12,py+S*.5+Math.sin(an)*S*.12,S*(.1+.12*Math.abs(Math.sin(t*2+k)))),'rgba(220,240,255,.85)',Math.max(.8,S*.02))}}
  else if(v<.68){const sx=px+S*.5,sy=py+S*.5;seg(c,P(sx,sy,0),P(sx,sy,S*.5),'#c9a227',Math.max(1,S*.03));box3(c,sx-S*.15,sy-S*.03,S*.3,S*.06,S*.45,S*.2,'#6b3fa0','#ff5ac8',0);for(let k=0;k<4;k++)sdot(c,P(sx-S*.12+k*S*.08,sy+S*.03,S*.55),Math.max(1,S*.025),(k+(t*5|0))%2?'#fff3a0':'#ff5ac8')}
  else if(v<.84){miniCar(c,px+S*.15,py+S*.4,S*.6,S*.16,'#111111',0);zPpl(c,px+S*.6,py+S*.75,S,'#2b2f36');zPpl(c,px+S*.7,py+S*.78,S,'#e5484d')}
  else{for(let k=0;k<2;k++)zPalm(c,px+S*(.25+k*.5),py+S*(.3+k*.4),S,t)}}
 else if(C.type===7){if(v<.25){treeAt(c,cx,cy,S*.13);tpLamp(c,px+S*.8,py+S*.8,S,t)}else if(v<.45){const tc=zTeam(C.tiles[0]);box3(c,px+S*.2,py+S*.3,S*.6,S*.2,0,S*.2,'#ffffff','#dfe3e7',1);faceDo(c,px+S*.2,py+S*.3,S*.6,S*.2,()=>{c.fillStyle=tc[0];c.fillRect(px+S*.2,py+S*.5-S*.2,S*.6,S*.05);c.fillStyle='#2b3a4a';for(let k=0;k<3;k++)c.fillRect(px+S*(.26+k*.18),py+S*.5-S*.13,S*.1,S*.08)});tpCrowd(c,px+S*.5,py+S*.75,S*.3,S*.12,5,t,i,S)}
  else if(v<.62){const tc=zTeam(C.tiles[0]);box3(c,px+S*.15,py+S*.35,S*.45,S*.22,S*.03,S*.2,tc[0],shade(tc[0],-.2),0);box3(c,px+S*.6,py+S*.35,S*.15,S*.22,S*.03,S*.15,'#f2f2f2','#cfd5db',0);for(const f of [.25,.65])cyl(c,px+S*f,py+S*.57,S*.04,S*.02,'#2b2f36',0,0);zUmb(c,px+S*.3,py+S*.8,S*.45,tc[1],t);tpCrowd(c,px+S*.5,py+S*.8,S*.25,S*.1,4,t,i,S)}
  else if(v<.8){const tc=zTeam(C.tiles[0]);for(let k=0;k<3;k++){const fx=px+S*(.2+k*.3),fy=py+S*.5,b=P(fx,fy,S*.6);seg(c,P(fx,fy,0),b,'#c9ced3',Math.max(.8,S*.015));scr(c,()=>{const wv=Math.sin(t*3+k)*S*.02;c.fillStyle=tc[k%2];c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[0]+S*.16,b[1]+S*.03+wv);c.lineTo(b[0]+S*.16,b[1]+S*.12+wv);c.lineTo(b[0],b[1]+S*.09);c.fill()})}}
  else{tpCrowd(c,px+S*.5,py+S*.5,S*.35,S*.3,8,t,i,S);tpLamp(c,px+S*.15,py+S*.15,S,t)}}
 else if(C.type===4){if(v<.6){treeAt(c,cx,cy,S*.15);shrub(c,px+S*.8,py+S*.78,S*.07)}else{box3(c,px+S*.66,py+S*.12,S*.2,S*.16,0,S*.16,'#e9d8b4','#c9a27a',1);gable(c,px+S*.64,py+S*.1,S*.24,S*.2,S*.16,S*.08,'#3f8f3a','#2f7a30','#c9a27a');treeAt(c,px+S*.2,py+S*.8,S*.12)}}
 else{if(v<.2){treeAt(c,cx,cy,S*.13);shrub(c,px+S*.8,py+S*.8,S*.06,'#ff8fa3');tpLamp(c,px+S*.8,py+S*.2,S,t)}else if(v<.32){tpKiosk(c,px+S*.6,py+S*.15,S,TPC[(i*7)%5],(i%3));tpCrowd(c,px+S*.5,py+S*.6,S*.3,S*.2,4,t,i,S)}else if(v<.4){for(let k=0;k<6;k++)Ci(c,px+S*(.2+k*.1),py+S*.3,S*.035,TPC[k]);treeAt(c,px+S*.75,py+S*.75,S*.12);const mx=px+S*(.5+.25*Math.sin(t*.5+i));sdot(c,P(mx,py+S*.6,S*.1),Math.max(1.8,S*.07),'#f5c518');sdot(c,P(mx,py+S*.6,S*.2),Math.max(1.5,S*.055),'#f5c518')}else if(v<.75){box3(c,px+S*.66,py+S*.12,S*.18,S*.14,0,S*.14,'#ffffff','#e6e6e6',1);box3(c,px+S*.64,py+S*.1,S*.22,S*.18,S*.14,S*.03,'#e5484d','#c33a3f',0);treeAt(c,px+S*.2,py+S*.8,S*.12)}
  else{for(let k=0;k<4;k++){const bx=px+S*(.7+k*.04),by=py+S*.75,bz=S*(.3+.04*Math.sin(t*2+k));seg(c,P(bx,by,S*.06),P(bx,by,bz),'#ffffff',Math.max(.6,S*.01));sdot(c,P(bx,by,bz),Math.max(1.2,S*.04),['#e5484d','#3d8bfd','#f5c518','#3fb85c'][k])}treeAt(c,cx,cy,S*.12)}}}
function zBuild(c,x,y,W,S,t){Rc(c,x+S*.08,y+S*.08,W-S*.16,W-S*.16,'#c9b98a');yardFence(c,x,y,W,W,S,5,x+W*.4,x+W*.6);const h=W*.35;box3(c,x+W*.3,y+W*.3,W*.4,W*.4,0,h*(.4+.1*Math.sin(t*.2)),'#d8d2c4','#bdb6a8',1);
 for(let k=0;k<4;k++)seg(c,P(x+W*(.3+(k&1)*.4),y+W*(.3+(k>>1)*.4),0),P(x+W*(.3+(k&1)*.4),y+W*(.3+(k>>1)*.4),h*.6),'#f2b705',Math.max(1,S*.03));
 seg(c,P(x+W*.8,y+W*.2,0),P(x+W*.8,y+W*.2,W*.6),'#f2b705',Math.max(1.5,S*.05));const a=t*.4;seg(c,P(x+W*.8,y+W*.2,W*.6),P(x+W*(.8-.5*Math.cos(a)),y+W*(.2+.5*Math.sin(a)*.6),W*.6),'#f2b705',Math.max(1,S*.035))}
/* zoo animals drawn as side-view figures that face where they walk: elephant, giraffe, zebra, rhino, lion, lioness, tiger, brown and polar bear, panda, penguin, flamingo, monkey, hippo, crocodile, sheep, goat, pig and parrot */
function zAnimal(c,k,px,py,u,f,t,ph,z){const b=P(px,py,z||0);scr(c,()=>{c.save();c.translate(b[0],b[1]);
 const E=(x,y,rx,ry,col,rot)=>{c.fillStyle=col;c.beginPath();c.ellipse(x*u,y*u,rx*u,ry*u,rot||0,0,7);c.fill()},L=(x0,y0,x1,y1,w,col)=>{c.strokeStyle=col;c.lineWidth=Math.max(1,w*u);c.lineCap='round';c.beginPath();c.moveTo(x0*u,y0*u);c.lineTo(x1*u,y1*u);c.stroke()},
  Q=(x0,y0,cx,cy,x1,y1,w,col)=>{c.strokeStyle=col;c.lineWidth=Math.max(1,w*u);c.lineCap='round';c.beginPath();c.moveTo(x0*u,y0*u);c.quadraticCurveTo(cx*u,cy*u,x1*u,y1*u);c.stroke()},
  wk=Math.sin(t*5+ph)*.05,legs=(xs,y0,len,w,col)=>xs.forEach((x,i)=>L(x+(i%2?wk:-wk),y0,x+(i%2?-wk:wk),y0+len,w,col)),eye=(x,y)=>E(x,y,.025,.025,'#1d2026');
 if(k!=='parrot')E(0,0,k==='croc'?.6:.4,.07,'rgba(0,0,0,.18)');if(k==='peng'||k==='kid')c.rotate(Math.sin(t*6+ph)*.12);c.scale(f<0?-1:1,1);
 if(k==='ele'){const g='#9aa0a8',g2='#80868d';legs([-.3,-.14,.12,.28],-.4,.4,.12,g2);L(-.4,-.55,-.47,-.3,.03,g2);E(0,-.52,.42,.27,g);E(.42,-.64,.2,.2,g);E(.31,-.62,.13,.2,g2);const sw=Math.sin(t*1.5+ph)*.1;Q(.56,-.6,.7,-.35,.62+sw,-.08,.09,g);L(.52,-.5,.63,-.44,.035,'#fffbe8');eye(.48,-.7)}
 else if(k==='gir'){const g='#e8b84a',d='#a8642a',n=Math.sin(t*.8+ph)*.05;legs([-.24,-.12,.14,.26],-.6,.6,.05,'#c4932f');L(-.33,-.7,-.4,-.45,.025,'#c4932f');E(0,-.7,.34,.17,g);L(.22,-.76,.42,-1.5+n,.11,g);E(.5,-1.52+n,.14,.06,g,.25);L(.44,-1.58+n,.43,-1.7+n,.025,d);L(.48,-1.58+n,.48,-1.7+n,.025,d);eye(.5,-1.56+n);
  for(const [x,y] of [[-.2,-.72],[-.05,-.78],[.1,-.7],[.2,-.78],[-.12,-.62],[.05,-.62],[.28,-.95],[.34,-1.15],[.38,-1.35]])E(x,y,.05,.035,d)}
 else if(k==='zeb'){const w='#f4f4f4',d='#1d2026';legs([-.24,-.12,.14,.26],-.4,.4,.06,w);E(0,-.48,.36,.18,w);for(const x of [-.24,-.13,-.02,.09,.2]){const h=.17*Math.sqrt(Math.max(0,1-(x/.36)**2));L(x,-.48-h*.9,x+.03,-.48+h*.6,.035,d)}L(.24,-.56,.4,-.84,.12,w);L(.21,-.62,.36,-.9,.035,d);L(.3,-.68,.36,-.66,.025,d);E(.47,-.84,.13,.06,w,.6);E(.54,-.77,.045,.04,d);L(-.35,-.5,-.42,-.3,.025,d);eye(.44,-.87)}
 else if(k==='rhino'){const g='#9a9590',g2='#7d7873';legs([-.28,-.12,.12,.26],-.3,.3,.11,g2);E(0,-.42,.4,.22,g);E(.42,-.42,.18,.13,g);c.fillStyle='#e8e2d4';c.beginPath();c.moveTo(.5*u,-.5*u);c.lineTo(.56*u,-.72*u);c.lineTo(.6*u,-.48*u);c.fill();E(.36,-.56,.03,.05,g2);eye(.42,-.48)}
 else if(k==='lion'||k==='lioness'||k==='tiger'){const g=k==='tiger'?'#f28c28':'#d9a55a',g2=k==='tiger'?'#c96f1c':'#b9873f';legs([-.26,-.12,.14,.26],-.3,.3,.08,g2);Q(-.34,-.4,-.55,-.55,-.5,-.25,.04,g2);if(k!=='tiger')E(-.5,-.25,.05,.05,'#6b3a1a');E(0,-.38,.36,.16,g);if(k==='tiger'){E(0,-.3,.28,.06,'#fff5e6');for(const x of [-.24,-.12,0,.12,.22])L(x,-.52,x+.04,-.36,.04,'#1d2026')}
  if(k==='lion')E(.34,-.48,.21,.21,'#8a4a1c');E(.38,-.48,.13,.12,g);E(.47,-.44,.06,.05,'#f2d9a8');E(.3,-.58,.04,.04,g2);E(.44,-.58,.04,.04,g2);eye(.42,-.5);if(k==='tiger'){L(.33,-.53,.36,-.45,.02,'#1d2026');L(.41,-.56,.41,-.5,.02,'#1d2026')}}
 else if(k==='bear'||k==='polar'){const g=k==='bear'?'#6b4428':'#f4f4ef',g2=k==='bear'?'#523218':'#d9dbd6';legs([-.26,-.12,.14,.26],-.25,.25,.12,g2);E(0,-.4,.38,.24,g);E(.4,-.52,.16,.15,g);E(.33,-.66,.05,.05,g2);E(.46,-.67,.05,.05,g2);E(.54,-.48,.08,.06,k==='bear'?'#a07850':'#e8e8e2');E(.6,-.5,.03,.025,'#1d2026');eye(.44,-.56)}
 else if(k==='panda'){const w='#f4f4f4',d='#1d2026',ch=Math.sin(t*3+ph)*.03;E(0,-.35,.25,.3,w);E(.12,-.07,.13,.08,d);E(-.12,-.07,.13,.08,d);E(0,-.44,.27,.08,d);L(.15,-.45,.28,-.7+ch,.12,d);L(.3,-.2,.26,-1.0,.035,'#5fae3a');E(.33,-.95,.08,.03,'#7fcf5f',.5);E(.2,-.9,.07,.03,'#7fcf5f',-.5);E(0,-.78+ch,.2,.17,w);E(-.14,-.93+ch,.06,.06,d);E(.14,-.93+ch,.06,.06,d);E(-.07,-.79+ch,.05,.04,d,.5);E(.07,-.79+ch,.05,.04,d,-.5);E(0,-.72+ch,.03,.02,d)}
 else if(k==='peng'){const d='#1d2026';E(.02,0,.08,.03,'#f5a623');E(0,-.32,.13,.3,d);E(.04,-.3,.08,.23,'#ffffff');L(-.1,-.48,-.17,-.22,.05,d);E(.02,-.63,.1,.09,d);c.fillStyle='#f5a623';c.beginPath();c.moveTo(.1*u,-.66*u);c.lineTo(.19*u,-.63*u);c.lineTo(.1*u,-.6*u);c.fill();E(.05,-.66,.025,.025,'#ffffff')}
 else if(k==='flam'){const p='#ff8fb3',bn=Math.sin(t*.7+ph)*.06;L(0,-.55,0,0,.025,'#e27a9a');L(0,-.55,.08,-.35,.025,'#e27a9a');L(.08,-.35,0,-.32,.025,'#e27a9a');E(0,-.62,.16,.09,p);E(-.1,-.62,.08,.05,'#f06292');Q(.12,-.66,.28,-.85,.12+bn,-1.0,.035,p);E(.14+bn,-1.0,.05,.04,p);L(.17+bn,-1.0,.23+bn,-.93,.03,'#1d2026')}
 else if(k==='monkey'){const g='#8a5a3c';Q(-.12,-.25,-.35,-.1,-.3,-.45,.03,g);legs([-.06,.06],-.2,.2,.05,g);E(0,-.33,.13,.17,g);L(.08,-.42,.2,-.25+wk*2,.04,g);E(.06,-.58,.11,.1,g);E(.1,-.56,.07,.06,'#e8c39e');E(-.04,-.6,.03,.035,'#e8c39e');eye(.11,-.6)}
 else if(k==='hippo'){const g='#8b7d8a',g2='#a8979f';legs([-.26,-.1,.12,.26],-.18,.18,.12,'#76687a');E(0,-.3,.42,.22,g);E(.42,-.32,.18,.14,g);E(.56,-.26,.11,.1,g2);E(.36,-.46,.03,.04,'#76687a');E(.46,-.46,.03,.04,'#76687a');eye(.44,-.4);E(.62,-.28,.02,.015,'#5a4c5a')}
 else if(k==='croc'){const g='#4f7a3a',g2='#3d6230',o=Math.max(0,Math.sin(t*.5+ph))*.06;c.fillStyle=g;c.beginPath();c.moveTo(-.25*u,-.12*u);c.lineTo(-.8*u,-.03*u);c.lineTo(-.25*u,-.02*u);c.fill();E(0,-.08,.32,.08,g);legs([-.18,.16],-.04,.05,.05,g2);E(.42,-.08-o/2,.2,.045,g,-o);E(.45,-.05,.2,.035,g2);for(let i=0;i<6;i++)E(-.25+i*.1,-.15,.025,.02,g2);E(.3,-.15-o,.03,.03,g2)}
 else if(k==='sheep'){legs([-.12,-.04,.08,.14],-.22,.22,.04,'#2b2f36');for(const [x,y] of [[-.15,-.38],[0,-.42],[.12,-.38],[-.07,-.3],[.07,-.3],[0,-.34]])E(x,y,.12,.1,'#f5f5f0');E(.26,-.4,.07,.09,'#2b2f36');E(.2,-.46,.04,.02,'#2b2f36')}
 else if(k==='goat'){const g='#c9a27a';legs([-.16,-.06,.08,.16],-.25,.25,.04,'#7a5a3a');E(0,-.38,.24,.13,g);L(.18,-.42,.27,-.55,.07,g);E(.31,-.56,.08,.07,g);L(.28,-.62,.22,-.72,.025,'#5a4a3a');L(.32,-.62,.3,-.73,.025,'#5a4a3a');L(.35,-.5,.35,-.44,.025,'#f4f4f0');eye(.32,-.58)}
 else if(k==='pig'){const p='#f7a8b8';legs([-.14,-.05,.08,.15],-.17,.17,.05,'#e88aa0');E(0,-.3,.28,.17,p);E(.28,-.32,.11,.1,p);E(.38,-.3,.045,.045,'#e88aa0');c.fillStyle='#e88aa0';c.beginPath();c.moveTo(.22*u,-.4*u);c.lineTo(.26*u,-.5*u);c.lineTo(.3*u,-.4*u);c.fill();c.strokeStyle='#e88aa0';c.lineWidth=Math.max(1,.02*u);c.beginPath();c.arc(-.3*u,-.33*u,.04*u,0,5);c.stroke();eye(.31,-.35)}
 else if(k==='kid'){const col=['#e5484d','#3d8bfd','#f5c518'][(ph|0)%3];L(-.04,-.2,-.04,0,.05,'#2b2f36');L(.04,-.2,.04,0,.05,'#2b2f36');E(0,-.35,.09,.16,col);E(0,-.6,.08,.08,'#e8b88a');E(0,-.65,.08,.04,'#5a3a1a')}
 else if(k==='kang'){c.translate(0,-Math.abs(Math.sin(t*4+ph))*.22*u);const g='#b97a4a',g2='#9a6236';L(-.05,-.08,.2,0,.07,g2);Q(-.12,-.25,-.4,-.15,-.58,0,.07,g);E(0,-.45,.17,.28,g,-.35);E(.06,-.38,.09,.16,'#e0b48a',-.35);L(.12,-.55,.22,-.45,.04,g2);E(.2,-.82,.1,.075,g);E(.29,-.8,.05,.035,g2);L(.15,-.88,.12,-1.02,.045,g);L(.2,-.89,.2,-1.03,.045,g);eye(.24,-.84)}
 else if(k==='gor'){const g='#2b2f36',g2='#454b54';L(-.16,-.25,-.2,0,.12,g);L(.04,-.25,.06,0,.12,g);E(0,-.42,.3,.26,g);L(.2,-.52,.34+wk,-.04,.13,g);E(-.06,-.45,.16,.12,g2);E(.27,-.72,.14,.14,g);E(.34,-.7,.08,.08,'#5a5f66');eye(.33,-.75)}
 else if(k==='camel'){const g='#c9a26a',g2='#a8834e';legs([-.25,-.12,.15,.27],-.38,.38,.06,g2);E(0,-.52,.32,.15,g);E(-.1,-.66,.12,.11,g);E(.1,-.67,.12,.11,g);Q(.27,-.5,.47,-.58,.43,-.86,.09,g);E(.5,-.87,.1,.06,g);L(-.32,-.5,-.38,-.32,.03,g2);eye(.5,-.9)}
 else if(k==='ostr'){const s='#e8b88a';L(-.04,-.46,-.06+wk,0,.035,s);L(.05,-.46,.07-wk,0,.035,s);E(0,-.56,.22,.14,'#2b2f36');E(-.2,-.62,.09,.07,'#f4f4f4');L(.15,-.6,.26,-1.0,.04,s);E(.29,-1.02,.06,.05,s);L(.33,-1.01,.39,-1.0,.025,'#d99a4a');eye(.3,-1.04)}
 else if(k==='seal'){const g='#5a4a3e',g2='#463a30';E(-.08,-.14,.34,.12,g);E(.24,-.32,.12,.2,g,.3);E(.34,-.54,.1,.08,g);E(.43,-.52,.04,.03,'#2b2f36');E(.2,-.1,.1,.04,g2,.6);E(-.42,-.06,.1,.04,g2);eye(.35,-.58)}
 else if(k==='wolf'){const g='#8a8f96',g2='#6d737b';legs([-.22,-.1,.12,.24],-.3,.3,.06,g2);Q(-.28,-.42,-.5,-.36,-.55,-.18,.07,g);E(0,-.4,.3,.13,g);E(.02,-.32,.22,.06,'#c9ccd0');E(.33,-.52,.11,.09,g);E(.44,-.49,.07,.04,'#c9ccd0');L(.3,-.6,.29,-.7,.045,g2);L(.36,-.6,.37,-.7,.045,g2);eye(.36,-.54)}
 else if(k==='bison'){const g='#5a3a22',g2='#3a2412';legs([-.26,-.12,.12,.24],-.26,.26,.09,g2);E(0,-.42,.36,.2,g);E(.16,-.56,.22,.18,'#4a2e18');E(.4,-.38,.13,.14,g2);L(.36,-.5,.4,-.6,.03,'#e8e2d0');E(.42,-.24,.06,.07,g2);eye(.45,-.42)}
 else if(k==='meer'){const g='#c9a26a';L(-.03,-.08,-.18,0,.03,g);E(0,-.3,.07,.22,g);E(.02,-.25,.04,.12,'#e8cfa0');L(.04,-.4,.09,-.32,.03,g);E(0,-.58,.06,.06,g);E(.03,-.59,.04,.016,'#523218');E(.07,-.57,.03,.02,g);eye(.03,-.6)}
 else if(k==='redp'){const g='#c0532a',d='#3a2412';legs([-.18,-.08,.1,.2],-.2,.2,.06,d);Q(-.22,-.3,-.45,-.38,-.55,-.15,.1,g);for(const x of [-.38,-.48])L(x,-.33,x-.02,-.25,.035,'#7a3418');E(0,-.3,.24,.12,g);E(.27,-.4,.1,.09,g);E(.33,-.38,.05,.04,'#f4efe6');E(.23,-.5,.04,.04,'#f4efe6');eye(.3,-.42)}
 else if(k==='cheet'){const g='#e2b25a',d='#3a2a1a';legs([-.24,-.12,.12,.24],-.32,.32,.04,g);Q(-.32,-.42,-.55,-.45,-.6,-.25,.035,g);E(0,-.4,.33,.1,g);for(const [x,y] of [[-.2,-.42],[-.08,-.45],[.05,-.42],[.17,-.45],[-.14,-.36],[.1,-.36]])E(x,y,.025,.02,d);E(.35,-.48,.09,.075,g);L(.38,-.46,.41,-.38,.015,d);eye(.38,-.5)}
 else if(k==='tort'){const g='#6b5a3a';for(const x of [-.18,.15])L(x,-.06,x,0,.07,'#8a8a6a');E(0,-.16,.3,.16,g);E(0,-.2,.2,.1,'#857048');E(-.08,-.26,.06,.04,'#9a8458');E(.08,-.26,.06,.04,'#9a8458');E(.34,-.12,.07,.06,'#8a8a6a');eye(.37,-.14)}
 else if(k==='otter'){const g='#6b4a30';L(-.28,-.1,-.5,-.04,.05,g);E(0,-.12,.3,.09,g);E(.05,-.08,.2,.04,'#a07850');E(.3,-.18,.08,.07,g);E(.37,-.16,.04,.03,'#a07850');eye(.32,-.2)}
 else if(k==='parrot'){const cols=[['#e5484d','#3d8bfd'],['#3fb85c','#f5c518'],['#3d8bfd','#f5c518'],['#f28c28','#3fb85c']][(ph|0)%4],fl=Math.sin(t*14+ph)*.18;E(0,0,.16,.07,cols[0]);E(.15,-.03,.06,.05,cols[0]);L(-.15,0,-.3,.05,.04,cols[1]);c.fillStyle=cols[1];c.beginPath();c.moveTo(-.05*u,0);c.lineTo(.02*u,(-.25-fl)*u);c.lineTo(.08*u,0);c.fill();c.fillStyle='#f5c518';c.beginPath();c.moveTo(.2*u,-.04*u);c.lineTo(.25*u,-.01*u);c.lineTo(.2*u,0);c.fill()}
 c.restore()})}
/* zoo enclosures: each one has its own ground, a fence, a name board, a visitor walk along the front and animals that wander about */
function zZooMod(c,v,x,y,W,S,t,sd,D,X,Y){const lw2=Math.max(.8,S*.015),U=W*.2;
 const wander=(k,fx,fy,rx,ry,sp,ph,us,z)=>{const a=t*sp+ph,px=X(fx+Math.cos(a)*rx),py=Y(fy+Math.sin(a)*ry),q0=P(px,py),q1=P(X(fx+Math.cos(a+.05)*rx),Y(fy+Math.sin(a+.05)*ry)),f=q1[0]>=q0[0]?1:-1;D.add(px,py,()=>zAnimal(c,k,px,py,U*(us||1),f,t,ph,z))};
 const still=(k,fx,fy,f,us,ph,z)=>D.add(X(fx),Y(fy),()=>zAnimal(c,k,X(fx),Y(fy),U*(us||1),f,t,ph||0,z));
 const tree=(fx,fy,s2)=>D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*(s2||.16)));
 const rock=(fx,fy,w,h,col)=>D.add(X(fx),Y(fy),()=>{box3(c,X(fx)-W*w/2,Y(fy)-W*w/3,W*w,W*w*.66,0,W*h,col,shade(col,-.2),0);box3(c,X(fx)-W*w*.3,Y(fy)-W*w*.2,W*w*.6,W*w*.4,W*h,W*h*.5,shade(col,.06),shade(col,-.15),0)});
 const sign=(txt)=>D.add(X(.75),Y(.95),()=>{for(const ox of [.66,.84])seg(c,P(X(ox),Y(.93),0),P(X(ox),Y(.93),W*.1),'#6b4a30',Math.max(1,S*.025));box3(c,X(.64),Y(.925),W*.22,W*.015,W*.08,W*.07,'#8a5a3c','#6b4a30',0);const q=P(X(.75),Y(.94),W*.105);if(W*.045>=6)scr(c,()=>{c.fillStyle='#fff8e6';c.font='700 '+W*.045+'px Fredoka';c.textAlign='center';c.fillText(txt,q[0],q[1])})});
 const walk=()=>{Rc(c,X(.04),Y(.85),W*.92,W*.11,'#e3d3a8');D.add(X(.5),Y(.85),()=>{seg(c,P(X(.04),Y(.85),W*.05),P(X(.96),Y(.85),W*.05),'#6b4a30',lw2);for(let k=0;k<7;k++)seg(c,P(X(.05+k*.15),Y(.85),0),P(X(.05+k*.15),Y(.85),W*.05),'#6b4a30',lw2)});
  for(let k=0;k<4;k++){const u=((t*.03*(k%2?1:-1)+hh(sd+k,890))%1+1)%1; /* kept in 0..1: a plain %1 goes negative once the clock passes a few minutes and walkers left the path */D.add(X(.08+u*.84),Y(.9),()=>zPpl(c,X(.08+u*.84),Y(.9),S,CROWD[(sd+k)%CROWD.length]))}};
 if(v===0){/* elephants: a dusty yard with a bathing pond, a log pile and a big tree */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#c9a26a');setM(c,GM);c.fillStyle='#8a6a40';c.beginPath();c.ellipse(X(.3),Y(.3),W*.2,W*.14,0,0,7);c.fill();c.fillStyle='#5aa8de';c.beginPath();c.ellipse(X(.3),Y(.3),W*.17,W*.11,0,0,7);c.fill();
  D.add(X(.75),Y(.2),()=>{for(let k=0;k<3;k++)seg(c,P(X(.65),Y(.2+k*.03),S*.04+k*S*.03),P(X(.85),Y(.2+k*.03),S*.04+k*S*.03),'#7a5a3a',Math.max(2,S*.06))});tree(.85,.45,.22);
  wander('ele',.55,.55,.15,.1,.15,0,1.1);wander('ele',.45,.62,.12,.08,.12,2,1);wander('ele',.5,.6,.13,.09,.15,.6,.55);walk();sign('ELEPHANTS')}
 else if(v===1){/* savanna: giraffes, zebras and a rhino round an acacia and a termite mound */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#d9c77a');
  D.add(X(.22),Y(.2),()=>{seg(c,P(X(.22),Y(.2),0),P(X(.22),Y(.2),W*.32),'#7a5a3a',Math.max(1.5,S*.04));cyl(c,X(.22),Y(.2),W*.16,W*.04,'#5f9a3a',0,W*.32);cyl(c,X(.22),Y(.2),W*.12,W*.03,'#6fb04a',0,W*.36)});D.add(X(.8),Y(.2),()=>{cyl(c,X(.8),Y(.2),W*.05,W*.16,'#b9824a',1)});
  wander('gir',.5,.4,.12,.08,.1,0,.9);wander('gir',.65,.5,.1,.06,.08,3,.8);wander('zeb',.35,.62,.12,.08,.14,1,.8);wander('zeb',.45,.66,.1,.06,.14,1.4,.75);wander('zeb',.3,.7,.08,.05,.14,1.8,.7);wander('rhino',.72,.68,.1,.05,.07,4,.9);walk();sign('SAVANNA')}
 else if(v===2){/* penguin coast: an icy shore with rocks, a pool with swimmers and a keeper with a bucket of fish */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#eef4f8');RR(c,X(.12),Y(.38),W*.76,W*.42,S*.1,'#4fa8de');RR(c,X(.16),Y(.42),W*.68,W*.34,S*.08,'#7cc4ec');
  rock(.25,.15,.22,.06,'#ffffff');rock(.7,.18,.2,.09,'#e6f0f6');for(let k=0;k<6;k++)D.add(X(.15+k*.12),Y(.3),()=>zAnimal(c,'peng',X(.15+k*.12),Y(.3+(k%2)*.03),U*.8,k%3?1:-1,t,k));
  for(let k=0;k<4;k++){const a=t*.6+k*1.6,px=X(.5+Math.cos(a)*.26),py=Y(.6+Math.sin(a)*.12);D.add(px,py,()=>{const q=P(px,py);scr(c,()=>{c.fillStyle='#1d2026';c.beginPath();c.ellipse(q[0],q[1],S*.05,S*.02,0,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=1;c.beginPath();c.ellipse(q[0]-S*.06*Math.sign(-Math.sin(a)),q[1],S*.06,S*.02,0,0,7);c.stroke()})})}
  D.add(X(.88),Y(.3),()=>{zPpl(c,X(.88),Y(.3),S,'#3fb85c');box3(c,X(.85),Y(.31),S*.06,S*.06,0,S*.06,'#9aa0a8','#7d868f',0)});walk();sign('PENGUINS')}
 else if(v===3){/* aviary: a net dome over trees with parrots flying, and a flamingo lagoon in front */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#8fd16a');setM(c,GM);c.fillStyle='#5aa8de';c.beginPath();c.ellipse(X(.5),Y(.7),W*.32,W*.1,0,0,7);c.fill();
  for(let k=0;k<5;k++){const f=k%2?1:-1;still('flam',.25+k*.12,.7+(k%2)*.03,f,.8,k)}
  D.add(X(.5),Y(.35),()=>{treeAt(c,X(.4),Y(.32),S*.16);treeAt(c,X(.6),Y(.38),S*.14);for(let k=0;k<6;k++){const a=t*1.2+k,px=X(.5+Math.cos(a)*.2),py=Y(.33+Math.sin(a*1.3)*.12),z=W*(.2+.08*Math.sin(a*2));zAnimal(c,'parrot',px,py,U*.6,-Math.sin(a)>=0?1:-1,t,k,z)}
   c.globalAlpha=.35;cyl(c,X(.5),Y(.33),W*.32,W*.04,'#cfe3ef',1,W*.2);c.globalAlpha=1;for(let k=0;k<10;k++){const a=k*.628,p0=P(X(.5)+Math.cos(a)*W*.32,Y(.33)+Math.sin(a)*W*.32,0),p1=P(X(.5),Y(.33),W*.45);seg(c,p0,p1,'rgba(80,90,100,.55)',lw2)}});walk();sign('BIRDS')}
 else if(v===4){/* aquarium: a blue hall with a giant glass tank on the front where fish, a shark and a turtle swim, and a queue */D.add(X(.5),Y(.45),()=>{const bx=X(.1),by=Y(.12),bw=W*.8,bd=W*.5,h=W*.34;box3(c,bx,by,bw,bd,0,h,'#bfe0f5','#3d8bfd',1);cyl(c,X(.5),Y(.37),W*.16,W*.08,'#7fc6f0',1,h);
   faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd,tx=bx+bw*.08,tw=bw*.84,ty=fy-h*.85,th2=h*.6;c.fillStyle='#1f6fb0';c.fillRect(tx,ty,tw,th2);c.fillStyle='#2a8fd0';c.fillRect(tx,ty,tw,th2*.4);c.fillStyle='#e8d29a';c.fillRect(tx,ty+th2*.85,tw,th2*.15);for(let k=0;k<4;k++){c.fillStyle='#3fb85c';c.fillRect(tx+tw*(.1+k*.25),ty+th2*.55,Math.max(1,S*.015),th2*.32)}
    for(let k=0;k<7;k++){const u=((t*.08*(k%2?1:-1)+k*.37)%1+1)%1,fx=tx+tw*u,fyy=ty+th2*(.2+.6*hh(k,891)),dir=k%2?-1:1,col=['#f5c518','#f28c28','#e5484d','#ffffff','#f5c518','#ff8fb3','#7fd0ff'][k],r=S*.03;c.fillStyle=col;c.beginPath();c.ellipse(fx,fyy,r*1.4,r*.8,0,0,7);c.fill();c.beginPath();c.moveTo(fx-dir*r*1.2,fyy);c.lineTo(fx-dir*r*2.2,fyy-r);c.lineTo(fx-dir*r*2.2,fyy+r);c.fill()}
    const su=((t*.05)%1),sx=tx+tw*su,sy=ty+th2*.35;c.fillStyle='#7d8a99';c.beginPath();c.ellipse(sx,sy,S*.12,S*.04,0,0,7);c.fill();c.beginPath();c.moveTo(sx-S*.02,sy-S*.03);c.lineTo(sx+S*.02,sy-S*.09);c.lineTo(sx+S*.05,sy-S*.03);c.fill();c.beginPath();c.moveTo(sx-S*.1,sy);c.lineTo(sx-S*.17,sy-S*.05);c.lineTo(sx-S*.17,sy+S*.05);c.fill();
    c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=Math.max(1,S*.02);c.strokeRect(tx,ty,tw,th2)})});tpQueue(c,X(.2),Y(.68),W*.5,W*.12,S,t,sd);walk();sign('AQUARIUM')}
 else if(v===5){/* petting farm: a red barn, hay bales, sheep, goats and pigs, and children */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#9fd67a');D.add(X(.3),Y(.3),()=>{box3(c,X(.1),Y(.1),W*.4,W*.28,0,W*.2,'#c0392b','#a93226',1);gable(c,X(.1),Y(.1),W*.4,W*.28,W*.2,W*.12,'#5d4c3e','#493b30','#c0392b');faceDo(c,X(.1),Y(.1),W*.4,W*.28,()=>{const fy=Y(.38);c.fillStyle='#ffffff';c.fillRect(X(.24),fy-W*.16,W*.12,W*.16);c.fillStyle='#8a2a20';c.fillRect(X(.25),fy-W*.15,W*.1,W*.15)})});
  for(const [fx,fy] of [[.65,.2],[.75,.24]])D.add(X(fx),Y(fy),()=>cyl(c,X(fx),Y(fy),W*.05,W*.06,'#e8c35a',0,0));
  wander('sheep',.6,.5,.1,.06,.12,0,.8);wander('sheep',.4,.6,.08,.05,.1,2,.75);wander('goat',.7,.65,.08,.06,.15,1,.8);wander('pig',.3,.68,.08,.04,.1,3,.8);wander('pig',.5,.7,.06,.04,.12,4,.6);
  for(let k=0;k<3;k++)D.add(X(.45+k*.1),Y(.78),()=>zAnimal(c,'kid',X(.45+k*.1),Y(.78),U*.5,1,t,k));walk();sign('FARM')}
 else if(v===6){/* lions: golden grass, a big rock with the male on top, lionesses and a shade tree */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#d9c26a');rock(.35,.3,.36,.12,'#b9a07a');still('lion',.35,.3,1,.9,0,W*.18);
  wander('lioness',.62,.55,.12,.08,.08,1,.85);still('lioness',.3,.65,-1,.8,2);tree(.82,.22,.2);walk();sign('LIONS')}
 else if(v===7){/* tigers: a jungle with a stream, logs, ferns and two tigers */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#6fb04a');setM(c,GM);c.strokeStyle='#5aa8de';c.lineWidth=W*.08;c.beginPath();c.moveTo(X(.05),Y(.25));c.quadraticCurveTo(X(.5),Y(.5),X(.95),Y(.3));c.stroke();
  D.add(X(.6),Y(.7),()=>seg(c,P(X(.5),Y(.72),S*.05),P(X(.75),Y(.68),S*.05),'#7a5a3a',Math.max(2,S*.08)));tree(.15,.12,.2);tree(.85,.55,.18);tree(.2,.6,.15);wander('tiger',.5,.62,.14,.06,.1,0,.9);still('tiger',.75,.2,-1,.8,1);walk();sign('TIGERS')}
 else if(v===8){/* bears: a brown bear den with rocks and a stream, and a polar bear on white rocks by a cold pool */Rc(c,X(.05),Y(.05),W*.45,W*.8,'#8fb86a');Rc(c,X(.5),Y(.05),W*.45,W*.8,'#eef4f8');RR(c,X(.55),Y(.45),W*.36,W*.3,S*.08,'#4fa8de');
  rock(.2,.2,.22,.1,'#8a8074');tree(.38,.15,.16);rock(.72,.22,.25,.08,'#ffffff');wander('bear',.25,.55,.1,.08,.1,0,.9);still('polar',.72,.24,-1,.85,1,W*.12);D.add(X(.75),Y(.6),()=>{const a=t*.5,q=P(X(.73+Math.cos(a)*.1),Y(.6+Math.sin(a)*.06));scr(c,()=>{c.fillStyle='#f4f4ef';c.beginPath();c.ellipse(q[0],q[1],S*.08,S*.03,0,0,7);c.fill()})});walk();sign('BEARS')}
 else if(v===9){/* monkey island: a moat round an island with a climbing frame, ropes and swinging monkeys */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#5aa8de');RR(c,X(.15),Y(.12),W*.7,W*.6,S*.15,'#8fd16a');
  D.add(X(.5),Y(.4),()=>{for(const [fx,fy] of [[.3,.25],[.7,.25],[.3,.55],[.7,.55]])seg(c,P(X(fx),Y(fy),0),P(X(fx),Y(fy),W*.4),'#8a5a3c',Math.max(1.5,S*.04));seg(c,P(X(.3),Y(.25),W*.4),P(X(.7),Y(.25),W*.4),'#8a5a3c',Math.max(1.5,S*.04));seg(c,P(X(.3),Y(.55),W*.4),P(X(.7),Y(.55),W*.4),'#8a5a3c',Math.max(1.5,S*.04));box3(c,X(.3),Y(.25),W*.4,W*.3,W*.25,W*.02,'#a0703f','#7d5530',0);
   for(let k=0;k<3;k++){const sw=Math.sin(t*1.5+k*2)*.5,ax=X(.38+k*.12),ay=Y(.55),top=P(ax,ay,W*.4),hx=ax+Math.sin(sw)*W*.12,hz=W*.4-Math.cos(sw)*W*.2,bot=P(hx,ay,hz);seg(c,top,bot,'#c9a27a',Math.max(1,S*.015));zAnimal(c,'monkey',hx,ay,U*.6,Math.cos(t*1.5+k*2)>0?1:-1,t,k,hz-W*.12)}
   zAnimal(c,'monkey',X(.45),Y(.4),U*.6,1,t,5,W*.27)});wander('monkey',.5,.62,.15,.05,.3,1,.6);D.add(X(.75),Y(.65),()=>zPalm(c,X(.75),Y(.65),S,t));walk();sign('MONKEYS')}
 else if(v===10){/* river: hippos wallowing and crocodiles basking on a sandbank among reeds */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#5aa8de');setM(c,GM);c.fillStyle='#e3c98a';c.beginPath();c.ellipse(X(.62),Y(.62),W*.25,W*.12,0,0,7);c.fill();c.fillStyle='#6fb04a';c.beginPath();c.ellipse(X(.2),Y(.2),W*.15,W*.1,0,0,7);c.fill();
  for(const [fx,fy] of [[.3,.38],[.45,.3]]){const bob=Math.sin(t+fx*9)*W*.01;D.add(X(fx),Y(fy),()=>{zAnimal(c,'hippo',X(fx),Y(fy),U*.95,fx<.4?1:-1,t,fx*9,-W*.05+bob);const q=P(X(fx),Y(fy));scr(c,()=>{c.fillStyle='rgba(90,168,222,.85)';c.fillRect(q[0]-U*.6,q[1]-U*.12,U*1.2,U*.2)})})}
  still('croc',.55,.62,1,.9,0);still('croc',.72,.66,-1,.8,2);for(let k=0;k<7;k++){const fx=.1+k*.04;D.add(X(fx),Y(.28),()=>seg(c,P(X(fx),Y(.28),0),P(X(fx)+S*.02,Y(.28),S*.25),'#4f8a3a',Math.max(1,S*.02)))}walk();sign('RIVER')}
 else if(v===11){/* panda grove: bamboo clumps, a small pagoda shelter and pandas munching */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#7fc65a');
  for(const [fx,fy] of [[.15,.15],[.85,.2],[.15,.6],[.85,.65]])D.add(X(fx),Y(fy),()=>{for(let k=0;k<6;k++){const ox=Math.cos(k*1.1)*W*.04,oy=Math.sin(k*1.1)*W*.03,h=W*(.35+.1*hh(k,892)),sw=Math.sin(t+k)*S*.02;seg(c,P(X(fx)+ox,Y(fy)+oy,0),P(X(fx)+ox+sw,Y(fy)+oy,h),'#5fae3a',Math.max(1,S*.025));sdot(c,P(X(fx)+ox+sw,Y(fy)+oy,h),Math.max(1.5,S*.05),'#7fcf5f')}});
  D.add(X(.5),Y(.25),()=>{for(const [fx,fy] of [[.4,.15],[.6,.15],[.4,.32],[.6,.32]])seg(c,P(X(fx),Y(fy),0),P(X(fx),Y(fy),W*.18),'#c0392b',Math.max(1,S*.03));box3(c,X(.37),Y(.12),W*.26,W*.23,W*.18,W*.03,'#c0392b','#a93226',0);box3(c,X(.4),Y(.15),W*.2,W*.17,W*.21,W*.06,'#2f6b4a','#24553a',0)});
  still('panda',.4,.55,1,.85,0);still('panda',.62,.62,-1,.7,2);wander('panda',.55,.45,.06,.03,.05,1,.6);walk();sign('PANDAS')}
 /* the big zoos only: a butterfly house, a safari jeep ride, a reptile house and a penguin show */
 else if(v===12){/* butterfly house: a glass dome over flower beds with butterflies fluttering inside and out */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#8fd16a');
  for(let k=0;k<14;k++){const a=k*2.4,r=.3+.08*(k%3);Ci(c,X(.5+Math.cos(a)*r),Y(.45+Math.sin(a)*r*.8),S*.05,['#ff8fa3','#f5c518','#c38bff','#ffffff','#ff6b4a'][k%5])}
  D.add(X(.5),Y(.45),()=>{for(let k=0;k<6;k++)cyl(c,X(.5),Y(.45),W*(.3-k*.045),W*.055,k%2?'rgba(205,238,250,.6)':'rgba(225,246,252,.6)',0,W*.055*k);seg(c,P(X(.5),Y(.45),W*.33),P(X(.5),Y(.45),W*.4),'#9aa3ab',lw2)});
  for(let k=0;k<7;k++){const a=t*(.6+k*.07)+k*1.7,px=X(.5+Math.cos(a)*.25),py=Y(.45+Math.sin(a*1.3)*.2),z=W*(.08+.06*Math.abs(Math.sin(t*2+k))),fl=Math.abs(Math.sin(t*14+k));D.add(px,py,()=>{const q=P(px,py,z);scr(c,()=>{c.fillStyle=['#ff6b4a','#f5c518','#3d8bfd','#c38bff','#ff8fa3'][k%5];const s2=Math.max(1.2,S*.035);c.fillRect(q[0]-s2*(.3+fl),q[1]-s2*.5,s2*(.3+fl),s2);c.fillRect(q[0],q[1]-s2*.5,s2*(.3+fl),s2)})})}
  walk();sign('BUTTERFLIES')}
 else if(v===13){/* safari ride: a dirt loop through the savanna with an open jeep full of visitors driving round giraffes, zebras, a rhino and elephants */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#d8c27a');
  setM(c,GM);c.strokeStyle='#b58a52';c.lineWidth=W*.06;c.beginPath();c.ellipse(X(.5),Y(.45),W*.33,W*.27,0,0,7);c.stroke();CURM=null;tree(.5,.42,.18);tree(.2,.2,.12);
  wander('gir',.62,.42,.08,.05,.05,0,.9);wander('zeb',.38,.5,.07,.05,.07,2,.7);still('rhino',.5,.62,1,.75,1);still('ele',.25,.4,-1,.9,3);
  {const a=t*.25,px=X(.5+Math.cos(a)*.33),py=Y(.45+Math.sin(a)*.27);D.add(px,py,()=>{box3(c,px-S*.1,py-S*.07,S*.2,S*.14,S*.03,S*.08,'#4f7a3a','#3d6130',0);box3(c,px-S*.1,py-S*.07,S*.2,S*.14,S*.17,S*.015,'#f2e6c4','#d9c79a',0);for(let k=0;k<3;k++)sdot(c,P(px-S*.06+k*S*.06,py,S*.14),Math.max(1,S*.025),'#f1c27d')})}
  walk();sign('SAFARI RIDE')}
 else if(v===14){/* reptile house: a low hall with a glass front and a green roof, and crocodiles basking by its outdoor pool */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#9bc46a');
  setM(c,GM);c.fillStyle='#e3d3a8';c.beginPath();c.ellipse(X(.66),Y(.6),W*.24,W*.16,0,0,7);c.fill();c.fillStyle='#4f9ab5';c.beginPath();c.ellipse(X(.66),Y(.6),W*.18,W*.11,0,0,7);c.fill();CURM=null;
  D.add(X(.35),Y(.25),()=>{box3(c,X(.08),Y(.1),W*.55,W*.28,0,W*.16,'#e9dcc0','#7fb8a0',1);box3(c,X(.06),Y(.08),W*.59,W*.32,W*.16,W*.04,'#3f8f3a','#2f7a30',0);faceDo(c,X(.08),Y(.1),W*.55,W*.28,()=>{c.fillStyle='rgba(170,220,200,.85)';c.fillRect(X(.12),Y(.38)-W*.13,W*.47,W*.09)})});
  still('croc',.55,.55,1,.7,0);still('croc',.8,.68,-1,.6,2);wander('croc',.66,.6,.08,.04,.04,1,.5);tree(.15,.6,.13);walk();sign('REPTILES')}
 else if(v===15){/* penguin show: rows of seats facing a pool where penguins dive and leap, with a keeper throwing fish */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#cfe3ee');
  RR(c,X(.1),Y(.1),W*.8,W*.36,S*.08,'#e9f4fa');RR(c,X(.14),Y(.13),W*.72,W*.3,S*.06,'#3fa0d8');
  for(let k=0;k<3;k++){const fy=.52+k*.09;D.add(X(.5),Y(fy),()=>{box3(c,X(.12),Y(fy),W*.76,W*.07,0,W*(.03+k*.03),'#3d8bfd','#2f6fd0',0);for(let q=0;q<7;q++)if(hh(sd+k*9+q,893)<.7)D0p(X(.16+q*.11),Y(fy+.03),W*(.06+k*.03))})}
  const D0p=(px,py,z)=>{const q=P(px,py,z);scr(c,()=>{c.fillStyle=CROWD[((px*7+py)|0)%CROWD.length];c.fillRect(q[0]-S*.02,q[1]-S*.06,S*.04,S*.05);c.fillStyle='#f1c27d';c.beginPath();c.arc(q[0],q[1]-S*.08,S*.02,0,7);c.fill()})};
  for(let k=0;k<3;k++){const ph=t*1.6+k*2.1,j=Math.max(0,Math.sin(ph))*W*.12;still('peng',.3+k*.2,.28,k%2?1:-1,.5,k,j)}still('peng',.82,.2,-1,.5,4);
  D.add(X(.88),Y(.3),()=>zPpl(c,X(.88),Y(.3),S,'#2f6b4a'));walk();sign('PENGUIN SHOW')}
 else if(v===16){/* dolphin show: a big blue show pool with a stage and a trainer, dolphins leaping through a hoop, and a curved grandstand full of people */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#d9e6ee');
  RR(c,X(.08),Y(.07),W*.84,W*.42,S*.1,'#f2f6f8');RR(c,X(.11),Y(.1),W*.78,W*.36,S*.08,'#1f8fd6');RR(c,X(.14),Y(.13),W*.72,W*.3,S*.07,'#2fa6e8');
  D.add(X(.5),Y(.08),()=>{box3(c,X(.3),Y(.06),W*.4,W*.06,0,W*.06,'#ffffff','#cfd5db',0);zPpl(c,X(.5),Y(.09),S,'#1f6fb8');seg(c,P(X(.68),Y(.27),W*.06),P(X(.68),Y(.27),W*.26),'#9aa3ab',lw2)});
  {const q=P(X(.68),Y(.27),W*.3);D.add(X(.68),Y(.27),()=>scr(c,()=>{c.strokeStyle='#f5c518';c.lineWidth=Math.max(1.2,S*.03);c.beginPath();c.ellipse(q[0],q[1],W*.05,W*.06,0,0,7);c.stroke()}))}
  for(let k=0;k<3;k++){const ph=(t*.35+k/3)%1,fx=.25+ph*.5,j=Math.sin(ph*Math.PI)*W*.25,fy=.27+(k-1)*.06;D.add(X(fx),Y(fy),()=>{const a=P(X(fx-.04),Y(fy),Math.max(0,j-W*.03)),b2=P(X(fx+.04),Y(fy),j);scr(c,()=>{c.strokeStyle='#5f7d96';c.lineCap='round';c.lineWidth=Math.max(2,S*.08);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b2[0],b2[1]);c.stroke();c.fillStyle='#dbe6ee';c.beginPath();c.arc(b2[0],b2[1]+S*.01,Math.max(.8,S*.02),0,7);c.fill()})})}
  for(let r=0;r<3;r++){const fy=.52+r*.1;D.add(X(.5),Y(fy),()=>{box3(c,X(.1-r*.02),Y(fy),W*(.8+r*.04),W*.08,0,W*(.04+r*.04),'#e5e8eb','#bfc5cb',0);for(let q=0;q<9;q++)if(hh(sd+r*11+q,894)<.75){const p2=P(X(.14+q*.09),Y(fy+.04),W*(.05+r*.04));scr(c,()=>{c.fillStyle=CROWD[(sd+r+q)%CROWD.length];c.fillRect(p2[0]-S*.02,p2[1]-S*.06,S*.04,S*.05);c.fillStyle='#f1c27d';c.beginPath();c.arc(p2[0],p2[1]-S*.08,S*.02,0,7);c.fill()})}})}
  walk();sign('DOLPHIN SHOW')}
 else if(v===17){/* picnic grove: shady lawn with picnic tables, umbrellas, a barbecue shelter and a playground */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#7fcf5f');
  for(const [fx,fy] of [[.12,.12],[.88,.15],[.12,.7],[.5,.12],[.88,.7]])tree(fx,fy,.14);
  for(const [fx,fy] of [[.3,.32],[.62,.3],[.3,.6],[.62,.6]])D.add(X(fx),Y(fy),()=>{box3(c,X(fx)-S*.14,Y(fy)-S*.13,S*.28,S*.04,0,S*.05,'#a0703f','#7d5530',0);box3(c,X(fx)-S*.14,Y(fy)+S*.09,S*.28,S*.04,0,S*.05,'#a0703f','#7d5530',0);box3(c,X(fx)-S*.14,Y(fy)-S*.07,S*.28,S*.14,S*.09,S*.02,'#b8844f','#8a5f3a',0);zUmb(c,X(fx),Y(fy),S*.5,['#e5484d','#3d8bfd','#f5c518','#3fb85c'][((fx+fy)*10|0)%4],t);zPpl(c,X(fx)+S*.06,Y(fy)+S*.17,S,CROWD[((fx*13+fy*7)|0)%CROWD.length])});
  D.add(X(.8),Y(.42),()=>{for(const [a,b] of [[.72,.36],[.88,.36],[.72,.5],[.88,.5]])seg(c,P(X(a),Y(b),0),P(X(a),Y(b),W*.12),'#6b4a30',lw2);box3(c,X(.7),Y(.34),W*.2,W*.18,W*.12,W*.03,'#c0392b','#a93226',0);box3(c,X(.77),Y(.41),S*.1,S*.08,0,S*.1,'#2b2f36','#1d2026',0)});
  for(let q=0;q<3;q++){const pp=P(X(.8),Y(.45),W*.17+((t*.6+q/3)%1)*S*.3);D.add(X(.8),Y(.46),()=>{c.globalAlpha=.4;sdot(c,pp,Math.max(1,S*.03),'#dddddd');c.globalAlpha=1})}
  walk();sign('PICNIC GROVE')}
 /* more exhibits for mega zoos */
 else if(v===18){/* outback: red sand, gum trees and kangaroos hopping about */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#d98a4a');for(const [fx,fy] of [[.2,.2],[.78,.25],[.3,.7]])tree(fx,fy,.15);rock(.62,.62,.16,.08,'#b8643f');
  wander('kang',.5,.4,.18,.1,.12,0,.8);wander('kang',.45,.55,.14,.08,.1,2,.7);still('kang',.7,.45,-1,.55,4);walk();sign('OUTBACK')}
 else if(v===19){/* gorilla forest: a leafy slope with rocks, logs and a gorilla family */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#5fa84a');for(const [fx,fy] of [[.15,.15],[.85,.2],[.2,.6],[.8,.65]])tree(fx,fy,.17);rock(.5,.3,.22,.1,'#8a8f96');
  D.add(X(.6),Y(.55),()=>box3(c,X(.45),Y(.52),W*.3,W*.05,0,W*.05,'#6b4428','#523218',0));still('gor',.5,.28,1,.8,0,W*.18);still('gor',.35,.55,-1,.7,1);wander('gor',.6,.45,.08,.05,.05,2,.45);walk();sign('GORILLAS')}
 else if(v===20){/* desert: sand dunes, palms by a small oasis, camels and ostriches */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#e8cf8a');setM(c,GM);c.fillStyle='#dcbf76';for(const [fx,fy,rx] of [[.3,.3,.2],[.7,.6,.16]]){c.beginPath();c.ellipse(X(fx),Y(fy),W*rx,W*rx*.5,0,0,7);c.fill()}c.fillStyle='#5aa8de';c.beginPath();c.ellipse(X(.72),Y(.25),W*.1,W*.06,0,0,7);c.fill();CURM=null;
  for(const [fx,fy] of [[.82,.2],[.62,.2]])D.add(X(fx),Y(fy),()=>zPalm(c,X(fx),Y(fy),S,t));wander('camel',.4,.45,.12,.08,.05,0,.85);still('camel',.25,.6,1,.75,2);wander('ostr',.6,.55,.14,.1,.09,1,.7);walk();sign('DESERT')}
 else if(v===21){/* sea lion rocks: a pool with rocky islands, sea lions sunning and otters swimming */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#d9e6ee');RR(c,X(.08),Y(.08),W*.84,W*.66,S*.1,'#3fa0d8');
  rock(.3,.3,.2,.06,'#9aa0a8');rock(.7,.5,.18,.05,'#9aa0a8');still('seal',.3,.3,1,.7,0,W*.09);still('seal',.7,.5,-1,.65,2,W*.08);wander('seal',.5,.45,.15,.1,.12,1,.55);wander('otter',.4,.6,.12,.06,.2,3,.5);walk();sign('SEA LIONS')}
 else if(v===22){/* wolf woods: pines, a rocky den and a wolf pack */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#6f9a55');for(const [fx,fy] of [[.15,.15],[.4,.12],[.85,.18],[.18,.62],[.82,.66]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.16,1));rock(.6,.32,.22,.1,'#8a8f96');
  wander('wolf',.5,.5,.16,.08,.08,0,.7);wander('wolf',.45,.5,.14,.1,.08,1.2,.65);still('wolf',.62,.3,-1,.6,2,W*.15);walk();sign('WOLVES')}
 else if(v===23){/* bison prairie: tall grass, a wallow and a grazing herd */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#b9c46a');setM(c,GM);c.fillStyle='#a08a5a';c.beginPath();c.ellipse(X(.7),Y(.3),W*.1,W*.06,0,0,7);c.fill();CURM=null;tree(.15,.2,.13);
  wander('bison',.45,.45,.12,.06,.03,0,.85);still('bison',.3,.6,1,.8,1);still('bison',.68,.58,-1,.7,2);walk();sign('BISON')}
 else if(v===24){/* meerkat mounds: sandy burrows with meerkats standing guard */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#e3c98a');for(const [fx,fy] of [[.3,.3],[.6,.4],[.4,.62]]){Ci(c,X(fx),Y(fy),W*.08,'#c9a56a');Ci(c,X(fx),Y(fy),W*.03,'#5a3a1a')}rock(.75,.25,.12,.06,'#b8a07a');
  for(const [fx,fy,f] of [[.33,.34,1],[.27,.35,-1],[.63,.44,1],[.43,.66,-1],[.48,.62,1]])still('meer',fx,fy,f,.6,fx*7);wander('meer',.55,.55,.1,.06,.2,1,.5);walk();sign('MEERKATS')}
 else if(v===25){/* red panda trees: a big tree with a platform, bamboo and red pandas */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#7fc65a');tree(.4,.35,.22);D.add(X(.6),Y(.45),()=>{for(const [fx,fy] of [[.55,.4],[.7,.4],[.55,.52],[.7,.52]])seg(c,P(X(fx),Y(fy),0),P(X(fx),Y(fy),W*.16),'#8a5a3c',lw2);box3(c,X(.53),Y(.38),W*.2,W*.16,W*.16,W*.02,'#a0703f','#7d5530',0)});
  still('redp',.62,.46,1,.6,0,W*.18);wander('redp',.4,.6,.1,.06,.06,1,.6);for(const [fx,fy] of [[.82,.25],[.15,.65]])D.add(X(fx),Y(fy),()=>{for(let k=0;k<5;k++)seg(c,P(X(fx)+k*S*.02,Y(fy),0),P(X(fx)+k*S*.02,Y(fy),W*.3),'#5fae3a',Math.max(1,S*.02))});walk();sign('RED PANDAS')}
 else if(v===26){/* cheetah run: a long grassy run where cheetahs sprint */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#c9c26a');tree(.15,.2,.14);rock(.8,.3,.14,.06,'#b8a07a');
  wander('cheet',.5,.45,.32,.2,.5,0,.75);still('cheet',.78,.28,-1,.6,2,W*.06);walk();sign('CHEETAHS')}
 else{/* giant tortoises: a grassy yard with a muddy pond, tortoises plodding and otters in a stream */Rc(c,X(.05),Y(.05),W*.9,W*.8,'#a9c46a');setM(c,GM);c.fillStyle='#5aa8de';c.beginPath();c.ellipse(X(.7),Y(.3),W*.14,W*.08,0,0,7);c.fill();CURM=null;tree(.2,.2,.14);
  wander('tort',.4,.5,.1,.06,.02,0,.8);still('tort',.6,.6,-1,.75,1);wander('otter',.7,.3,.08,.04,.25,2,.5);walk();sign('TORTOISES')}}
/* ---------- utility zones: power, water and waste grow in stages; bigger zones give more, and a more educated city builds cleaner ---------- */
let ETIER=0,EDUAVG=0;
// More generation from each power zone, with the same upkeep per developed tile.
const POWER_YIELD=1.15;
const UKEY={8:'pw',9:'wa',11:'waste'},URATE={pw:675*POWER_YIELD,wa:495,waste:363},UCOST={8:.03/POWER_YIELD,9:.004,11:.022};
function utilZones(sup){let es=0,en=0;for(let i=0;i<N;i++)if(kind[i]===3&&zt[i]===1&&lv[i]){es+=M.edu[i];en++}EDUAVG=en?es/en:0;ETIER=EDUAVG<35?0:EDUAVG<60?1:2;
 for(const C of PCOMP){if(C.type<8)continue;C.out=utilOut(C);sup[UKEY[C.type]]+=C.out}}
function utilOut(C){const st2=C.stage-(C.cons?1:0);if(st2<=0)return 0;const n=C.tiles.length,r=URATE[UKEY[C.type]]*(C.type===11&&ETIER?1.35:1);return n*r*st2/4*(1+Math.min(.5,n/200))}
function utilFx(C){const t=ETIER;return {r:6,fx:C.type===8?(t?{ugly:15}:{pol:55,ugly:40}):C.type===11?(t?{pol:8,ugly:25}:{pol:35,ugly:50}):{}}}
function utilMain(C){const n=C.tiles.length;return C.type===8?(ETIER===0?'coal':ETIER===2&&n>=36?'nuclear':'solar'):C.type===9?'pump':ETIER?'recycle':'dump'}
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
function transformerBank(c,x,y,w){
 const unit=w*.118;
 for(let j=0;j<3;j++){
  const bx=x+j*unit*1.32;
  box3(c,bx,y,unit,unit*.82,0,unit*.62,'#94a9a9','#566b6c',0);
  faceDo(c,bx,y,unit,unit*.82,()=>{
   c.fillStyle='#384c55';
   for(let k=1;k<6;k++)c.fillRect(bx+unit*k/6,y+unit*.29,unit*.065,unit*.46)
  });
  for(let k=1;k<=3;k++){
   const px=bx+k*unit*.25;
   seg(c,P(px,y+unit*.4,unit*.62),P(px,y+unit*.4,unit),'#566278',Math.max(1,unit*.086));
   sdot(c,P(px,y+unit*.4,unit),Math.max(1,unit*.07),'#e1ad56')
  }
 }
}
function waterWorksYard(c,x,y,w){
 surfaceFinish(c,x+.03*w,y+.03*w,w*.94,w*.94,0,'stone');
 servicePad(c,x,y,w,9);
 servicePipe(c,x,y,w,[[.22,.22],[.22,.46],[.54,.46],[.54,.17]],'#2474a9');
 servicePipe(c,x,y,w,[[.54,.46],[.54,.73],[.67,.73]],'#3478ae');
 for(const [u,v] of [[.22,.46],[.54,.46],[.54,.73]]){
  const px=x+w*u,py=y+w*v;
  cyl(c,px,py,S*.04,S*.12,'#687a89');
  cyl(c,px,py,S*.07,S*.026,'#e34c3c',0,S*.12)
 }
}
function wasteYard(c,x,y,w,recycle){
 servicePad(c,x,y,w,11);
 outdoorPlane(c,x,y,w,w,0,()=>{
  const road=recycle?'#81898c':'#9e815e';
  c.fillStyle=road;c.fillRect(.05*w,.81*w,w*.9,w*.12);
  if(recycle)c.fillRect(.66*w,.39*w,w*.27,w*.45);
  c.fillStyle=recycle?'#f7e9ba':'#82694d';
  for(let j=0;j<12;j++)c.fillRect((.07+j*.073)*w,w*.87,w*.04,w*.008);
  c.strokeStyle='#efe0ae';c.lineWidth=Math.max(.85,S*.018);
  c.strokeRect(.065*w,.65*w,.56*w,.15*w);
  if(recycle)for(let j=0;j<6;j++){
   c.fillStyle=j%2?'#ffd24e':'#454b52';c.fillRect((.67+j*.04)*w,.57*w,.04*w,.024*w)
  }
 });
 if(recycle){
  for(let j=0;j<3;j++)box3(c,x+w*(.12+j*.18),y+w*.59,w*.093,w*.026,0,w*.035,'#f6c444','#bb8d22',0)
 }else{
  for(let j=0;j<6;j++)seg(c,P(x+w*(.45+j*.02),y+.93*w,0),P(x+w*(.47+j*.02),y+.89*w,0),'#705c45',1.5)
 }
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
/* more sewage works blocks: aeration lanes with bubbles, a control building with a lab, sludge drying beds with a loader, and a clean outfall with UV huts and a pond */
function sewMod(c,k8,x,y,W,S,t,sd,D,X,Y){const lw2=Math.max(.8,S*.015),rail=(x0,y0,x1,y1,z)=>seg(c,P(x0,y0,z),P(x1,y1,z),'#f5c518',Math.max(.8,S*.012));
 if(k8===4){/* aeration lanes: long concrete basins, the water churned by air with bubbles rising, walkways with yellow rails and a blower house */
  const n=W>=S*2.5?4:3;for(let q=0;q<n;q++){const ly=.1+q*(.62/n);Rc(c,X(.08),Y(ly),W*.62,W*(.62/n-.03),'#9aa0a8');Rc(c,X(.1),Y(ly+.015),W*.58,W*(.62/n-.06),'#7d9a7a');
   for(let b=0;b<9;b++){const fx=.12+b*.062,ph=(t*1.5+b*.37+q)%1;D.add(X(fx),Y(ly+.04),()=>sdot(c,P(X(fx)+Math.sin(b+q)*S*.02,Y(ly+.035),S*(.01+ph*.05)),Math.max(.8,S*.018*(1-ph*.5)),'rgba(235,245,240,'+(1-ph).toFixed(2)+')'))}
   D.add(X(.4),Y(ly+.62/n-.02),()=>rail(X(.08),Y(ly+.62/n-.025),X(.7),Y(ly+.62/n-.025),S*.06))}
  D.add(X(.84),Y(.35),()=>{box3(c,X(.74),Y(.1),W*.2,W*.5,0,W*.2,'#d9dde1','#b9bfc6',1);box3(c,X(.74),Y(.1),W*.2,W*.5,W*.2,W*.02,'#3d8bfd','#2f6fd0',0);for(let q=0;q<3;q++)seg(c,P(X(.84),Y(.18+q*.14),W*.22),P(X(.84),Y(.18+q*.14),W*.3),'#8a929a',Math.max(1,S*.03))});
  D.add(X(.4),Y(.88),()=>{for(let q=0;q<2;q++)zPpl(c,X(.25+q*.3)+Math.sin(t*.3+q)*S*.1,Y(.86),S*.8,'#f28c28')});return}
 if(k8===5){/* control building and lab: a two storey block with a sign, a sample bench outside, a car park and a tanker at the intake */
  Rc(c,X(.05),Y(.55),W*.9,W*.4,'#8f969d');for(let q=1;q<5;q++)Rc(c,X(.05+q*.17),Y(.6),Math.max(.6,S*.01),W*.14,'#e8ebee');
  for(let q=0;q<3;q++)if(hh(sd+q,860)<.7)miniCar(c,X(.1+q*.17),Y(.6),W*.12,W*.07,CARC[(sd+q)%CARC.length],0);
  D.add(X(.35),Y(.3),()=>{const bx=X(.08),by=Y(.1),bw=W*.55,bd=W*.36,h=W*.3;box3(c,bx,by,bw,bd,0,h,'#e8ebee','#d3d8dd',1);owins(c,bx,by,bw,bd,0,h,1,'#9fc8ea');box3(c,bx,by,bw,bd,h,W*.025,'#2f8a8a','#256f6f',0);
   faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#2f8a8a';c.fillRect(bx,fy-h*.95,bw,h*.14);c.fillStyle='#ffffff';c.font='700 '+Math.max(5,W*.05)+'px Fredoka';c.textAlign='center';c.fillText('TREATMENT WORKS',bx+bw/2,fy-h*.85);c.fillStyle='#4a5560';c.fillRect(bx+bw*.44,fy-h*.42,bw*.12,h*.42)});
   seg(c,P(bx+bw*.85,by+bd*.3,h),P(bx+bw*.85,by+bd*.3,h+W*.2),'#9aa0a8',Math.max(1,S*.02));sdot(c,P(bx+bw*.85,by+bd*.3,h+W*.2),Math.max(1,S*.025),(t*2|0)%2?'#e5484d':'#ffd23f')});
  D.add(X(.82),Y(.3),()=>{cyl(c,X(.82),Y(.25),W*.08,W*.18,'#d9dde1',0,0);box3(c,X(.72),Y(.42),W*.18,W*.06,0,W*.07,'#ffffff','#e3e8ee',0);zPpl(c,X(.8),Y(.5),S*.8,'#ffffff')});
  const ph=(Math.sin(t*.15+sd)+1)/2;D.add(X(.15+ph*.6),Y(.9),()=>{box3(c,X(.1+ph*.6),Y(.86),W*.24,W*.08,S*.02,W*.07,'#9aa0a8','#7d868f',0);cyl(c,X(.18+ph*.6),Y(.9),W*.04,W*.16,'#e8ebee',0,S*.05);box3(c,X(.28+ph*.6),Y(.86),W*.07,W*.08,S*.02,W*.1,'#f5c518','#c9a00f',0)});return}
 if(k8===6){/* sludge drying beds: rows of brown beds at different stages, a front loader turning the cake, a covered store and gulls overhead */
  for(let q=0;q<4;q++){const dry=(q+((t*.02+sd)|0))%4;Rc(c,X(.06),Y(.06+q*.16),W*.6,W*.13,'#8a8f94');Rc(c,X(.08),Y(.075+q*.16),W*.56,W*.1,['#5a4632','#6e5a40','#8a7454','#a8916a'][dry]);if(dry===3)for(let r=0;r<6;r++)Rc(c,X(.1+r*.09),Y(.09+q*.16),W*.05,Math.max(.6,S*.01),'#7a6648')}
  const u=(Math.sin(t*.35+sd)+1)/2;D.add(X(.1+u*.5),Y(.2),()=>{box3(c,X(.08+u*.5),Y(.17),W*.1,W*.07,S*.04,W*.06,'#f5c518','#c9a00f',0);box3(c,X(.06+u*.5),Y(.16),W*.03,W*.09,0,W*.04,'#4a5560','#3a3f45',0)});
  D.add(X(.82),Y(.5),()=>{box3(c,X(.72),Y(.1),W*.22,W*.78,0,W*.18,'#b9c0c7','#9aa3ab',0);box3(c,X(.71),Y(.09),W*.24,W*.8,W*.18,W*.03,'#5d6670','#4a5560',0)});
  D.add(X(.5),Y(.9),()=>{for(let g=0;g<3;g++){const an=t*(.8+g*.15)+g*2,q=P(X(.35)+Math.cos(an)*W*.25,Y(.4)+Math.sin(an)*W*.2,W*(.5+.1*Math.sin(an*2)));scr(c,()=>{c.strokeStyle='#ffffff';c.lineWidth=Math.max(1,S*.012);const f=Math.sin(t*9+g)*S*.02;c.beginPath();c.moveTo(q[0]-S*.04,q[1]-f);c.quadraticCurveTo(q[0]-S*.015,q[1]-S*.015,q[0],q[1]);c.quadraticCurveTo(q[0]+S*.015,q[1]-S*.015,q[0]+S*.04,q[1]-f);c.stroke()})}});return}
 /* k8===7: clean outfall: a channel of treated water through UV huts, a cascade into a pond with ducks and reeds, and a sampling hut */
 Rc(c,X(.06),Y(.06),W*.88,W*.88,'#8fcf6a');Rc(c,X(.1),Y(.12),W*.14,W*.5,'#9aa0a8');Rc(c,X(.12),Y(.12),W*.1,W*.5,'#7ec4ee');
 for(let q=0;q<2;q++)D.add(X(.17),Y(.2+q*.2),()=>{box3(c,X(.08),Y(.16+q*.2),W*.18,W*.1,W*.02,W*.08,'#e8ebee','#c9ccd1',0);sdot(c,P(X(.17),Y(.21+q*.2),W*.11),Math.max(1,S*.02),(t*3+q|0)%2?'#7a5cd6':'#c38bff')});
 setM(c,GM);c.fillStyle='#4aa3dc';c.beginPath();c.ellipse(X(.58),Y(.62),W*.32,W*.24,0,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1;for(let q=0;q<3;q++){const r=((t*.4+q/3)%1);c.beginPath();c.ellipse(X(.3),Y(.62),W*.05+r*W*.15,W*.04+r*W*.1,0,-1,1);c.stroke()}CURM=null;
 Rc(c,X(.17),Y(.6),W*.14,W*.05,'#9aa0a8');
 for(let q=0;q<3;q++){const an=t*.25+q*2.1+sd,dx=X(.6)+Math.cos(an)*W*.16,dy=Y(.64)+Math.sin(an)*W*.1;D.add(dx,dy,()=>{sdot(c,P(dx,dy,S*.02),Math.max(1,S*.03),q?'#8a6a40':'#2f7a3f');sdot(c,P(dx+S*.025,dy,S*.04),Math.max(.8,S*.018),q?'#8a6a40':'#2f7a3f')})}
 for(let q=0;q<10;q++){const fx=.82+(q%2)*.06,fy=.4+((q/2)|0)*.1;D.add(X(fx),Y(fy),()=>seg(c,P(X(fx),Y(fy),0),P(X(fx)+S*.015*Math.sin(t+q),Y(fy),S*.16),'#4f8a3a',Math.max(1,S*.018)))}
 D.add(X(.75),Y(.18),()=>{box3(c,X(.66),Y(.1),W*.18,W*.14,0,W*.14,'#e8ebee','#d3d8dd',1);gable(c,X(.66),Y(.1),W*.18,W*.14,W*.14,W*.05,'#2f8a8a','#256f6f','#e8ebee')});return}
/* power zone parts: chain-link fence, lattice pylons with sagging wires, transformers with cooling fins and insulator bushings */
function pFence(c,x0,y0,x1,y1,S){const n=Math.max(2,Math.round(Math.hypot(x1-x0,y1-y0)/(S*.12))),h=S*.09,w=Math.max(.6,S*.008);for(let q=0;q<=n;q++){const f=q/n,x=x0+(x1-x0)*f,y=y0+(y1-y0)*f;seg(c,P(x,y,0),P(x,y,h),'#8a929a',w)}seg(c,P(x0,y0,h),P(x1,y1,h),'#9aa0a8',w);seg(c,P(x0,y0,h*.5),P(x1,y1,h*.5),'rgba(154,160,168,.6)',w)}
function pPylon(c,px,py,h,S,ax){const b=S*.07,w=Math.max(.7,S*.012),col='#7d868f',top=[px,py,h];const ft=[[-b,-b],[b,-b],[b,b],[-b,b]];
 for(const [a,d] of ft)seg(c,P(px+a,py+d,0),P(px+a*.2,py+d*.2,h),col,w);for(const z of [h*.3,h*.55]){const f=1-z/h*.8;for(let q=0;q<4;q++){const [a,d]=ft[q],[a2,d2]=ft[(q+1)%4];seg(c,P(px+a*f,py+d*f,z),P(px+a2*f,py+d2*f,z),col,w*.8)}}
 const ends=[];for(const [z,L] of [[h*.75,S*.22],[h*.92,S*.16]]){const e1=ax?[px-L,py,z]:[px,py-L,z],e2=ax?[px+L,py,z]:[px,py+L,z];seg(c,P(...e1),P(...e2),col,w*1.2);for(const e of [e1,e2]){seg(c,P(e[0],e[1],e[2]),P(e[0],e[1],e[2]-S*.04),'#c9a96a',Math.max(1,S*.018));ends.push([e[0],e[1],e[2]-S*.04])}}
 seg(c,P(px,py,h),P(px,py,h+S*.06),col,w);return ends}
function pWire(c,a,b,S){scr(c,()=>{const p=P(...a),q=P(...b);c.strokeStyle='#3a3f45';c.lineWidth=Math.max(.6,S*.008);c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo((p[0]+q[0])/2,(p[1]+q[1])/2+S*.12,q[0],q[1]);c.stroke()})}
function pXfmr(c,x,y,w,d,h,S,t){box3(c,x,y,w,d,0,h,'#8a9a8a','#6f7f6f',0);faceDo(c,x,y,w,d,()=>{c.fillStyle='rgba(0,0,0,.18)';for(let q=1;q<8;q++)c.fillRect(x+w*q/8,y+d-h*.9,Math.max(.6,w*.03),h*.8);c.fillStyle='#f5c518';c.fillRect(x+w*.05,y+d-h*.95,w*.14,h*.18)});
 box3(c,x+w*.1,y+d*.1,w*.8,d*.25,h,h*.18,'#7d8d7d','#667666',0);for(let q=0;q<3;q++){const bx=x+w*(.25+q*.25),by=y+d*.6;seg(c,P(bx,by,h),P(bx,by,h+S*.14),'#c9a96a',Math.max(1.2,S*.03));for(let r=1;r<4;r++)sdot(c,P(bx,by,h+S*.035*r),Math.max(.8,S*.02),'#b08a50')}}
function powMod(c,k8,x,y,W,S,t,sd,D,X,Y){
 if(k8===4){/* switchyard: rows of circuit breakers on insulator stands under a steel gantry, a fenced yard and a control house */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#b7b2a6');for(let q=0;q<40;q++)Rc(c,X(.07+hh(sd+q,901)*.85),Y(.07+hh(sd+q,902)*.85),Math.max(.6,S*.012),Math.max(.6,S*.012),'#9a958a');
  for(let r=0;r<3;r++)for(let q=0;q<4;q++)D.add(X(.15+q*.17),Y(.2+r*.2),()=>{const bx=X(.15+q*.17),by=Y(.2+r*.2);seg(c,P(bx,by,0),P(bx,by,S*.1),'#9aa0a8',Math.max(1,S*.025));box3(c,bx-S*.025,by-S*.02,S*.05,S*.04,S*.1,S*.05,'#c9ccd1','#a8adb3',0);for(let z=0;z<3;z++)sdot(c,P(bx,by,S*(.17+z*.025)),Math.max(.8,S*.016),'#c9a96a')});
  D.add(X(.4),Y(.12),()=>{const h=W*.32;for(const f of [.1,.75])seg(c,P(X(f),Y(.12),0),P(X(f),Y(.12),h),'#8a929a',Math.max(1,S*.025));seg(c,P(X(.1),Y(.12),h),P(X(.75),Y(.12),h),'#8a929a',Math.max(1.2,S*.03));for(let q=0;q<4;q++)pWire(c,[X(.15+q*.17),Y(.12),h],[X(.15+q*.17),Y(.2),S*.2],S)});
  D.add(X(.85),Y(.75),()=>{box3(c,X(.74),Y(.62),W*.2,W*.28,0,W*.14,'#e8ebee','#d3d8dd',1);faceDo(c,X(.74),Y(.62),W*.2,W*.28,()=>{c.fillStyle='#e5484d';c.fillRect(X(.76),Y(.9)-W*.13,W*.16,W*.035)});seg(c,P(X(.9),Y(.66),W*.14),P(X(.9),Y(.66),W*.34),'#9aa0a8',Math.max(.8,S*.015))});
  D.add(X(.5),Y(.96),()=>{pFence(c,X(.05),Y(.95),X(.95),Y(.95),S);pFence(c,X(.95),Y(.05),X(.95),Y(.95),S)});return}
 if(k8===5){/* battery storage: rows of container battery units with cooling units on the roof and status lights, inverter skids and a fence */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#c9c6bd');
  for(let r=0;r<3;r++)for(let q=0;q<2;q++)D.add(X(.3+q*.4),Y(.17+r*.27),()=>{const bx=X(.08+q*.44),by=Y(.1+r*.27),bw=W*.38,bd=W*.14,h=W*.11;box3(c,bx,by,bw,bd,0,h,'#f2f4f6','#cfd5db',0);
   faceDo(c,bx,by,bw,bd,()=>{c.fillStyle='rgba(0,0,0,.1)';for(let d=1;d<6;d++)c.fillRect(bx+bw*d/6,by+bd-h*.95,Math.max(.6,S*.008),h*.9);c.fillStyle=(t*1.5+r*2+q|0)%4?'#3fb85c':'#f5c518';c.fillRect(bx+bw*.04,by+bd-h*.85,W*.03,W*.02)});
   for(let d=0;d<3;d++){box3(c,bx+bw*(.1+d*.3),by+bd*.2,bw*.18,bd*.6,h,h*.25,'#9aa3ab','#7d868f',0);sdot(c,P(bx+bw*(.19+d*.3),by+bd*.5,h*1.27),Math.max(.8,S*.02),'#5d6670')}});
  for(let r=0;r<3;r++)D.add(X(.5),Y(.24+r*.27),()=>{box3(c,X(.47),Y(.12+r*.27),W*.06,W*.08,0,W*.08,'#8a9a8a','#6f7f6f',0)});
  D.add(X(.5),Y(.96),()=>{pFence(c,X(.05),Y(.95),X(.95),Y(.95),S);pFence(c,X(.95),Y(.05),X(.95),Y(.95),S)});return}
 if(k8===6){/* high voltage: a big transformer with cooling fins and bushings, two lattice pylons and the lines leaving the zone */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#b7b2a6');Rc(c,X(.08),Y(.5),W*.4,W*.4,'#a8a396');
  D.add(X(.28),Y(.72),()=>{pXfmr(c,X(.12),Y(.56),W*.3,W*.24,W*.16,S,t);box3(c,X(.12),Y(.84),W*.3,W*.04,0,W*.06,'#9aa0a8','#7d868f',0)});
  const h=Math.min(W*.8,S*1.6);let e1=null,e2=null;D.add(X(.7),Y(.25),()=>{e1=pPylon(c,X(.7),Y(.25),h,S,1)});D.add(X(.7),Y(.75),()=>{e2=pPylon(c,X(.7),Y(.75),h,S,1);if(e1)for(let q=0;q<4;q++)pWire(c,e1[q],e2[q],S);for(let q=0;q<2;q++)pWire(c,[X(.4),Y(.6),W*.16+S*.12],e2[q],S)});
  D.add(X(.6),Y(.98),()=>pFence(c,X(.05),Y(.95),X(.5),Y(.95),S));return}
 /* k8===7: gas peaker plant: a turbine hall with an exhaust stack, fin-fan coolers, a fuel tank and a step-up transformer */
 Rc(c,X(.05),Y(.05),W*.9,W*.9,'#c3c0b6');
 D.add(X(.3),Y(.3),()=>{const bx=X(.08),by=Y(.1),bw=W*.44,bd=W*.32,h=W*.2;box3(c,bx,by,bw,bd,0,h,'#d9dde1','#b9bfc6',1);box3(c,bx,by,bw,bd,h,W*.02,'#e5484d','#b8383c',0);faceDo(c,bx,by,bw,bd,()=>{c.fillStyle='rgba(0,0,0,.12)';for(let q=1;q<6;q++)c.fillRect(bx+bw*q/6,by+bd-h,Math.max(.6,S*.01),h)});
  cyl(c,X(.44),Y(.18),W*.05,W*.5,'#c9ccd1',0,0);cyl(c,X(.44),Y(.18),W*.055,W*.03,'#e5484d',0,W*.44);if(!NIGHT||1){const ph=(t*.6)%1;c.globalAlpha=.35*(1-ph);sdot(c,P(X(.44),Y(.18),W*(.52+ph*.3)),Math.max(1.5,W*.05*(1+ph)),'#e8ebee');c.globalAlpha=1}});
 for(let q=0;q<3;q++)D.add(X(.75),Y(.12+q*.12),()=>{box3(c,X(.62),Y(.08+q*.12),W*.3,W*.1,W*.06,W*.04,'#9aa3ab','#7d868f',0);for(const f of [.65,.89])seg(c,P(X(f),Y(.1+q*.12),0),P(X(f),Y(.1+q*.12),W*.06),'#7d868f',Math.max(.6,S*.01));for(let d=0;d<2;d++){const p=P(X(.71+d*.12),Y(.13+q*.12),W*.1);scr(c,()=>{c.strokeStyle='#4a5560';c.lineWidth=Math.max(.6,S*.01);c.beginPath();const a=t*6+d+q;c.moveTo(p[0]+Math.cos(a)*S*.04,p[1]+Math.sin(a)*S*.02);c.lineTo(p[0]-Math.cos(a)*S*.04,p[1]-Math.sin(a)*S*.02);c.stroke()})}});
 D.add(X(.25),Y(.75),()=>{cyl(c,X(.25),Y(.72),W*.15,W*.14,'#f2f4f6',1,0);cyl(c,X(.25),Y(.72),W*.152,W*.02,'#e5484d',0,W*.1)});
 D.add(X(.72),Y(.72),()=>pXfmr(c,X(.6),Y(.6),W*.24,W*.18,W*.12,S,t));
 D.add(X(.5),Y(.96),()=>pFence(c,X(.05),Y(.95),X(.95),Y(.95),S));return}
function wTruck(c,x,y,W,S,col,tip){box3(c,x,y,W*.2,W*.09,S*.02,W*.09,col,shade(col,-.2),0);box3(c,x+W*.2,y,W*.07,W*.09,S*.02,W*.08,'#e8ebee','#c9ccd1',0);if(tip)box3(c,x,y,W*.2,W*.09,S*.02+W*.09,W*.04,shade(col,.1),shade(col,-.1),0)}
function wasMod(c,k8,x,y,W,S,t,sd,D,X,Y){
 if(k8===4){/* transfer station: a big open-fronted hall where bin lorries tip, a compactor and long trailers that carry the waste away */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#8f969d');for(let q=1;q<5;q++)Rc(c,X(.05+q*.18),Y(.62),Math.max(.6,S*.01),W*.3,'#e8ebee');
  D.add(X(.4),Y(.3),()=>{const bx=X(.08),by=Y(.08),bw=W*.62,bd=W*.42,h=W*.26;box3(c,bx,by,bw,bd,0,h,'#5d8a6a','#4a7055',1);gable(c,bx,by,bw,bd,h,W*.08,'#9aa3ab','#7d868f','#5d8a6a');faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#2b2f36';for(let q=0;q<3;q++)c.fillRect(bx+bw*(.08+q*.31),fy-h*.75,bw*.24,h*.75);c.fillStyle='#f5c518';for(let q=0;q<3;q++)for(let r=0;r<4;r++)c.fillRect(bx+bw*(.08+q*.31)+r*bw*.06,fy-h*.8,bw*.03,h*.05);c.fillStyle='#ffffff';c.font='700 '+Math.max(5,W*.045)+'px Fredoka';c.textAlign='center';c.fillText('TRANSFER STATION',bx+bw/2,fy-h*.86)})});
  const u=(t*.05+sd*.1)%1,tip=u>.4&&u<.6;D.add(X(.3),Y(.6),()=>wTruck(c,X(.12+(u<.4?u:u>.6?u-.2:.4)*.8),Y(.55),W,S,'#3fb85c',tip));
  for(let q=0;q<2;q++)D.add(X(.85),Y(.2+q*.35),()=>{box3(c,X(.76),Y(.08+q*.35),W*.12,W*.32,S*.02,W*.1,'#8a929a','#6f7780',0);box3(c,X(.76),Y(.08+q*.35),W*.12,W*.32,W*.1+S*.02,W*.01,'#4a5560','#3a3f45',0)});
  D.add(X(.7),Y(.85),()=>{box3(c,X(.6),Y(.75),W*.16,W*.12,0,W*.12,'#f5c518','#c9a00f',0);seg(c,P(X(.68),Y(.81),W*.12),P(X(.68),Y(.81),W*.2),'#4a5560',Math.max(1,S*.02))});return}
 if(k8===5){/* landfill cell: a stepped mound being capped with soil and grass, a compactor driving over it, gas wells and a burning gas flare */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#8a7a5a');
  D.add(X(.45),Y(.45),()=>{for(let q=0;q<3;q++){const m=.08+q*.1;box3(c,X(m),Y(m),W*(.78-q*.2),W*(.72-q*.2),W*q*.06,W*.06,q===2?'#7a6a4a':q===1?'#8fbf5a':'#7cb34a',q===2?'#6a5a3a':'#6a9a3a',0)}
   for(let q=0;q<9;q++){const gx=X(.18+hh(sd+q,911)*.5),gy=Y(.16+hh(sd+q,912)*.5);sdot(c,P(gx,gy,W*.19),Math.max(1,S*.025),hh(sd+q,913)<.5?'#c9b48a':'#a89068')}
   const u=(Math.sin(t*.4+sd)+1)/2;box3(c,X(.3+u*.18),Y(.3),W*.1,W*.08,W*.18,W*.06,'#f5c518','#c9a00f',0);box3(c,X(.28+u*.18),Y(.29),W*.03,W*.1,W*.18,W*.05,'#9aa0a8','#7d868f',0)});
  for(let q=0;q<4;q++)D.add(X(.15+q*.2),Y(.88),()=>{seg(c,P(X(.15+q*.2),Y(.88),0),P(X(.15+q*.2),Y(.88),W*.08),'#c9ccd1',Math.max(1,S*.025));sdot(c,P(X(.15+q*.2),Y(.88),W*.09),Math.max(1,S*.02),'#e5484d')});
  D.add(X(.88),Y(.2),()=>{cyl(c,X(.88),Y(.2),W*.03,W*.4,'#9aa0a8',0,0);const f=(Math.sin(t*9)+1)/2;sdot(c,P(X(.88),Y(.2),W*(.43+f*.02)),Math.max(1.5,W*(.035+f*.01)),'#ff9a2e');sdot(c,P(X(.88),Y(.2),W*.42),Math.max(1,W*.02),'#ffe08a')});return}
 if(k8===6){/* materials recovery: a shed with a conveyor climbing to the sorting line, bales of paper, cans and plastic stacked outside, and a forklift */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#a8adb3');
  D.add(X(.3),Y(.3),()=>{box3(c,X(.08),Y(.08),W*.45,W*.4,0,W*.24,'#3d8bfd','#2f6fd0',1);box3(c,X(.08),Y(.08),W*.45,W*.4,W*.24,W*.03,'#e8ebee','#c9ccd1',0);faceDo(c,X(.08),Y(.08),W*.45,W*.4,()=>{c.fillStyle='#ffffff';c.font='700 '+Math.max(5,W*.05)+'px Fredoka';c.textAlign='center';c.fillText('RECYCLING',X(.3),Y(.48)-W*.17)})});
  D.add(X(.65),Y(.3),()=>{const a=P(X(.85),Y(.3),W*.03),b=P(X(.53),Y(.3),W*.2);seg(c,a,b,'#4a5560',Math.max(2,S*.05));for(let q=0;q<5;q++){const f=((t*.3+q/5)%1);sdot(c,[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f-S*.02],Math.max(.8,S*.018),['#3d8bfd','#f5c518','#e5484d','#3fb85c','#ffffff'][q])}seg(c,P(X(.7),Y(.3),0),P(X(.7),Y(.3),W*.12),'#7d868f',Math.max(.8,S*.015))});
  const bc=['#c9b48a','#9aa0a8','#3d8bfd','#3fb85c','#e5484d'];for(let q=0;q<5;q++)for(let r=0;r<2;r++)D.add(X(.12+q*.15),Y(.65+r*.14),()=>{for(let z=0;z<1+((q+r+sd)%2);z++)box3(c,X(.1+q*.15),Y(.62+r*.14),W*.1,W*.1,W*.08*z,W*.08,bc[q],shade(bc[q],-.2),0)});
  const u=(Math.sin(t*.5+sd)+1)/2;D.add(X(.2+u*.6),Y(.92),()=>{box3(c,X(.18+u*.6),Y(.9),W*.08,W*.06,0,W*.05,'#f5c518','#c9a00f',0);seg(c,P(X(.26+u*.6),Y(.9),0),P(X(.26+u*.6),Y(.9),W*.1),'#4a5560',Math.max(.8,S*.015))});return}
 if(k8===8){/* energy from waste: a tall boiler hall with a waste bunker, a chimney with a steam plume, a turbine hall, an ash trailer and a lorry tipping into the bunker */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#9aa0a8');
  D.add(X(.35),Y(.35),()=>{const bx=X(.1),by=Y(.1),bw=W*.5,bd=W*.4,h=W*.4;box3(c,bx,by,bw,bd,0,h,'#d9dde1','#b9bfc6',1);box3(c,bx,by,bw*.45,bd,h,W*.02,'#3d8bfd','#2f6fd0',0);box3(c,bx+bw*.45,by,bw*.55,bd,h,W*.12,'#c9ccd1','#a8adb3',0);
   faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#3d8bfd';c.fillRect(bx,fy-h*.62,bw,h*.06);c.fillStyle='#4a5560';for(let q=0;q<3;q++)c.fillRect(bx+bw*(.06+q*.14),fy-h*.38,bw*.1,h*.38);c.fillStyle='#ffffff';c.font='700 '+Math.max(5,W*.045)+'px Fredoka';c.textAlign='center';c.fillText('WASTE TO ENERGY',bx+bw*.62,fy-h*.75)})});
  D.add(X(.72),Y(.2),()=>{cyl(c,X(.72),Y(.2),W*.045,W*.8,'#e8ebee',0,0);for(const z of [.55,.7])cyl(c,X(.72),Y(.2),W*.047,W*.02,'#e5484d',0,W*z);for(let q=0;q<3;q++){const ph=(t*.35+q/3)%1;c.globalAlpha=.4*(1-ph);sdot(c,P(X(.72)+ph*W*.15,Y(.2),W*(.84+ph*.35)),Math.max(1.5,W*(.04+ph*.06)),'#ffffff');c.globalAlpha=1}});
  D.add(X(.82),Y(.55),()=>{box3(c,X(.68),Y(.42),W*.26,W*.24,0,W*.16,'#c9ccd1','#a8adb3',1);box3(c,X(.68),Y(.42),W*.26,W*.24,W*.16,W*.02,'#4a5560','#3a3f45',0)});
  const u=(t*.05+sd*.1)%1;D.add(X(.3),Y(.68),()=>wTruck(c,X(.1+Math.min(u,.5)*.5),Y(.6),W,S,'#3fb85c',u>.45&&u<.6));
  D.add(X(.75),Y(.85),()=>{box3(c,X(.6),Y(.8),W*.28,W*.1,S*.02,W*.07,'#6f7780','#5a6068',0);box3(c,X(.6),Y(.8),W*.28,W*.1,W*.07+S*.02,W*.02,'#3a3f45','#2b2f36',0)});return}
 if(k8===9){/* food waste digester: two green digester tanks with gas domes, a gas holder, an engine container that makes power, a flare and a reception shed */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#b7b2a6');
  for(let q=0;q<2;q++)D.add(X(.28+q*.32),Y(.32),()=>{cyl(c,X(.28+q*.32),Y(.32),W*.14,W*.2,'#4f8a5a',0,0);cyl(c,X(.28+q*.32),Y(.32),W*.14,W*.05,'#e8ebee',1,W*.2);seg(c,P(X(.28+q*.32)+W*.14,Y(.32),0),P(X(.28+q*.32)+W*.14,Y(.32),W*.2),'#c9ccd1',Math.max(.6,S*.01))});
  D.add(X(.82),Y(.3),()=>{cyl(c,X(.82),Y(.3),W*.1,W*.06,'#9aa0a8',0,0);cyl(c,X(.82),Y(.3),W*.1,W*.08,'#3a6a4a',1,W*.06)});
  D.add(X(.3),Y(.75),()=>{box3(c,X(.08),Y(.62),W*.42,W*.28,0,W*.18,'#e8ebee','#c9ccd1',1);gable(c,X(.08),Y(.62),W*.42,W*.28,W*.18,W*.06,'#3fb85c','#2f8a3f','#e8ebee');faceDo(c,X(.08),Y(.62),W*.42,W*.28,()=>{c.fillStyle='#4a5560';c.fillRect(X(.2),Y(.9)-W*.13,W*.16,W*.13)})});
  D.add(X(.68),Y(.75),()=>{box3(c,X(.58),Y(.68),W*.22,W*.1,0,W*.1,'#3fb85c','#2f8a3f',0);seg(c,P(X(.62),Y(.72),W*.1),P(X(.62),Y(.72),W*.2),'#9aa0a8',Math.max(1,S*.02));const ph=(t*.5)%1;c.globalAlpha=.3*(1-ph);sdot(c,P(X(.62),Y(.72),W*(.22+ph*.15)),Math.max(1,W*.03*(1+ph)),'#c9ccd1');c.globalAlpha=1});
  D.add(X(.9),Y(.85),()=>{seg(c,P(X(.9),Y(.85),0),P(X(.9),Y(.85),W*.3),'#9aa0a8',Math.max(1,S*.025));const f=(Math.sin(t*8)+1)/2;sdot(c,P(X(.9),Y(.85),W*(.33+f*.02)),Math.max(1.2,W*(.025+f*.01)),'#ff9a2e')});return}
 if(k8===10){/* household drop-off centre: a raised drive-through deck with steps, a row of open skips below it, labelled bays, cars dropping off and a canopy */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#8f969d');Rc(c,X(.05),Y(.05),W*.9,W*.2,'#6f7780');
  D.add(X(.5),Y(.12),()=>{box3(c,X(.08),Y(.06),W*.84,W*.16,0,W*.1,'#9aa0a8','#7d868f',0);for(let q=0;q<10;q++)seg(c,P(X(.09+q*.09),Y(.22),W*.1),P(X(.09+q*.09),Y(.22),W*.16),'#f5c518',Math.max(.6,S*.01));seg(c,P(X(.08),Y(.22),W*.16),P(X(.92),Y(.22),W*.16),'#f5c518',Math.max(.8,S*.012))});
  const sk=['#3fb85c','#3d8bfd','#4a5560','#f5c518','#e5484d'];for(let q=0;q<5;q++)D.add(X(.15+q*.17),Y(.32),()=>{box3(c,X(.08+q*.17),Y(.24),W*.15,W*.14,0,W*.08,sk[q],shade(sk[q],-.2),0);for(let r=0;r<3;r++)sdot(c,P(X(.11+q*.17+r*.04),Y(.3),W*.085),Math.max(.8,S*.018),['#c9b48a','#9aa0a8','#ffffff'][(q+r)%3])});
  for(let q=0;q<3;q++){const ph=(t*.08+q/3+sd*.1)%1;D.add(X(.1+ph*.8),Y(.16),()=>miniCar(c,X(.06+ph*.8),Y(.1),W*.12,W*.07,CARC[(sd+q)%CARC.length],0))}
  D.add(X(.7),Y(.7),()=>{for(const [a,b] of [[.5,.55],[.9,.55],[.5,.85],[.9,.85]])seg(c,P(X(a),Y(b),0),P(X(a),Y(b),W*.16),'#9aa0a8',Math.max(.8,S*.015));box3(c,X(.5),Y(.55),W*.4,W*.3,W*.16,W*.02,'#3fb85c','#2f8a3f',0);for(let q=0;q<4;q++)box3(c,X(.54+q*.09),Y(.66),W*.06,W*.08,0,W*.08,['#e5484d','#f28c28','#3d8bfd','#4a5560'][q],shade(['#e5484d','#f28c28','#3d8bfd','#4a5560'][q],-.2),0)});
  D.add(X(.2),Y(.75),()=>{box3(c,X(.1),Y(.62),W*.22,W*.2,0,W*.12,'#e8ebee','#c9ccd1',1);zPpl(c,X(.36),Y(.82),S*.8,'#f28c28')});return}
 if(k8===11){/* glass and metal yard: heaps of crushed glass by colour, a scrap metal pile with a grab crane swinging over it, a baler and stacked can bales */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#a8a396');for(let q=0;q<3;q++)Rc(c,X(.08+q*.15),Y(.06),Math.max(.8,S*.02),W*.3,'#7d868f');
  const gc=['#5fae6a','#8a5a2a','#d8eef0'];for(let q=0;q<3;q++)D.add(X(.15+q*.15),Y(.2),()=>{cbCone(c,X(.15+q*.15),Y(.2),W*.07,W*.08,gc[q]);for(let r=0;r<4;r++)sdot(c,P(X(.13+q*.15+r*.015),Y(.2),W*(.02+r*.012)),Math.max(.6,S*.01),'rgba(255,255,255,.7)')});
  D.add(X(.7),Y(.35),()=>{cbCone(c,X(.7),Y(.35),W*.2,W*.16,'#7d6a5a');for(let r=0;r<10;r++)sdot(c,P(X(.6+hh(sd+r,921)*.2),Y(.28+hh(sd+r,922)*.14),W*(.03+hh(sd+r,923)*.08)),Math.max(.8,S*.02),['#9aa0a8','#b5523a','#5d6670','#c9a96a'][r%4])});
  D.add(X(.45),Y(.6),()=>{const an=Math.sin(t*.4+sd)*1.2,bx=X(.45),by=Y(.6);box3(c,bx-W*.06,by-W*.05,W*.12,W*.1,0,W*.08,'#f5c518','#c9a00f',0);const tip=[bx+Math.cos(an)*W*.3,by-Math.sin(an)*W*.25,W*.35];seg(c,P(bx,by,W*.1),P(...tip),'#e5a81a',Math.max(1.5,S*.04));seg(c,P(...tip),P(tip[0],tip[1],W*.2),'#4a5560',Math.max(.8,S*.015));sdot(c,P(tip[0],tip[1],W*.19),Math.max(1.2,S*.03),'#5d6670')});
  D.add(X(.2),Y(.75),()=>{box3(c,X(.08),Y(.62),W*.24,W*.14,0,W*.12,'#3d8bfd','#2f6fd0',0);seg(c,P(X(.2),Y(.69),W*.12),P(X(.2),Y(.69),W*.2),'#9aa0a8',Math.max(1,S*.02))});
  for(let q=0;q<4;q++)for(let r=0;r<2;r++)D.add(X(.6+q*.09),Y(.75+r*.1),()=>{for(let z=0;z<1+((q+r)%2);z++)box3(c,X(.56+q*.09),Y(.7+r*.1),W*.08,W*.08,W*.07*z,W*.07,'#b9bfc6','#9aa3ab',0)});return}
 /* k8===7: bin depot: rows of new wheelie bins and skips, a lorry wash, a workshop and the bin lorries parked up ready for their rounds */
 Rc(c,X(.05),Y(.05),W*.9,W*.9,'#8f969d');for(let q=0;q<3;q++)D.add(X(.2),Y(.2+q*.2),()=>wTruck(c,X(.08),Y(.15+q*.2),W,S,['#3fb85c','#3d8bfd','#3fb85c'][q],0));
 for(let r=0;r<3;r++)for(let q=0;q<5;q++){const bx=X(.5+q*.08),by=Y(.12+r*.1),col=['#3fb85c','#3d8bfd','#4a5560','#f5c518'][(q+r)%4];D.add(bx,by,()=>box3(c,bx,by,W*.05,W*.05,0,W*.07,col,shade(col,-.2),0))}
 D.add(X(.7),Y(.65),()=>{box3(c,X(.5),Y(.48),W*.4,W*.3,0,W*.18,'#d9dde1','#b9bfc6',1);box3(c,X(.5),Y(.48),W*.4,W*.3,W*.18,W*.02,'#3fb85c','#2f8a3f',0);faceDo(c,X(.5),Y(.48),W*.4,W*.3,()=>{c.fillStyle='#4a5560';c.fillRect(X(.56),Y(.78)-W*.13,W*.12,W*.13);c.fillRect(X(.72),Y(.78)-W*.13,W*.12,W*.13)})});
 for(let q=0;q<2;q++)D.add(X(.2+q*.2),Y(.88),()=>box3(c,X(.1+q*.2),Y(.84),W*.16,W*.08,0,W*.06,'#f28c28','#c96f1a',0));return}
function watMod(c,k8,x,y,W,S,t,sd,D,X,Y){const rail=(x0,y0,x1,y1,z)=>seg(c,P(x0,y0,z),P(x1,y1,z),'#f5c518',Math.max(.8,S*.012)),wheel=(p,r)=>scr(c,()=>{c.strokeStyle='#e5484d';c.lineWidth=Math.max(.8,S*.012);c.beginPath();c.arc(p[0],p[1],r,0,7);c.moveTo(p[0]-r,p[1]);c.lineTo(p[0]+r,p[1]);c.stroke()});
 if(k8===4){/* clarifiers: two round tanks of clear water with turning bridges and a weir ring, and a chemical dosing hut with drums and a lime silo */
  for(let q=0;q<2;q++){const cx=X(.3+q*.36),cy=Y(.32+q*.3),r=W*.2;Ci(c,cx,cy,r,'#9aa0a8');Ci(c,cx,cy,r*.88,'#5fb3e6');setM(c,GM);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=Math.max(.6,S*.01);c.beginPath();c.ellipse(cx,cy,r*.72,r*.72,0,0,7);c.stroke();CURM=null;
   D.add(cx,cy,()=>{const an=t*.35+q*2+sd;box3(c,cx-S*.03,cy-S*.03,S*.06,S*.06,0,S*.1,'#c9ccd1','#a8adb3',0);const e=P(cx+Math.cos(an)*r*.88,cy+Math.sin(an)*r*.88,S*.07);seg(c,P(cx,cy,S*.09),e,'#e8ebee',Math.max(1.5,S*.045));seg(c,P(cx,cy,S*.13),P(cx+Math.cos(an)*r*.88,cy+Math.sin(an)*r*.88,S*.11),'#f5c518',Math.max(.8,S*.012));sdot(c,e,Math.max(1,S*.02),'#4a5560')})}
  D.add(X(.8),Y(.2),()=>{box3(c,X(.7),Y(.08),W*.22,W*.16,0,W*.14,'#e8ebee','#d3d8dd',1);box3(c,X(.7),Y(.08),W*.22,W*.16,W*.14,W*.02,'#2a8fd0','#1f6fa8',0);cyl(c,X(.9),Y(.32),W*.05,W*.3,'#d9dde1',1,0);seg(c,P(X(.9),Y(.32),W*.3),P(X(.8),Y(.16),W*.17),'#9aa0a8',Math.max(1,S*.02))});
  for(let q=0;q<4;q++)D.add(X(.12+q*.06),Y(.9),()=>cyl(c,X(.12+q*.06),Y(.9),W*.025,W*.06,['#2a8fd0','#f5c518','#2a8fd0','#e8ebee'][q],0,0));return}
 if(k8===5){/* intake pump house: a brick hall with a pitched roof, three big blue pipes with red valve wheels, a gantry crane and a worker */
  Rc(c,X(.05),Y(.05),W*.9,W*.9,'#b9bfc6');
  for(let q=0;q<3;q++){const py=.58+q*.12;D.add(X(.7),Y(py),()=>{box3(c,X(.45),Y(py),W*.5,W*.07,W*.02,W*.07,'#2a8fd0','#1f6fa8',0);box3(c,X(.62),Y(py-.01),W*.05,W*.09,W*.015,W*.1,'#1f6fa8','#174f7a',0);wheel(P(X(.645),Y(py+.035),W*.16),Math.max(1.2,W*.03))})}
  D.add(X(.3),Y(.35),()=>{const bx=X(.08),by=Y(.1),bw=W*.4,bd=W*.75,h=W*.26;box3(c,bx,by,bw,bd,0,h,'#b5523a','#94422f',1);owins(c,bx,by,bw,bd,0,h,2,'#9fc8ea');gable(c,bx,by,bw,bd,h,W*.12,'#5d6670','#4a5560','#b5523a');
   faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#ffffff';c.font='700 '+Math.max(5,W*.045)+'px Fredoka';c.textAlign='center';c.fillText('PUMP HOUSE',bx+bw/2,fy-h*.82)})});
  D.add(X(.75),Y(.3),()=>{for(const a of [.55,.92])seg(c,P(X(a),Y(.3),0),P(X(a),Y(.3),W*.32),'#f5c518',Math.max(1,S*.025));seg(c,P(X(.55),Y(.3),W*.32),P(X(.92),Y(.3),W*.32),'#f5c518',Math.max(1.2,S*.03));const u=(Math.sin(t*.3+sd)+1)/2,hx=X(.58+u*.3);seg(c,P(hx,Y(.3),W*.32),P(hx,Y(.3),W*.18),'#4a5560',Math.max(.6,S*.008));box3(c,hx-W*.03,Y(.27),W*.06,W*.06,W*.12,W*.06,'#2a8fd0','#1f6fa8',0)});
  D.add(X(.6),Y(.9),()=>zPpl(c,X(.55)+Math.sin(t*.25+sd)*S*.1,Y(.92),S*.8,'#f28c28'));return}
 if(k8===6){/* covered clean water tanks: two grassed domes with air vents and hatches, a fenced path and a small lab with a radio mast */
  for(let q=0;q<2;q++){const cx=X(.3+q*.4),cy=Y(.35+q*.25);D.add(cx,cy,()=>{cyl(c,cx,cy,W*.19,W*.07,'#9aa0a8',0,0);cyl(c,cx,cy,W*.19,W*.04,'#7cc35a',1,W*.07);for(let v=0;v<3;v++){const an=v*2.1+q,vx=cx+Math.cos(an)*W*.1,vy=cy+Math.sin(an)*W*.1;seg(c,P(vx,vy,W*.1),P(vx,vy,W*.16),'#c9ccd1',Math.max(1,S*.02));sdot(c,P(vx,vy,W*.17),Math.max(1,S*.025),'#e8ebee')}box3(c,cx-W*.03,cy-W*.03,W*.06,W*.06,W*.11,W*.02,'#4a5560','#3a3f45',0)})}
  Rc(c,X(.06),Y(.86),W*.88,W*.04,'#d8cfb8');for(let q=0;q<9;q++)D.add(X(.08+q*.1),Y(.92),()=>seg(c,P(X(.08+q*.1),Y(.93),0),P(X(.08+q*.1),Y(.93),W*.06),'#8a929a',Math.max(.6,S*.01)));
  D.add(X(.82),Y(.2),()=>{box3(c,X(.72),Y(.08),W*.2,W*.14,0,W*.1,'#ffffff','#e3e8ee',1);seg(c,P(X(.88),Y(.12),W*.1),P(X(.88),Y(.12),W*.36),'#9aa0a8',Math.max(.8,S*.015));sdot(c,P(X(.88),Y(.12),W*.37),Math.max(1,S*.02),(t*2|0)%2?'#e5484d':'#ffd23f')});return}
 /* k8===7: aeration lagoon: a pond with fountain jets, a stepped cascade feeding it, a footbridge with rails, reeds and a worker taking samples */
 Rc(c,X(.05),Y(.05),W*.9,W*.9,'#8fcf6a');Rc(c,X(.12),Y(.2),W*.72,W*.62,'#9aa0a8');Rc(c,X(.14),Y(.22),W*.68,W*.58,'#4aa8e8');
 for(let q=0;q<3;q++)D.add(X(.88),Y(.25+q*.1),()=>box3(c,X(.84),Y(.22+q*.1),W*.1,W*.1,0,W*(.12-q*.04),'#9aa0a8','#7d868f',0));
 for(let q=0;q<3;q++){const fx=X(.3+q*.2),fy=Y(.4+(q%2)*.2);D.add(fx,fy,()=>{sdot(c,P(fx,fy,S*.01),Math.max(1,S*.03),'#d9eef8');for(let d=0;d<8;d++){const an=d*.785,ph=(t*1.2+d/8+q*.3)%1,r=W*.08*ph;sdot(c,P(fx+Math.cos(an)*r,fy+Math.sin(an)*r,W*.18*Math.sin(ph*Math.PI)),Math.max(.8,S*.02*(1-ph*.5)),'rgba(235,248,255,'+(1-ph*.7).toFixed(2)+')')}})}
 D.add(X(.5),Y(.5),()=>{box3(c,X(.48),Y(.2),W*.05,W*.62,W*.05,W*.02,'#c9ccd1','#a8adb3',0);rail(X(.48),Y(.2),X(.48),Y(.82),W*.11);rail(X(.53),Y(.2),X(.53),Y(.82),W*.11)});
 for(let q=0;q<8;q++){const fx=.08+(q%2)*.03,fy=.25+((q/2)|0)*.14;D.add(X(fx),Y(fy),()=>seg(c,P(X(fx),Y(fy),0),P(X(fx)+S*.015*Math.sin(t+q),Y(fy),S*.15),'#4f8a3a',Math.max(1,S*.018)))}
 D.add(X(.5),Y(.9),()=>zPpl(c,X(.5),Y(.88),S*.8,'#f28c28'));return}
/* the smaller blocks round the main plant */
function utilMod(c,tp,v,x,y,W,S,t,sd,D,X,Y){const lw2=Math.max(.8,S*.015),k=v%4;Rc(c,X(.03),Y(.03),W*.94,W*.94,['#c9c6bd','#cdd7d9','#c3c9b2','#c9bda4'][tp-8]);
 if(utilityDetail()){
  surfaceFinish(c,X(.03),Y(.03),W*.94,W*.94,0,'stone');
  servicePad(c,x,y,W,tp)
 }
 const wf=()=>{const n=Math.round(W/S);for(let a=0;a<n;a++)for(let b=0;b<n;b++)if((a+b)%2===0||n<3)bld(c,'wind',x+a*S,y+b*S,S,t+sd*.1+a)};
 if(tp===8){const k8=v%8;if(k8>=4){powMod(c,k8,x,y,W,S,t,sd,D,X,Y);return}const pick=[['coal','wind','coal','sub'],['solar','wind','batt','sub'],['solar','wind','batt','solar']][ETIER][k];
  if(pick==='wind'){wf();return}if(pick==='coal'||pick==='solar'){bld(c,pick,x,y,S,t,-1,W);return}
  if(pick==='batt'){for(let r=0;r<3;r++)for(let q=0;q<2;q++)D.add(X(.15+q*.42),Y(.15+r*.25),()=>{box3(c,X(.1+q*.42),Y(.12+r*.25),W*.36,W*.16,0,W*.12,'#f2f4f6','#cfd5db',0);faceDo(c,X(.1+q*.42),Y(.12+r*.25),W*.36,W*.16,()=>{c.fillStyle=(t*2+r+q|0)%3?'#3fb85c':'#9be59b';c.fillRect(X(.12+q*.42),Y(.28+r*.25)-W*.07,W*.04,W*.03)})});return}
  /* substation: transformers, a steel gantry and wires */for(let q=0;q<3;q++)D.add(X(.2+q*.28),Y(.6),()=>{box3(c,X(.12+q*.28),Y(.5),W*.18,W*.16,0,W*.12,'#8a9a8a','#6f7f6f',0);for(let r=0;r<3;r++)seg(c,P(X(.15+q*.28+r*.05),Y(.6),W*.12),P(X(.15+q*.28+r*.05),Y(.6),W*.2),'#c9a96a',Math.max(1,S*.03))});
  D.add(X(.5),Y(.25),()=>{const h=W*.4;for(const f of [.1,.9])for(const g of [.15,.3])seg(c,P(X(f),Y(g),0),P(X(f),Y(g),h),'#8a929a',lw2);seg(c,P(X(.1),Y(.22),h),P(X(.9),Y(.22),h),'#8a929a',lw2*1.5);for(let q=0;q<3;q++)seg(c,P(X(.25+q*.25),Y(.22),h),P(X(.2+q*.28),Y(.58),W*.2),'#3a3f45',1)});return}
 if(tp===9){const k8=v%8;if(k8>=4){watMod(c,k8,x,y,W,S,t,sd,D,X,Y);return}if(k===0){bld(c,'pump',x,y,S,t,-1,W);return}
  if(k===1){/* water tower */D.add(X(.5),Y(.5),()=>{const h=W*.55;for(const [a,b] of [[.35,.35],[.65,.35],[.35,.65],[.65,.65]])seg(c,P(X(a),Y(b),0),P(X(.5)+(a-.5)*.5*W/W,Y(.5)+(b-.5)*.5,h),'#9aa0a8',Math.max(1.2,S*.03));for(const z of [h*.35,h*.68])seg(c,P(X(.38),Y(.38),z),P(X(.62),Y(.62),z),'#b9bfc6',Math.max(.8,S*.015));{const lx=X(.5)+W*.05,ly=Y(.5)+W*.05;seg(c,P(lx-W*.02,ly,0),P(lx-W*.02,ly,h),'#c9ccd1',Math.max(.6,S*.01));seg(c,P(lx+W*.02,ly,0),P(lx+W*.02,ly,h),'#c9ccd1',Math.max(.6,S*.01));for(let r=1;r<8;r++)seg(c,P(lx-W*.02,ly,h*r/8),P(lx+W*.02,ly,h*r/8),'#c9ccd1',Math.max(.5,S*.008))}cyl(c,X(.5),Y(.5),W*.28,W*.015,'#8a929a',0,h-W*.015);cyl(c,X(.5),Y(.5),W*.22,W*.2,'#e8f2f8',1,h);sdot(c,P(X(.5),Y(.5),h+W*.36),Math.max(1,S*.025),(t*1.5|0)%2?'#e5484d':'#7a1f22');cyl(c,X(.5),Y(.5),W*.23,W*.03,'#2a8fd0',0,h+W*.08);const q=P(X(.5),Y(.72),h+W*.12);scr(c,()=>{c.fillStyle='#2a8fd0';c.font='700 '+Math.max(5,W*.07)+'px Fredoka';c.textAlign='center';c.fillText('WATER',q[0],q[1])})});return}
  if(k===2){/* reservoir with a dam wall */Rc(c,X(.08),Y(.08),W*.84,W*.84,'#9aa0a8');Rc(c,X(.12),Y(.12),W*.76,W*.7,'#3f9ad8');setM(c,GM);c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1;for(let q=0;q<4;q++){const ph=(t*.3+q*.25)%1;c.beginPath();c.moveTo(X(.2+q*.15),Y(.3+ph*.4));c.lineTo(X(.3+q*.15),Y(.3+ph*.4));c.stroke()}CURM=null;for(let q=0;q<7;q++)D.add(X(.18+q*.1),Y(.66),()=>sdot(c,P(X(.18+q*.1),Y(.66)+Math.sin(t+q)*S*.01,S*.02),Math.max(1,S*.022),q%2?'#ffffff':'#e5484d'));D.add(X(.5),Y(.85),()=>box3(c,X(.1),Y(.82),W*.8,W*.06,0,W*.1,'#c9ccd1','#a8adb3',0));D.add(X(.6),Y(.45),()=>{box3(c,X(.585),Y(.45),W*.03,W*.37,W*.1,W*.015,'#c9ccd1','#a8adb3',0);seg(c,P(X(.585),Y(.45),W*.15),P(X(.585),Y(.82),W*.15),'#f5c518',Math.max(.8,S*.012));cyl(c,X(.6),Y(.4),W*.07,W*.2,'#d9dde1',0,0);box3(c,X(.55),Y(.35),W*.1,W*.1,W*.2,W*.05,'#2a8fd0','#1f6fa8',0)});return}
  /* filter beds */for(let q=0;q<2;q++)for(let r=0;r<3;r++){Rc(c,X(.1+q*.42),Y(.1+r*.28),W*.38,W*.24,'#a8946a');Rc(c,X(.12+q*.42),Y(.12+r*.28),W*.34,W*.2,(t*.5+q+r|0)%3?'#6cbbe8':'#c9b48a')}if(S>=14){Rc(c,X(.475),Y(.08),W*.05,W*.84,'#d3d8dd');D.add(X(.5),Y(.5),()=>{const rl=(a,b,z)=>seg(c,P(a[0],a[1],z),P(b[0],b[1],z),'#f5c518',Math.max(.8,S*.012));rl([X(.475),Y(.08)],[X(.475),Y(.92)],W*.05);rl([X(.525),Y(.08)],[X(.525),Y(.92)],W*.05);for(let r=0;r<3;r++)for(const q of [.46,.54])scr(c,()=>{const p=P(X(q),Y(.2+r*.28),W*.04);c.strokeStyle='#e5484d';c.lineWidth=Math.max(.8,S*.012);c.beginPath();c.arc(p[0],p[1],Math.max(1,W*.018),0,7);c.stroke()})});D.add(X(.5),Y(.94),()=>box3(c,X(.44),Y(.9),W*.12,W*.06,0,W*.09,'#e8ebee','#c9ccd1',0))}return}
 if(tp===10){const k8=v%8;if(k8!==1&&k8!==2&&k8!==0&&k8!==3){sewMod(c,k8,x,y,W,S,t,sd,D,X,Y);return}if(k===1){bld(c,'sewage',x,y,S,t,-1,W);return}
  if(k===0||k===3){/* round settling tanks with slowly turning bridges */const n=W>=S*2.5?2:1;for(let a=0;a<n;a++)for(let b=0;b<n;b++){const cx=X((a+.5)/n),cy=Y((b+.5)/n),r=W*.42/n;Ci(c,cx,cy,r,'#9aa0a8');Ci(c,cx,cy,r*.86,k?'#8a9a5a':'#6a8a6a');D.add(cx,cy,()=>{const an=t*.4+a+b*2;if(utilityDetail())tankWalk(c,cx,cy,r*.93,0);seg(c,P(cx-r,cy,S*.07),P(cx,cy,S*.07),'#c9ccd1',Math.max(1.2,S*.03));seg(c,P(cx-r,cy,S*.12),P(cx,cy,S*.12),'#f5c518',Math.max(.6,S*.01));box3(c,cx-S*.03,cy-S*.03,S*.06,S*.06,0,S*.1,'#c9ccd1','#a8adb3',0);seg(c,P(cx,cy,S*.08),P(cx+Math.cos(an)*r*.86,cy+Math.sin(an)*r*.86,S*.06),'#e8e8e8',Math.max(1.5,S*.04))})}return}
  /* reed beds and two egg digesters */Rc(c,X(.08),Y(.08),W*.5,W*.84,'#6fa64a');for(let q=0;q<14;q++){const fx=.12+(q%3)*.15,fy=.12+((q/3)|0)*.17;D.add(X(fx),Y(fy),()=>seg(c,P(X(fx),Y(fy),0),P(X(fx)+S*.02*Math.sin(t+q),Y(fy),S*.2),'#4f8a3a',Math.max(1,S*.02)))}
  for(let q=0;q<2;q++)D.add(X(.78),Y(.3+q*.4),()=>{cyl(c,X(.78),Y(.3+q*.4),W*.12,W*.3,'#d9dde1',1,0);sdot(c,P(X(.78),Y(.3+q*.4),W*.33),Math.max(2,W*.1),'#c9ced3');for(let r=0;r<6;r++)seg(c,P(X(.78)+W*.13*Math.cos(r*1.05),Y(.3+q*.4)+W*.13*Math.sin(r*1.05),0),P(X(.78)+W*.13*Math.cos(r*1.05),Y(.3+q*.4)+W*.13*Math.sin(r*1.05),W*.3),'rgba(120,128,136,.5)',Math.max(.6,S*.008))});D.add(X(.62),Y(.9),()=>{cyl(c,X(.62),Y(.9),W*.07,W*.06,'#7d8d7d',1,0);seg(c,P(X(.93),Y(.92),0),P(X(.93),Y(.92),W*.32),'#9aa0a8',Math.max(1,S*.025));const f=(Math.sin(t*8)+1)/2;sdot(c,P(X(.93),Y(.92),W*(.35+f*.02)),Math.max(1.2,W*(.025+f*.01)),'#ff9a2e')});return}
 /* waste */{const k8=v%12;if(k8>=4){wasMod(c,k8,x,y,W,S,t,sd,D,X,Y);return}}const pick=(ETIER?['recycle','sort','compost','recycle']:['dump','dump','compost','recycle'])[k];
 if(pick==='dump'||pick==='recycle'){bld(c,pick,x,y,S,t,-1,W);return}
 if(pick==='compost'){Rc(c,X(.06),Y(.06),W*.88,W*.88,'#a8946a');for(let q=0;q<4;q++)D.add(X(.5),Y(.15+q*.2),()=>{box3(c,X(.1),Y(.1+q*.2),W*.8,W*.1,0,W*.06,'#6b4a2a','#5a3a20',0);for(let r=0;r<3;r++){const ph=(t*.4+r/3+q*.2)%1;c.globalAlpha=.4*(1-ph);sdot(c,P(X(.2+r*.3),Y(.15+q*.2),W*(.07+ph*.12)),Math.max(1,W*.025*(1+ph)),'#ffffff');c.globalAlpha=1}seg(c,P(X(.82),Y(.15+q*.2),W*.06),P(X(.82),Y(.15+q*.2),W*.12),'#c9ccd1',Math.max(.6,S*.01))});const u=(Math.sin(t*.4+sd)+1)/2;D.add(X(.1+u*.8),Y(.88),()=>{box3(c,X(.06+u*.8),Y(.84),W*.12,W*.08,0,W*.06,'#f5c518','#c9a00f',0);box3(c,X(.04+u*.8),Y(.83),W*.04,W*.1,0,W*.04,'#9aa0a8','#7d868f',0)});return}
 /* sorting yard: a shed, colour-coded containers and trucks coming and going */D.add(X(.35),Y(.3),()=>{box3(c,X(.08),Y(.08),W*.55,W*.4,0,W*.22,'#3fb85c','#2f8a3f',1);box3(c,X(.08),Y(.08),W*.55,W*.4,W*.22,W*.03,'#e8ebee','#c9ccd1',0);faceDo(c,X(.08),Y(.08),W*.55,W*.4,()=>{c.fillStyle='#2b2f36';c.fillRect(X(.25),Y(.48)-W*.16,W*.2,W*.16)})});
 Rc(c,X(.1),Y(.55),W*.3,W*.1,'#6f7780');D.add(X(.45),Y(.6),()=>{box3(c,X(.42),Y(.52),W*.1,W*.08,0,W*.09,'#e8ebee','#c9ccd1',0);box3(c,X(.42),Y(.52),W*.1,W*.08,W*.09,W*.015,'#3fb85c','#2f8a3f',0)});D.add(X(.66),Y(.3),()=>seg(c,P(X(.63),Y(.28),W*.15),P(X(.7),Y(.3),W*.11),'#4a5560',Math.max(1.5,S*.04)));for(let q=0;q<4;q++){const col=['#3d8bfd','#3fb85c','#f5c518','#e5484d'][q];D.add(X(.75),Y(.12+q*.2),()=>box3(c,X(.7),Y(.08+q*.2),W*.22,W*.14,0,W*.1,col,shade(col,-.2),0))}
 const u=(t*.06+sd*.1)%1;D.add(X(.1+u*.8),Y(.75),()=>{box3(c,X(.08+u*.8),Y(.7),W*.16,W*.1,0,W*.1,'#3fb85c','#2f8a3f',0);box3(c,X(.2+u*.8),Y(.7),W*.06,W*.1,0,W*.08,'#e8ebee','#c9ccd1',0)})}
/* casino zone attractions: hotel tower, pool and cabanas, show theatre, parking garage, wedding chapel, fountain lake, nightclub, buffet hall */
function zCasinoMod(c,v,x,y,W,S,t,sd,D,X,Y){const on=(t*3|0)%2,gold='#e8c35a',gold2='#c9a227',pur='#6b3fa0',pink='#ff5ac8',lit=NIGHT?'#ffe9a8':'#f5e3a8';
 Rc(c,X(.03),Y(.03),W*.94,W*.94,'#4a3a66');for(const [fx,fy] of [[.06,.94],[.94,.06]])D.add(X(fx),Y(fy),()=>tpLamp(c,X(fx),Y(fy),S,t));
 if(v===0){/* hotel tower with a lit crown and a pool, palms at the door */const th=W*1.15,bx=X(.15),by=Y(.12),bw=W*.5,bd=W*.4,hc=['#e8c35a','#d9dde1','#c9785a','#1f3f6b'][sd%4];
  D.add(X(.4),Y(.32),()=>{box3(c,bx,by,bw,bd,0,th,hc,shade(hc,-.18),1);owins(c,bx,by,bw,bd,0,th,1,lit);faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle=pink;c.font='700 '+Math.max(6,W*.06)+'px Fredoka';c.textAlign='center';c.fillText('HOTEL',bx+bw/2,fy-th*.92)});
   box3(c,bx+bw*.1,by+bd*.1,bw*.8,bd*.8,th,W*.05,pur,pink,0);box3(c,bx+bw*.3,by+bd*.3,bw*.4,bd*.4,th+W*.05,W*.06,gold,gold2,0);const q=P(bx+bw/2,by+bd/2,th+W*.14);scr(c,()=>{c.fillStyle=on?pink:'#ffd23f';c.beginPath();c.arc(q[0],q[1],Math.max(2,S*.06),0,7);c.fill()})});
  Rc(c,X(.12),Y(.62),W*.6,W*.26,'#e8dcc0');RR(c,X(.16),Y(.66),W*.4,W*.16,S*.05,'#47b3ea');for(let k=0;k<4;k++)D.add(X(.2+k*.09),Y(.86),()=>box3(c,X(.18+k*.09),Y(.84),W*.06,W*.03,0,S*.03,'#ffffff','#d6d6d6',0));
  for(const [fx,fy] of [[.8,.3],[.82,.75]])D.add(X(fx),Y(fy),()=>zPalm(c,X(fx),Y(fy),S,t));D.add(X(.7),Y(.9),()=>miniCar(c,X(.6),Y(.88),W*.22,W*.06,'#111111',0))}
 else if(v===1){/* pool deck: a lagoon pool with an island bar, loungers, umbrellas, cabanas and palms */Rc(c,X(.06),Y(.06),W*.88,W*.88,'#efe2c4');setM(c,GM);c.fillStyle='#47b3ea';c.beginPath();c.ellipse(X(.48),Y(.5),W*.3,W*.22,.3,0,7);c.fill();c.fillStyle='#8fd8f8';c.beginPath();c.ellipse(X(.46),Y(.48),W*.22,W*.15,.3,0,7);c.fill();
  D.add(X(.5),Y(.5),()=>{cyl(c,X(.5),Y(.5),W*.06,S*.08,'#c9a27a',0,0);zUmb(c,X(.5),Y(.5),W*.25,'#f5c518',t)});for(let k=0;k<5;k++){const u=(t*.05+k/5)%1,an=u*6.283;sdot(c,P(X(.48)+Math.cos(an)*W*.2,Y(.5)+Math.sin(an)*W*.13,S*.01),Math.max(1,S*.025),'#e8b88a')}
  for(let k=0;k<5;k++)D.add(X(.12+k*.15),Y(.88),()=>{box3(c,X(.1+k*.15),Y(.85),W*.08,W*.04,0,S*.03,'#ffffff','#d6d6d6',0);if(k%2===0)zUmb(c,X(.14+k*.15),Y(.82),W*.25,['#e5484d','#3d8bfd','#f5c518'][k%3],t)});
  for(let k=0;k<2;k++)D.add(X(.85),Y(.2+k*.3),()=>{box3(c,X(.78),Y(.12+k*.3),W*.14,W*.14,0,W*.12,'#ffffff','#e6e6e6',0);for(let q=0;q<4;q++)box3(c,X(.77)+q*W*.04,Y(.11+k*.3),W*.04,W*.16,W*.12,W*.02,q%2?'#ffffff':'#ff5ac8',q%2?'#e6e6e6':'#c93f9c',0)});
  for(const [fx,fy] of [[.1,.12],[.12,.6],[.7,.65]])D.add(X(fx),Y(fy),()=>zPalm(c,X(fx),Y(fy),S,t))}
 else if(v===2){/* show theatre: a big box with a lit marquee, a rotating billboard, chase lights and a queue */const bx=X(.08),by=Y(.08),bw=W*.84,bd=W*.5,h=W*.38;
  D.add(X(.5),Y(.33),()=>{box3(c,bx,by,bw,bd,0,h,'#2a1d3d','#3a2a55',1);faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#ffd23f';c.fillRect(bx+bw*.2,fy-h*.7,bw*.6,h*.3);c.fillStyle='#2a1d3d';c.font='700 '+Math.max(6,W*.07)+'px Fredoka';c.textAlign='center';c.fillText('TONIGHT',bx+bw/2,fy-h*.48);
    for(let k=0;k<30;k++){c.fillStyle=(k+(t*6|0))%3?'#fff3a0':pink;c.fillRect(bx+bw*k/30,fy-h*.98,Math.max(1.2,S*.02),Math.max(1.2,S*.02));c.fillRect(bx+bw*k/30,fy-h*.36,Math.max(1.2,S*.02),Math.max(1.2,S*.02))}c.fillStyle='#d6457a';c.fillRect(bx+bw*.38,fy-h*.3,bw*.24,h*.3)});
   box3(c,bx,by,bw,bd,h,W*.02,gold,gold2,0);const bb=(t*.3|0)%3;box3(c,bx+bw*.25,by+bd*.3,bw*.5,W*.04,h,W*.22,['#e5484d','#3d8bfd','#3fb85c'][bb],'#2b2f36',0)});
  tpQueue(c,X(.2),Y(.66),W*.6,W*.12,S,t,sd);D.add(X(.5),Y(.86),()=>tpCrowd(c,X(.5),Y(.86),W*.3,W*.06,8,t,sd,S));for(const fx of [.1,.9])D.add(X(fx),Y(.8),()=>zPalm(c,X(fx),Y(.8),S,t))}
 else if(v===3){/* parking garage: open decks with cars, a spiral ramp and a lit sign */const bx=X(.08),by=Y(.1),bw=W*.7,bd=W*.75,fl=4,fh=W*.12;
  D.add(X(.45),Y(.5),()=>{for(let k=0;k<fl;k++){box3(c,bx,by,bw,bd,k*fh,fh*.25,'#b9bcc0','#8a939c',0);for(const [ex,ey] of [[0,0],[1,0],[0,1],[1,1]])box3(c,bx+ex*(bw-W*.04),by+ey*(bd-W*.04),W*.04,W*.04,k*fh+fh*.25,fh*.75,'#9aa0a8','#7d868f',0);
    for(let q=0;q<5;q++)if(hh(sd+k*7,q+830)<.7){const cc=CARC[(sd+k+q)%CARC.length];box3(c,bx+W*.05+q*W*.12,by+bd-W*.18,W*.08,W*.14,k*fh+fh*.25,W*.04,cc,shade(cc,-.2),0)}}
   box3(c,bx,by,bw,bd,fl*fh,fh*.25,'#b9bcc0','#8a939c',0);box3(c,bx+bw*.3,by+bd*.4,bw*.4,W*.05,fl*fh+fh*.25,W*.12,'#2a6cd0','#1f4fa8',0)});
  D.add(X(.88),Y(.5),()=>{cyl(c,X(.88),Y(.5),W*.1,fl*fh,'#c9ced3',0,0);for(let k=1;k<fl;k++)cyl(c,X(.88),Y(.5),W*.105,W*.01,'#f5c518',0,k*fh)});
  D.add(X(.3),Y(.93),()=>miniCar(c,X(.2),Y(.9),W*.14,W*.05,CARC[sd%CARC.length],0))}
 else if(v===4){/* wedding chapel: white chapel with a steeple, a neon heart, a flower arch, a limo and a wedding party */const bx=X(.2),by=Y(.15),bw=W*.5,bd=W*.4,h=W*.22;Rc(c,X(.1),Y(.6),W*.8,W*.3,'#9fd67a');
  D.add(X(.45),Y(.35),()=>{box3(c,bx,by,bw,bd,0,h,'#ffffff','#e9e4ef',1);gable(c,bx,by,bw,bd,h,W*.14,'#f7a8c8','#e07aa6','#ffffff');faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#8a5a3c';c.fillRect(bx+bw*.42,fy-h*.6,bw*.16,h*.6);c.fillStyle='#bfe0f5';c.fillRect(bx+bw*.15,fy-h*.7,bw*.1,h*.4);c.fillRect(bx+bw*.75,fy-h*.7,bw*.1,h*.4)});
   box3(c,bx+bw*.4,by+bd*.3,bw*.2,bw*.2,h,W*.2,'#ffffff','#e9e4ef',0);const sp=P(bx+bw*.5,by+bd*.3+bw*.1,h+W*.42);const b0=P(bx+bw*.4,by+bd*.3+bw*.2,h+W*.2),b1=P(bx+bw*.6,by+bd*.3+bw*.2,h+W*.2);scr(c,()=>{c.fillStyle='#f7a8c8';c.beginPath();c.moveTo(b0[0],b0[1]);c.lineTo(b1[0],b1[1]);c.lineTo(sp[0],sp[1]);c.fill()});
   const hp=P(X(.85),Y(.4),W*.45);seg(c,P(X(.85),Y(.4),0),P(X(.85),Y(.4),W*.38),'#c9a227',Math.max(1,S*.03));scr(c,()=>{c.fillStyle=on?pink:'#e5484d';const r=Math.max(3,W*.06);c.beginPath();c.moveTo(hp[0],hp[1]+r);c.bezierCurveTo(hp[0]-r*1.6,hp[1]-r*.2,hp[0]-r*.6,hp[1]-r*1.4,hp[0],hp[1]-r*.4);c.bezierCurveTo(hp[0]+r*.6,hp[1]-r*1.4,hp[0]+r*1.6,hp[1]-r*.2,hp[0],hp[1]+r);c.fill()})});
  D.add(X(.45),Y(.7),()=>{for(const ex of [0,1])seg(c,P(X(.37+ex*.16),Y(.7),0),P(X(.37+ex*.16),Y(.7),W*.18),'#ffffff',Math.max(1,S*.03));for(let k=0;k<7;k++){const u=k/6;sdot(c,P(X(.37+u*.16),Y(.7),W*(.18+.05*Math.sin(u*Math.PI))),Math.max(1.2,S*.035),['#ff8fa3','#ffffff','#f7a8c8'][k%3])}});
  D.add(X(.45),Y(.8),()=>{zPpl(c,X(.43),Y(.78),S,'#ffffff');zPpl(c,X(.48),Y(.78),S,'#2b2f36');for(let k=0;k<4;k++)zPpl(c,X(.3+k*.1),Y(.88),S,['#f7a8c8','#3d8bfd','#2b2f36','#f5c518'][k])});D.add(X(.8),Y(.9),()=>miniCar(c,X(.62),Y(.88),W*.28,W*.06,'#ffffff',0))}
 else if(v===5){/* fountain lake: a balustraded lake with dancing water jets and a crowd watching */Rc(c,X(.06),Y(.06),W*.88,W*.88,'#d9c38a');setM(c,GM);c.fillStyle='#bfb6a5';c.beginPath();c.ellipse(X(.5),Y(.45),W*.4,W*.3,0,0,7);c.fill();c.fillStyle='#2f7fc0';c.beginPath();c.ellipse(X(.5),Y(.45),W*.37,W*.27,0,0,7);c.fill();
  D.add(X(.5),Y(.45),()=>{for(let k=0;k<14;k++){const u=k/13,px=X(.2+u*.6),py=Y(.45+Math.sin(u*6.28+t)*.08),hj=W*(.08+.3*Math.abs(Math.sin(t*1.8+k*.5)));seg(c,P(px,py,0),P(px,py,hj),'rgba(220,240,255,.85)',Math.max(1,S*.025));sdot(c,P(px,py,hj),Math.max(1,S*.03),NIGHT?['#ff5ac8','#7fd0ff','#ffd23f'][k%3]:'rgba(255,255,255,.9)')}});
  D.add(X(.5),Y(.88),()=>tpCrowd(c,X(.5),Y(.86),W*.38,W*.06,12,t,sd,S));for(const fx of [.08,.92])D.add(X(fx),Y(.85),()=>zPalm(c,X(fx),Y(.85),S,t))}
 else if(v===6){/* nightclub: a black box with neon stripes, two sweeping searchlights and a queue behind a velvet rope */const bx=X(.12),by=Y(.12),bw=W*.7,bd=W*.5,h=W*.3;
  D.add(X(.47),Y(.37),()=>{box3(c,bx,by,bw,bd,0,h,'#1d1b26','#2b2836',1);faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;for(let k=0;k<3;k++){c.fillStyle=['#ff5ac8','#7fd0ff','#9b5cff'][(k+(t*2|0))%3];c.fillRect(bx,fy-h*(.25+k*.25),bw,Math.max(1.2,S*.025))}c.fillStyle='#7fd0ff';c.font='700 '+Math.max(6,W*.07)+'px Fredoka';c.textAlign='center';c.fillText('CLUB',bx+bw*.5,fy-h*.55);c.fillStyle='#000';c.fillRect(bx+bw*.45,fy-h*.35,bw*.12,h*.35)});
   for(const [k,ox] of [[0,.25],[1,.75]]){const q=P(bx+bw*ox,by+bd*.5,h),an=-Math.PI/2+Math.sin(t*.8+k*2)*.6;scr(c,()=>{c.strokeStyle=NIGHT?'rgba(200,230,255,.35)':'rgba(200,230,255,.15)';c.lineWidth=Math.max(2,S*.08);c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0]+Math.cos(an)*S*3,q[1]+Math.sin(an)*S*3);c.stroke()})}});
  D.add(X(.6),Y(.78),()=>{for(let k=0;k<6;k++)seg(c,P(X(.3+k*.08),Y(.72),0),P(X(.3+k*.08),Y(.72),S*.08),'#c9a227',Math.max(.8,S*.02));seg(c,P(X(.3),Y(.72),S*.07),P(X(.7),Y(.72),S*.07),'#c0392b',Math.max(1,S*.025));for(let k=0;k<6;k++)zPpl(c,X(.3+k*.08),Y(.8),S,['#ff5ac8','#2b2f36','#f5c518','#7a5cd6','#ffffff','#e5484d'][k])})}
 else{/* buffet hall: a gold box with a giant spinning chip on the roof and a neon BUFFET sign, diners on a terrace */const bx=X(.1),by=Y(.15),bw=W*.75,bd=W*.45,h=W*.24;
  D.add(X(.47),Y(.37),()=>{box3(c,bx,by,bw,bd,0,h,gold,gold2,1);owins(c,bx,by,bw,bd,0,h,0,lit);faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle=pur;c.fillRect(bx+bw*.2,fy-h*.95,bw*.6,h*.3);c.fillStyle=on?'#fff3a0':pink;c.font='700 '+Math.max(6,W*.065)+'px Fredoka';c.textAlign='center';c.fillText('BUFFET',bx+bw/2,fy-h*.72)});
   const cq=P(bx+bw*.5,by+bd*.5,h+W*.22),rw=W*.14*Math.abs(Math.cos(t*1.2))+S*.02;seg(c,P(bx+bw*.5,by+bd*.5,h),P(bx+bw*.5,by+bd*.5,h+W*.1),'#c9a227',Math.max(1,S*.03));scr(c,()=>{c.fillStyle='#e5484d';c.beginPath();c.ellipse(cq[0],cq[1],rw,W*.14,0,0,7);c.fill();c.fillStyle='#ffffff';c.beginPath();c.ellipse(cq[0],cq[1],rw*.6,W*.085,0,0,7);c.fill();c.fillStyle='#e5484d';c.beginPath();c.ellipse(cq[0],cq[1],rw*.4,W*.055,0,0,7);c.fill()})});
  for(let k=0;k<3;k++)D.add(X(.25+k*.25),Y(.82),()=>{cyl(c,X(.25+k*.25),Y(.82),W*.04,S*.08,'#ffffff');zUmb(c,X(.25+k*.25),Y(.82),W*.25,[pink,'#ffd23f','#7fd0ff'][k],t)});D.add(X(.5),Y(.9),()=>tpCrowd(c,X(.5),Y(.9),W*.35,W*.04,6,t,sd,S))}}
/* stadium zone attractions: training pitch, tailgate car park, indoor arena, fan zone, running track, tennis centre, baseball diamond, basketball and skate park */
function zStadMod(c,v,x,y,W,S,t,sd,D,X,Y){const tc=zTeam(sd>>3),lw2=Math.max(.8,S*.018);Rc(c,X(.03),Y(.03),W*.94,W*.94,'#c9ccd1');for(const [fx,fy] of [[.06,.94],[.94,.06]])D.add(X(fx),Y(fy),()=>tpLamp(c,X(fx),Y(fy),S,t));
 const lines=(pts,col)=>{setM(c,GM);c.strokeStyle=col;c.lineWidth=Math.max(.8,S*.02);c.beginPath();pts.forEach((p,k)=>k?c.lineTo(X(p[0]),Y(p[1])):c.moveTo(X(p[0]),Y(p[1])));c.stroke()};
 const mast=(fx,fy)=>D.add(X(fx),Y(fy),()=>{const h=W*.7;seg(c,P(X(fx),Y(fy),0),P(X(fx),Y(fy),h),'#9aa3ab',Math.max(1,S*.03));box3(c,X(fx)-W*.05,Y(fy)-W*.01,W*.1,W*.02,h,W*.06,'#ffffff','#e6eaee',0)});
 const players=(cx,cy,rx,ry,n,cols)=>{for(let k=0;k<n;k++){const an=t*(.3+hh(sd+k,840)*.4)*(k%2?1:-1)+k,px=cx+Math.cos(an)*rx*(.3+.7*hh(sd+k,841)),py=cy+Math.sin(an*1.3)*ry*(.3+.7*hh(sd+k,842));D.add(px,py,()=>zPpl(c,px,py,S,cols[k%cols.length]))}};
 if(v===0){/* game-day car park: painted bays full of cars, an attendant booth with a barrier, a pay machine and fans walking to the ground */Rc(c,X(.05),Y(.05),W*.9,W*.9,'#7d858c');
  for(let r=0;r<4;r++){Rc(c,X(.08),Y(.08+r*.22),W*.84,Math.max(.6,S*.012),'#ffffff');for(let k=0;k<7;k++){Rc(c,X(.08+k*.12),Y(.08+r*.22),Math.max(.6,S*.012),W*.09,'#ffffff');if(hh(sd+r*11,k+870)<.85)miniCar(c,X(.095+k*.12),Y(.095+r*.22),W*.09,W*.06,CARC[(sd+r*7+k)%CARC.length],0)}}
  D.add(X(.88),Y(.9),()=>{box3(c,X(.84),Y(.84),W*.08,W*.08,0,W*.1,'#f2f2f2','#dfe3e7',0);box3(c,X(.83),Y(.83),W*.1,W*.1,W*.1,W*.015,tc[0],shade(tc[0],-.2),0);const an=Math.sin(t*.8)>.6?1.2:0;seg(c,P(X(.82),Y(.9),W*.06),P(X(.82)-Math.cos(an)*W*.2,Y(.9),W*.06+Math.sin(an)*W*.2),'#e5484d',Math.max(1,S*.025))});
  D.add(X(.1),Y(.92),()=>box3(c,X(.08),Y(.9),W*.03,W*.03,0,W*.07,'#2a6cd0','#1f4fa8',0));
  {const u=(t*.1)%1;D.add(X(.3+u*.5),Y(.94),()=>miniCar(c,X(.3+u*.5),Y(.92),W*.09,W*.05,CARC[(sd+3)%CARC.length],0))}players(X(.5),Y(.5),W*.4,W*.4,6,[tc[0],tc[1],'#2b2f36'])}
 else if(v===1){/* tailgate car park: rows of cars, gazebos, grills smoking and fans in team colours */Rc(c,X(.06),Y(.06),W*.88,W*.88,'#8a939c');for(let r=0;r<3;r++)for(let k=0;k<5;k++){if(hh(sd+r*9,k+850)<.75)miniCar(c,X(.1+k*.17),Y(.1+r*.18),W*.12,W*.07,CARC[(sd+r*5+k)%CARC.length],0);Rc(c,X(.08+k*.17),Y(.1+r*.18),Math.max(.6,S*.012),W*.08,'#ffffff')}
  for(let k=0;k<3;k++)D.add(X(.2+k*.3),Y(.75),()=>{zUmb(c,X(.2+k*.3),Y(.72),W*.3,tc[k%2],t);box3(c,X(.25+k*.3),Y(.8),W*.05,W*.04,0,S*.08,'#2b2f36','#1d2026',0);for(let q=0;q<3;q++){const pp=P(X(.27+k*.3),Y(.81),S*.12+((t*.6+q/3)%1)*S*.35);c.globalAlpha=.4;sdot(c,pp,Math.max(1,S*.035),'#dddddd');c.globalAlpha=1}});players(X(.5),Y(.82),W*.4,W*.08,7,[tc[0],tc[1]])}
 else if(v===2){/* indoor arena: a big round drum with a dome roof, a ring of lights, a video board and an entrance plaza */const cx=X(.5),cy=Y(.42),r=W*.36,h=W*.22;Rc(c,X(.1),Y(.75),W*.8,W*.18,'#e4e1da');
  D.add(cx,cy,()=>{cyl(c,cx,cy,r,h,'#d9dde1');cyl(c,cx,cy,r*1.01,W*.03,tc[0],0,h*.75);cyl(c,cx,cy,r*.98,W*.12,'#bfe0f5',1,h);for(let k=0;k<12;k++){const an=k/12*Math.PI;sdot(c,P(cx+Math.cos(an)*r,cy+Math.sin(an)*r,h*.4),Math.max(1,S*.025),(k+(t*4|0))%2?'#ffffff':tc[1])}
   box3(c,cx-W*.15,cy+r-W*.02,W*.3,W*.03,h*.3,W*.14,'#2b2f36','#1d2026',0);faceDo(c,cx-W*.15,cy+r-W*.02,W*.3,W*.03,()=>{c.fillStyle=['#e5484d','#3d8bfd','#3fb85c','#f5c518'][(t*.5|0)%4];c.fillRect(cx-W*.14,cy+r+W*.01-h*.3-W*.13,W*.28,W*.12)})});
  D.add(X(.5),Y(.88),()=>tpCrowd(c,X(.5),Y(.85),W*.35,W*.05,10,t,sd,S))}
 else if(v===3){/* fan zone: a big screen on posts, food trucks, flags and a crowd */Rc(c,X(.06),Y(.06),W*.88,W*.88,'#d6cdbd');
  D.add(X(.5),Y(.2),()=>{for(const fx of [.25,.75])seg(c,P(X(fx),Y(.15),0),P(X(fx),Y(.15),W*.3),'#555',Math.max(1,S*.03));box3(c,X(.2),Y(.13),W*.6,W*.04,W*.3,W*.28,'#2b2f36','#1d2026',0);faceDo(c,X(.2),Y(.13),W*.6,W*.04,()=>{const fy=Y(.17)-W*.3;c.fillStyle='#5fb84a';c.fillRect(X(.22),fy-W*.26,W*.56,W*.24);c.fillStyle='#ffffff';c.beginPath();c.arc(X(.3)+((t*.2)%1)*W*.4,fy-W*.14,Math.max(1,W*.02),0,7);c.fill();c.fillStyle=tc[0];c.fillRect(X(.22),fy-W*.26,W*.56,W*.04)})});
  for(let k=0;k<2;k++)D.add(X(.15+k*.6),Y(.75),()=>{box3(c,X(.08+k*.6),Y(.68),W*.24,W*.12,S*.02,W*.12,['#f28c28','#3d8bfd'][k],shade(['#f28c28','#3d8bfd'][k],-.2),0);faceDo(c,X(.08+k*.6),Y(.68),W*.24,W*.12,()=>{c.fillStyle='#ffe9a8';c.fillRect(X(.11+k*.6),Y(.8)-S*.02-W*.09,W*.18,W*.05)})});
  for(let k=0;k<4;k++){const fx=.12+k*.25,b=P(X(fx),Y(.5),W*.45);D.add(X(fx),Y(.5),()=>{seg(c,P(X(fx),Y(.5),0),b,'#c9ced3',lw2);scr(c,()=>{c.fillStyle=tc[k%2];c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[0]+S*.15,b[1]+S*.03+Math.sin(t*3+k)*S*.02);c.lineTo(b[0],b[1]+S*.1);c.fill()})})}D.add(X(.5),Y(.5),()=>tpCrowd(c,X(.5),Y(.45),W*.35,W*.2,16,t,sd,S))}
 else if(v===4){/* vendor street: two rows of food and merch stalls with striped awnings, smoke from the grills, a crowd and strings of bunting */Rc(c,X(.05),Y(.05),W*.9,W*.9,'#d6cdbd');
  const ac=['#e5484d','#f5c518','#3d8bfd','#3fb85c','#f28c28',tc[0]];
  for(let r=0;r<2;r++)for(let k=0;k<4;k++){const sx=X(.08+k*.22),sy=Y(r?.62:.1);D.add(sx+W*.08,sy+W*.12,()=>{const col=ac[(k+r*2+sd)%6];box3(c,sx,sy,W*.17,W*.14,0,W*.1,'#f2f2f2','#dfe3e7',0);faceDo(c,sx,sy,W*.17,W*.14,()=>{c.fillStyle='#ffe9a8';c.fillRect(sx+W*.02,sy+W*.14-W*.08,W*.13,W*.04);c.fillStyle='#2b2f36';c.fillRect(sx+W*.03,sy+W*.14-W*.1,W*.11,W*.015)});
    for(let q=0;q<4;q++)box3(c,sx-W*.005+q*W*.045,sy+W*.12,W*.045,W*.05,W*.09,W*.015,q%2?'#ffffff':col,q%2?'#e6e6e6':shade(col,-.2),0);if((k+r)%2===0)for(let q=0;q<3;q++){const pp=P(sx+W*.12,sy+W*.04,W*.14+((t*.6+q/3)%1)*W*.25);c.globalAlpha=.35;sdot(c,pp,Math.max(1,S*.03),'#dddddd');c.globalAlpha=1}})}
  D.add(X(.5),Y(.5),()=>{for(let k=0;k<12;k++){const u=k/11;sdot(c,P(X(.08+u*.84),Y(.48),W*(.25-.04*Math.sin(u*Math.PI*3))),Math.max(1,S*.025),ac[k%6])}seg(c,P(X(.08),Y(.48),W*.25),P(X(.92),Y(.48),W*.25),'rgba(80,80,80,.5)',Math.max(.5,S*.008))});
  D.add(X(.5),Y(.45),()=>tpCrowd(c,X(.5),Y(.45),W*.4,W*.12,16,t,sd,S));for(let k=0;k<4;k++)D.add(X(.12+k*.22),Y(.36),()=>zPpl(c,X(.12+k*.22),Y(.36),S,[tc[0],tc[1],'#2b2f36',tc[0]][k]))}
 else if(v===5){/* team store and ticket office: a glass-fronted shop in team colours with a giant shirt, ticket windows with a queue and a bronze statue of a star player */Rc(c,X(.05),Y(.05),W*.9,W*.9,'#e4e1da');const bx=X(.1),by=Y(.1),bw=W*.8,bd=W*.38,h=W*.26;
  D.add(X(.5),Y(.3),()=>{box3(c,bx,by,bw,bd,0,h,tc[0],shade(tc[0],-.2),1);faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='rgba(200,235,250,.95)';c.fillRect(bx+bw*.05,fy-h*.6,bw*.5,h*.6);c.fillStyle='rgba(255,255,255,.8)';for(let k=1;k<5;k++)c.fillRect(bx+bw*.05+bw*.1*k,fy-h*.6,Math.max(.6,S*.01),h*.6);
    for(let k=0;k<3;k++){c.fillStyle=k%2?tc[1]:tc[0];const sx=bx+bw*(.1+k*.15),sy=fy-h*.45;c.fillRect(sx,sy,bw*.08,h*.25);c.fillRect(sx-bw*.025,sy,bw*.13,h*.08)}
    c.fillStyle='#2b3a4a';for(let k=0;k<3;k++)c.fillRect(bx+bw*(.62+k*.11),fy-h*.5,bw*.07,h*.3);c.fillStyle=tc[1];c.font='700 '+Math.max(6,W*.06)+'px Fredoka';c.textAlign='center';c.fillText('TICKETS',bx+bw*.78,fy-h*.65);c.fillText('STORE',bx+bw*.3,fy-h*.7)});
   box3(c,bx,by,bw,bd,h,W*.02,tc[1],shade(tc[1],-.2),0);const sx=bx+bw*.3,sy=by+bd*.5;box3(c,sx-W*.08,sy-W*.06,W*.16,W*.03,h,W*.22,tc[0],shade(tc[0],-.2),0);box3(c,sx-W*.13,sy-W*.06,W*.26,W*.03,h+W*.15,W*.07,tc[0],shade(tc[0],-.2),0)});
  tpQueue(c,X(.58),Y(.52),W*.34,W*.14,S,t,sd);D.add(X(.75),Y(.6),()=>tpCrowd(c,X(.75),Y(.59),W*.15,W*.05,7,t,sd,S));
  D.add(X(.28),Y(.75),()=>{box3(c,X(.22),Y(.69),W*.12,W*.12,0,W*.08,'#9aa0a8','#7d868f',0);const b=P(X(.28),Y(.75),W*.08);scr(c,()=>{c.fillStyle='#a0703f';c.fillRect(b[0]-S*.05,b[1]-S*.3,S*.1,S*.22);c.fillRect(b[0]-S*.12,b[1]-S*.3,S*.07,S*.05);c.fillRect(b[0]+S*.05,b[1]-S*.4,S*.05,S*.15);c.beginPath();c.arc(b[0],b[1]-S*.36,S*.05,0,7);c.fill()});sdot(c,P(X(.33),Y(.75),W*.08+S*.45),Math.max(1.5,S*.04),'#ffffff')});
  for(const fx of [.1,.9])D.add(X(fx),Y(.9),()=>treeAt(c,X(fx),Y(.9),S*.12))}
 else if(v===6){/* parking garage in team colours: open decks with cars, a lit P sign and a ramp tower */const bx=X(.08),by=Y(.1),bw=W*.68,bd=W*.75,fl=4,fh=W*.12;
  D.add(X(.45),Y(.5),()=>{for(let k=0;k<fl;k++){box3(c,bx,by,bw,bd,k*fh,fh*.25,'#b9bcc0','#8a939c',0);for(const [ex,ey] of [[0,0],[1,0],[0,1],[1,1]])box3(c,bx+ex*(bw-W*.04),by+ey*(bd-W*.04),W*.04,W*.04,k*fh+fh*.25,fh*.75,'#9aa0a8','#7d868f',0);
    for(let q=0;q<5;q++)if(hh(sd+k*7,q+880)<.75){const cc=CARC[(sd+k+q)%CARC.length];box3(c,bx+W*.05+q*W*.12,by+bd-W*.18,W*.08,W*.14,k*fh+fh*.25,W*.04,cc,shade(cc,-.2),0)}}
   box3(c,bx,by,bw,bd,fl*fh,fh*.25,'#b9bcc0','#8a939c',0);faceDo(c,bx,by,bw,bd,()=>{c.fillStyle=tc[0];c.fillRect(bx,by+bd-fl*fh-fh*.25,bw,fh*.12)});
   const ps=P(bx+bw*.85,by+bd*.9,fl*fh+fh*.25);seg(c,P(bx+bw*.85,by+bd*.9,fl*fh+fh*.25),P(bx+bw*.85,by+bd*.9,fl*fh+fh*.25+W*.12),'#555',Math.max(1,S*.025));scr(c,()=>{const q=[ps[0],ps[1]-W*.18];c.fillStyle='#2a6cd0';c.fillRect(q[0]-W*.05,q[1]-W*.05,W*.1,W*.1);c.fillStyle='#ffffff';c.font='700 '+Math.max(6,W*.08)+'px Fredoka';c.textAlign='center';c.fillText('P',q[0],q[1]+W*.03)})});
  D.add(X(.88),Y(.5),()=>{box3(c,X(.8),Y(.4),W*.15,W*.2,0,fl*fh+fh*.25,'#c9ced3','#9aa0a8',0);for(let k=1;k<=fl;k++)box3(c,X(.8),Y(.4),W*.15,W*.2,k*fh,W*.01,'#f5c518','#d9a90f',0)});players(X(.5),Y(.93),W*.3,W*.03,4,[tc[0],tc[1]])}
 else{/* shuttle bus terminal: a canopy over bus bays, buses in team colours coming and going, a queue of fans and an info sign */Rc(c,X(.05),Y(.05),W*.9,W*.9,'#8a939c');for(let k=0;k<3;k++)Rc(c,X(.1),Y(.18+k*.25),W*.8,Math.max(.6,S*.015),'#f5c518');
  D.add(X(.5),Y(.12),()=>{for(const fx of [.12,.5,.88])seg(c,P(X(fx),Y(.12),0),P(X(fx),Y(.12),W*.2),'#9aa0a8',Math.max(1,S*.025));box3(c,X(.08),Y(.06),W*.84,W*.14,W*.2,W*.02,'#ffffff','#dfe3e7',0);faceDo(c,X(.08),Y(.06),W*.84,W*.14,()=>{c.fillStyle=tc[0];c.fillRect(X(.08),Y(.2)-W*.22,W*.84,W*.02)})});
  for(let k=0;k<3;k++){const ph=(t*.05+k/3)%1,bx=X(.1)+(ph<.15?(.15-ph)*W*3:ph>.85?-(ph-.85)*W*3:0)+W*.1*k,by=Y(.25+k*.25);D.add(bx+W*.25,by+W*.08,()=>{const col=k%2?tc[0]:'#f2f2f2';box3(c,bx,by,W*.5,W*.12,S*.03,W*.14,col,shade(col,-.15),0);faceDo(c,bx,by,W*.5,W*.12,()=>{c.fillStyle='rgba(140,200,235,.95)';c.fillRect(bx+W*.03,by+W*.12-S*.03-W*.11,W*.44,W*.05);c.fillStyle=k%2?tc[1]:tc[0];c.fillRect(bx,by+W*.12-S*.03-W*.04,W*.5,W*.015)});for(const f of [.15,.8])cyl(c,bx+W*.5*f,by+W*.12,W*.025,W*.02,'#2b2f36',0,0)})}
  D.add(X(.5),Y(.14),()=>{for(let k=0;k<8;k++)zPpl(c,X(.15+k*.09),Y(.15),S,[tc[0],tc[1],'#2b2f36','#3d8bfd'][k%4])});D.add(X(.92),Y(.92),()=>{seg(c,P(X(.92),Y(.92),0),P(X(.92),Y(.92),W*.25),'#555',Math.max(1,S*.025));box3(c,X(.88),Y(.91),W*.08,W*.02,W*.18,W*.1,'#2a6cd0','#1f4fa8',0)})}}

/* the smaller buildings and attractions that fill out a campus, zoo or theme park */
/* casino and stadium zone helpers: a palm, a person, team colours */
function zPalm(c,px,py,S,t){const h=S*.6;seg(c,P(px,py,0),P(px+S*.02,py,h),'#8a5f3a',Math.max(1,S*.04));const q=P(px+S*.02,py,h);scr(c,()=>{c.strokeStyle='#3fa860';c.lineWidth=Math.max(1.2,S*.05);for(let k=0;k<6;k++){const an=k/6*6.283+Math.sin(t+px)*.1;c.beginPath();c.moveTo(q[0],q[1]);c.quadraticCurveTo(q[0]+Math.cos(an)*S*.15,q[1]+Math.sin(an)*S*.06-S*.08,q[0]+Math.cos(an)*S*.26,q[1]+Math.sin(an)*S*.12+S*.04);c.stroke()}})}
function zPpl(c,px,py,S,col){const b=P(px,py,0);scr(c,()=>{c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(b[0],b[1],S*.03,S*.015,0,0,7);c.fill();c.fillStyle=col;c.fillRect(b[0]-S*.02,b[1]-S*.1,S*.04,S*.08);c.fillStyle='#e8b88a';c.beginPath();c.arc(b[0],b[1]-S*.12,S*.022,0,7);c.fill()})}
const zTeam=sd=>[['#e5484d','#ffffff'],['#2a6cd0','#f5c518'],['#14804a','#ffffff'],['#7a3fbf','#f5c518'],['#f28c28','#2b2f36'],['#111111','#e5484d']][(hh(sd,820)*6)|0];
function zMod(c,tp,v,x,y,W,S,t,sd){const D=DS(),X=f=>x+W*f,Y=f=>y+W*f,lw2=Math.max(.8,S*.015);
 if(tp>=8){if(tp===11&&v>=12)utilMod(c,10,v-12,x,y,W,S,t,sd,D,X,Y);else utilMod(c,tp,v,x,y,W,S,t,sd,D,X,Y);D.run();return}
 if(tp===6){zCasinoMod(c,v,x,y,W,S,t,sd,D,X,Y);D.run();return}
 if(tp===7){zStadMod(c,v,x,y,W,S,t,sd,D,X,Y);D.run();return}
 if(tp===3){Rc(c,X(.03),Y(.03),W*.94,W*.94,'#7fcf5f');const brick=tc_('#a8503c'),stone='#e9e1cf',slate='#4a4e57',slate2='#3a3f4a';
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
  else if(v===4){if(W>=S*3){bld(c,'library',x+S*.07,y+S*.07,S,t,-1,W-S*.14);return}/* domed library rotunda with a columned porch */D.add(X(.5),Y(.45),()=>{cyl(c,X(.5),Y(.42),W*.3,W*.28,stone);for(let k=0;k<10;k++){const an=k*.628;if(Math.sin(an)<-.1)continue;cyl(c,X(.5)+Math.cos(an)*W*.31,Y(.42)+Math.sin(an)*W*.31,W*.02,W*.26,'#fbfbf6')}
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
 else if(tp===4){Rc(c,X(.03),Y(.03),W*.94,W*.94,'#cfae55');yardFence(c,x,y,W,W,S,5,X(.4),X(.6));zZooMod(c,v,x,y,W,S,t,sd,D,X,Y)}
 else{Rc(c,X(.03),Y(.03),W*.94,W*.94,'#e8d5b0');
  if(v===0){/* big wheel */tpQueue(c,X(.06),Y(.84),W*.34,W*.12,S,t,sd);D.add(X(.82),Y(.86),()=>tpKiosk(c,X(.78),Y(.82),S,'#3d8bfd',1));const cx=X(.5),cy=Y(.5),R=W*.36,hz=R+W*.06;D.add(cx,cy,()=>{for(const s2 of [-1,1])seg(c,P(cx-W*.15*s2,cy,0),P(cx,cy,hz),'#9aa3ab',Math.max(1.5,S*.04));const ctr=P(cx,cy,hz);for(let k=0;k<10;k++){const a=t*.4+k*.628,p=P(cx+Math.cos(a)*R,cy,hz+Math.sin(a)*R);seg(c,ctr,p,'#cfd6dc',lw2);sdot(c,p,Math.max(1.5,S*.06),['#e5484d','#3d8bfd','#f5c518','#3fb85c','#7a5cd6'][k%5])}
   scr(c,()=>{c.strokeStyle='#e5484d';c.lineWidth=Math.max(1.2,S*.03);c.beginPath();for(let k=0;k<=24;k++){const a=k/24*6.283,p=P(cx+Math.cos(a)*R,cy,hz+Math.sin(a)*R);k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke()})})}
  else if(v===1){/* roller coaster loop and lift hill */D.add(X(.5),Y(.55),()=>tpCrowd(c,X(.5),Y(.5),W*.2,W*.16,6,t,sd,S));const path=[];for(let k=0;k<=48;k++){const a=k/48*6.283;path.push([X(.5)+Math.cos(a)*W*.38,Y(.5)+Math.sin(a)*W*.32,W*(.18+.16*Math.max(0,Math.sin(a))+(Math.abs(a-4.7)<.6?.25*Math.cos((a-4.7)*2.6):0))])}
   D.add(X(.5),Y(.5),()=>{for(let k=0;k<48;k+=4){const [px2,py2,pz2]=path[k];seg(c,P(px2,py2,0),P(px2,py2,pz2),'#8a939c',Math.max(.8,S*.02))}scr(c,()=>{c.strokeStyle='#f28c28';c.lineWidth=Math.max(1.5,S*.05);c.beginPath();path.forEach(([px2,py2,pz2],k)=>{const p=P(px2,py2,pz2);k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.stroke()});
    const n=(t*8)%48|0;for(let q=0;q<3;q++){const [px2,py2,pz2]=path[(n+q)%48];sdot(c,P(px2,py2,pz2+S*.04),Math.max(1.5,S*.05),'#e5484d')}})}
  else if(v===2){/* drop tower */tpQueue(c,X(.56),Y(.06),W*.38,W*.14,S,t,sd);D.add(X(.15),Y(.2),()=>tpKiosk(c,X(.08),Y(.12),S,'#f28c28',2));const cx=X(.5),cy=Y(.5),hz=W*1.1;D.add(cx,cy,()=>{cyl(c,cx,cy,W*.16,W*.05,'#cfd6dc');cyl(c,cx,cy,W*.04,hz,'#9aa3ab',0,W*.05);cyl(c,cx,cy,W*.06,W*.06,'#e5484d',1,hz);const ph=(t*.35)%1,zz=ph<.6?W*.15+ph/.6*(hz-W*.3):hz-W*.15-(ph-.6)/.4*(hz-W*.3);cyl(c,cx,cy,W*.09,W*.05,'#f5c518',0,zz)});for(const f of [.15,.85])D.add(X(f),Y(.85),()=>treeAt(c,X(f),Y(.85),S*.14))}
  else if(v===3){/* log flume */for(let k=0;k<3;k++){const a=t*.5+k*2.1+.5,sx=X(.5)+Math.cos(a)*W*.36,sy=Y(.5)+Math.sin(a)*W*.3;if(Math.sin(t*3+k)>.6)D.add(sx,sy,()=>sdot(c,P(sx,sy,S*.12),Math.max(2,S*.06),'rgba(230,246,255,.85)'))}setM(c,GM);c.strokeStyle='#4fa8de';c.lineWidth=W*.08;c.beginPath();c.ellipse(X(.5),Y(.5),W*.36,W*.3,0,0,7);c.stroke();CURM=null;D.add(X(.2),Y(.5),()=>{box3(c,X(.08),Y(.4),W*.2,W*.2,0,W*.35,'#8a5a3c','#6b4430',1);seg(c,P(X(.28),Y(.5),W*.35),P(X(.5),Y(.8),0),'#4fa8de',Math.max(2,S*.08))});
   for(let k=0;k<3;k++){const a=t*.5+k*2.1;const px2=X(.5)+Math.cos(a)*W*.36,py2=Y(.5)+Math.sin(a)*W*.3;D.add(px2,py2,()=>box3(c,px2-W*.04,py2-W*.02,W*.08,W*.04,0,W*.03,'#a0522d','#8b4513',0))};D.add(X(.5),Y(.5),()=>treeAt(c,X(.5),Y(.5),S*.18))}
  else if(v===4){/* bumper cars pavilion and carousel */D.add(X(.75),Y(.25),()=>tpKiosk(c,X(.66),Y(.16),S,'#7a5cd6',1));D.add(X(.3),Y(.82),()=>tpCrowd(c,X(.3),Y(.8),W*.2,W*.1,6,t,sd,S));D.add(X(.3),Y(.3),()=>{box3(c,X(.08),Y(.08),W*.44,W*.44,0,W*.04,'#3a3f4a','#2b2f36',0);for(let k=0;k<4;k++){const a=t*.8+k*1.6;box3(c,X(.3)+Math.cos(a*1.3)*W*.12-W*.03,Y(.3)+Math.sin(a)*W*.12-W*.02,W*.06,W*.04,W*.04,W*.03,['#e5484d','#3d8bfd','#f5c518','#3fb85c'][k],'#333',0)}for(const [fx,fy] of [[.08,.08],[.52,.08],[.08,.52],[.52,.52]])seg(c,P(X(fx),Y(fy),0),P(X(fx),Y(fy),W*.2),'#cfd6dc',lw2);box3(c,X(.08),Y(.08),W*.44,W*.44,W*.2,W*.02,'#e5484d','#c33a3f',0)});
   D.add(X(.72),Y(.72),()=>{const cx=X(.72),cy=Y(.72);cyl(c,cx,cy,W*.18,W*.04,'#f2e6c9');for(let k=0;k<6;k++){const a=t+k*1.05;sdot(c,P(cx+Math.cos(a)*W*.13,cy+Math.sin(a)*W*.13,W*.08),Math.max(1.2,S*.04),['#e5484d','#3d8bfd','#f5c518'][k%3])}cyl(c,cx,cy,W*.025,W*.18,'#d4a017',0,W*.04);cyl(c,cx,cy,W*.2,W*.07,'#3d8bfd',1,W*.22)})}
  else if(v===5){/* fairy-tale castle */const st2='#f2e6f0';D.add(X(.5),Y(.45),()=>{box3(c,X(.2),Y(.2),W*.6,W*.45,0,W*.3,st2,'#e0cce0',1);for(const [fx,fy] of [[.2,.2],[.8,.2],[.2,.65],[.8,.65]]){cyl(c,X(fx),Y(fy),W*.07,W*.45,st2);cyl(c,X(fx),Y(fy),W*.08,W*.14,'#7a5cd6',1,W*.45)}cyl(c,X(.5),Y(.42),W*.1,W*.6,st2);cyl(c,X(.5),Y(.42),W*.11,W*.2,'#e5484d',1,W*.6);
    for(const [fx,fy] of [[.2,.2],[.8,.2],[.5,.42]]){const p=P(X(fx),Y(fy),W*(fx===.5?.82:.62));const wv=Math.sin(t*3+fx*5)*S*.02;scr(c,()=>{c.fillStyle='#f5c518';c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[0]+S*.12,p[1]+S*.03+wv);c.lineTo(p[0],p[1]+S*.06);c.fill()})}
    faceDo(c,X(.2),Y(.2),W*.6,W*.45,()=>{const fy=Y(.65);c.fillStyle='#5b3a26';c.beginPath();c.arc(X(.5),fy-W*.1,W*.06,Math.PI,0);c.fill();c.fillRect(X(.44),fy-W*.1,W*.12,W*.1);c.fillStyle='#bfe0f5';for(const f of [.28,.68]){c.beginPath();c.arc(X(f)+W*.02,fy-W*.2,W*.02,Math.PI,0);c.fill();c.fillRect(X(f),fy-W*.2,W*.04,W*.06)}})});
   Ci(c,X(.5),Y(.8),W*.1,'#64b8ec');for(const f of [.12,.88])D.add(X(f),Y(.88),()=>treeAt(c,X(f),Y(.88),S*.14));D.add(X(.5),Y(.85),()=>tpCrowd(c,X(.5),Y(.86),W*.3,W*.06,8,t,sd,S))}
  else if(v===6){/* wooden coaster: a white lattice of supports under a twisting out-and-back track */
   const path=[];for(let k=0;k<=60;k++){const a=k/60*6.283;path.push([X(.5)+Math.cos(a)*W*.4,Y(.5)+Math.sin(a*2)*W*.18+Math.sin(a)*W*.15,W*(.12+.35*Math.pow(Math.max(0,Math.sin(a+.6)),2)+.08*Math.cos(a*3))])}
   tpQueue(c,X(.06),Y(.8),W*.3,W*.14,S,t,sd);D.add(X(.75),Y(.88),()=>tpKiosk(c,X(.75),Y(.82),S,'#e5484d',0));
   D.add(X(.5),Y(.5),()=>{for(let k=0;k<60;k+=3){const [px2,py2,pz2]=path[k];seg(c,P(px2,py2,0),P(px2,py2,pz2),'#efe6d6',Math.max(1,S*.03));if(k%6===0){const [qx,qy,qz]=path[(k+3)%60];seg(c,P(px2,py2,0),P(qx,qy,qz*.7),'#d9ccb6',Math.max(.6,S*.015));seg(c,P(px2,py2,pz2*.5),P(qx,qy,qz*.5),'#d9ccb6',Math.max(.6,S*.015))}}
    scr(c,()=>{c.strokeStyle='#7a4e2d';c.lineWidth=Math.max(2,S*.06);c.beginPath();path.forEach(([px2,py2,pz2],k)=>{const p=P(px2,py2,pz2);k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.stroke()});
    const n=(t*10)%60|0;for(let q=0;q<4;q++){const [px2,py2,pz2]=path[(n+q)%60];sdot(c,P(px2,py2,pz2+S*.05),Math.max(1.6,S*.055),q?'#3d8bfd':'#e5484d')}})}
  else if(v===7){/* water park: a wave pool with a beach, three twisting slides from a tower, loungers and umbrellas */
   RR(c,X(.06),Y(.36),W*.6,W*.56,S*.12,'#f2dfb0');RR(c,X(.1),Y(.4),W*.52,W*.48,S*.1,'#3fb4ea');setM(c,GM);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=Math.max(.8,S*.02);for(let k=0;k<4;k++){const yy=Y(.44)+((t*.08+k/4)%1)*W*.4;c.beginPath();c.moveTo(X(.12),yy);c.lineTo(X(.6),yy);c.stroke()}CURM=null;
   for(let k=0;k<5;k++){const lx=X(.7)+(k%2)*W*.12,ly=Y(.5)+(k>>1)*W*.12;D.add(lx,ly,()=>{box3(c,lx,ly,S*.06,S*.12,S*.02,S*.02,'#ffffff','#e0e0e0',0)})}D.add(X(.88),Y(.7),()=>zUmb(c,X(.88),Y(.7),S*.6,'#f28c28',t));
   D.add(X(.75),Y(.2),()=>{const tx=X(.7),ty=Y(.08),tw=W*.16,th=W*.45;for(const [ex,ey] of [[0,0],[1,0],[0,1],[1,1]])seg(c,P(tx+tw*ex,ty+tw*ey,0),P(tx+tw*ex,ty+tw*ey,th),'#9aa0a8',Math.max(1,S*.03));box3(c,tx,ty,tw,tw,th,S*.03,'#f5c518','#d9a90f',0);box3(c,tx,ty,tw,tw,th+S*.2,S*.03,'#3d8bfd','#2a6fd6',0);
    for(const [k,col] of [[0,'#e5484d'],[1,'#3fb85c'],[2,'#7a5cd6']]){const pts=[];for(let q=0;q<=20;q++){const f=q/20,an=f*(5+k)+k*2;pts.push(P(tx+tw/2-f*W*(.25+k*.12)+Math.cos(an)*W*.07,ty+tw/2+f*W*(.3+k*.05)+Math.sin(an)*W*.05,th*(1-f)))}scr(c,()=>{c.strokeStyle=col;c.lineWidth=Math.max(2,S*.07);c.lineCap='round';c.beginPath();pts.forEach((p,q)=>q?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.lineCap='butt'})}});
   D.add(X(.35),Y(.65),()=>tpCrowd(c,X(.36),Y(.64),W*.22,W*.18,10,t,sd,S))}
  else if(v===8){/* swing ride: a tall pole with a spinning crown and chairs flying out on chains */
   Ci(c,X(.5),Y(.5),W*.36,'#d6cdbd');Ci(c,X(.5),Y(.5),W*.3,'#e8d5b0');const cx=X(.5),cy=Y(.5),hz=W*.55,R=W*.3;tpQueue(c,X(.06),Y(.84),W*.36,W*.12,S,t,sd);
   D.add(cx,cy,()=>{cyl(c,cx,cy,W*.04,hz,'#f2e6c9');const tilt=Math.sin(t*.5)*W*.03;cyl(c,cx,cy,W*.14,W*.05,'#e5484d',1,hz);for(let k=0;k<12;k++){const an=t*1.6+k*.524,top=P(cx+Math.cos(an)*W*.12,cy+Math.sin(an)*W*.12,hz),ch=P(cx+Math.cos(an)*R,cy+Math.sin(an)*R,hz*.45+tilt*Math.cos(an));seg(c,top,ch,'#cfd6dc',Math.max(.5,S*.01));sdot(c,ch,Math.max(1.3,S*.045),TPC[k%6])}
    sdot(c,P(cx,cy,hz+W*.12),Math.max(1.5,S*.05),'#f5c518')});for(const [fx,fy] of [[.88,.12],[.9,.88]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.13))}
  else if(v===9){/* haunted house: a crooked dark mansion with a tower, glowing windows, bare trees, gravestones and fog */
   Rc(c,X(.06),Y(.06),W*.88,W*.88,'#5a6b4a');const gl=.6+.4*Math.abs(Math.sin(t*2.3));
   D.add(X(.5),Y(.4),()=>{const bx=X(.18),by=Y(.14),bw=W*.56,bd=W*.38,h=W*.3;box3(c,bx,by,bw,bd,0,h,'#4b3f5a','#3a3048',1);faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;for(let r=0;r<2;r++)for(let q=0;q<4;q++){c.fillStyle=(q+r)%2?'rgba(255,214,90,'+gl+')':'#2a2236';c.fillRect(bx+bw*(.1+q*.22),fy-h*(.4+r*.38),bw*.1,h*.2)}c.fillStyle='#1d1626';c.beginPath();c.arc(bx+bw*.5,fy-h*.2,bw*.06,Math.PI,0);c.fill();c.fillRect(bx+bw*.44,fy-h*.2,bw*.12,h*.2)});
    gable(c,bx-S*.02,by-S*.02,bw+S*.04,bd+S*.04,h,W*.16,'#2a2236','#1d1626','#4b3f5a');const tx=X(.66),ty=Y(.1);box3(c,tx,ty,W*.12,W*.12,0,h*1.5,'#4b3f5a','#3a3048',1);const ap=P(tx+W*.06,ty+W*.06,h*1.5+W*.2);setM(c,SCR);poly(c,[P(tx,ty+W*.12,h*1.5),P(tx+W*.12,ty+W*.12,h*1.5),ap],'#2a2236');poly(c,[P(tx+W*.12,ty,h*1.5),P(tx+W*.12,ty+W*.12,h*1.5),ap],'#1d1626');CURM=null});
   for(let k=0;k<6;k++){const gx=X(.12+k*.13),gy=Y(.68+(k%2)*.08);D.add(gx,gy,()=>{box3(c,gx,gy,S*.06,S*.02,0,S*.08,'#9aa0a8','#7d868f',0)})}
   for(const [fx,fy] of [[.1,.3],[.88,.6],[.85,.85]])D.add(X(fx),Y(fy),()=>{const b0=P(X(fx),Y(fy),0),b1=P(X(fx),Y(fy),S*.3);seg(c,b0,b1,'#3a2a20',Math.max(1.2,S*.04));for(const s2 of [-1,1]){seg(c,P(X(fx),Y(fy),S*.22),P(X(fx)+s2*S*.1,Y(fy),S*.34),'#3a2a20',Math.max(.8,S*.02))}});
   setM(c,GM);c.fillStyle='rgba(235,235,250,.35)';for(let k=0;k<3;k++){c.beginPath();c.ellipse(X(.3+k*.2)+Math.sin(t*.3+k)*W*.04,Y(.82),W*.12,W*.04,0,0,7);c.fill()}CURM=null;tpQueue(c,X(.55),Y(.86),W*.36,W*.1,S,t,sd)}
  else if(v===10){/* main street: a row of coloured shop fronts with awnings, a food court with umbrellas, a balloon seller and a parade mascot */
   Rc(c,X(.06),Y(.06),W*.88,W*.88,'#ead9bd');for(let k=0;k<4;k++){const bx=X(.06+k*.22),bw=W*.2,col=['#f28c8c','#8cc8f2','#f2d68c','#a8e0a0'][k],h=W*(.24+.06*(k%2));D.add(bx+bw/2,Y(.2),()=>{box3(c,bx,Y(.08),bw,W*.22,0,h,col,shade(col,-.12),1);
    faceDo(c,bx,Y(.08),bw,W*.22,()=>{const fy=Y(.3);c.fillStyle='#bfe0f5';c.fillRect(bx+bw*.1,fy-h*.45,bw*.5,h*.3);c.fillStyle='#5b3a26';c.fillRect(bx+bw*.68,fy-h*.45,bw*.2,h*.45);c.fillStyle='#ffffff';c.fillRect(bx+bw*.1,fy-h*.72,bw*.8,h*.1);c.fillStyle='#ffffff';c.fillRect(bx+bw*.15,fy-h*.95,bw*.2,h*.14);c.fillRect(bx+bw*.6,fy-h*.95,bw*.2,h*.14)});
    box3(c,bx,Y(.08),bw,W*.22,h,S*.04,shade(col,-.25),shade(col,-.3),0);for(let q=0;q<4;q++)box3(c,bx+bw*q/4,Y(.3),bw/4,S*.08,h*.5,S*.025,q%2?'#ffffff':shade(col,-.2),'#ddd',0)})}
   for(let q=0;q<4;q++){const ux=X(.2+q*.2),uy=Y(.62+(q%2)*.12);D.add(ux,uy,()=>{zUmb(c,ux,uy,S*.55,TPC[q],t);box3(c,ux-S*.06,uy-S*.06,S*.12,S*.12,S*.08,S*.015,'#ffffff','#ddd',0)})}
   D.add(X(.88),Y(.85),()=>{const bx=X(.88),by=Y(.85);sdot(c,P(bx,by,S*.06),Math.max(1.1,S*.035),'#3d8bfd');for(let k=0;k<5;k++){const bz=S*(.35+.05*Math.sin(t*2+k)),ox=(k-2)*S*.035;seg(c,P(bx,by,S*.1),P(bx+ox,by,bz),'#ffffff',Math.max(.5,S*.008));sdot(c,P(bx+ox,by,bz),Math.max(1.4,S*.045),TPC[k])}});
   const mx=X(.5)+Math.sin(t*.4)*W*.3;D.add(mx,Y(.45),()=>{sdot(c,P(mx,Y(.45),S*.08),Math.max(2,S*.07),'#8a5a3c');sdot(c,P(mx,Y(.45),S*.18),Math.max(1.8,S*.06),'#8a5a3c');for(const s2 of [-1,1])sdot(c,P(mx+s2*S*.04,Y(.45),S*.23),Math.max(1,S*.03),'#8a5a3c')});D.add(X(.5),Y(.5),()=>tpCrowd(c,X(.5),Y(.5),W*.36,W*.1,12,t,sd,S))}
  else{/* pirate lagoon: a galleon swing ride on an A-frame beside a lagoon with a moored pirate ship and palm trees */
   RR(c,X(.06),Y(.5),W*.6,W*.42,S*.1,'#2f9fd6');setM(c,GM);c.fillStyle='#f2dfb0';c.beginPath();c.ellipse(X(.36),Y(.71),W*.32,W*.23,0,0,7);c.fill();c.fillStyle='#2f9fd6';c.beginPath();c.ellipse(X(.36),Y(.71),W*.27,W*.18,0,0,7);c.fill();CURM=null;
   D.add(X(.36),Y(.72),()=>{const sx=X(.24),sy=Y(.66),bob=Math.sin(t*1.5)*S*.01;box3(c,sx,sy,W*.26,W*.1,bob,S*.1,'#7a4e2d','#5b3a20',0);seg(c,P(sx+W*.13,sy+W*.05,S*.1),P(sx+W*.13,sy+W*.05,S*.5),'#5b3a20',Math.max(1,S*.03));const p=P(sx+W*.13,sy+W*.05,S*.45);scr(c,()=>{c.fillStyle='#f2ecdf';c.fillRect(p[0]-S*.1,p[1],S*.2,S*.14);c.fillStyle='#2b2f36';c.fillRect(p[0]-S*.03,p[1]-S*.12,S*.08,S*.05)})});
   D.add(X(.78),Y(.3),()=>{const ax=X(.78),ay=Y(.3),hz=W*.4;for(const s2 of [-1,1]){seg(c,P(ax-W*.12,ay+s2*W*.1,0),P(ax,ay+s2*W*.1,hz),'#9aa0a8',Math.max(1.2,S*.035));seg(c,P(ax+W*.12,ay+s2*W*.1,0),P(ax,ay+s2*W*.1,hz),'#9aa0a8',Math.max(1.2,S*.035))}seg(c,P(ax,ay-W*.1,hz),P(ax,ay+W*.1,hz),'#9aa0a8',Math.max(1.2,S*.035));
    const sw=Math.sin(t*1.4)*1.1,L=hz*.8,bx=ax+Math.sin(sw)*L,bz=hz-Math.cos(sw)*L;seg(c,P(ax,ay,hz),P(bx,ay,bz),'#5b3a20',Math.max(1,S*.03));box3(c,bx-W*.12,ay-W*.06,W*.24,W*.12,bz-S*.06,S*.1,'#a0522d','#7a3e22',0);const mp=P(bx,ay,bz+S*.04);scr(c,()=>{c.fillStyle='#2b2f36';c.fillRect(mp[0]-S*.02,mp[1]-S*.2,S*.04,S*.16);c.fillStyle='#e5484d';c.fillRect(mp[0],mp[1]-S*.2,S*.08,S*.05)})});
   for(const [fx,fy] of [[.72,.62],[.88,.8],[.6,.9]])D.add(X(fx),Y(fy),()=>{const b0=P(X(fx),Y(fy),0),b1=P(X(fx)+S*.03,Y(fy),S*.36);seg(c,b0,b1,'#8a5a3c',Math.max(1.2,S*.035));for(let k=0;k<5;k++){const an=k*1.26;scr(c,()=>{c.strokeStyle='#3fb85c';c.lineWidth=Math.max(1.2,S*.035);c.beginPath();c.moveTo(b1[0],b1[1]);c.quadraticCurveTo(b1[0]+Math.cos(an)*S*.1,b1[1]-S*.05,b1[0]+Math.cos(an)*S*.16,b1[1]+S*.04+Math.sin(an)*S*.03);c.stroke()})}});
   tpQueue(c,X(.62),Y(.06),W*.32,W*.1,S,t,sd)}
  /* every attraction gets lamps with hanging flowers at its corners */
  for(const [fx,fy] of [[.05,.05],[.95,.95]])D.add(X(fx),Y(fy),()=>tpLamp(c,X(fx),Y(fy),S,t))}
 D.run()}