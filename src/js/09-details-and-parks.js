const roofM=z=>[GM[0],GM[1],GM[2],GM[3],GM[4],GM[5]-z*ZK];
function otower(c,bx,by,bw,bd,th,seed,l,t){otower0(c,bx,by,bw,bd,th,seed,l,t);const m0=CURM;try{towerLife(c,bx,by,bw,bd,Math.min(th,CAPH),seed,t)}finally{if(m0)setM(c,m0)}}
/* street life in front of shops and offices: shoppers with bags, café tables, sandwich boards, a lit OPEN sign at night, delivery vans, an ice-cream cart in summer and a lit tree in December; offices get flags, taxis, a lunchtime food truck and window cleaners on a cradle going up and down the tower */
function bizLife(c,x,y,W,H,i,l,dn,t){if(!st||S<26)return;const S2=S,big=S>=40,m=((st.month%12)+12)%12,r=k=>hh(i,800+k),fy=y+H-S2*.07;
 const np=(dn?3:2)+Math.min(3,Math.round(W/S2)-1);for(let k=0;k<np;k++){const u=((t*.035*(k%2?1:-1)+r(k))%1+1)%1,px=x+S2*.05+u*(W-S2*.1),py=fy+(k%2?S2*.025:-S2*.015);zPpl(c,px,py,S2*.8,CROWD[(i+k)%CROWD.length]);if(!dn&&big&&k%2===0)sdot(c,P(px+S2*.025,py,S2*.05),Math.max(1,S2*.016),LIGHTC[(k+i)%5])}
 if(m===11&&r(10)<(dn?.6:.45)){const tx=x+S2*.1,ty=fy-S2*.02;treeAt(c,tx,ty,S2*.09,4);for(let k=0;k<6;k++){const an=k*1.05;if(((t*2|0)+k)%3||!NIGHT)sdot(c,P(tx+Math.cos(an)*S2*.04,ty+Math.sin(an)*S2*.03,S2*(.06+k*.025)),Math.max(1,S2*.012),LIGHTC[k%5])}sdot(c,P(tx,ty,S2*.24),Math.max(1.2,S2*.02),'#ffd23f')}
 if(!dn){
  if(big&&r(11)<.5){const bx=x+W*.62,by2=fy-S2*.01;box3(c,bx,by2,S2*.05,S2*.012,0,S2*.07,'#2b2f36','#1d2026',0);sdot(c,P(bx+S2*.025,by2+S2*.012,S2*.045),Math.max(.8,S2*.01),'#ffffff')}
  if(r(12)<.3){for(let k=0;k<2;k++){const cx=x+W*(.74+k*.13),cy=fy-S2*.04;box3(c,cx-S2*.025,cy-S2*.02,S2*.05,S2*.04,S2*.04,S2*.01,'#f2f4f6','#cfd5db',0);seg(c,P(cx,cy,0),P(cx,cy,S2*.04),'#9aa0a8',Math.max(.8,S2*.01));zUmb(c,cx,cy,S2*.35,LIGHTC[(k+i)%5],t)}}
  if(NIGHT&&r(13)<.55){const q=P(x+W*.4,fy-S2*.02,S2*.16),on=((t*1.5)|0)%4!==0;scr(c,()=>{c.font='700 '+Math.max(5,S2*.07)+'px Fredoka';c.textAlign='center';c.fillStyle=on?'#ff4d8d':'#7a2a45';c.fillText('OPEN',q[0],q[1])})}
  if(Math.sin(t*.1+i)>.75){const vx=x+W*.08,vy=fy+S2*.035;box3(c,vx,vy,S2*.2,S2*.07,S2*.01,S2*.08,'#f2f4f6','#cfd5db',0);box3(c,vx+S2*.2,vy,S2*.05,S2*.07,S2*.01,S2*.055,LIGHTC[i%5],shade(LIGHTC[i%5],-.2),0);const u=(Math.sin(t*1.1+i)+1)/2;zPpl(c,vx+S2*.1,vy-u*S2*.09,S2*.8,'#7a5cd6');box3(c,vx+S2*.08,vy-u*S2*.09-S2*.01,S2*.04,S2*.03,S2*.06,S2*.04,'#c9a27a','#a07850',0)}
  if(m>=5&&m<=7&&r(14)<.18){const u=(Math.sin(t*.15+i)+1)/2,cx=x+S2*.1+u*(W-S2*.2),cy=fy+S2*.05;box3(c,cx-S2*.05,cy-S2*.025,S2*.1,S2*.05,S2*.02,S2*.06,'#ffffff','#e8e8e8',0);zUmb(c,cx,cy,S2*.4,'#ff8fb3',t);for(const o of [-.035,.035])sdot(c,P(cx+o*S2,cy+S2*.025,S2*.015),Math.max(.8,S2*.014),'#2b2f36')}}
 else{
  if(r(15)<.6)for(let k=0;k<3;k++){const px=x+W*.06+k*S2*.06,py=fy-S2*.03,b=P(px,py,S2*.32),wv=Math.sin(t*3+k+i)*S2*.012;seg(c,P(px,py,0),b,'#c9ced3',Math.max(.8,S2*.012));scr(c,()=>{c.fillStyle=LIGHTC[(k+i)%5];c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[0]+S2*.07,b[1]+S2*.01+wv);c.lineTo(b[0]+S2*.07,b[1]+S2*.05+wv);c.lineTo(b[0],b[1]+S2*.04);c.fill()})}
  if(Math.sin(t*.13+i*2)>0)miniCar(c,x+W*.55,fy+S2*.02,S2*.16,S2*.07,'#f5c518',0);
  if(Math.sin(t*.07+i)>.45){const vx=x+W*.3,vy=fy+S2*.03,col=LIGHTC[(i+2)%5];box3(c,vx,vy,S2*.24,S2*.09,S2*.01,S2*.12,col,shade(col,-.2),0);box3(c,vx+S2*.02,vy-S2*.04,S2*.2,S2*.04,S2*.1,S2*.012,'#ffffff','#e0e0e0',0);for(let k=0;k<3;k++)zPpl(c,vx+S2*(.04+k*.07),vy-S2*.08,S2*.8,CROWD[(i+k+3)%CROWD.length])}}}
/* yard life round factories: a forklift shuttling pallets, a lorry that arrives, waits at the dock and leaves, workers in hi-vis, pallet stacks, shift changes, floodlights at night; clean-tech works get a delivery drone and a little delivery robot */
function indLife(c,x,y,W,H,i,l,dn,t){if(!st||S<26)return;const S2=S,big=S>=40,r=k=>hh(i,850+k),fy=y+H-S2*.07,tc=tech[i]||0;
 /* forklift */if(r(0)<.7){const u=(Math.sin(t*.5+i)+1)/2,fx=x+S2*.12+u*(W-S2*.35),dir=Math.cos(t*.5+i)>0?1:-1,col=tc?'#3fb85c':'#f5c518';box3(c,fx,fy-S2*.03,S2*.08,S2*.05,S2*.01,S2*.05,col,shade(col,-.25),0);box3(c,fx+S2*.01,fy-S2*.025,S2*.04,S2*.04,S2*.06,S2*.04,'rgba(40,45,52,.85)','#2b2f36',0);
  const mx=dir>0?fx+S2*.09:fx-S2*.02;seg(c,P(mx,fy-S2*.005,0),P(mx,fy-S2*.005,S2*.12),'#4a4e57',Math.max(1,S2*.015));if(dir>0===(u<.5))box3(c,dir>0?mx+S2*.005:mx-S2*.06,fy-S2*.03,S2*.055,S2*.05,S2*.02,S2*.05,'#c9a27a','#a07850',0)}
 /* pallet stacks */if(big&&r(1)<.6)for(let k=0;k<(r(2)<.5?2:3);k++){const px=x+W-S2*(.16+k*.07),py=fy-S2*.06;box3(c,px,py,S2*.06,S2*.06,0,S2*.015,'#a07850','#7d5530',0);box3(c,px+S2*.005,py+S2*.005,S2*.05,S2*.05,S2*.015,S2*(.03+.02*((k+i)%3)),k%2?'#c9a27a':'#8fb0d0',shade(k%2?'#c9a27a':'#8fb0d0',-.2),0)}
 /* lorry: drives in, waits at the dock, drives off */{const ph=((t*.03+r(3))%1+1)%1;if(ph<.85){const park=x+W*.2,tx=ph<.2?park-(1-ph/.2)*W*.5:ph<.65?park:park+(ph-.65)/.2*W*.6;if(tx>x-S2*.1&&tx<x+W){const ty=fy+S2*.035,col=LIGHTC[(i+1)%5];box3(c,tx,ty,S2*.32,S2*.09,S2*.02,S2*.13,'#e8ebee','#c9ccd1',0);box3(c,tx+S2*.33,ty+S2*.005,S2*.09,S2*.08,S2*.02,S2*.1,col,shade(col,-.2),0);for(const o of [.05,.25,.38])sdot(c,P(tx+S2*o,ty+S2*.09,S2*.02),Math.max(1,S2*.02),'#2b2f36')}}}
 /* workers in hi-vis; a crowd at shift change */const sh=Math.sin(t*.025+i*1.3)>.85,nw=sh?6:2;for(let k=0;k<nw;k++){const u=((t*(sh?.05:.03)*(k%2?1:-1)+r(10+k))%1+1)%1;zPpl(c,x+S2*.05+u*(W-S2*.1),fy+(k%2?S2*.02:-S2*.015),S2*.8,k%2?'#f28c28':'#f5d33f')}
 /* floodlights at night */if(NIGHT&&r(4)<.7)for(const fx of [x+S2*.05,x+W-S2*.05]){const b=P(fx,fy-S2*.02,S2*.5);seg(c,P(fx,fy-S2*.02,0),b,'#8a929a',Math.max(1,S2*.015));const g0=P(fx+(fx<x+W/2?1:-1)*S2*.25,fy-S2*.25,0);scr(c,()=>{c.fillStyle='rgba(255,236,160,.18)';c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(g0[0]-S2*.25,g0[1]);c.lineTo(g0[0]+S2*.25,g0[1]);c.fill();c.fillStyle='#fff3c0';c.beginPath();c.arc(b[0],b[1],Math.max(1.5,S2*.025),0,7);c.fill()})}
 /* clean tech: a drone and a delivery robot */if(tc){const an=t*.9+i,dx=x+W/2+Math.cos(an)*W*.35,dy=y+H/2+Math.sin(an)*H*.3,dz=S2*(.7+.1*Math.sin(t*2));const q=P(dx,dy,dz);scr(c,()=>{c.strokeStyle='#2b2f36';c.lineWidth=Math.max(1,S2*.012);c.beginPath();c.moveTo(q[0]-S2*.05,q[1]);c.lineTo(q[0]+S2*.05,q[1]);c.moveTo(q[0],q[1]-S2*.025);c.lineTo(q[0],q[1]+S2*.025);c.stroke();c.fillStyle=((t*4)|0)%2?'#3fb85c':'#e5484d';c.beginPath();c.arc(q[0],q[1],Math.max(1,S2*.015),0,7);c.fill()});
  if(big){const u=((t*.06+r(5))%1),rx=x+S2*.05+u*(W-S2*.1),ry=fy+S2*.045;box3(c,rx,ry,S2*.05,S2*.04,S2*.01,S2*.04,'#f2f4f6','#cfd5db',0);sdot(c,P(rx+S2*.025,ry,S2*.07),Math.max(.8,S2*.01),'#e5484d')}}}
function towerLife(c,bx,by,bw,bd,th,seed,t){if(!st||S<40||NIGHT||th<S*.7||hh(seed,830)>.35)return;const S2=S,zc=th*(.15+.75*(.5+.5*Math.sin(t*.04+seed))),x0=bx+bw*.3,x1=bx+bw*.62,fy=by+bd+S2*.01;
 for(const xx of [x0+S2*.02,x1-S2*.02])seg(c,P(xx,fy,th),P(xx,fy,zc+S2*.05),'#5a5f66',Math.max(.7,S2*.008));box3(c,x0,fy,x1-x0,S2*.03,zc,S2*.035,'#e8ebee','#9aa0a8',0);
 for(const f of [.3,.7]){const px=x0+(x1-x0)*f;seg(c,P(px,fy+S2*.015,zc+S2*.035),P(px,fy+S2*.015,zc+S2*.08),'#3d8bfd',Math.max(1,S2*.02));sdot(c,P(px,fy+S2*.015,zc+S2*.095),Math.max(1,S2*.016),'#f5c518')}}
function otower0(c,bx,by,bw,bd,th,seed,l,t){th=Math.min(th,CAPH);const sty=(hh(seed,51)*28)|0;if(sty>=22){otowerZ(c,bx,by,bw,bd,th,seed,l,t,sty);return}if(sty>=9){otowerX(c,bx,by,bw,bd,th,seed,l,t,sty);return}const gl=OGL[(hh(seed,52)*OGL.length)|0],gl2=OGL[(hh(seed,56)*OGL.length)|0],fr=OFR[(hh(seed,54)*OFR.length)|0],
  ws=(hh(seed,53)*3)|0,wc=['#cfe8f8','#e8f4fc','#a9d2ee','#bfe0f5'][(hh(seed,55)*4)|0],S2=S;
 const parts=[];let peak=[bx+bw/2,by+bd/2,th];
 const tier=(x,y,w,d,z0,h,top,side,w2=ws,wcol=wc)=>{parts.push([GM[1]*(x+w/2)+GM[3]*(y+d/2),z0,()=>{box3(c,x,y,w,d,z0,h,top,side,z0?0:1);owins(c,x,y,w,d,z0,h,w2,wcol)}]);if(z0+h>peak[2]||parts.length===1)peak=[x+w/2,y+d/2,z0+h]};
 if(sty===1){const h1=th*.55;tier(bx,by,bw,bd,0,h1,fr,gl);tier(bx+bw*.12,by+bd*.12,bw*.76,bd*.76,h1,th*.28,fr,gl);tier(bx+bw*.25,by+bd*.25,bw*.5,bd*.5,h1+th*.28,th*.17,fr,gl)}
 else if(sty===2){const ph=Math.min(th*.25,S2*.3);tier(bx,by,bw,bd,0,ph,'#e9edf1',OST[(hh(seed,57)*OST.length)|0],1,gl);tier(bx+bw*.2,by+bd*.15,bw*.6,bd*.6,ph,th-ph,fr,gl)}
 else if(sty===3){const ax=bw>=bd;const [a,b]=ax?[[bx,by,bw*.42,bd],[bx+bw*.58,by,bw*.42,bd]]:[[bx,by,bw,bd*.42],[bx,by+bd*.58,bw,bd*.42]];
  tier(...a,0,th,fr,gl);tier(...b,0,th*.78,fr,gl2);
  const br=ax?[bx+bw*.42,by+bd*.3,bw*.16,bd*.4]:[bx+bw*.3,by+bd*.42,bw*.4,bd*.16];parts.push([GM[1]*(br[0]+br[2]/2)+GM[3]*(br[1]+br[3]/2),th*.5,()=>box3(c,...br,th*.5,S2*.08,fr,gl,0)])}
 else if(sty===4){const h1=th*.82;tier(bx,by,bw,bd,0,h1,fr,gl);
  parts.push([GM[1]*(bx+bw/2)+GM[3]*(by+bd/2),h1,()=>{box3(c,bx+bw*.15,by+bd*.15,bw*.7,bd*.7,h1,th*.08,'#f0d27a','#d9b44a',0);box3(c,bx+bw*.3,by+bd*.3,bw*.4,bd*.4,h1+th*.08,th*.07,'#f5dd8f','#d9b44a',0);
   seg(c,P(bx+bw/2,by+bd/2,h1+th*.15),P(bx+bw/2,by+bd/2,th+S2*.35),'#d9b44a',Math.max(1,S2*.03))}]);peak=[bx+bw/2,by+bd/2,th+S2*.35]}
 else if(sty===5)tier(bx,by,bw,bd,0,th,'#eef1f5',OST[(hh(seed,57)*OST.length)|0],1,gl);
 else if(sty===6){const n=5;for(let k=0;k<n;k++){const ins=k*.085;tier(bx+bw*ins,by+bd*ins,bw*(1-2*ins),bd*(1-2*ins),th*k/n,th/n,fr,gl)}}
 else if(sty===7){tier(bx,by,bw*.62,bd*.7,0,th,fr,gl);tier(bx+bw*.38,by+bd*.4,bw*.62,bd*.6,0,th*.55,fr,gl2)}
 else tier(bx,by,bw,bd,0,th,fr,gl);
 parts.sort((u,v)=>u[0]-v[0]||u[1]-v[1]);for(const p of parts)p[2]();
 // rooftop extras
 const rt=(hh(seed,58)*4)|0,[px2,py2,pz]=peak;
 if(sty===8){setM(c,roofM(th));c.fillStyle='#4a5560';c.beginPath();c.arc(bx+bw/2,by+bd/2,Math.min(bw,bd)*.36,0,7);c.fill();c.strokeStyle='#f5c518';c.lineWidth=Math.max(1,S2*.025);c.stroke();
  c.strokeStyle='#fff';c.lineWidth=Math.max(1,S2*.03);const u=Math.min(bw,bd)*.14,cx=bx+bw/2,cy=by+bd/2;c.beginPath();c.moveTo(cx-u,cy-u);c.lineTo(cx-u,cy+u);c.moveTo(cx+u,cy-u);c.lineTo(cx+u,cy+u);c.moveTo(cx-u,cy);c.lineTo(cx+u,cy);c.stroke();CURM=null}
 else if(sty!==4&&sty!==6){if(rt===0){for(let k=0;k<3;k++)box3(c,px2-bw*.25+k*bw*.17,py2-bd*.1,bw*.1,bd*.1,pz,S2*.05,'#dfe3e8','#aab3bd',0)}
  else if(rt===1)box3(c,px2-bw*.1,py2-bd*.1,bw*.18,bd*.18,pz,S2*.12,'#9c7a5a','#7d5f43',0);
  else if(rt===2){setM(c,roofM(pz));c.fillStyle='#8fd16a';c.fillRect(px2-bw*.22,py2-bd*.2,bw*.44,bd*.4);CURM=null}
  else seg(c,P(px2,py2,pz),P(px2,py2,pz+S2*(.25+l*.08)),'#b8c0c8',Math.max(1,S2*.025))}
 if(l>=2&&(t*1.5+seed|0)%2){const q=P(px2,py2,pz+(sty===4||rt===3?S2*.3:0));scr(c,()=>{c.fillStyle='#ff3b30';c.fillRect(q[0]-1.5,q[1]-1.5,3,3)})}}
// construction site: fenced dirt lot, a frame rising floor by floor, crane, cement truck and workers
function seg(c,a,b,col,w){setM(c,SCR);c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
function site(c,a,x,y,S,t){const w=lw[a],h=lh[a],W=w*S,H=h*S,ar=w*h,z=zt[a],dn=den[a],tot=consTot(a),p=clamp(1-cons[a]/tot,0,1),sd=hh(a,7);
 const big=dn||ar>=4;
 // ground: dirt, tyre tracks, fence
 lotSurface(c,x+S*.04,y+S*.04,W-S*.08,H-S*.08,'#c9a46e');Rc(c,x+W*.15,y+H*.55,W*.5,H*.3,'#b48c57');
 const fz=S*.07;for(const [fx,fy,fw,fd] of [[x+S*.03,y+S*.03,W-S*.06,S*.025],[x+S*.03,y+H-S*.055,W-S*.06,S*.025],[x+S*.03,y+S*.03,S*.025,H-S*.06],[x+W-S*.055,y+S*.03,S*.025,H-S*.06]])box3(c,fx,fy,fw,fd,0,fz,'#ff8a3d','#f26b1d',0);
 // building footprint and final height
 const bx=x+W*.2,by=y+H*.18,bw=W*.6,bd=H*.55,lvT=Math.max(1,lv[a]);
 const Hf=S*(dn?.45+.35*lvT:.24+.07*lvT)*(1+Math.sqrt(ar)*.3),fl=Math.max(2,Math.round(Hf/(S*.13))),fh=Hf/fl;
 const parts=[];const add=(px,py,fn)=>parts.push([GM[1]*px+GM[3]*py,fn]);
 add(bx+bw/2,by+bd/2,()=>{TINT=null;box3(c,bx-S*.03,by-S*.03,bw+S*.06,bd+S*.06,0,S*.04,'#bdb8ae','#9e998f',0); // foundation slab
  const built=Math.floor(p*1.15*fl),hb=built*fh;TINT=ZTN[z];
  if(built>0)box3(c,bx,by,bw,bd,S*.04,hb,'#cfc9bd','#b5ad9c',1); // finished floors wrapped in zone-coloured safety netting
  TINT=null;const top=S*.04+hb,cz=top+fh*Math.min(1,(p*1.15*fl)%1+.3);
  if(built<fl){for(const [cx2,cy2] of [[bx,by],[bx+bw,by],[bx,by+bd],[bx+bw,by+bd]])seg(c,P(cx2,cy2,top),P(cx2,cy2,cz),'#8a8580',Math.max(1,S*.04)); // steel columns
   seg(c,P(bx,by+bd,cz),P(bx+bw,by+bd,cz),'#8a8580',Math.max(1,S*.03));seg(c,P(bx+bw,by,cz),P(bx+bw,by+bd,cz),'#8a8580',Math.max(1,S*.03))}
  // scaffolding on the front faces
  const sh2=Math.max(top,S*.1),o=S*.05;for(let k=0;k<=3;k++){const u=k/3;seg(c,P(bx-o+u*(bw+2*o),by+bd+o,0),P(bx-o+u*(bw+2*o),by+bd+o,sh2),'#d9a03a',Math.max(.7,S*.018));seg(c,P(bx+bw+o,by-o+u*(bd+2*o),0),P(bx+bw+o,by-o+u*(bd+2*o),sh2),'#d9a03a',Math.max(.7,S*.018))}
  for(let zz=fh;zz<=sh2+.01;zz+=fh){seg(c,P(bx-o,by+bd+o,zz),P(bx+bw+o,by+bd+o,zz),'#d9a03a',Math.max(.7,S*.018));seg(c,P(bx+bw+o,by-o,zz),P(bx+bw+o,by+bd+o,zz),'#d9a03a',Math.max(.7,S*.018))}});
 // materials: lumber stack and pipes
 add(x+W*.12,y+H*.86,()=>{box3(c,x+W*.06,y+H*.8,S*.2,S*.1,0,S*.05,'#d8b47a','#b48a52',1);box3(c,x+W*.08,y+H*.82,S*.16,S*.07,S*.05,S*.04,'#e2c08a','#b48a52',0)});
 // cement mixer truck rolling slowly back and forth along the front
 const tr=(Math.sin(t*.35+sd*6)*.5+.5)*(W-S*.75)+S*.12,ty=y+H-S*.3;
 add(x+tr+S*.25,ty+S*.1,()=>{box3(c,x+tr,ty,S*.48,S*.17,S*.03,S*.05,'#666a70','#4d5157',1);box3(c,x+tr+S*.36,ty,S*.13,S*.17,S*.08,S*.11,'#ffffff','#e4e7ec',0);
  const dc=P(x+tr+S*.17,ty+S*.085,S*.16);scr(c,()=>{const r=S*.1;c.save();c.translate(dc[0],dc[1]);c.fillStyle='#f08a24';c.beginPath();c.ellipse(0,0,r*1.5,r,0,0,7);c.fill();
   c.strokeStyle='#ffffff';c.lineWidth=Math.max(1,r*.25);const ph=(t*3)%1;for(const k of [0,.5]){const u=((ph+k)%1)*2-1;c.beginPath();c.moveTo(u*r*1.4,-r*.92*Math.sqrt(1-u*u*.5));c.lineTo(u*r*1.4,r*.92*Math.sqrt(1-u*u*.5));c.stroke()}c.restore()})});
 // workers in hard hats
 for(let k=0;k<Math.min(4,1+ar);k++){const wx=x+W*(.15+hh(a,30+k)*.7),wy=y+H*(.78+hh(a,40+k)*.1)+Math.sin(t*.8+k*2)*S*.04;
  add(wx,wy,()=>{const q=P(wx,wy);scr(c,()=>{const r=S*.05,bob=Math.abs(Math.sin(t*4+k))*r*.4;c.fillStyle='#2f6fd6';c.fillRect(q[0]-r*.5,q[1]-r*2-bob,r,r*1.4);c.fillStyle='#f3c79a';c.fillRect(q[0]-r*.4,q[1]-r*2.8-bob,r*.8,r*.8);c.fillStyle='#ffd21f';c.fillRect(q[0]-r*.55,q[1]-r*3.1-bob,r*1.1,r*.4)})})}
 // tower crane for bigger jobs
 if(big){const mx=x+W*.88,my=y+S*.14,mh=Hf+S*(.7+ar*.04),ms=S*.07;
  add(mx,my,()=>{box3(c,mx-ms/2,my-ms/2,ms,ms,0,mh,'#f2b705','#e0a400',1);
   for(let zz=ms;zz<mh;zz+=ms*1.6)seg(c,P(mx-ms/2,my+ms/2,zz),P(mx+ms/2,my+ms/2,zz+ms*.8),'#b07c00',Math.max(.6,S*.012)); // lattice
   const ang=t*.25+sd*6,co=Math.cos(ang),si=Math.sin(ang),L=Math.max(W,H)*.75+S*.3,top=P(mx,my,mh);
   const tip=P(mx+co*L,my+si*L,mh),back=P(mx-co*L*.3,my-si*L*.3,mh);
   box3(c,mx-ms*.7,my-ms*.7,ms*1.4,ms*1.4,mh,ms*.9,'#ffe08a','#f2b705',0); // operator cab
   seg(c,back,tip,'#f2b705',Math.max(1.2,S*.045));seg(c,P(mx,my,mh+S*.25),tip,'#b07c00',Math.max(.6,S*.015));seg(c,P(mx,my,mh+S*.25),back,'#b07c00',Math.max(.6,S*.015));
   const cw=P(mx-co*L*.28,my-si*L*.28,mh);scr(c,()=>{c.fillStyle='#8f8a84';c.fillRect(cw[0]-S*.06,cw[1]-S*.02,S*.12,S*.08)});
   const d=L*(.45+.3*Math.sin(t*.6+sd*3)),hz=mh*(.45+.25*Math.sin(t*.9+sd)),hx=mx+co*d,hy=my+si*d,tr2=P(hx,hy,mh),hk=P(hx,hy,hz);
   seg(c,tr2,hk,'#333',Math.max(.6,S*.012));scr(c,()=>{c.fillStyle='#8a5a2b';c.fillRect(hk[0]-S*.1,hk[1],S*.2,S*.06)})})}
 else add(x+W*.85,y+H*.25,()=>{const q=P(x+W*.85,y+H*.25);scr(c,()=>{c.fillStyle='#c8c2b5';c.beginPath();c.moveTo(q[0]-S*.12,q[1]);c.lineTo(q[0],q[1]-S*.12);c.lineTo(q[0]+S*.12,q[1]);c.fill()})}); // gravel heap
 parts.sort((u,v)=>u[0]-v[0]);for(const [,fn] of parts)fn();TINT=null}
// little animated extras
function dog(c,x,y,r,t,dir){withBB(c,x,y+r*.5,()=>dog0(c,x,y,r,t,dir))}
function dog0(c,x,y,r,t,dir){const run=Math.sin(t*14)*r*.25;c.fillStyle='rgba(0,0,0,.18)';c.fillRect(x-r*.9,y+r*.45,r*1.8,r*.25);
 c.strokeStyle='#6b4423';c.lineWidth=Math.max(1,r*.22);c.beginPath();c.moveTo(x-dir*r*.7,y-r*.1);c.lineTo(x-dir*r*1.2,y-r*.6+Math.sin(t*18)*r*.25);c.stroke(); // wagging tail
 Rc(c,x-r*.55+run*.4,y,r*.2,r*.5,'#6b4423');Rc(c,x+r*.35-run*.4,y,r*.2,r*.5,'#6b4423'); // legs
 c.fillStyle='#a0662d';c.beginPath();c.ellipse(x,y-r*.05,r*.8,r*.38,0,0,7);c.fill();Ci(c,x+dir*r*.75,y-r*.45,r*.36,'#a0662d');Ci(c,x+dir*r*.62,y-r*.62,r*.16,'#6b4423');Ci(c,x+dir*r*1.05,y-r*.4,r*.08,'#222')}
function miniCar(c,x,y,w,h,col,vert){RR(c,x,y,w,h,Math.min(w,h)*.3,col);const g='#bfe0ff';
 if(vert){Rc(c,x+w*.15,y+h*.22,w*.7,h*.18,g);Rc(c,x+w*.15,y+h*.62,w*.7,h*.12,g)}else{Rc(c,x+w*.6,y+h*.15,w*.18,h*.7,g);Rc(c,x+w*.22,y+h*.15,w*.12,h*.7,g)}}
function paneTrim(c,x,y,w,h){
 if(w<5||h<4||FLATV)return;
 const old=c.fillStyle;
 c.fillStyle='rgba(21,43,66,.42)';c.fillRect(x,y,w,.85);
 if(w>=8)c.fillRect(x+w*.5-.45,y,.9,h);
 c.fillStyle='rgba(255,255,248,.63)';c.fillRect(x,y+1,w*.12,h-1);
 if(h>=8)c.fillRect(x,y+h*.35,w,.7);
 c.fillStyle=old
}
function wins(c,x,y,w,h,cols,rows){const gw=w/cols,gh=h/rows;
 for(const m of auto(x+w/2,y+h/2)){setM(c,m);c.fillStyle='#8fc3e8';
  for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const a=x+k*gw+gw*.18,b=y+r*gh+gh*.2,ww=gw*.64,hh2=gh*.6;
   c.fillRect(a,b,ww,hh2);if(S>=FINE_ZOOM)paneTrim(c,a,b,ww,hh2);if(LIT&&hh(a*7+b+m[4])>.3)LIT.push([m,a,b,ww,hh2])}
  if(S>=18){const st=hh(x*2.3+y*1.7,650);if(st>.55){c.fillStyle=['#2f6b4a','#2f4f8a','#7a3b2e','#4a4f58','#8a6a2a'][(st*97|0)%5];for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const a=x+k*gw,b=y+r*gh+gh*.2;c.fillRect(a+gw*.07,b,gw*.1,gh*.6);c.fillRect(a+gw*.83,b,gw*.1,gh*.6)}}
   else if(st<.3){for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const a=x+k*gw+gw*.16,b=y+r*gh+gh*.8;c.fillStyle='#8a5a3c';c.fillRect(a,b,gw*.68,gh*.09);for(let f=0;f<4;f++){c.fillStyle=['#e5484d','#ff8fd0','#f5c518','#ffffff'][(f+r+k)%4];c.fillRect(a+gw*(.06+f*.16),b-gh*.05,gw*.08,gh*.06)}}}}
  if(S>9){c.fillStyle='rgba(255,255,255,.6)';for(let r=0;r<rows;r++)for(let k=0;k<cols;k++)c.fillRect(x+k*gw+gw*.14,y+r*gh+gh*.8,gw*.72,gh*.07);c.fillStyle='rgba(255,255,255,.28)';for(let r=0;r<rows;r++)for(let k=0;k<cols;k++)c.fillRect(x+k*gw+gw*.18,y+r*gh+gh*.2,gw*.22,gh*.6);c.fillStyle='#8fc3e8'}}}
function smoke(c,x,y,S,t,col,big=1){for(let k=0;k<3;k++){const p=(t*.5+k/3)%1;c.globalAlpha=(1-p)*.55;Ci(c,x+p*S*.4*big,y-p*S*.8*big,S*(.08+p*.14)*big,col)}c.globalAlpha=1}
// trees are pre-drawn once per size (circles are slow to draw thousands of times), canopy sways in the breeze
let AGEF=1,TT=0;const TREEC=new Map();
function treeImg(R,part,tp){const k=R+'|'+part+'|'+tp+'|'+DPR;let im=TREEC.get(k);if(im)return im;const sz=Math.ceil(R*4.6)+4,cv2=document.createElement('canvas');
 cv2.width=cv2.height=Math.ceil(sz*DPR);const g=cv2.getContext('2d');g.scale(DPR,DPR);const cx=sz/2,by=sz-2-R*.4,ci=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill()},el=(x,y,rx,ry,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
 if(!part){el(cx+R*.35,by,R*(tp===2?.6:1),R*.4,'rgba(20,50,20,.25)');g.fillStyle='#7a5238';g.fillRect(cx-R*.11,by-R*(tp===1?.5:.9),R*.22,R*(tp===1?.5:.9))}
 else if(tp===1){for(const [w2,y2,col] of [[1.05,0,'#2d6e3e'],[.82,.85,'#357d47'],[.56,1.6,'#3f8a50']]){g.fillStyle=col;g.beginPath();g.moveTo(cx-R*w2,by-R*.4-R*y2);g.lineTo(cx,by-R*1.6-R*y2);g.lineTo(cx+R*w2,by-R*.4-R*y2);g.fill()}}
 else if(tp===2){el(cx,by-R*2,R*.5,R*1.35,'#3f8f45');el(cx-R*.15,by-R*2.3,R*.25,R*.8,'#57a85a')}
 else if(tp===3){ci(cx-R*.45,by-R*1.2,R*.7,'#3a9a4a');ci(cx+R*.45,by-R*1.25,R*.66,'#348d44');ci(cx,by-R*1.75,R*.68,'#45a856');ci(cx-R*.2,by-R*1.95,R*.3,'#5cba68')}
 else if(tp===4){ci(cx,by-R*1.55,R*.9,'#f0a3c0');for(let q=0;q<6;q++)ci(cx+Math.cos(q)*R*.5,by-R*1.55+Math.sin(q*2)*R*.4,R*.16,'#fbd3e2')}
 else if(tp===5){ci(cx,by-R*1.55,R*.92,'#d99a33');ci(cx-R*.3,by-R*1.85,R*.42,'#efc15a')}
 else{ci(cx,by-R*1.5,R*.95,'#2f8a3f');ci(cx-R*.3,by-R*1.8,R*.48,'#46a855')}
 im={cv:cv2,sz,by};if(TREEC.size>400)TREEC.clear(); /* tree pictures for every zoom level would pile up */TREEC.set(k,im);return im}
const TTP=[0,0,0,1,1,2,3,3,4,5];
/* a tree's kind and size come from where it stands in map squares, not screen pixels, so zooming never turns a pine into a round tree */
function treeAt(c,x,y,r,tp){const hk=hh(Math.round(x/S*8+.25)+Math.round(y/S*8+.25)*977,7);if(tp==null)tp=TTP[(hk*TTP.length)|0];
 const R=Math.max(1,Math.round(r*AGEF*.85*(.7+hh(hk*97,8)*.45)*2)/2),p=P(x,y),w=Math.sin(TT*1.3+x*.07+y*.05)*R*.1,b=treeImg(R,0,tp),f=treeImg(R,1,tp),x0=p[0]-b.sz/2,y0=p[1]-b.by;
 if(CURM!==SCR)setM(c,SCR);c.drawImage(b.cv,x0,y0,b.sz,b.sz);c.drawImage(f.cv,x0+w*.6,y0,f.sz,f.sz)}
function shrub(c,x,y,r,fl){const p=P(x,y);scr(c,()=>{c.fillStyle='rgba(20,50,20,.2)';c.beginPath();c.ellipse(p[0]+r*.3,p[1],r*1.3,r*.45,0,0,7);c.fill();
 for(const [dx,dy,k,col] of [[-.55,-.4,.65,'#2f8a3f'],[.55,-.4,.6,'#3a9a4a'],[0,-.75,.7,'#46a855']]){c.fillStyle=col;c.beginPath();c.arc(p[0]+dx*r,p[1]+dy*r,r*k,0,7);c.fill()}
 if(fl){c.fillStyle=fl;for(let q=0;q<4;q++)c.fillRect(p[0]+(q-1.5)*r*.45,p[1]-r*(.6+(q%2)*.35),Math.max(1,r*.22),Math.max(1,r*.22))}})}
/* a cone roof standing at height z, faces drawn back to front */
function coneAt(c,cx,cy,r,z,h,cols){const n=10,pts=[];for(let k=0;k<n;k++){const a=k/n*Math.PI*2;pts.push(P(cx+Math.cos(a)*r,cy+Math.sin(a)*r,z))}const ap=P(cx,cy,z+h),F=[];
 for(let k=0;k<n;k++){const p=pts[k],q=pts[(k+1)%n];F.push([(p[1]+q[1])/2,p,q,k])}F.sort((a,b)=>a[0]-b[0]);scr(c,()=>{for(const [,p,q,k] of F)poly(c,[p,q,ap],shade(cols[k%cols.length],k<n/2?-.08:.05))})}
const CROWD=['#e5484d','#f5c518','#ffffff','#3d8bfd','#f0c8a0','#3fb85c','#7a5cd6'];
/* stadium: an oval bowl of seating full of fans, a roof over the far stands, floodlights, a scoreboard and a match on the pitch */
/* nuclear plant: two curved cooling towers with steam, a domed reactor, turbine hall, switchyard, offices and car park, all inside a fence */
function nuke3d(c,x,y,W,S,t){lot(c,x,y,W,'#c9c6bc');const lw=Math.max(.8,S*.015),D=DS(),X=f=>x+W*f,Y=f=>y+W*f;
 Rc(c,X(.02),Y(.02),W*.96,W*.96,'#bdb9ae');Rc(c,X(.02),Y(.5),W*.96,W*.04,'#9c978b');Rc(c,X(.5),Y(.54),W*.04,W*.44,'#9c978b');
 if(utilityDetail()){
  servicePad(c,x,y,W,8);
  servicePipe(c,x,y,W,[[.2,.26],[.2,.44],[.78,.44],[.78,.28]],'#798997');
  servicePipe(c,x,y,W,[[.48,.22],[.48,.44],[.35,.44],[.35,.61]],'#5684a1')
 }
 Rc(c,X(.62),Y(.78),W*.34,W*.18,'#8a8f96');for(let k=0;k<7;k++)Rc(c,X(.63+k*.047),Y(.79),W*.003,W*.16,'#e6e6e6');
 const tower=(fx,fy,r,h,ph)=>{const cx=X(fx),cy=Y(fy),n=10;D.add(cx,cy,()=>{for(let k=0;k<n;k++){const a=k/n,b=(k+1)/n,f=u=>1-.38*Math.sin(Math.PI*Math.pow(u,.8));const rr=r*(f(a)+f(b))/2;
    cyl(c,cx,cy,rr,h/n+.5,k%5===4?'#d3d0c8':'#e4e1d9',0,h*a)}
   cyl(c,cx,cy,r*.7,S*.01,'#8f8c85',0,h);const q=P(cx,cy,h);scr(c,()=>{for(let k=0;k<3;k++)smoke(c,q[0]+(k-1)*r*.4,q[1],S*1.6,t+ph+k*.7,'#ffffff',2.2)})})};
 tower(.2,.22,W*.14,W*.42,0);tower(.48,.18,W*.13,W*.38,1.7);
 D.add(X(.78),Y(.27),()=>{const cx=X(.78),cy=Y(.27),r=W*.11;cyl(c,cx,cy,r,W*.16,'#eef0f2',0);cyl(c,cx,cy,r,W*.08,'#f6f7f8',1,W*.16);
   cyl(c,cx,cy,r*1.02,W*.012,'#e5484d',0,W*.12);box3(c,cx+r*.9,cy-r*.2,W*.06,W*.06,0,W*.07,'#d9dde1','#b8bec6',0)});
 D.add(X(.62),Y(.42),()=>{box3(c,X(.66),Y(.38),W*.06,W*.06,0,W*.32,'#d9dde1','#aab3bd',0);box3(c,X(.66),Y(.38),W*.06,W*.06,W*.32,W*.02,'#e5484d','#c33a3f',0)});
 D.add(X(.3),Y(.68),()=>{box3(c,X(.06),Y(.58),W*.42,W*.18,0,W*.12,'#d9d4c8','#5f7f9a',1);owins(c,X(.06),Y(.58),W*.42,W*.18,0,W*.12,0,'#a9cbe6');
   box3(c,X(.08),Y(.6),W*.38,W*.14,W*.12,W*.015,'#c3c9d0','#9aa3ab',0)});
 for(let r=0;r<2;r++)for(let k=0;k<3;k++){const px=X(.62+k*.11),py=Y(.58+r*.09);D.add(px,py,()=>{box3(c,px,py,W*.05,W*.05,0,W*.05,'#8a939c','#6f777f',0);seg(c,P(px+W*.025,py+W*.025,W*.05),P(px+W*.025,py+W*.025,W*.08),'#d9dde1',lw)})}
 D.add(X(.95),Y(.62),()=>{const px=X(.95),py=Y(.62),h=W*.3;for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])seg(c,P(px+a*W*.02,py+b*W*.02,0),P(px,py,h),'#7d868f',lw);seg(c,P(px-W*.04,py,h*.8),P(px+W*.04,py,h*.8),'#7d868f',lw)});
 D.add(X(.2),Y(.88),()=>{box3(c,X(.06),Y(.82),W*.3,W*.12,0,W*.07,'#f2efe8','#cfc8b8',1);owins(c,X(.06),Y(.82),W*.3,W*.12,0,W*.07,1,'#9fd3f0');cbFlag(c,X(.4),Y(.9),W*.12,'#f5c518',t,S)});
 for(let k=0;k<6;k++)D.add(X(.62+k*.05),Y(.86),()=>miniCar(c,X(.62+k*.05),Y(.82),S*.1,S*.06,CARC[(k*3)%CARC.length],1));
 D.add(X(.5),Y(.99),()=>{for(let k=0;k<=24;k++){const f=k/24;for(const [ax,ay] of [[f,.02],[f,.98],[.02,f],[.98,f]])seg(c,P(X(ax),Y(ay),0),P(X(ax),Y(ay),S*.08),'#9aa3ab',lw*.7)}
   for(const [a,b,e,g] of [[.02,.02,.98,.02],[.02,.98,.98,.98],[.02,.02,.02,.98],[.98,.02,.98,.98]])seg(c,P(X(a),Y(b),S*.08),P(X(e),Y(g),S*.08),'#9aa3ab',lw*.7)});
 D.run()}
/* small sports ground: a striped pitch with goals and players, a covered main stand full of fans, an open terrace, a clubhouse in team colours, a scoreboard, turnstiles with a queue and four floodlights */
function sportsGround(c,x,y,W,S,t){const D=DS(),X=f=>x+W*f,Y=f=>y+W*f,tc=zTeam(((x*7+y*13)|0)&1023),lw2=Math.max(.8,S*.02);Rc(c,x,y,W,W,'#c9ccd1');
 Rc(c,X(.1),Y(.2),W*.8,W*.48,'#5fb84a');for(let k=0;k<8;k++)if(k%2)Rc(c,X(.1)+W*.1*k,Y(.2),W*.1,W*.48,'#6fc455');setM(c,GM);c.strokeStyle='#ffffff';c.lineWidth=Math.max(.8,S*.02);c.strokeRect(X(.13),Y(.23),W*.74,W*.42);c.beginPath();c.moveTo(X(.5),Y(.23));c.lineTo(X(.5),Y(.65));c.stroke();c.beginPath();c.ellipse(X(.5),Y(.44),W*.07,W*.07,0,0,7);c.stroke();c.strokeRect(X(.13),Y(.34),W*.1,W*.2);c.strokeRect(X(.77),Y(.34),W*.1,W*.2);
 for(const fx of [.13,.87])D.add(X(fx),Y(.44),()=>{seg(c,P(X(fx),Y(.4),0),P(X(fx),Y(.4),W*.06),'#ffffff',lw2);seg(c,P(X(fx),Y(.48),0),P(X(fx),Y(.48),W*.06),'#ffffff',lw2);seg(c,P(X(fx),Y(.4),W*.06),P(X(fx),Y(.48),W*.06),'#ffffff',lw2)});
 for(let k=0;k<10;k++){const an=t*(.3+hh(k,860)*.5)*(k%2?1:-1)+k,px=X(.5)+Math.cos(an)*W*.3*(.3+.7*hh(k,861)),py=Y(.44)+Math.sin(an*1.3)*W*.17*(.3+.7*hh(k,862));D.add(px,py,()=>zPpl(c,px,py,S,k===9?'#f5c518':k%2?tc[0]:'#ffffff'))}
 {const bu=(t*.15)%1,bx=X(.2+.6*Math.abs(Math.sin(t*.7))),by=Y(.44+.15*Math.sin(t*1.1));D.add(bx,by,()=>sdot(c,P(bx,by,S*.03+Math.abs(Math.sin(t*3))*S*.1),Math.max(1,S*.025),'#ffffff'))}
 D.add(X(.5),Y(.14),()=>{for(let r=0;r<4;r++)box3(c,X(.1),Y(.04)+r*W*.03,W*.8,W*.03,0,W*(.12-r*.025),r%2?tc[0]:shade(tc[0],.2),shade(tc[0],-.25),0);
  for(let k=0;k<40;k++){const fx=.11+(k%20)*.04,r=(k/20)|0;sdot(c,P(X(fx),Y(.06)+r*W*.03,W*(.11-r*.025)+S*.03+((t*3+k)%2<1&&hh(k,863)<.3?S*.03:0)),Math.max(1,S*.025),['#ffffff',tc[0],tc[1],'#f5c518','#e8b88a'][k%5])}
  for(const fx of [.12,.5,.88])seg(c,P(X(fx),Y(.05),0),P(X(fx),Y(.05),W*.2),'#9aa0a8',lw2);box3(c,X(.1),Y(.03),W*.8,W*.14,W*.2,W*.02,'#e6eaee','#c9ced3',0);faceDo(c,X(.1),Y(.03),W*.8,W*.14,()=>{c.fillStyle=tc[0];c.fillRect(X(.1),Y(.17)-W*.22,W*.8,W*.02)})});
 D.add(X(.95),Y(.44),()=>{for(let r=0;r<3;r++)box3(c,X(.92)-r*W*.0+r*W*.025,Y(.22),W*.025,W*.44,0,W*(.03+r*.03),'#b9bcc0','#9aa0a8',0);for(let k=0;k<12;k++)sdot(c,P(X(.94),Y(.24+k*.035),W*.07),Math.max(1,S*.025),[tc[0],tc[1],'#ffffff'][k%3])});
 D.add(X(.25),Y(.86),()=>{box3(c,X(.06),Y(.76),W*.36,W*.16,0,W*.16,'#f2f2f2','#dfe3e7',1);gable(c,X(.06),Y(.76),W*.36,W*.16,W*.16,W*.07,tc[0],shade(tc[0],-.2),'#f2f2f2');faceDo(c,X(.06),Y(.76),W*.36,W*.16,()=>{const fy=Y(.92);c.fillStyle=tc[0];c.fillRect(X(.06),fy-W*.15,W*.36,W*.03);c.fillStyle='#bfe0f5';for(let k=0;k<3;k++)c.fillRect(X(.09+k*.1),fy-W*.1,W*.06,W*.05);c.fillStyle='#5d6670';c.fillRect(X(.21),fy-W*.08,W*.04,W*.08)})});
 D.add(X(.7),Y(.8),()=>{seg(c,P(X(.7),Y(.8),0),P(X(.7),Y(.8),W*.22),'#555',lw2);seg(c,P(X(.82),Y(.8),0),P(X(.82),Y(.8),W*.22),'#555',lw2);box3(c,X(.68),Y(.79),W*.16,W*.02,W*.22,W*.1,'#2b2f36','#1d2026',0);faceDo(c,X(.68),Y(.79),W*.16,W*.02,()=>{c.fillStyle='#ffd23f';c.font='700 '+Math.max(6,W*.06)+'px Fredoka';c.textAlign='center';c.fillText(((t/20|0)%4)+'-'+((t/31|0)%3),X(.76),Y(.81)-W*.25)})});
 for(let k=0;k<3;k++)D.add(X(.5+k*.05),Y(.9),()=>box3(c,X(.48+k*.05),Y(.88),W*.02,W*.04,0,W*.05,'#9aa0a8','#7d868f',0));D.add(X(.55),Y(.96),()=>tpCrowd(c,X(.55),Y(.95),W*.08,W*.02,5,t,x|0,S));
 for(const [fx,fy] of [[.04,.04],[.96,.04],[.04,.7],[.96,.7]])D.add(X(fx),Y(fy),()=>{const h=W*.75;seg(c,P(X(fx),Y(fy),0),P(X(fx),Y(fy),h),'#9aa3ab',Math.max(1,S*.035));box3(c,X(fx)-W*.05,Y(fy)-W*.01,W*.1,W*.02,h,W*.06,'#fff3b0','#e6eaee',0)});
 D.run()}
function stadium3d(c,x,y,W,S,t){lot(c,x,y,W,'#b9bdc2');const cx=x+W*.5,cy=y+W*.5,ro=[W*.46,W*.4],ri=[W*.29,W*.23],rm=[W*.38,W*.32],zT=W*.17,z1=W*.03,n=36,lw=Math.max(.8,S*.015);
 for(const [a,b] of [[.02,.02],[.8,.02],[.02,.86],[.8,.86]])for(let k=0;k<3;k++)miniCar(c,x+W*(a+k*.06),y+W*(b+.02),W*.04,W*.025,CONT[(k+a*10|0)%8],0);
 const pt=(r,a,z)=>P(cx+Math.cos(a)*r[0],cy+Math.sin(a)*r[1],z),cy0=P(cx,cy,0)[1],segs=[];
 for(let k=0;k<n;k++){const a0=k/n*Math.PI*2,a1=(k+1)/n*Math.PI*2,am=(a0+a1)/2;segs.push([a0,a1,am,pt(ro,am,0)[1]<cy0,k])}
 const flood=(fx,fy)=>{seg(c,P(fx,fy,0),P(fx,fy,W*.45),'#7d868f',Math.max(1.2,S*.035));box3(c,fx-W*.03,fy-W*.01,W*.06,W*.02,W*.45,W*.04,'#fff8c4','#c9ccd1',0)};
 const corners=[[.06,.06],[.94,.06],[.06,.94],[.94,.94]].map(([a,b])=>[x+W*a,y+W*b]);for(const [fx,fy] of corners)if(P(fx,fy,0)[1]<cy0)flood(fx,fy);
 prim(c,cx,cy,()=>{c.fillStyle='#8e949b';c.beginPath();c.ellipse(cx,cy,ri[0]+W*.01,ri[1]+W*.01,0,0,7);c.fill();c.fillStyle='#c94f3d';c.beginPath();c.ellipse(cx,cy,ri[0],ri[1],0,0,7);c.fill();
  const fw=W*.42,fd=W*.3;c.fillStyle='#4caf50';c.fillRect(cx-fw/2,cy-fd/2,fw,fd);c.fillStyle='#5cbf5a';for(let k=0;k<10;k+=2)c.fillRect(cx-fw/2+k*fw/10,cy-fd/2,fw/10,fd);
  c.strokeStyle='#fff';c.lineWidth=lw;c.strokeRect(cx-fw/2+W*.01,cy-fd/2+W*.01,fw-W*.02,fd-W*.02);c.beginPath();c.moveTo(cx,cy-fd/2+W*.01);c.lineTo(cx,cy+fd/2-W*.01);c.stroke();c.beginPath();c.arc(cx,cy,W*.04,0,7);c.stroke();
  c.strokeRect(cx-fw/2+W*.01,cy-W*.07,W*.06,W*.14);c.strokeRect(cx+fw/2-W*.07,cy-W*.07,W*.06,W*.14)});
 for(let k=0;k<14;k++){const a=t*.5+k*1.9,px=cx+Math.sin(a*.7+k)*W*.16,py=cy+Math.cos(a*.9+k*2)*W*.11;Ci(c,px,py,W*.009,k<7?'#e5484d':'#3d8bfd')}
 Ci(c,cx+Math.sin(t*1.3)*W*.15,cy+Math.sin(t*1.7)*W*.1,W*.006,'#fff');
 for(const s2 of [-1,1])box3(c,cx+s2*W*.2-W*.005,cy-W*.03,W*.01,W*.06,0,W*.025,'#fff','#ddd',0);
 const home='#2f6fd0',away='#e5484d';
 scr(c,()=>{for(const [a0,a1,am,bk,k] of segs)if(bk){poly(c,[pt(ri,a0,z1),pt(ri,a1,z1),pt(ro,a1,zT),pt(ro,a0,zT)],k%9<5?home:shade(home,.12));
   for(let r=1;r<6;r++){const f=r/6,rr=[ri[0]+(ro[0]-ri[0])*f,ri[1]+(ro[1]-ri[1])*f],z=z1+(zT-z1)*f;for(let m=0;m<3;m++){const a=a0+(a1-a0)*(m+.5)/3,q=pt(rr,a,z);c.fillStyle=CROWD[(k*7+r*3+m+((t*2|0)&(r===3?1:0)))%CROWD.length];c.fillRect(q[0]-.9,q[1]-1.8,1.8,1.8)}}
   poly(c,[pt(ri,a0,0),pt(ri,a1,0),pt(ri,a1,z1),pt(ri,a0,z1)],'#7d868f')}
  for(const [a0,a1,am,bk] of segs)if(bk){const zr=zT+W*.08;poly(c,[pt(ro,a0,zr),pt(ro,a1,zr),pt(rm,a1,zr-W*.015),pt(rm,a0,zr-W*.015)],'rgba(240,244,248,.93)');const q0=pt(ro,a0,zT),q1=pt(ro,a0,zr);c.strokeStyle='#c9ccd1';c.lineWidth=1;c.beginPath();c.moveTo(q0[0],q0[1]);c.lineTo(q1[0],q1[1]);c.stroke()}});
 {let ba=0,by2=1e9;for(const [,,am] of segs){const yy=pt(ro,am,0)[1];if(yy<by2){by2=yy;ba=am}}const bx=cx+Math.cos(ba)*ro[0]*1.02,byy=cy+Math.sin(ba)*ro[1]*1.02;
  seg(c,P(bx,byy,0),P(bx,byy,zT+W*.1),'#555',Math.max(1,S*.03));box3(c,bx-W*.09,byy-W*.01,W*.18,W*.02,zT+W*.1,W*.09,'#222','#333',0);const q=P(bx,byy+W*.01,zT+W*.145);
  scr(c,()=>{c.fillStyle=(t*2|0)%2?'#ffd23f':'#7fe0ff';c.font='700 '+Math.max(5,W*.035)+'px Fredoka';c.textAlign='center';c.fillText('2 - 1',q[0],q[1])})}
 scr(c,()=>{for(const [a0,a1,am,bk,k] of segs)if(!bk){const col=Math.cos(am)>0?'#d9dde1':'#bcc2c9';poly(c,[pt(ro,a0,0),pt(ro,a1,0),pt(ro,a1,zT),pt(ro,a0,zT)],col);
   const ar=[ro[0]*1.001,ro[1]*1.001],m0=a0+(a1-a0)*.25,m1=a0+(a1-a0)*.75;poly(c,[pt(ar,m0,0),pt(ar,m1,0),pt(ar,m1,zT*.35),pt(ar,m0,zT*.35)],'#5a6068');
   poly(c,[pt(ar,a0,zT*.72),pt(ar,a1,zT*.72),pt(ar,a1,zT*.84),pt(ar,a0,zT*.84)],k%2?home:away);
   poly(c,[pt(ro,a0,zT),pt(ro,a1,zT),pt([ro[0]*.94,ro[1]*.94],a1,zT),pt([ro[0]*.94,ro[1]*.94],a0,zT)],'#eef1f4');
   if(k%6===0){const p=pt(ro,am,zT),q=pt(ro,am,zT+W*.09),w=Math.sin(t*3+k)*W*.01;c.strokeStyle='#ddd';c.lineWidth=1;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke();c.fillStyle=k%12?home:away;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0]+W*.05,q[1]+W*.01+w);c.lineTo(q[0],q[1]+W*.025);c.fill()}}});
 for(const [fx,fy] of corners)if(P(fx,fy,0)[1]>=cy0)flood(fx,fy);
 for(let k=0;k<6;k++){const u=(t*.04+k/6)%1;Ci(c,x+W*(.1+u*.8),y+W*.97,W*.008,CROWD[k%CROWD.length])}}
/* zoo: elephants by a pool, giraffes and zebras on the savanna, penguins on the ice, a big walk-through aviary, paths full of visitors and a gate */
function zoo3d(c,x,y,W,S,t){lot(c,x,y,W,'#5cc24a');const D=DS(),X=f=>x+W*f,Y=f=>y+W*f,lw=Math.max(.8,S*.015);
 Rc(c,X(.46),Y(.03),W*.08,W*.94,'#e3d3a8');Rc(c,X(.03),Y(.46),W*.94,W*.08,'#e3d3a8');
 const fence=(a,b,c2,d)=>{for(const [p0,p1] of [[[a,b],[c2,b]],[[a,d],[c2,d]],[[a,b],[a,d]],[[c2,b],[c2,d]]]){const mx=X((p0[0]+p1[0])/2),my=Y((p0[1]+p1[1])/2);D.add(mx,my,()=>{const n=8;for(let k=0;k<=n;k++){const fx=X(p0[0]+(p1[0]-p0[0])*k/n),fy=Y(p0[1]+(p1[1]-p0[1])*k/n);seg(c,P(fx,fy,0),P(fx,fy,W*.025),'#8a5a3c',lw)}seg(c,P(X(p0[0]),Y(p0[1]),W*.022),P(X(p1[0]),Y(p1[1]),W*.022),'#8a5a3c',lw)})}};
 /* elephants */
 Rc(c,X(.06),Y(.06),W*.36,W*.36,'#c9a06a');prim(c,X(.3),Y(.3),()=>{c.fillStyle='#5aa9de';c.beginPath();c.ellipse(X(.3),Y(.32),W*.08,W*.06,0,0,7);c.fill()});fence(.06,.06,.42,.42);
 D.add(X(.12),Y(.14),()=>{box3(c,X(.09),Y(.1),W*.08,W*.06,0,W*.05,'#9aa3ab','#7d868f',0);box3(c,X(.11),Y(.11),W*.05,W*.04,W*.05,W*.03,'#a8b0b8','#8a929a',0)});
 const ele=(ex,ey,sc,ph)=>D.add(ex,ey,()=>zAnimal(c,'ele',ex,ey,W*.1*sc,Math.cos(t*.25+ph*3)>0?1:-1,t,ph));
 ele(X(.14+Math.sin(t*.25)*.04),Y(.24),1,0);ele(X(.24+Math.sin(t*.2+2)*.03),Y(.16),.8,1);ele(X(.18),Y(.34),.5,2);
 /* savanna: giraffes, zebras and an acacia */
 Rc(c,X(.58),Y(.06),W*.36,W*.36,'#d9c26a');fence(.58,.06,.94,.42);
 D.add(X(.85),Y(.15),()=>{seg(c,P(X(.85),Y(.15),0),P(X(.85),Y(.15),W*.13),'#7a5a3a',Math.max(1.2,W*.012));cyl(c,X(.85),Y(.15),W*.07,W*.02,'#5f9a3a',0,W*.13)});
 const gir=(gx,gy,ph)=>D.add(gx,gy,()=>zAnimal(c,'gir',gx,gy,W*.08,Math.cos(t*.2+ph)>0?1:-1,t,ph));
 gir(X(.64+Math.sin(t*.2)*.04),Y(.22),0);gir(X(.74),Y(.32+Math.sin(t*.15)*.03),2);
 const zeb=(zx,zy)=>D.add(zx,zy,()=>zAnimal(c,'zeb',zx,zy,W*.065,Math.cos(t*.3)>0?1:-1,t,zx));
 zeb(X(.82+Math.sin(t*.3)*.03),Y(.32));zeb(X(.86),Y(.37));
 /* penguins */
 Rc(c,X(.06),Y(.58),W*.36,W*.36,'#5aa9de');fence(.06,.58,.42,.94);
 for(const [a,b,w2,h2] of [[.08,.6,.14,.1],[.24,.72,.15,.08],[.1,.8,.1,.12]])D.add(X(a+w2/2),Y(b+h2/2),()=>{box3(c,X(a),Y(b),W*w2,W*h2,0,W*.025,'#f2f8fb','#cfe3ee',0);box3(c,X(a+.02),Y(b+.02),W*w2*.5,W*h2*.5,W*.025,W*.02,'#ffffff','#dbeaf2',0)});
 for(let k=0;k<7;k++){const px=X(.1+(k%4)*.035+(k>3?.16:0)),py=Y(.63+(k>3?.12:0)+((k*7)%3)*.012);D.add(px,py,()=>zAnimal(c,'peng',px,py,W*.05,k%2?1:-1,t,k,W*.025))}
 {const a=t*.6;Ci(c,X(.3+Math.cos(a)*.06),Y(.88+Math.sin(a)*.03),W*.01,'#222')}
 /* walk-through aviary */
 Rc(c,X(.58),Y(.58),W*.36,W*.36,'#7fcf5f');for(const [a,b] of [[.65,.7],[.85,.66],[.72,.86]])D.add(X(a),Y(b),()=>treeAt(c,X(a),Y(b),W*.05));
 D.add(X(.76),Y(.76),()=>{const cx=X(.76),cy=Y(.76),R=W*.16,H=W*.24;for(let k=0;k<12;k++){const a=k/12*Math.PI*2;let p=P(cx+Math.cos(a)*R,cy+Math.sin(a)*R,0);for(let m=1;m<=6;m++){const ph=m/6*Math.PI/2,q=P(cx+Math.cos(a)*R*Math.cos(ph),cy+Math.sin(a)*R*Math.cos(ph),H*Math.sin(ph));scr(c,()=>{c.strokeStyle='rgba(90,100,110,.55)';c.lineWidth=1;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke()});p=q}}
  for(const z of [.35,.7]){const pts=[];for(let k=0;k<=24;k++){const a=k/24*Math.PI*2,rr=R*Math.cos(Math.asin(z));pts.push(P(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,H*z))}scr(c,()=>{c.strokeStyle='rgba(90,100,110,.45)';c.lineWidth=1;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()})}
  for(let k=0;k<6;k++){const a=t*(.8+k*.1)+k,q=P(cx+Math.cos(a)*R*.55,cy+Math.sin(a)*R*.5,H*(.4+.2*Math.sin(a*2)));scr(c,()=>{c.fillStyle=['#e5484d','#f5c518','#3d8bfd','#ff8fa3','#3fb85c','#fff'][k];c.beginPath();c.moveTo(q[0]-3,q[1]-1-Math.sin(t*12+k)*2);c.lineTo(q[0],q[1]+1);c.lineTo(q[0]+3,q[1]-1-Math.sin(t*12+k)*2);c.fill()})}});
 /* gate, kiosk, visitors and trees */
 D.add(X(.5),Y(.97),()=>{for(const a of [.43,.55])box3(c,X(a),Y(.95),W*.02,W*.03,0,W*.12,'#8a5a3c','#6b4a30',0);box3(c,X(.42),Y(.95),W*.16,W*.03,W*.12,W*.035,'#3fa860','#2f8a3f',0);const q=P(X(.5),Y(.98),W*.135);scr(c,()=>{c.fillStyle='#fff';c.font='700 '+Math.max(5,W*.03)+'px Fredoka';c.textAlign='center';c.fillText('ZOO',q[0],q[1])})});
 D.add(X(.58),Y(.52),()=>{box3(c,X(.56),Y(.5),W*.06,W*.04,0,W*.05,'#f2e8d5','#e5484d',0);box3(c,X(.555),Y(.495),W*.07,W*.05,W*.05,W*.01,'#e5484d','#c0392b',0)});
 for(let k=0;k<12;k++){const u=(t*.03+k/12)%1,on=k%2,px=on?X(.5)+(k%4<2?-1:1)*W*.015:X(.05+u*.9),py=on?Y(.05+u*.9):Y(.5)+(k%4<2?-1:1)*W*.015;Ci(c,px,py,W*.007,CROWD[k%CROWD.length])}
 for(const [a,b] of [[.03,.5],[.97,.5],[.5,.03],[.03,.97],[.97,.97],[.97,.03]])D.add(X(a),Y(b),()=>treeAt(c,X(a),Y(b),W*.035));
 D.run()}
/* theme park: a figure-eight roller coaster, a big wheel, a carousel, a drop tower, a fairy-tale castle, food stalls, balloons and crowds */
function theme3d(c,x,y,W,S,t){lot(c,x,y,W,'#6dd056');const D=DS(),X=f=>x+W*f,Y=f=>y+W*f,lw=Math.max(.8,S*.015);
 Rc(c,X(.05),Y(.47),W*.9,W*.06,'#e9d8b0');Rc(c,X(.47),Y(.05),W*.06,W*.9,'#e9d8b0');prim(c,X(.5),Y(.5),()=>{c.fillStyle='#e9d8b0';c.beginPath();c.ellipse(X(.5),Y(.5),W*.11,W*.11,0,0,7);c.fill()});
 /* roller coaster */
 D.add(X(.75),Y(.25),()=>{const n=72,cpt=u=>{const a=u*Math.PI*2;return [X(.75)+Math.sin(a)*W*.18,Y(.25)+Math.sin(2*a)*W*.13,W*(.08+.14*(.5+.5*Math.sin(3*a+1)))]};
  for(let k=0;k<n;k+=3){const [px,py,pz]=cpt(k/n);seg(c,P(px,py,0),P(px,py,pz),'#9aa3ab',Math.max(.8,S*.012))}
  const pts=[];for(let k=0;k<=n;k++){const [px,py,pz]=cpt(k/n);pts.push(P(px,py,pz))}scr(c,()=>{c.lineJoin='round';c.strokeStyle='#b8322a';c.lineWidth=Math.max(2,W*.012);c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();c.strokeStyle='#e5484d';c.lineWidth=Math.max(1,W*.005);c.stroke()});
  const u0=(t*.09)%1;for(let k=0;k<4;k++){const [px,py,pz]=cpt((u0+k*.012)%1);box3(c,px-W*.012,py-W*.01,W*.024,W*.02,pz,W*.014,['#f5c518','#3d8bfd','#3fb85c','#7a5cd6'][k],'#333',0)}});
 /* big wheel */
 D.add(X(.25),Y(.25),()=>{const cx=X(.25),cy=Y(.25),R=W*.17,zc=W*.22;for(const e of [-1,1])for(const a of [-1,1])seg(c,P(cx+a*W*.09,cy+e*W*.04,0),P(cx,cy+e*W*.015,zc),'#7d868f',Math.max(1.2,S*.025));
  const rim=[];for(let k=0;k<=36;k++){const a=k/36*Math.PI*2;rim.push(P(cx+Math.cos(a)*R,cy,zc+Math.sin(a)*R))}const hub=P(cx,cy,zc);
  scr(c,()=>{c.strokeStyle='#7a5cd6';c.lineWidth=Math.max(1.5,W*.008);c.beginPath();rim.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();c.lineWidth=.8;c.strokeStyle='#b8a6f0';for(let k=0;k<12;k++){const a=t*.25+k/12*Math.PI*2,q=P(cx+Math.cos(a)*R,cy,zc+Math.sin(a)*R);c.beginPath();c.moveTo(hub[0],hub[1]);c.lineTo(q[0],q[1]);c.stroke()}});
  for(let k=0;k<12;k++){const a=t*.25+k/12*Math.PI*2;box3(c,cx+Math.cos(a)*R-W*.012,cy-W*.012,W*.024,W*.024,zc+Math.sin(a)*R-W*.03,W*.025,['#e5484d','#f5c518','#3d8bfd','#3fb85c'][k%4],'#555',0)}
  cyl(c,cx,cy,W*.015,W*.01,'#555',0,zc-W*.005)});
 /* carousel */
 D.add(X(.25),Y(.75),()=>{const cx=X(.25),cy=Y(.75),R=W*.12;cyl(c,cx,cy,R,W*.02,'#f2e8d5');const hs=[];for(let k=0;k<10;k++){const a=t*.6+k/10*Math.PI*2;hs.push([P(cx+Math.cos(a)*R*.8,cy+Math.sin(a)*R*.8,0)[1],a,k])}hs.sort((p,q)=>p[0]-q[0]);
  for(const [,a,k] of hs){const hx=cx+Math.cos(a)*R*.8,hy=cy+Math.sin(a)*R*.8,b=Math.sin(t*3+k)*W*.01;seg(c,P(hx,hy,W*.02),P(hx,hy,W*.12),'#e8c35a',Math.max(.8,S*.012));box3(c,hx-W*.012,hy-W*.006,W*.024,W*.012,W*.05+b,W*.018,['#fff','#ff8fa3','#7fd3ff','#f5c518'][k%4],'#ccc',0)}
  cyl(c,cx,cy,W*.02,W*.1,'#e5484d',0,W*.02);coneAt(c,cx,cy,R*1.05,W*.12,W*.08,['#e5484d','#fff']);seg(c,P(cx,cy,W*.2),P(cx,cy,W*.25),'#ccc',1);zDot(c,cx+W*.01,cy,W*.245,W*.008,'#f5c518')});
 /* drop tower */
 D.add(X(.75),Y(.75),()=>{const cx=X(.75),cy=Y(.75),H=W*.6;box3(c,cx-W*.06,cy-W*.06,W*.12,W*.12,0,W*.02,'#c9ccd1','#9aa3ab',0);box3(c,cx-W*.018,cy-W*.018,W*.036,W*.036,W*.02,H,'#c9ccd1','#9aa3ab',0);
  const f=(t*.35)%1,zc=W*.03+(f<.6?f/.6:1-(f-.6)/.4*((f-.6)/.4))*(H-W*.08);cyl(c,cx,cy,W*.05,W*.03,'#f5c518',0,zc);for(let k=0;k<8;k++){const a=k/8*Math.PI*2;zDot(c,cx+Math.cos(a)*W*.05,cy+Math.sin(a)*W*.05,zc+W*.03,W*.006,CROWD[k%CROWD.length])}
  box3(c,cx-W*.03,cy-W*.03,W*.06,W*.06,H+W*.02,W*.03,'#e5484d','#c0392b',0);cbLamp(c,cx,cy,H+W*.06,(t*2|0)%2?'#ff3b30':'#ffd23f',1,S)});
 /* castle in the middle */
 D.add(X(.5),Y(.5),()=>{const cx=X(.5),cy=Y(.5);box3(c,cx-W*.06,cy-W*.05,W*.12,W*.1,0,W*.1,'#f6e6f0','#e3c6d9',1);box3(c,cx-W*.02,cy+W*.05-W*.001,W*.04,W*.002,0,W*.05,'#7a4f3a','#7a4f3a',0);
  for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const tx=cx+a*W*.06,ty=cy+b*W*.05;cyl(c,tx,ty,W*.022,W*.15,'#f6e6f0');coneAt(c,tx,ty,W*.028,W*.15,W*.07,['#ff8fa3','#e86f9a'])}
  cyl(c,cx,cy,W*.03,W*.18,'#f6e6f0',0,W*.02);coneAt(c,cx,cy,W*.038,W*.2,W*.09,['#7fa7ff','#5a86e6']);cbFlag(c,cx,cy,W*.33,'#f5c518',t,S)});
 /* stalls, balloons, people */
 for(const [a,b,k] of [[.42,.4,0],[.58,.62,1],[.4,.6,2],[.62,.38,3],[.12,.52,4],[.88,.46,5]])D.add(X(a),Y(b),()=>zUmb(c,X(a),Y(b),W*.3,['#e5484d','#f5c518','#3d8bfd','#3fb85c','#ff8fa3','#7a5cd6'][k],t));
 for(let k=0;k<3;k++){const bx=X(.56+k*.02),by=Y(.45);D.add(bx,by,()=>{const z=W*(.08+Math.sin(t*2+k)*.005);seg(c,P(bx,by,W*.02),P(bx,by,z),'#888',.6);zDot(c,bx,by,z+W*.01,W*.012,['#e5484d','#3d8bfd','#f5c518'][k])})}
 for(let k=0;k<16;k++){const u=(t*.025+k/16)%1,on=k%2,px=on?X(.5)+(k%4<2?-1:1)*W*.012:X(.06+u*.88),py=on?Y(.06+u*.88):Y(.5)+(k%4<2?-1:1)*W*.012;Ci(c,px,py,W*.007,CROWD[k%CROWD.length])}
 for(const [a,b] of [[.04,.04],[.96,.96],[.04,.96],[.5,.04],[.96,.6]])D.add(X(a),Y(b),()=>treeAt(c,X(a),Y(b),W*.035));
 D.run()}
function lot(c,x,y,w,col){lotSurface(c,x,y,w,w,col)}
const PARKG='#62b956';
/* park boundary: one wall round the whole park area (no walls between neighbouring park squares). Each park area is either a stone wall
   with coping and piers, or wrought-iron railings with spear tips on a stone plinth. Gates with grand piers sit where the wall meets a road. */
const PKS=new Set(PKOPT.map(o=>o[0])),isPark=j=>j>=0&&(kind[j]===6||kind[j]===4&&PKS.has(blds[bid[j]]?.t)),isRoad=j=>j>=0&&kind[j]===1;
const PSC=new Map();function parkStyle(tx,ty){const j0=T(tx,ty);let root=PSC.get(j0);if(root==null){const q=[j0],seen=new Set([j0]);root=j0; /* the whole connected park shares one style, keyed on its lowest square */
 for(let h=0;h<q.length;h++){const j=q[h];if(j<root)root=j;const x=j%COLS,y=(j/COLS)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){if(x+dx<0||x+dx>=COLS||y+dy<0||y+dy>=ROWS)continue;const k=T(x+dx,y+dy);if(!seen.has(k)&&isPark(k)){seen.add(k);q.push(k)}}}
 for(const j of seen)PSC.set(j,root)}const mx=root%COLS,my=(root/COLS)|0;return [hh(mx*31+my*17,88)<.45,mx*31+my*17]}
function parkGate(tx,ty,dx,dy){const ex=dy?1:0,ey=dx?1:0,ok=(px,py)=>isPark(T(px,py))&&isRoad(T(px+dx,py+dy));let s0=0,s1=0;
 while(s0<12&&ok(tx-ex*(s0+1),ty-ey*(s0+1)))s0++;while(s1<12&&ok(tx+ex*(s1+1),ty+ey*(s1+1)))s1++;const n=s0+s1+1,mid=(n-1)>>1;return ((s0-mid)%4+4)%4===0}
function parkFence(c,b,front,W){const [stone,sd]=parkStyle(b.x,b.y),bs=b.s||B[b.t].s,iron='#1f2a26',gold='#c9a227',lw=Math.max(1,W*.02),
 ST=['#d8cfbd','#c9bfa8','#bdb6a6','#cbb89a'][(hh(sd,89)*4)|0],STs=shade(ST,-.14),wallH=W*.12,plH=W*.04,fh=W*.18,th=W*.06,gw=W*.14;
 const pier=(px,py,pw,ph,fin)=>{box3(c,px-pw/2,py-pw/2,pw,pw,0,ph,ST,STs,0);box3(c,px-pw*.62,py-pw*.62,pw*1.24,pw*1.24,ph,W*.014,shade(ST,.08),STs,0);
  if(fin==='urn')cyl(c,px,py,pw*.32,W*.03,gold,1,ph+W*.014);else if(fin==='lamp'){const q=P(px,py,ph+W*.014),q2=P(px,py,ph+W*.07);scr(c,()=>{c.strokeStyle=iron;c.lineWidth=lw;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q2[0],q2[1]);c.stroke();c.fillStyle=NIGHT?'#ffe9a8':'#f4efe0';c.fillRect(q2[0]-W*.018,q2[1]-W*.04,W*.036,W*.04)})}
  else cyl(c,px,py,pw*.28,W*.01,shade(ST,.05),1,ph+W*.014)};
 for(let ty=b.y;ty<b.y+bs;ty++)for(let tx=b.x;tx<b.x+bs;tx++){const x=tx*W,y=ty*W,edges=front?[[x,y+W,x+W,y+W,0,1],[x+W,y,x+W,y+W,1,0]]:[[x,y,x+W,y,0,-1],[x,y,x,y+W,-1,0]];
 for(const [x0,y0,x1,y1,dx,dy] of edges){if(isPark(T(tx+dx,ty+dy)))continue;const vert=x0===x1,ex=(x1-x0)/W,ey=(y1-y0)/W,gate=isRoad(T(tx+dx,ty+dy))&&parkGate(tx,ty,dx,dy),gu=gw/W;
  const spans=gate?[[0,.5-gu],[.5+gu,1]]:[[0,1]];
  for(const [u0,u1] of spans){const ax=x0+(x1-x0)*u0,ay=y0+(y1-y0)*u0,bx=x0+(x1-x0)*u1,by=y0+(y1-y0)*u1;
   const rx=Math.min(ax,bx)-(vert?th/2:0),ry=Math.min(ay,by)-(vert?0:th/2),rw=vert?th:Math.abs(bx-ax),rd=vert?Math.abs(by-ay):th;
   if(stone){box3(c,rx,ry,rw,rd,0,wallH,ST,STs,0);box3(c,rx-(vert?th*.2:0),ry-(vert?0:th*.2),rw+(vert?th*.4:0),rd+(vert?0:th*.4),wallH,W*.014,shade(ST,.1),STs,0);
    scr(c,()=>{c.strokeStyle='rgba(90,75,55,.25)';c.lineWidth=Math.max(.5,W*.006);for(const hz of [wallH*.35,wallH*.7]){const p=P(ax,ay,hz),q=P(bx,by,hz);c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke()}})}
   else{box3(c,rx,ry,rw,rd,0,plH,ST,STs,0);
    scr(c,()=>{c.strokeStyle=iron;c.fillStyle=iron;c.lineWidth=lw;const n=Math.max(3,Math.round((u1-u0)*14));
     for(let k=0;k<=n;k++){const u=u0+(u1-u0)*k/n,px=x0+(x1-x0)*u,py=y0+(y1-y0)*u,p=P(px,py,plH),q=P(px,py,fh);c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke();c.beginPath();c.moveTo(q[0]-lw*1.3,q[1]);c.lineTo(q[0],q[1]-lw*3);c.lineTo(q[0]+lw*1.3,q[1]);c.fill()}
     for(const hz of [plH+W*.018,fh*.82]){const p=P(ax,ay,hz),q=P(bx,by,hz);c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke()}})}}
  for(const u of [0,1])pier(x0+(x1-x0)*u,y0+(y1-y0)*u,W*.06,stone?wallH*1.3:fh*1.05,'ball');
  if(gate){const gx=(x0+x1)/2,gy=(y0+y1)/2,ph=W*.26,fin=hh(sd,90)<.5?'urn':'lamp',G=(s2,z)=>P(gx+ex*s2,gy+ey*s2,z);for(const d of [-1,1])pier(gx+ex*d*gw,gy+ey*d*gw,W*.085,ph,fin);
   scr(c,()=>{c.strokeStyle=iron;c.lineWidth=lw;const top=u=>fh*1.1+Math.sin(Math.PI*u)*W*.06;
    for(let k=0;k<=10;k++){const u=k/10,sv=-gw*.85+gw*1.7*u,p=G(sv,0),q=G(sv,top(u));c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke()}
    c.beginPath();for(let k=0;k<=12;k++){const u=k/12,p=G(-gw*.85+gw*1.7*u,top(u));k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke();
    for(const hz of [W*.03,fh*.55]){const p=G(-gw*.85,hz),q=G(gw*.85,hz);c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke()}
    c.strokeStyle=gold;c.lineWidth=Math.max(.8,W*.012);for(const d of [-1,1]){const m=G(d*gw*.45,fh*.75);c.beginPath();c.arc(m[0],m[1],W*.025,0,7);c.stroke()}
    c.strokeStyle=iron;c.lineWidth=Math.max(1,W*.02);const a2=G(-gw,ph*1.02),b2=G(gw,ph*1.02),m2=G(0,ph*1.4);c.beginPath();c.moveTo(a2[0],a2[1]);c.quadraticCurveTo(m2[0]*2-(a2[0]+b2[0])/2,m2[1]*2-(a2[1]+b2[1])/2,b2[0],b2[1]);c.stroke();
    c.fillStyle=gold;c.beginPath();c.arc(m2[0],m2[1]-W*.005,Math.max(1.2,W*.022),0,7);c.fill()})}}}}
function cross(c,x,y,r,col){A(c,x,y);Rc(c,x-r*.3,y-r,r*.6,r*2,col);Rc(c,x-r,y-r*.3,r*2,r*.6,col)}
function star(c,x,y,r,col){A(c,x,y);c.fillStyle=col;c.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,rr=k%2?r*.45:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.fill()}
function flame(c,x,y,r,t){A(c,x,y);const f=1+Math.sin(t*20+x)*.12;c.fillStyle='#ff7a1a';c.beginPath();c.moveTo(x,y-r*1.4*f);c.quadraticCurveTo(x+r,y,x,y+r*.6);c.quadraticCurveTo(x-r,y,x,y-r*1.4*f);c.fill();
 c.fillStyle='#ffd23f';c.beginPath();c.moveTo(x,y-r*.6*f);c.quadraticCurveTo(x+r*.5,y+r*.2,x,y+r*.5);c.quadraticCurveTo(x-r*.5,y+r*.2,x,y-r*.6*f);c.fill()}

/* ---------- sprites ---------- */
const ROOF=[['#d9a441','#b5852a'],['#9b5de5','#7a3fc4'],['#2a9d8f','#1f7a6f'],['#e76f51','#c0533a'],['#6d597a','#52425c'],['#b56576','#8f4d5c'],['#7f8c3a','#626d2b'],['#355070','#263a52'],['#a3423c','#7d302b'],['#d4a373','#b0845a'],['#e0603f','#b9472c'],['#e58a3c','#bf6a26'],['#8d7bc4','#6d5ca3'],['#5e8fc9','#4571a8'],['#c75a5a','#a04343'],['#4f8a5b','#3b6b45'],['#5b5f66','#43474d'],['#7a5638','#5e4029'],['#3c8c8c','#2c6b6b'],['#3a3a3a','#262626'],['#c4622d','#9c4a1f'],['#56708f','#415670'],['#b58d3a','#8f6d25'],['#9b4f7a','#7a3b5f']];
const HWALL=['#ffb4a2','#cdb4db','#bde0fe','#a2d2ff','#ffc8dd','#caffbf','#fdffb6','#9bf6ff','#ffadad','#ffd6a5','#e9c46a','#f4a261','#84a59d','#f28482','#b5838d','#6d9dc5','#c9ada7','#a5a58d','#ddbea9','#ffe8d6','#b7e4c7','#ffcad4','#d0f4de','#fcf6bd','#6fa8dc','#e06666','#f6b26b','#93c47d','#8e7cc3','#c27ba0','#ffd966','#76a5af','#ea9999','#b4a7d6','#f6eedd','#f0dcc8','#eef3f7','#fbf3e4','#ffffff','#ffe0e6','#e0f0ff','#e6f5d9','#fff1c1','#e8def8','#ffd9c2','#d7efe9','#c9d8e8','#f4cccc','#fde9b8','#b6d7a8','#a4c2f4','#e6b8af','#7d9bb5','#c9a27e','#9fc5a8','#f9cb9c'];
// The game picks a random look for every building, and a new one each time it grows a level.
/* neighbour-aware variety: each square takes its random pick unless a neighbour already has it, then moves on to the next unused one */
const NVAR=new Map();function nVar(i,k,n){const key=k*1000+n;let A=NVAR.get(key);if(!A||A.length!==N){A=new Int16Array(N);const raw=j=>(hh(j,k)*n)|0;
  for(let j=0;j<N;j++){const x=j%COLS,y=(j/COLS)|0,used=new Set();for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=COLS||yy>=ROWS)continue;const m=yy*COLS+xx;used.add(m<j?A[m]:raw(m))}
   let v=raw(j);for(let q=0;q<n&&used.has(v);q++)v=(v+1+((hh(j,k+7)*3)|0))%n;A[j]=v}NVAR.set(key,A)}return A[i]}
function zoneB(c,z,l,dn,tc,fm,x,y,S,i,t){const h0=HSALT;HSALT=(rbn[i]||0)*1013.7;try{zoneB0(c,z,l,dn,tc,fm,x,y,S,i,t);if((z===2||z===3)&&l&&t&&i>=0&&i<N&&kind[i]===3){const m0=CURM;try{(z===2?bizLife:indLife)(c,x,y,S,S,i,l,dn,t)}finally{if(m0)setM(c,m0)}}}finally{HSALT=h0}}
function zoneB0(c,z,l,dn,tc,fm,x,y,S,i,t){TINT=ZTN[z];capLot(1,S);const v=hh(i,1),q=(hh(i*3+l,2)*3)|0,ri=z===1&&!dn?nVar(i,1,ROOF.length):(v*ROOF.length)|0;
 const r=ROOF[ri],r2=ROOF[(ri+5)%ROOF.length],r3=ROOF[(ri+9)%ROOF.length];
 const sideWins=(bx,by,w,d,h,cols,rows)=>wins(c,bx+w*.06,by+d-h+h*.08,w*.88,h*.84,cols,rows);
 if(l===4&&z===1&&!dn){ // landmark mansion; other landmarks use the normal tower designs at full height so a valuable district is not all one building
  {Rc(c,x,y,S,S,'#6fcf55');c.strokeStyle='#2f8a3f';c.lineWidth=Math.max(1,S*.06);c.strokeRect(x+S*.04,y+S*.04,S*.92,S*.92);
   {const my=(hh(i,605)*3)|0;if(my===0)RR(c,x+S*.1,y+S*.08,S*.36,S*.18,S*.05,'#47b3ea');else if(my===1){Rc(c,x+S*.08,y+S*.07,S*.4,S*.2,'#4f9a3f');Rc(c,x+S*.1,y+S*.09,S*.36,S*.16,'#e8dcc0');for(let k=0;k<4;k++)shrub(c,x+S*(.13+k*.1),y+S*.17,S*.03,['#ff8fa3','#c38bff','#f5c518','#ffffff'][k])}else for(const [fx,fy] of [[.12,.12],[.26,.1],[.4,.14]])treeAt(c,x+S*fx,y+S*fy,S*.08,2)}Ci(c,x+S*.78,y+S*.18,S*.08,'#bfb6a5');Ci(c,x+S*.78,y+S*.18,S*.05,'#64b8ec');
   yardFence(c,x,y,S,S,S,1,x+S*.42,x+S*.58);{const tx=i%COLS,ty=(i/COLS)|0;for(const [dx,dy] of [[0,1],[1,0],[0,-1],[-1,0]]){const j=T(tx+dx,ty+dy);if(j<0||ter[j]!==1)continue;houseDock(c,x,y,S,dx,dy,i,t);break}}{const MW=['#fffaf0','#f3ead8','#e8dcc8','#dfe7ef','#f2e2e2','#e6eee0','#d9c3a5','#c9b8a8'];lhouse(c,x+S*.28,y+S*.52,S*.42,S*.24,S*.2,MW[nVar(i,23,MW.length)],r[0],r[1],i,3,t)}treeAt(c,x+S*.15,y+S*.9,S*.1);treeAt(c,x+S*.85,y+S*.85,S*.1)}
  return}
 if(z===1&&dn){ // high density: apartment buildings in many styles
  lotSurface(c,x+S*.04,y+S*.04,S*.92,S*.92,'#cfe3b8');zprops(c,'apt',x,y,S,i,t);zmore(c,'apt',x,y,S,i,t,l);treeAt(c,x+S*.86,y+S*.88,S*.09);apt(c,x+S*.14,y+S*.24,S*.72,S*.56,S*(l===1?.45:l===2?.72:1.1)*(.9+hh(i,81)*.3)*LVH(i)*(1+tech[i]*.22)*(tech[i]>=4?1.5:1),i*11+5,l,t)}
 else if(z===1){ // low density: a house with a yard, a driveway and maybe a pool, playground or dog
  const wall=HWALL[nVar(i,23,HWALL.length)],k2=hh(i,21);
  const k3=hh(i,604),yard=l>=2&&k3<(M.lval[i]>70?.3:.12)?'pool':fm&&k2>.5?'play':['veg','flowers','trees','garden','play','tramp','veg','flowers','trees'][(k2*9)|0]; /* not everyone wants a pool: vegetable plots, flower beds or just trees */
  lotSurface(c,x+S*.02,y+S*.02,S*.96,S*.96,LAWNC[(hh(i,600)*LAWNC.length)|0]);if(hh(i,603)<.35)for(let k=1;k<4;k+=2)Rc(c,x+S*.03,y+S*k*.24,S*.94,S*.24,'rgba(255,255,255,.07)');
  Rc(c,x+S*.74,y+S*.6,S*.12,S*.4,'#c4c6c9'); // driveway
  yardFence(c,x,y,S,S,S,fenceType(i,M.lval[i]>65||l>=3),x+S*.72,x+S*.88);
  if(M.lval[i]>65||l>=3){const tx=i%COLS,ty=(i/COLS)|0;for(const [dx,dy] of [[0,1],[1,0],[0,-1],[-1,0]]){const j=T(tx+dx,ty+dy);if(j<0||ter[j]!==1)continue;houseDock(c,x,y,S,dx,dy,i,t);break}} // waterfront homes in rich areas get a little dock and a boat
  if(Math.sin(t*.12+i*1.7)<.75)miniCar(c,x+S*.755,y+S*.68,S*.09,S*.15,['#e5484d','#3d8bfd','#f5c518','#fff','#3fb85c'][(i+l)%5],1); // the car comes and goes
  if(yard==='pool')yardPool(c,x,y,S,t,i);
  else if(yard==='play'){Rc(c,x+S*.08,y+S*.06,S*.48,S*.22,'#ecd9a4');c.strokeStyle='#3d8bfd';c.lineWidth=Math.max(1,S*.025);c.beginPath();
   c.moveTo(x+S*.1,y+S*.26);c.lineTo(x+S*.16,y+S*.08);c.lineTo(x+S*.22,y+S*.26);c.moveTo(x+S*.16,y+S*.08);c.lineTo(x+S*.36,y+S*.08);c.moveTo(x+S*.3,y+S*.26);c.lineTo(x+S*.36,y+S*.08);c.lineTo(x+S*.42,y+S*.26);c.stroke();
   const sw=Math.sin(t*3+i)*.5;c.strokeStyle='#555';c.lineWidth=1;c.beginPath();c.moveTo(x+S*.26,y+S*.08);c.lineTo(x+S*(.26+sw*.08),y+S*.2);c.stroke();Ci(c,x+S*(.26+sw*.08),y+S*.19,S*.03,'#e5484d');
   Rc(c,x+S*.46,y+S*.08,S*.06,S*.18,'#f5c518');Rc(c,x+S*.45,y+S*.08,S*.02,S*.18,'#999')}
  else if(yard==='veg'){Rc(c,x+S*.07,y+S*.06,S*.5,S*.24,'#8a6440');for(let r=0;r<4;r++){Rc(c,x+S*.09,y+S*(.08+r*.055),S*.46,S*.035,'#6b4a2e');const cr=['#3fa860','#7fcf5f','#e5484d','#f59a3c'][(hh(i,620+r)*4)|0];for(let m=0;m<7;m++)Ci(c,x+S*(.11+m*.065),y+S*(.095+r*.055),S*.018,m%2&&cr!=='#3fa860'?cr:'#3fa860')}
   box3(c,x+S*.5,y+S*.08,S*.06,S*.08,0,S*.07,'#7d5530','#5d3f24',0);if(hh(i,625)<.5)box3(c,x+S*.08,y+S*.32,S*.16,S*.1,0,S*.08,'rgba(220,240,245,.7)','rgba(180,215,225,.7)',0)} // raised beds, a water butt and sometimes a little greenhouse
  else if(yard==='flowers'){const F=['#ff8fa3','#f5c518','#c38bff','#e5484d','#ffffff','#ff9a3c'];Rc(c,x+S*.07,y+S*.06,S*.5,S*.22,'#6ccd52');Ci(c,x+S*.32,y+S*.17,S*.04,'#cfc8ba');
   for(let k=0;k<16;k++){const an=k/16*6.283,rr=S*(.08+(k%2)*.04);shrub(c,x+S*.32+Math.cos(an)*rr*1.8,y+S*.17+Math.sin(an)*rr*.9,S*.022,F[(k+((hh(i,630)*6)|0))%6])}
   Rc(c,x+S*.07,y+S*.3,S*.3,S*.03,'#d8cfb8')} // round flower beds with a birdbath in the middle
  else if(yard==='trees'){for(const [fx,fy,r] of [[.14,.12,.1],[.3,.2,.12],[.48,.1,.09],[.2,.32,.08]])treeAt(c,x+S*fx,y+S*fy,S*r);shrub(c,x+S*.55,y+S*.24,S*.04)} // just a little orchard of trees
  else if(yard==='garden'){Rc(c,x+S*.08,y+S*.07,S*.46,S*.2,'#9b7653');for(let k=0;k<3;k++)for(let m=0;m<5;m++)Ci(c,x+S*(.12+m*.09),y+S*(.11+k*.06),S*.025,['#3fa860','#e5484d','#f5c518'][k])}
  else{const bo=Math.abs(Math.sin(t*4+i))*S*.08;Ci(c,x+S*.3,y+S*.17,S*.11,'#333');Ci(c,x+S*.3,y+S*.17,S*.09,'#3d8bfd');Ci(c,x+S*.3,y+S*.15-bo,S*.03,'#f0c8a0')}
  for(let k=0;k<4;k++)if(k%2)Rc(c,x+S*.05,y+S*(.05+k*.225),S*.62,S*.225,'#6ccd52'); // big mowed lawn
  const lvk=M.lval[i]>75?1.25:M.lval[i]>60?1.12:1,hw=S*(l===1?.17:l===2?.2:.23)*lvk,hd=S*(l===1?.12:l===2?.13:.14)*lvk,hh2=S*(l===1?.1:l===2?.13:.15)*(lvk>1?lvk+.15:1);
  for(const [tx,ty] of [[.1,.42],[.58,.36],[.12,.9]])if(hh(i*5+tx*9,24)>.35)treeAt(c,x+S*tx,y+S*ty,S*.09);
  zprops(c,'house',x,y,S,i,t);yardExtra(c,x+S*.06,y+S*.5,S,i,t,l);lhouse(c,x+S*.3,y+S*.56,hw,hd,hh2,wall,(l===3?r2:r)[0],(l===3?r2:r)[1],i,l,t);
  if(l===3)Rc(c,x+S*.3,y+S*.72,hw,S*.02,'#ff8fa3'); // flower bed
  treeAt(c,x+S*.84,y+S*.2,S*.11);
  if(hh(i,22)>.45){const p=Math.sin(t*.9+i),dir=Math.cos(t*.9+i)>0?1:-1;dog(c,x+S*(.34+p*.26),y+S*.93,S*.06,t,dir)}
  if(fm){Ci(c,x+S*.62,y+S*.94,S*.04,'#ff6b4a');Ci(c,x+S*.56,y+S*.95,S*.035,'#7a5cd6')}}
 else if(z===2&&dn){const h=S*(.5+l*.3),gl=['#5aa2e6','#2bb3a3','#7f98b3','#3f78b8'][(v*4)|0],rw=m=>Math.max(1,Math.round(h*m/S*5)); // office towers
  lotSurface(c,x+S*.04,y+S*.04,S*.92,S*.92,'#d6dbe1');zprops(c,'office',x,y,S,i,t);zmore(c,'office',x,y,S,i,t,l);otower(c,x+S*.18,y+S*.22,S*.64,S*.6,h*(.85+hh(i,59)*.35)*LVH(i)*(1+tech[i]*.22)*(tech[i]>=4?1.5:1),i*7+3,l,t)}
 else if(z===2){const sw=SHOPW[(hh(i,61)*SHOPW.length)|0],sw2=SHOPW[(hh(i,63)*SHOPW.length)|0],aw=SHOPA[(hh(i,62)*SHOPA.length)|0],aw2=SHOPA[(hh(i,64)*SHOPA.length)|0],rf=SHOPR[(hh(i,65)*SHOPR.length)|0],gA=OGL[(hh(i,66)*OGL.length)|0],gB=OFR[(hh(i,67)*OFR.length)|0];
  if(l<=2&&hh(i,91)<.85){shop(c,x,y,S,i,l,t);zmore(c,'shop',x,y,S,i,t,l)}
  else if(l===1){
   if(q===0){block(c,x+S*.14,y+S*.52,S*.72,S*.38,S*.26,rf,sw);awn(c,x+S*.14,y+S*.9-S*.26,S*.72,S*.08,aw);wins(c,x+S*.2,y+S*.9-S*.16,S*.6,S*.12,2,1)}
   else if(q===1){block(c,x+S*.1,y+S*.45,S*.55,S*.3,S*.24,rf,sw);awn(c,x+S*.1,y+S*.75-S*.24,S*.55,S*.07,aw);
    for(const [a,b] of [[.25,.86],[.55,.86],[.82,.6]]){Ci(c,x+S*a,y+S*b,S*.09,'#e5484d');Ci(c,x+S*a,y+S*b,S*.03,'#fff')}}
   else{block(c,x+S*.12,y+S*.5,S*.76,S*.4,S*.28,rf,sw);awn(c,x+S*.12,y+S*.9-S*.28,S*.76,S*.08,aw);wins(c,x+S*.18,y+S*.9-S*.18,S*.64,S*.14,3,1)}}
  else if(l===2){
   if(q===0){block(c,x+S*.08,y+S*.5,S*.84,S*.42,S*.42,rf,sw);wins(c,x+S*.12,y+S*.92-S*.38,S*.76,S*.22,4,2);awn(c,x+S*.08,y+S*.92-S*.14,S*.84,S*.08,aw)}
   else if(q===1){Rc(c,x,y+S*.66,S,S*.34,'#a9afb6');for(let k=0;k<3;k++)RR(c,x+S*(.1+k*.3),y+S*.8,S*.16,S*.1,2,['#e5484d','#3d8bfd','#f5c518'][k]);
    block(c,x+S*.04,y+S*.4,S*.92,S*.24,S*.26,rf,sw);wins(c,x+S*.08,y+S*.64-S*.22,S*.84,S*.14,5,1)}
   else{for(const [a,col,ac] of [[.05,sw,aw],[.52,sw2,aw2]]){block(c,x+S*a,y+S*.52,S*.43,S*.38,S*.38,rf,col);wins(c,x+S*a+S*.04,y+S*.9-S*.32,S*.35,S*.2,2,2);awn(c,x+S*a,y+S*.9-S*.1,S*.43,S*.06,ac)}}}
  else{
   if(q===0){block(c,x+S*.2,y+S*.62,S*.6,S*.3,S*.95,gB,gA);wins(c,x+S*.24,y+S*.92-S*.9,S*.52,S*.84,3,6)}
   else if(q===1){for(const [a,h] of [[.08,.85],[.54,1.05]]){block(c,x+S*a,y+S*.66,S*.38,S*.26,S*h,gB,gA);wins(c,x+S*a+S*.03,y+S*.92-S*h+S*.05,S*.32,S*h*.88,2,6)}}
   else{block(c,x+S*.18,y+S*.62,S*.64,S*.3,S*.9,gB,gA);wins(c,x+S*.22,y+S*.92-S*.85,S*.56,S*.8,3,6);Rc(c,x+S*.48,y+S*.62-S*.9-S*.25,S*.04,S*.25,'#bbb')}}}
 else{
  if(!tc&&hh(i,98)<.8){indOne(c,x,y,S,i,l,dn,t);return}
  if(dn&&!tc){l=Math.min(3,l+1);for(const [a,b] of [[.84,.18],[.64,.12]]){Ci(c,x+S*a,y+S*b,S*.13,'#7d868f');Ci(c,x+S*a,y+S*b,S*.1,'#c4ccd3')}} // heavy: bigger works and tanks
  if(tc){lotSurface(c,x+S*.03,y+S*.03,S*.94,S*.94,'#cfd8cc');techCell(c,x+S*.04,y+S*.04,S*.92,S*.92,S,t,i*7+3,l,0,techV(i));return}
  if(false){Ci(c,x+S*.7,y+S*.52-S*(.16+l*.07)+S*.14,S*.1,'#3d8bfd');wins(c,x+S*.14,y+S*.92-S*.14,S*.72,S*.1,4,1);return}
  if(l===1){
   if(q===0)block(c,x+S*.15,y+S*.52,S*.7,S*.38,S*.22,'#b7a58b','#ddd2bc');
   else if(q===1){block(c,x+S*.08,y+S*.5,S*.6,S*.38,S*.26,'#8c9aa6','#c9d1d8');for(let k=0;k<3;k++)Rc(c,x+S*(.72+(k%2)*.1),y+S*(.6+k*.1),S*.12,S*.1,'#b8864f')}
   else{for(const a of [.3,.68]){Rc(c,x+S*(a-.14),y+S*.3,S*.28,S*.55,'#c9c2b0');Ci(c,x+S*a,y+S*.3,S*.14,'#e3dccb');Ci(c,x+S*a,y+S*.85,S*.14,'#b9b2a0')}}}
  else{const h=S*(l===2?.3:.38);
   if(q===1){block(c,x+S*.06,y+S*.6,S*.5,S*.32,h,'#9aa3ab','#d5dade');for(const [a,b] of [[.74,.3],[.74,.7]]){Ci(c,x+S*a,y+S*b,S*.16,'#7d868f');Ci(c,x+S*a,y+S*b,S*.12,'#c4ccd3')}chim(c,x+S*.3,y+S*.12,S,t)}
   else{const col=q===2?'#b85a46':'#c9a64a',dk=q===2?'#8f4535':'#a7862f';block(c,x+S*.06,y+S*.55,S*.7,S*.38,h,col,'#e3d7bf');
    A(c,x+S*.4,y+S*.55-h+S*.2);for(let k=0;k<3;k++){c.fillStyle=dk;c.beginPath();const bx=x+S*.06+k*S*.233;c.moveTo(bx,y+S*.55-h+S*.3);c.lineTo(bx+S*.233,y+S*.55-h+S*.3);c.lineTo(bx+S*.233,y+S*.55-h+S*.08);c.fill()}
    chim(c,x+S*.8,y+S*.2,S,t);if(l===3)chim(c,x+S*.64,y+S*.12,S,t+.4)}}}}