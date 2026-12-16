/* planned communities for big light-residential lots: 1 lakeside cottages, 2 village green with terraced houses, 3 golf community with bungalows (0 is the cul-de-sac village) */
function pcHouse(c,px,py,hs,hd,hh2,col,rf,S,rh,chim){box3(c,px,py,hs,hd,0,hh2,col,shade(col,-.1),1);faceDo(c,px,py,hs,hd,()=>{const fy=py+hd;c.fillStyle='#bfe0f5';for(const f of [.1,.68])c.fillRect(px+hs*f,fy-hh2*.75,hs*.2,hh2*.35);c.fillStyle='#ffffff';for(const f of [.1,.68])c.fillRect(px+hs*f,fy-hh2*.42,hs*.2,Math.max(1,hh2*.05));c.fillStyle=shade(col,-.45);c.fillRect(px+hs*.42,fy-hh2*.58,hs*.15,hh2*.58)});
 gable(c,px,py,hs,hd,hh2,rh||S*.16,rf,shade(rf,-.15),col);if(chim)box3(c,px+hs*.75,py+hd*.3,S*.05,S*.05,hh2,(rh||S*.16)+S*.04,'#9c4f30','#7d3d25',0)}
function plannedComm(c,a,x,y,W,H,S,t,l,pv){const T0=buildingTint;buildingTint=null;const D=createDrawQueue(),X=f=>x+W*f,Y=f=>y+H*f,pc=(k,A)=>A[(hh(a,k)*A.length)|0],lw2=Math.max(.8,S*.015),m=Math.min(W,H);
 const COLS=['#f3ead8','#cfe3f0','#f2d6d0','#e3efd6','#f5e6b8','#d9d0ec','#f0dcc4','#cfe8e4'],ROOFS=['#5d6b7a','#8a4a3a','#3f5a4a','#6b5a4a','#4a5570','#7a3f3f'],gm=(fn)=>{setM(c,GM);fn();CURM=null};
 const walker=(path,k,sp,col)=>{const u=((t*sp+hh(a+k,930))%1+1)%1,[px,py]=path(u);D.add(px,py,()=>zPpl(c,px,py,S,col))};
 if(pv===1){/* lakeside: cottages with docks round a lake, a boardwalk, a boathouse, an island gazebo, boats, ducks and someone fishing */
  lotSurface(c,X(.03),Y(.03),W*.94,H*.94,'#8fd16a');const lx=X(.5),ly=Y(.52),rx=W*.3,ry=H*.23;
  gm(()=>{c.strokeStyle='#e3d3a8';c.lineWidth=Math.max(2,S*.12);c.beginPath();c.ellipse(lx,ly,rx+S*.32,ry+S*.3,0,0,7);c.stroke();c.fillStyle='#d9c99a';c.beginPath();c.ellipse(lx,ly,rx+S*.08,ry+S*.08,0,0,7);c.fill();c.fillStyle='#4fa8de';c.beginPath();c.ellipse(lx,ly,rx,ry,0,0,7);c.fill();c.fillStyle='#6cbbe8';c.beginPath();c.ellipse(lx,ly,rx*.7,ry*.65,0,0,7);c.fill();
   c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1;for(let k=0;k<5;k++){const ph=(t*.3+k*.2)%1,wx=lx+Math.cos(k*1.7)*rx*.5,wy=ly+Math.sin(k*1.7)*ry*.5;c.beginPath();c.moveTo(wx-S*.1*ph,wy);c.lineTo(wx+S*.1*ph,wy);c.stroke()}
   c.fillStyle='#7fcf5f';c.beginPath();c.ellipse(lx+rx*.15,ly-ry*.05,S*.3,S*.22,0,0,7);c.fill()});
  D.add(lx+rx*.15,ly-ry*.05,()=>{const gx=lx+rx*.15,gy=ly-ry*.05;for(let k=0;k<6;k++){const an=k*Math.PI/3;seg(c,P(gx+Math.cos(an)*S*.14,gy+Math.sin(an)*S*.1,0),P(gx+Math.cos(an)*S*.14,gy+Math.sin(an)*S*.1,S*.22),'#f7f3ea',lw2)}cyl(c,gx,gy,S*.18,S*.04,'#2f6f5a',0,S*.22);cyl(c,gx,gy,S*.1,S*.05,'#245a46',0,S*.26)});
  /* boathouse */D.add(X(.82),Y(.5),()=>{box3(c,X(.76),Y(.44),S*.4,S*.32,0,S*.26,'#a0703f','#7d5530',1);gable(c,X(.76),Y(.44),S*.4,S*.32,S*.26,S*.14,'#3f5a4a','#2f4a3a','#a0703f');faceDo(c,X(.76),Y(.44),S*.4,S*.32,()=>{c.fillStyle='#3a2a1f';c.fillRect(X(.76)+S*.1,Y(.44)+S*.32-S*.2,S*.2,S*.2)})});
  /* boats: a sailing dinghy and two rowing boats going round */
  for(let k=0;k<3;k++){const an=t*(.12+k*.05)*(k%2?-1:1)+k*2.1,px=lx+Math.cos(an)*rx*(.55+k*.1),py=ly+Math.sin(an)*ry*(.5+k*.1),col=['#ffffff','#e5484d','#f5c518'][k];
   D.add(px,py,()=>{box3(c,px-S*.1,py-S*.04,S*.2,S*.08,0,S*.04,col,shade(col,-.25),0);if(!k){const b=P(px,py,S*.05),tp=P(px,py,S*.42),r2=P(px+S*.16,py,S*.07);scr(c,()=>{c.fillStyle='#ffffff';c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(tp[0],tp[1]);c.lineTo(r2[0],r2[1]);c.fill();c.strokeStyle='#8a5a3c';c.lineWidth=1;c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(tp[0],tp[1]);c.stroke()})}else{zPpl(c,px,py,S*.8,CROWD[(a+k)%CROWD.length]);const o=Math.sin(t*4+k)*S*.06;seg(c,P(px-S*.12,py+o,S*.03),P(px+S*.12,py-o,S*.03),'#8a5a3c',Math.max(1,S*.015))}})}
  for(let k=0;k<4;k++){const an=t*.25+k*.4,px=lx-rx*.4+Math.cos(an)*S*.15+k*S*.06,py=ly+ry*.3+Math.sin(an)*S*.08;D.add(px,py,()=>{sdot(c,P(px,py,S*.02),Math.max(1,S*.03),'#ffffff');sdot(c,P(px+S*.03,py,S*.05),Math.max(.8,S*.018),k?'#ffffff':'#2f8a3f')})}
  /* cottages round the lake, each with a dock to the water */
  const nx=Math.max(3,Math.round(W/S*.95));let k=0;const cot=(px,py,dock)=>{const kk=k++,col=COLS[(hh(a+kk,931)*COLS.length)|0],rf=ROOFS[(hh(a+kk,932)*ROOFS.length)|0],hs=S*.46,hd=S*.38;
   D.add(px+hs/2,py+hd/2,()=>{pcHouse(c,px,py,hs,hd,S*.24,col,rf,S,S*.18,1);box3(c,px-S*.04,py+hd,hs+S*.08,S*.08,0,S*.03,'#c9a27a','#a07850',0)});if(hh(a+kk,933)<.5)D.add(px-S*.08,py+hd*.5,()=>treeAt(c,px-S*.08,py+hd*.5,S*.1));
   if(dock){const dx=px+hs*.5;D.add(dx,ly-ry*.8,()=>{const top=py<ly,y0=top?ly-ry*Math.sqrt(Math.max(0,1-((dx-lx)/rx)**2))-S*.12:0,y1=top?y0+S*.4:0;if(!top)return;box3(c,dx-S*.05,y0,S*.1,S*.4,0,S*.03,'#b98a5a','#8a6040',0);for(const f2 of [0,1])seg(c,P(dx-S*.05+f2*S*.1,y1,-S*.04),P(dx-S*.05+f2*S*.1,y1,S*.03),'#6b4a30',1);if(hh(a+kk,934)<.4){zPpl(c,dx,y1,S,'#3d8bfd');const sw=Math.sin(t*.7+kk)*S*.02;seg(c,P(dx+S*.03,y1,S*.18),P(dx+S*.25,y1+S*.12+sw,S*.3),'#5a4030',1)}})}};
  for(let q=0;q<nx;q++){cot(X(.05)+W*.9*(q+.15)/nx,Y(.04),q%2===0);if(Math.abs((q+.5)/nx-.5)>.15)cot(X(.05)+W*.9*(q+.15)/nx,Y(.84),q%2===1)}
  for(const fy of [.36,.56])cot(X(.04),Y(fy),0);
  walker(u=>[lx+Math.cos(u*6.283)*(rx+S*.32),ly+Math.sin(u*6.283)*(ry+S*.3)],1,.02,'#e5484d');walker(u=>[lx+Math.cos(-u*6.283)*(rx+S*.32),ly+Math.sin(-u*6.283)*(ry+S*.3)],2,.015,'#7a5cd6');
  for(const [fx,fy] of [[.15,.3],[.88,.3],[.15,.75],[.85,.75],[.3,.8]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.13))}
 else if(pv===2){/* village green: rows of terraced houses in bright colours face a green with crossing paths, a bandstand with a band, a hall with a steeple, a café and a market */
  lotSurface(c,X(.02),Y(.02),W*.96,H*.96,'#d9d4c8');Rc(c,X(.18),Y(.24),W*.64,H*.52,'#7fcf5f');gm(()=>{c.strokeStyle='#e3d3a8';c.lineWidth=Math.max(1.5,S*.08);c.beginPath();c.moveTo(X(.18),Y(.24));c.lineTo(X(.82),Y(.76));c.moveTo(X(.82),Y(.24));c.lineTo(X(.18),Y(.76));c.stroke();c.beginPath();c.ellipse(X(.5),Y(.5),S*.42,S*.38,0,0,7);c.fillStyle='#e3d3a8';c.fill()});
  const row=(fx,fy,fw,fd,n,k0,horiz)=>{for(let q=0;q<n;q++){const k=k0+q,col=pc(940+k,['#f28c8c','#8cc8f2','#f2d48c','#a8e0a0','#d4a8f2','#f2b48c','#f7f3ea','#8ce0d4']),rf=pc(960+k,ROOFS),h2=S*(.32+hh(a+k,961)*.12);
    const px=horiz?X(fx)+W*fw*q/n:X(fx),py=horiz?Y(fy):Y(fy)+H*fd*q/n,pw=horiz?W*fw/n:W*fw,pd=horiz?H*fd:H*fd/n;D.add(px+pw/2,py+pd/2,()=>{pcHouse(c,px,py,pw,pd,h2,col,rf,S,S*.15,q%2===0);if(hh(a+k,962)<.4)box3(c,px+pw*.2,py+pd,pw*.6,S*.06,h2*.35,S*.02,'#2b2f36','#1d2026',0)})}};
  const n=Math.max(4,Math.round(W/S*1.4));row(.04,.04,.92,.14,n,0,1);row(.04,.82,.92,.14,n,20,1);const nv=Math.max(2,Math.round(H/S*.9));row(.04,.26,.1,.48,nv,40,0);
  /* hall with a steeple on the east side */D.add(X(.9),Y(.5),()=>{const hx=X(.85),hy=Y(.36),hw=W*.12,hd=H*.28,h2=S*.4;box3(c,hx,hy,hw,hd,0,h2,'#f7f3ea','#ddd6c8',1);gable(c,hx,hy,hw,hd,h2,S*.2,'#5d6b7a','#4a5570','#f7f3ea');
   box3(c,hx+hw*.25,hy+hd*.75,hw*.5,hw*.5,0,h2+S*.45,'#f7f3ea','#ddd6c8',0);const b=P(hx+hw*.5,hy+hd*.75+hw*.25,h2+S*.45),tp=P(hx+hw*.5,hy+hd*.75+hw*.25,h2+S*.95);scr(c,()=>{c.fillStyle='#5d6b7a';c.beginPath();c.moveTo(b[0]-hw*.3,b[1]);c.lineTo(tp[0],tp[1]);c.lineTo(b[0]+hw*.3,b[1]);c.fill()});sdot(c,P(hx+hw*.5,hy+hd*.75+hw*.5,h2+S*.3),Math.max(1.5,S*.05),'#f5c518')});
  /* bandstand with a band and listeners */D.add(X(.5),Y(.5),()=>{const bx=X(.5),by=Y(.5);cyl(c,bx,by,S*.26,S*.06,'#f7f3ea',0,0);for(let k=0;k<8;k++){const an=k*Math.PI/4;seg(c,P(bx+Math.cos(an)*S*.22,by+Math.sin(an)*S*.2,S*.06),P(bx+Math.cos(an)*S*.22,by+Math.sin(an)*S*.2,S*.34),'#ffffff',lw2)}
   for(let k=0;k<3;k++){const an=k*2.1+.5;zPpl(c,bx+Math.cos(an)*S*.1,by+Math.sin(an)*S*.08,S*.9,['#e5484d','#3d8bfd','#2b2f36'][k])}cyl(c,bx,by,S*.3,S*.05,'#c0392b',0,S*.34);cyl(c,bx,by,S*.16,S*.06,'#a93226',0,S*.39);
   const q=P(bx+S*.05,by,S*.55+Math.abs(Math.sin(t*3))*S*.08);scr(c,()=>{c.fillStyle='#2b2f36';c.font='700 '+Math.max(6,S*.14)+'px Fredoka';c.fillText('♪',q[0],q[1])})});
  for(let k=0;k<6;k++){const an=k*1.05+.3,px=X(.5)+Math.cos(an)*S*.55,py=Y(.5)+Math.sin(an)*S*.45;D.add(px,py,()=>zPpl(c,px,py,S,CROWD[(a+k)%CROWD.length]))}
  /* café with umbrellas and a small market */for(let q=0;q<3;q++)D.add(X(.24+q*.07),Y(.3),()=>zUmb(c,X(.24+q*.07),Y(.3),S*.6,pc(970+q,['#e5484d','#3fb85c','#3d8bfd','#f5c518']),t));
  for(let q=0;q<3;q++)D.add(X(.62+q*.06),Y(.7),()=>{const mx=X(.6+q*.06),my=Y(.66),col=pc(975+q,['#e5484d','#3fb85c','#f28c28','#3d8bfd']);box3(c,mx,my,S*.22,S*.16,0,S*.12,'#c9a27a','#a07850',0);box3(c,mx-S*.02,my-S*.02,S*.26,S*.2,S*.24,S*.02,col,shade(col,-.2),0);for(const f of [0,1])seg(c,P(mx+f*S*.22,my+S*.16,0),P(mx+f*S*.22,my+S*.16,S*.24),'#8a5a3c',1)});
  for(const [fx,fy] of [[.26,.6],[.72,.32],[.35,.38],[.66,.6],[.22,.45]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.15));for(const [fx,fy] of [[.18,.24],[.82,.24],[.18,.76],[.82,.76]])D.add(X(fx),Y(fy),()=>uLamp(c,X(fx),Y(fy),S,t));
  walker(u=>[X(.18+.64*u),Y(.24+.52*u)],3,.03,'#3fb85c');walker(u=>[X(.82-.64*u),Y(.24+.52*u)],4,.025,'#f28c28');walker(u=>[X(.06+.88*u),Y(.21)],5,.02,'#7a5cd6');walker(u=>[X(.94-.88*u),Y(.79)],6,.022,'#e5484d');
  if(hh(a,980)>.3){const u=(t*.04)%1;dog(c,X(.2+.6*u),Y(.79),S*.07,t,1)}}
 else{/* golf community: a fairway winding past a pond and bunker to a flag green, a cart path with moving golf carts, golfers, a clubhouse with a veranda and low bungalows with flower beds */
  lotSurface(c,X(.02),Y(.02),W*.96,H*.96,'#7fc65a');const p0=[X(.18),Y(.68)],p1=[X(.45),Y(.2)],p2=[X(.78),Y(.5)],B=(u,o=0)=>{const v=1-u;return [v*v*p0[0]+2*v*u*p1[0]+u*u*p2[0],v*v*p0[1]+2*v*u*p1[1]+u*u*p2[1]+o]};
  gm(()=>{c.lineCap='round';c.strokeStyle='#a8e07a';c.lineWidth=H*.2;c.beginPath();c.moveTo(p0[0],p0[1]);c.quadraticCurveTo(p1[0],p1[1],p2[0],p2[1]);c.stroke();for(let k=0;k<8;k++){c.strokeStyle=k%2?'#a8e07a':'#b5e88a';c.lineWidth=H*.2;const u0=k/8,u1=(k+.5)/8,a0=B(u0),a1=B(u1);c.beginPath();c.moveTo(a0[0],a0[1]);c.lineTo(a1[0],a1[1]);c.stroke()}
   c.strokeStyle='#c9ccd1';c.lineWidth=Math.max(1.5,S*.07);c.beginPath();c.moveTo(p0[0],p0[1]+H*.14);c.quadraticCurveTo(p1[0],p1[1]+H*.14,p2[0],p2[1]+H*.14);c.stroke();
   c.fillStyle='#c8f09a';c.beginPath();c.ellipse(p2[0],p2[1],S*.5,S*.38,0,0,7);c.fill();c.fillStyle='#ecd9a4';c.beginPath();c.ellipse(p2[0]-S*.55,p2[1]-S*.35,S*.22,S*.14,.4,0,7);c.fill();
   c.fillStyle='#4fa8de';c.beginPath();c.ellipse(X(.4),Y(.52),S*.42,S*.26,-.3,0,7);c.fill();c.fillStyle='#b5e88a';c.fillRect(p0[0]-S*.2,p0[1]-S*.12,S*.4,S*.24);c.fillStyle='#2b2f36';c.beginPath();c.ellipse(p2[0]+S*.12,p2[1]+S*.05,S*.03,S*.02,0,0,7);c.fill()});
  D.add(p2[0]+S*.12,p2[1]+S*.05,()=>{const fx=p2[0]+S*.12,fy=p2[1]+S*.05,tp=P(fx,fy,S*.55),wv=Math.sin(t*4)*S*.04;seg(c,P(fx,fy,0),tp,'#f7f3ea',Math.max(1,S*.02));scr(c,()=>{c.fillStyle='#e5484d';c.beginPath();c.moveTo(tp[0],tp[1]);c.lineTo(tp[0]+S*.2,tp[1]+S*.05+wv);c.lineTo(tp[0],tp[1]+S*.12);c.fill()})});
  /* golfers: one swinging on the tee, two on the green */{const gx=p0[0],gy=p0[1];D.add(gx,gy,()=>{zPpl(c,gx,gy,S,'#3d8bfd');const an=Math.sin(t*1.5)*1.6,q0=P(gx+S*.03,gy,S*.14),q1=P(gx+S*.03+Math.sin(an)*S*.18,gy,S*.14-Math.cos(an)*S*.14);seg(c,q0,q1,'#9aa0a8',Math.max(1,S*.012))})}
  for(const [ox,oy,col] of [[-.25,.12,'#e5484d'],[.3,-.1,'#f7f3ea']])D.add(p2[0]+S*ox,p2[1]+S*oy,()=>zPpl(c,p2[0]+S*ox,p2[1]+S*oy,S,col));
  for(let k=0;k<2;k++){const u=k?1-((t*.035)%1):(t*.035+.5)%1,[cx,cy]=B(u,H*.14);D.add(cx,cy,()=>{box3(c,cx-S*.09,cy-S*.06,S*.18,S*.12,S*.02,S*.07,'#f7f3ea','#ddd6c8',0);for(const f of [0,1])seg(c,P(cx-S*.07+f*S*.14,cy,S*.09),P(cx-S*.07+f*S*.14,cy,S*.22),'#9aa0a8',1);box3(c,cx-S*.1,cy-S*.07,S*.2,S*.14,S*.22,S*.02,k?'#3fb85c':'#e5484d',k?'#2f8a3f':'#c0392b',0);zPpl(c,cx,cy,S*.8,CROWD[k+3])})}
  /* clubhouse with a veranda */D.add(X(.12),Y(.4),()=>{const hx=X(.04),hy=Y(.26),hw=W*.16,hd=H*.2,h2=S*.32;box3(c,hx,hy,hw,hd,0,h2,'#f7f3ea','#ddd6c8',1);faceDo(c,hx,hy,hw,hd,()=>{const fy=hy+hd;c.fillStyle='#bfe0f5';for(let q=0;q<4;q++)c.fillRect(hx+hw*(.08+q*.23),fy-h2*.75,hw*.14,h2*.5)});gable(c,hx,hy,hw,hd,h2,S*.18,'#3f5a4a','#2f4a3a','#f7f3ea');
   box3(c,hx+hw,hy,S*.22,hd,S*.02,S*.02,'#b98a5a','#8a6040',0);for(let q=0;q<4;q++)seg(c,P(hx+hw+S*.2,hy+hd*(q+.5)/4,0),P(hx+hw+S*.2,hy+hd*(q+.5)/4,S*.26),'#ffffff',lw2);box3(c,hx+hw,hy,S*.24,hd,S*.26,S*.03,'#3f5a4a','#2f4a3a',0)});
  for(let q=0;q<2;q++)D.add(X(.2),Y(.3+q*.08),()=>zUmb(c,X(.2),Y(.3+q*.08),S*.5,'#3fb85c',t));
  /* bungalows along the top and bottom, low and wide, with flower beds */const nb=Math.max(3,Math.round(W/S*.85));for(const fy of [.03,.85])for(let q=0;q<nb;q++){const k=q+(fy>.5?20:0),px=X(.28)+W*.7*q/nb,py=Y(fy),hs=W*.6/nb,hd=S*.36,col=pc(990+k,COLS),rf=pc(1010+k,ROOFS);if(fy<.5&&px+hs>p1[0]-S*.3&&px<p1[0]+S*.3&&py+hd>Y(.15))continue;
   D.add(px+hs/2,py+hd/2,()=>{pcHouse(c,px,py,hs,hd,S*.2,col,rf,S,S*.1,0);box3(c,px+hs*.05,fy<.5?py+hd+S*.02:py-S*.08,hs*.9,S*.06,0,S*.03,'#6b4a30','#5a3a20',0)});for(let r=0;r<4;r++)sdot(c,P(px+hs*(.15+r*.22),fy<.5?py+hd+S*.05:py-S*.05,S*.05),Math.max(1,S*.025),['#e5484d','#f5c518','#ff8fb3','#ffffff'][r]);
   if(hh(a+k,1030)<.35){const cx2=px+hs*.85,cy2=fy<.5?py+hd+S*.18:py-S*.24;D.add(cx2,cy2,()=>{box3(c,cx2-S*.07,cy2-S*.05,S*.14,S*.1,S*.02,S*.06,'#f7f3ea','#ddd6c8',0);box3(c,cx2-S*.08,cy2-S*.06,S*.16,S*.12,S*.18,S*.015,'#ffffff','#ddd',0)})}}
  for(const [fx,fy] of [[.3,.3],[.6,.68],[.9,.2],[.9,.7],[.55,.36],[.25,.82]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.14));walker(u=>B(u,H*.18),7,.015,'#f5c518');walker(u=>B(1-u,H*.18),8,.012,'#7a5cd6')}
 D.run();buildingTint=T0;return true}
function estate(c,a,x,y,W,H,S,t,w,h,l,r){const area=w*h;
 const lc=LAWNC[(hh(a,600)*LAWNC.length)|0];lotSurface(c,x+S*.04,y+S*.04,W-S*.08,H-S*.08,lc);for(let k=1;k<h*4-1;k+=2)Rc(c,x+S*.06,y+k*S/4,W-S*.12,S/4,shade(lc,.05));
 {const ft=fenceType(a,1)||2;yardFence(c,x,y,W,H,S,ft,x+W*.42,x+W*.58)}
 const used={},wall=HWALL[(hh(a,23)*HWALL.length)|0],occ=new Uint8Array(area),D=createDrawQueue();
 const hcw=w>=3?2:w===2&&hh(a,170)<.5?2:1,hx=(hh(a,172)*(w-hcw+1))|0,hy=h-1;for(let k=0;k<hcw;k++)occ[hy*w+hx+k]=1;
 const sc=(1+(l-1)*.1)*(M.lval[a]>75?1.15:1),hw=S*(hcw===2?1.2:.46)*sc,hd=S*(area>=9?.34:.26)*sc,th=S*(.3+l*.06)*.6*(area>=9?1.5:area>=4?1.2:1);
 const hx0=x+(hx+hcw/2)*S-hw/2-S*.1,hy0=y+hy*S+S*.62-hd,dx=hx0+hw+S*.06;
 Rc(c,dx,hy0+hd*.2,S*.14,y+H-(hy0+hd*.2)-S*.04,'#c4c6c9');if(Math.sin(t*.12+a)<.75)miniCar(c,dx+S*.02,hy0+hd*.35,S*.1,S*.17,['#e5484d','#3d8bfd','#f5c518','#fff'][a%4],1);
 D.add(hx0+hw/2,hy0+hd/2,()=>drawHouseWithActivity(c,hx0,hy0,hw,hd,th,wall,r[0],r[1],a,l,t));
 let pools=0;const maxP=(area>=9?2:1)+(M.lval[a]>75?1:0),pp=M.lval[a]>70?.45:.28;
 for(let cy=0;cy<h;cy++)for(let cx=0;cx<w;cx++){const j=cy*w+cx;if(occ[j])continue;occ[j]=1;const f=hh(a*31+j*7,77),sd=a*17+j*5,x0=x+cx*S,y0=y+cy*S;
  if(f<pp&&pools<maxP&&l>=2){let cw=S;if(cx+1<w&&!occ[j+1]&&hh(sd,78)<.5){occ[j+1]=1;cw=2*S}pools++;bigPool(c,D,x0+S*.06,y0+S*.08,cw-S*.12,S*.84,S,t,sd);continue}
  let v=(hh(sd,79)*11)|0;if(area>=6&&hh(sd,84)<.35||used[v]&&v!==1&&v!==10)v=hh(sd,85)<.5?1:10;used[v]=1; /* big estates keep plenty of open lawn and trees, and one of each building at most */
  estFeat(c,D,v,x0,y0,S,t,sd,l,area)}
 D.run();
 if(hh(a,22)>.3){const p=Math.sin(t*.8+a),dir=Math.cos(t*.8+a)>0?1:-1;dog(c,x+W*(.35+p*.25),y+H-S*.06,S*.07,t,dir)}
 if(fam[a]){Ci(c,x+W*.9,y+H-S*.06,S*.05,'#ff6b4a');Ci(c,x+W*.84,y+H-S*.05,S*.04,'#3d8bfd')}}
/* one square of a home estate: vegetable patch, orchard, duck pond, tennis court, guest cottage, barn and paddock, play area, gazebo, rose garden, greenhouse or lawn */
function estFeat(c,D,v,x0,y0,S,t,s,l,area){const lw=Math.max(.7,S*.015),add=(px,py,fn)=>D.add(px,py,fn),X=f=>x0+S*f,Y=f=>y0+S*f;
 if(v===3&&l<2)v=10;if(v===5&&area<4)v=1;
 if(v===0){Rc(c,X(.12),Y(.12),S*.76,S*.7,'#9b7653');for(let r=0;r<4;r++){Rc(c,X(.16),Y(.16+r*.17),S*.68,S*.06,'#7a5a3a');for(let m=0;m<6;m++)Ci(c,X(.2+m*.11),Y(.19+r*.17),S*.035,['#3fa860','#e5484d','#f5c518','#2f8a3f'][r])}
  add(X(.5),Y(.5),()=>{seg(c,P(X(.5),Y(.5),0),P(X(.5),Y(.5),S*.24),'#8a5f3a',lw*1.5);seg(c,P(X(.43),Y(.5),S*.17),P(X(.57),Y(.5),S*.17),'#c0392b',lw*2);zDot(c,X(.5),Y(.5),S*.26,S*.03,'#f5d6a0');zDot(c,X(.5),Y(.5),S*.29,S*.03,'#6b4a30')})}
 else if(v===1){lotSurface(c,X(.08),Y(.08),S*.84,S*.84,'#63c24c');for(const [a,b] of [[.28,.28],[.72,.28],[.28,.72],[.72,.72]])add(X(a),Y(b),()=>treeAt(c,X(a),Y(b),S*.13))}
 else if(v===2){prim(c,X(.5),Y(.5),()=>{c.fillStyle='#c9b58a';c.beginPath();c.ellipse(X(.5),Y(.5),S*.38,S*.3,0,0,7);c.fill();c.fillStyle='#5aa8d8';c.beginPath();c.ellipse(X(.5),Y(.5),S*.33,S*.25,0,0,7);c.fill()});
  for(const [a,b] of [[.32,.42],[.62,.62],[.4,.66]])Ci(c,X(a),Y(b),S*.035,'#3fa860');const q=t*.4+s,dx=X(.5+Math.cos(q)*.2),dy=Y(.5+Math.sin(q)*.13);Ci(c,dx,dy,S*.032,'#fff');Ci(c,dx+S*.025,dy-S*.012,S*.016,'#2f8a3f');
  for(let k=0;k<4;k++)add(X(.78+k*.03),Y(.3+k*.02),()=>seg(c,P(X(.78+k*.03),Y(.3+k*.02),0),P(X(.78+k*.03),Y(.3+k*.02),S*.12),'#5f8a3a',lw))}
 else if(v===3){Rc(c,X(.06),Y(.06),S*.88,S*.88,'#3f8a5f');Rc(c,X(.16),Y(.18),S*.68,S*.64,['#4a7fc9','#c96f4a','#3fa860'][(hh(s,5)*3)|0]);
  prim(c,X(.5),Y(.5),()=>{c.strokeStyle='#fff';c.lineWidth=lw;c.strokeRect(X(.2),Y(.22),S*.6,S*.56);c.beginPath();c.moveTo(X(.5),Y(.22));c.lineTo(X(.5),Y(.78));c.stroke()});
  const b=Math.sin(t*2+s);Ci(c,X(.5+b*.25),Y(.4+Math.cos(t*2+s)*.1),S*.018,'#e8f542');add(X(.5),Y(.5),()=>box3(c,X(.12),Y(.49),S*.76,S*.012,0,S*.06,'rgba(255,255,255,.85)','#eee',0))}
 else if(v===4){const wc=HWALL[(hh(s,6)*HWALL.length)|0],rf=ROOF[(hh(s,7)*ROOF.length)|0];Rc(c,X(.45),Y(.66),S*.1,S*.3,'#e3dccb');
  add(X(.47),Y(.48),()=>{box3(c,X(.22),Y(.3),S*.5,S*.36,0,S*.2,wc,shade(wc,.15),1);gable(c,X(.22),Y(.3),S*.5,S*.36,S*.2,S*.12,rf[0],rf[1],wc)});for(const a of [.14,.82])add(X(a),Y(.8),()=>treeAt(c,X(a),Y(.8),S*.08))}
 else if(v===5){const posts=[];for(let k=0;k<=4;k++){posts.push([.5+k*.1,.5],[.5+k*.1,.9],[.5,.5+k*.1],[.9,.5+k*.1])}Rc(c,X(.5),Y(.5),S*.4,S*.4,'#b5c96a');
  add(X(.7),Y(.7),()=>{for(const [a,b] of posts)seg(c,P(X(a),Y(b),0),P(X(a),Y(b),S*.06),'#fff',lw);const q=t*.3+s,hx=X(.66+Math.cos(q)*.1),hy=Y(.7+Math.sin(q)*.08);box3(c,hx,hy,S*.12,S*.05,S*.04,S*.05,'#8a5f3a','#6b4a30',0);box3(c,hx+S*.1,hy,S*.04,S*.04,S*.08,S*.05,'#8a5f3a','#6b4a30',0)});
  add(X(.3),Y(.3),()=>{box3(c,X(.1),Y(.1),S*.36,S*.3,0,S*.24,'#b8463a','#8f342a',1);gable(c,X(.1),Y(.1),S*.36,S*.3,S*.24,S*.14,'#5a4a42','#463a33','#b8463a')})}
 else if(v===6){Rc(c,X(.12),Y(.14),S*.76,S*.72,'#ecd9a4');add(X(.35),Y(.35),()=>{box3(c,X(.2),Y(.22),S*.16,S*.16,0,S*.22,'#3d8bfd','#2f6fd0',0);box3(c,X(.2),Y(.22),S*.16,S*.16,S*.22,S*.04,'#e5484d','#c0392b',0);seg(c,P(X(.36),Y(.3),S*.18),P(X(.58),Y(.3),0),'#f5c518',Math.max(1.5,S*.04))});
  const sw=Math.sin(t*3+s)*.05;add(X(.7),Y(.65),()=>{for(const a of [.56,.84])seg(c,P(X(a),Y(.65),0),P(X(a),Y(.65),S*.2),'#555',lw);seg(c,P(X(.56),Y(.65),S*.2),P(X(.84),Y(.65),S*.2),'#555',lw);seg(c,P(X(.7),Y(.65),S*.2),P(X(.7+sw),Y(.65+sw),S*.06),'#555',lw*.7);zDot(c,X(.7+sw),Y(.65+sw),S*.06,S*.025,'#e5484d')});
  Ci(c,X(.3),Y(.72),S*.1,'#333');Ci(c,X(.3),Y(.72),S*.085,'#3fb85c')}
 else if(v===7){Rc(c,X(.45),Y(.08),S*.1,S*.84,'#e3dccb');Rc(c,X(.08),Y(.45),S*.84,S*.1,'#e3dccb');for(let k=0;k<10;k++){const a=k/10*Math.PI*2;Ci(c,X(.5+Math.cos(a)*.34),Y(.5+Math.sin(a)*.34),S*.035,['#ff8fa3','#f5c518','#c38bff','#fff'][k%4])}
  add(X(.5),Y(.5),()=>{cyl(c,X(.5),Y(.5),S*.2,S*.03,'#d9c4a0');for(let k=0;k<6;k++){const a=k/6*Math.PI*2;seg(c,P(X(.5+Math.cos(a)*.17),Y(.5+Math.sin(a)*.17),S*.03),P(X(.5+Math.cos(a)*.17),Y(.5+Math.sin(a)*.17),S*.22),'#f2f2f2',lw*1.4)}
   const pts=[];for(let k=0;k<8;k++){const a=k/8*Math.PI*2;pts.push(P(X(.5+Math.cos(a)*.24),Y(.5+Math.sin(a)*.24),S*.22))}const tp=P(X(.5),Y(.5),S*.36);scr(c,()=>{poly(c,pts,'#7a5a4a');for(let k=0;k<8;k++)poly(c,[pts[k],pts[(k+1)%8],tp],k<4?'#8f6a56':'#6b4e40')})})}
 else if(v===8){Rc(c,X(.08),Y(.46),S*.84,S*.08,'#e3dccb');for(const [a,b] of [[.1,.12],[.55,.12],[.1,.6],[.55,.6]]){Rc(c,X(a),Y(b),S*.35,S*.3,'#5fae4a');for(let k=0;k<6;k++)Ci(c,X(a+.06+(k%3)*.11),Y(b+.08+(k>2?.14:0)),S*.04,['#e5484d','#ff8fa3','#fff','#c0392b'][(k+((a*10)|0))%4])}
  add(X(.5),Y(.5),()=>{cyl(c,X(.5),Y(.5),S*.03,S*.12,'#d8d2c2');cyl(c,X(.5),Y(.5),S*.08,S*.02,'#d8d2c2',0,S*.12)})}
 else if(v===9){Rc(c,X(.08),Y(.62),S*.84,S*.28,'#9b7653');for(let k=0;k<7;k++)Ci(c,X(.14+k*.12),Y(.76),S*.04,'#3fa860');
  add(X(.5),Y(.35),()=>{box3(c,X(.16),Y(.16),S*.66,S*.36,0,S*.18,'rgba(210,240,250,.65)','rgba(160,210,235,.65)',0);gable(c,X(.16),Y(.16),S*.66,S*.36,S*.18,S*.1,'rgba(225,245,252,.8)','rgba(190,228,245,.8)','#bfe3f5')})}
 else{const k=(hh(s,8)*3)|0;add(X(.5),Y(.45),()=>treeAt(c,X(.5),Y(.45),S*.17));if(k===0)add(X(.3),Y(.75),()=>zBench(c,X(.3),Y(.75),S));else if(k===1){Ci(c,X(.3),Y(.75),S*.12,'#333');Ci(c,X(.3),Y(.75),S*.1,'#3d8bfd')}}}
/* swimming pools: lagoon, infinity, water slide, spa and cabana, lap pool, kidney with diving board, natural pond, fountain jets, L-shape with fire pit, pool party, rock grotto */
function bigPool(c,D,x0,y0,cw,cd,S,t,s){const add=(px,py,fn)=>D?D.add(px,py,fn):fn(),v=(hh(s,80)*11)|0,u=Math.min(cw,cd),m=u*.06,px=x0+m,py=y0+m,pw=cw-2*m,pd=cd-2*m,cx=px+pw/2,cy=py+pd/2;
 const wat=['#47b3ea','#3fc6e0','#5ab8f0','#2fa7d6','#4fd1d9'][(hh(s,81)*5)|0],deck=['#e9e4da','#d9c4a0','#c9ccd1','#b98a62','#f2efe8'][(hh(s,82)*5)|0],lw=Math.max(.6,u*.012),RG=['#ff6b4a','#f5c518','#ff8fa3','#3fb85c','#c38bff'];
 const shape=(col,fn)=>prim(c,cx,cy,()=>{c.fillStyle=col;c.beginPath();fn();c.fill()}),ell=(ex,ey,rx,ry)=>{c.moveTo(ex+rx,ey);c.ellipse(ex,ey,rx,ry,0,0,7)};
 const wave=(x1,x2,yy)=>prim(c,x1,yy,()=>{c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1;c.beginPath();for(let k=0;k<=8;k++){const qx=x1+(x2-x1)*k/8,qy=yy+Math.sin(t*3+k+s)*u*.015;k?c.lineTo(qx,qy):c.moveTo(qx,qy)}c.stroke()});
 const swim=(sx,sy,k)=>{const q=t*.5+k*2+s,qx=sx+Math.cos(q)*u*.05,qy=sy+Math.sin(q)*u*.03;Ci(c,qx,qy,u*.05,'rgba(255,255,255,.35)');Ci(c,qx,qy,u*.022,'#f0c8a0')};
 const ring=(rx,ry,col)=>{Ci(c,rx,ry,u*.045,col);Ci(c,rx,ry,u*.02,wat)};
 const lounger=(lx,ly,col)=>add(lx,ly,()=>{box3(c,lx,ly,u*.07,u*.15,0,u*.02,col,'#ddd',0);box3(c,lx,ly,u*.07,u*.04,u*.02,u*.04,col,'#ddd',0)});
 const umb=(ux,uy,col)=>add(ux,uy,()=>zUmb(c,ux,uy,u*1.2,col,t));
 const palm=(tx,ty,h)=>add(tx,ty,()=>{seg(c,P(tx,ty,0),P(tx+u*.03,ty,h),'#8a5f3a',Math.max(1,u*.025));const q=P(tx+u*.03,ty,h);scr(c,()=>{c.fillStyle='#3fa860';for(let k=0;k<6;k++){const a=k/6*Math.PI*2+Math.sin(t+s)*.1;c.beginPath();c.ellipse(q[0]+Math.cos(a)*u*.07,q[1]+Math.sin(a)*u*.035,u*.07,u*.022,a,0,7);c.fill()}})});
 if(v===0){shape('#ecd9a4',()=>ell(cx,cy,pw*.5,pd*.5));shape(wat,()=>{ell(cx-pw*.12,cy,pw*.32,pd*.36);ell(cx+pw*.18,cy+pd*.06,pw*.26,pd*.3)});Ci(c,cx+pw*.1,cy-pd*.04,u*.08,'#ecd9a4');
  for(let k=0;k<5;k++)Ci(c,cx+pw*(-.4+k*.2),cy+pd*(k%2?.4:-.4),u*.035,'#9aa3ab');swim(cx-pw*.2,cy+pd*.08,0);wave(cx-pw*.38,cx-pw*.05,cy+pd*.2);palm(cx+pw*.1,cy-pd*.04,u*.38)}
 else if(v===1){Rc(c,px,py,pw,pd,deck);Rc(c,px,py+pd*.06,pw,pd*.5,wat);Rc(c,px,py+pd*.56,pw,pd*.04,'#2f8fd0');wave(px+pw*.1,px+pw*.9,py+pd*.3);swim(px+pw*.3,py+pd*.3,1);
  for(let k=0;k<3;k++)lounger(px+pw*(.1+k*.2),py+pd*.68,['#fff','#f5c518','#ff8fa3'][k]);umb(px+pw*.85,py+pd*.8,'#e5484d')}
 else if(v===2){RR(c,px,py,pw,pd,u*.06,deck);RR(c,px+pw*.06,py+pd*.08,pw*.7,pd*.62,u*.08,wat);swim(px+pw*.3,py+pd*.4,2);ring(px+pw*(.45+Math.sin(t*.6+s)*.12),py+pd*.25,RG[s%5]);
  const tx=px+pw*.86,ty=py+pd*.8;add(tx,ty,()=>{box3(c,tx-u*.06,ty-u*.06,u*.12,u*.12,0,u*.26,'#f5c518','#e0a800',0);const a=P(tx,ty-u*.06,u*.26),b=P(px+pw*.55,py+pd*.5,0),mm=P(px+pw*.95,py+pd*.3,u*.14);
   scr(c,()=>{c.strokeStyle='#e5484d';c.lineWidth=Math.max(2,u*.05);c.lineCap='round';c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(mm[0],mm[1],b[0],b[1]);c.stroke();c.lineCap='butt'})})}
 else if(v===3){Rc(c,px,py,pw,pd,deck);Rc(c,px+pw*.06,py+pd*.08,pw*.56,pd*.5,wat);wave(px+pw*.1,px+pw*.58,py+pd*.3);const sx=px+pw*.8,sy=py+pd*.3;Ci(c,sx,sy,u*.13,'#d9d4c8');Ci(c,sx,sy,u*.1,'#8fe3f0');
  for(let k=0;k<5;k++){const a=t*4+k*1.3;Ci(c,sx+Math.cos(a)*u*.05,sy+Math.sin(a)*u*.04,u*.01,'#fff')}const bx=px+pw*.5,by=py+pd*.66,col=RG[(s+2)%5];
  add(bx+pw*.2,by+pd*.15,()=>{for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]])seg(c,P(bx+a*pw*.4,by+b*pd*.28,0),P(bx+a*pw*.4,by+b*pd*.28,u*.18),'#fff',lw);box3(c,bx,by,pw*.4,pd*.28,u*.18,u*.03,'#fff',col,0);box3(c,bx+pw*.05,by+pd*.05,pw*.12,pd*.18,0,u*.03,'#f2f2f2',col,0)})}
 else if(v===4){Rc(c,px,py,pw,pd,deck);Rc(c,px+pw*.04,py+pd*.25,pw*.92,pd*.42,wat);for(const q of [.39,.53])for(let k=0;k<12;k++)Rc(c,px+pw*(.05+k*.075),py+pd*q,pw*.05,Math.max(.6,u*.012),k%2?'#fff':'#e5484d');
  const f=(t*.12+hh(s,83))%1,g=f<.5?f*2:2-f*2;swim(px+pw*(.1+g*.8),py+pd*.32,3);for(let k=0;k<3;k++)lounger(px+pw*(.15+k*.3),py+pd*.74,'#fff')}
 else if(v===5){shape(deck,()=>ell(cx,cy,pw*.49,pd*.47));shape(wat,()=>{ell(cx-pw*.15,cy,pw*.25,pd*.32);ell(cx+pw*.15,cy+pd*.06,pw*.2,pd*.26)});wave(cx-pw*.35,cx+pw*.25,cy);
  const fx=cx+Math.sin(t*.5+s)*pw*.15,fy=cy+pd*.1;Ci(c,fx,fy,u*.045,'#ff8fa3');add(fx,fy,()=>{seg(c,P(fx,fy,u*.01),P(fx+u*.03,fy,u*.08),'#ff8fa3',Math.max(1,u*.02));zDot(c,fx+u*.03,fy,u*.09,u*.02,'#ff8fa3')});
  add(cx+pw*.32,cy-pd*.3,()=>{box3(c,cx+pw*.3,cy-pd*.42,u*.05,u*.2,u*.04,u*.015,'#fff','#ddd',0);box3(c,cx+pw*.3,cy-pd*.44,u*.05,u*.04,0,u*.04,'#9aa3ab','#7d868f',0)})}
 else if(v===6){shape('#c9b58a',()=>ell(cx,cy,pw*.48,pd*.46));shape('#5fb3a8',()=>ell(cx,cy,pw*.4,pd*.36));for(let k=0;k<12;k++){const a=k/12*Math.PI*2;Ci(c,cx+Math.cos(a)*pw*.43,cy+Math.sin(a)*pd*.4,u*.04,k%2?'#9aa3ab':'#b8bec4')}
  for(const [a,b] of [[-.2,-.1],[.15,.12],[-.05,.18]]){Ci(c,cx+pw*a,cy+pd*b,u*.04,'#3fa860');Ci(c,cx+pw*a,cy+pd*b,u*.012,'#ff8fa3')}Rc(c,cx+pw*.2,cy-pd*.08,pw*.3,u*.08,'#a0703f');swim(cx-pw*.1,cy,4)}
 else if(v===7){Rc(c,px,py,pw,pd,deck);RR(c,px+pw*.08,py+pd*.1,pw*.84,pd*.6,u*.05,wat);swim(cx,py+pd*.4,5);
  add(cx,py+pd*.4,()=>{for(let k=0;k<4;k++){const sx=px+pw*(.15+k*.23),a=P(sx,py+pd*.72,0),b=P(sx+pw*.08,py+pd*.4,0),mm=P(sx+pw*.04,py+pd*.56,u*(.16+Math.sin(t*3+k)*.03));
   scr(c,()=>{c.strokeStyle='rgba(220,240,252,.95)';c.lineWidth=Math.max(1,u*.015);c.setLineDash([2,2]);c.lineDashOffset=-t*20;c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(mm[0],mm[1],b[0],b[1]);c.stroke();c.setLineDash([])})}})}
 else if(v===8){Rc(c,px,py,pw,pd,deck);Rc(c,px+pw*.05,py+pd*.08,pw*.62,pd*.26,wat);Rc(c,px+pw*.05,py+pd*.08,pw*.22,pd*.62,wat);wave(px+pw*.3,px+pw*.62,py+pd*.2);swim(px+pw*.16,py+pd*.45,6);
  const fx=px+pw*.68,fy=py+pd*.68;Ci(c,fx,fy,u*.09,'#8a8f96');Ci(c,fx,fy,u*.06,'#3a3a3a');for(let k=0;k<3;k++)Ci(c,fx+Math.sin(t*9+k*2)*u*.015,fy+Math.cos(t*7+k)*u*.012,u*.025,k?'#ffb347':'#ff6b3d');
  for(let k=0;k<4;k++){const a=k/4*Math.PI*2+.4;Ci(c,fx+Math.cos(a)*u*.18,fy+Math.sin(a)*u*.14,u*.035,'#a0703f')}}
 else if(v===9){RR(c,px,py,pw,pd,u*.05,deck);RR(c,px+pw*.06,py+pd*.1,pw*.88,pd*.62,u*.12,wat);for(let k=0;k<5;k++){const a=t*.3+k*1.7+s;ring(cx+Math.cos(a)*pw*.3,py+pd*(.4+Math.sin(a*1.3)*.2),RG[k])}swim(cx-pw*.2,py+pd*.3,7);
  add(cx,py+pd*.98,()=>{const tops=[[px,py+pd],[px+pw,py+pd],[px+pw,py]].map(([a,b])=>{seg(c,P(a,b,0),P(a,b,u*.3),'#6b4a30',lw);return P(a,b,u*.3)});
   scr(c,()=>{for(let k=0;k<2;k++){const A=tops[k],B=tops[k+1];c.strokeStyle='#444';c.lineWidth=.7;c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo((A[0]+B[0])/2,(A[1]+B[1])/2+u*.06,B[0],B[1]);c.stroke();
    for(let n=1;n<8;n++){const f=n/8,qx=A[0]+(B[0]-A[0])*f,qy=A[1]+(B[1]-A[1])*f+u*.06*4*f*(1-f)*.5;c.fillStyle=((t*2|0)+n)%2?RG[n%5]:'#fff6c0';c.beginPath();c.arc(qx,qy,Math.max(1,u*.015),0,7);c.fill()}}})})}
 else{shape(deck,()=>ell(cx,cy,pw*.49,pd*.46));RR(c,px+pw*.12,py+pd*.3,pw*.76,pd*.52,u*.15,wat);wave(px+pw*.2,px+pw*.8,py+pd*.6);swim(cx+pw*.15,py+pd*.55,8);
  add(px+pw*.3,py+pd*.2,()=>{box3(c,px+pw*.1,py+pd*.06,pw*.45,pd*.24,0,u*.12,'#8a8f96','#6f747a',0);box3(c,px+pw*.2,py+pd*.1,pw*.25,pd*.16,u*.12,u*.1,'#9aa0a6','#7a7f85',0);
   const a=P(px+pw*.32,py+pd*.26,u*.2),b=P(px+pw*.32,py+pd*.34,0);scr(c,()=>{c.strokeStyle='rgba(200,235,250,.95)';c.lineWidth=Math.max(2,u*.04);c.setLineDash([3,2]);c.lineDashOffset=-t*25;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.setLineDash([])})});palm(px+pw*.85,py+pd*.2,u*.35)}}
