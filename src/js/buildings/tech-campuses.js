function drawHeadquartersCampus({c,a,W,H,S,gl,ac,rf,D,X,Y,m,h0,wing,cars}){
{/* headquarters: a U of glass wings round a garden courtyard, a taller corner block, solar car park in front */
  Rc(c,X(.3),Y(.3),W*.4,H*.36,'#7fcf5f');Ci(c,X(.5),Y(.48),m*.08,'#64b8ec');for(const [fx,fy] of [[.36,.36],[.62,.38],[.4,.6],[.6,.6]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.1));
  wing(.08,.08,.84,.2,h0,1);wing(.08,.28,.2,.42,h0*.9,1);wing(.72,.28,.2,.42,h0*.9,1);D.add(X(.17),Y(.17),()=>{box3(c,X(.08),Y(.08),W*.18,H*.18,h0,h0*.9,rf,gl,0);owins(c,X(.08),Y(.08),W*.18,H*.18,h0,h0*.9,1,shade(gl,-.18));box3(c,X(.08),Y(.08),W*.18,H*.18,h0*1.9,S*.03,ac,ac,0)});
  cars(.08,.76,.84,.18);for(let q=0;q<3;q++)D.add(X(.5),Y(.85),()=>box3(c,X(.1),Y(.77+q*.06),W*.8,S*.02,S*.12,S*.01,'#2b4c86','#1e3a6b',0))}
}
function drawChipFabCampus({c,a,W,H,S,ac,D,X,Y,m,h0,wing,cars}){
{/* chip fab: one huge white clean-room block with rows of roof vents, a glass office wing and gas tanks */
  const hf=h0*.85;D.add(X(.38),Y(.4),()=>{box3(c,X(.05),Y(.08),W*.64,H*.64,0,hf,'#f4f6f8','#dfe4e8',1);faceDo(c,X(.05),Y(.08),W*.64,H*.64,()=>{c.fillStyle=ac;c.fillRect(X(.05),Y(.08)+H*.64-hf*.8,W*.64,Math.max(1,S*.03))});
   const nx=Math.max(3,Math.round(W*.6/(S*.22))),ny=Math.max(2,Math.round(H*.6/(S*.25)));for(let r=0;r<ny;r++)for(let q=0;q<nx;q++)box3(c,X(.08)+W*.58*(q+.15)/nx,Y(.11)+H*.58*(r+.2)/ny,W*.58/nx*.6,H*.58/ny*.5,hf,S*.05,'#c9ccd1','#9aa3ab',0)});
  wing(.72,.08,.22,.4,h0*1.3,0);for(let q=0;q<4;q++)D.add(X(.76+(q%2)*.1),Y(.56+(q>>1)*.14),()=>cyl(c,X(.76+(q%2)*.1),Y(.56+(q>>1)*.14),m*.05,S*.45,['#9fd8d2','#eef1f4','#f2c9a0'][(hh(a,209)*3)|0],1));cars(.05,.78,.64,.16)}
}
function drawCarFactoryCampus({c,a,W,H,S,t,wl,ac,D,X,Y,k,h0,cars}){
{/* electric car gigafactory: one long hall with solar roof and a test track with cars going round */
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
}
function drawDataCenterCampus({c,a,W,H,S,lw2,D,X,Y,h0}){
{/* data centre campus: long data halls with rooftop coolers, a substation and backup generators inside a fence */
  const n=Math.max(2,Math.min(3,Math.round(H/S)));for(let r=0;r<n;r++){const fy=.08+r*(.84/n),fd=.84/n-.06;D.add(X(.36),Y(fy+fd/2),()=>{box3(c,X(.05),Y(fy),W*.62,H*fd,0,h0*.55,'#5d6670','#3f4852',1);
   const q2=Math.max(3,Math.round(W*.6/(S*.2)));for(let q=0;q<q2;q++){box3(c,X(.07)+W*.58*(q+.2)/q2,Y(fy)+H*fd*.25,W*.58/q2*.55,H*fd*.5,h0*.55,S*.05,'#e6e8ea','#aab3bd',0)}})}
  for(let r=0;r<2;r++)for(let q=0;q<2;q++)D.add(X(.76+q*.1),Y(.12+r*.14),()=>box3(c,X(.74+q*.1),Y(.1+r*.14),W*.07,H*.08,0,S*.14,'#8a939c','#6f777f',0));
  for(let q=0;q<3;q++)D.add(X(.84),Y(.5+q*.13),()=>box3(c,X(.74),Y(.46+q*.13),W*.2,H*.08,0,S*.1,'#e8c35a','#c9a227',0));
  D.add(X(.5),Y(.99),()=>{for(const [p,q,r2,s2] of [[.03,.03,.97,.03],[.03,.97,.97,.97],[.03,.03,.03,.97],[.97,.03,.97,.97]])seg(c,P(X(p),Y(q),S*.08),P(X(r2),Y(s2),S*.08),'#9aa3ab',lw2*.8)})}
}
function drawBiotechCampus({c,a,W,H,S,gl,ac,rf,D,X,Y,m,k,h0}){
{/* biotech campus: a ribbed glass lab tower with rooftop plant, a second lab block with fume stacks, a glass greenhouse dome on a podium, pond, lawn, bike racks and nitrogen tanks */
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
}
function drawResearchParkCampus({c,a,W,H,S,gl,rf,D,X,Y,m,h0,wing}){
{/* research park: three lab buildings joined by glass sky-bridges round a green, with a tall research tower */
  Rc(c,X(.3),Y(.3),W*.4,H*.4,'#7fcf5f');for(const [fx,fy] of [[.4,.45],[.58,.55]])D.add(X(fx),Y(fy),()=>treeAt(c,X(fx),Y(fy),S*.1));
  wing(.06,.06,.4,.22,h0*.8,0);wing(.56,.06,.38,.22,h0*.8,1);wing(.06,.72,.4,.22,h0*.8,1);
  D.add(X(.51),Y(.17),()=>box3(c,X(.46),Y(.12),W*.1,H*.08,h0*.45,S*.08,'rgba(200,235,250,.8)','rgba(150,205,235,.8)',0));
  D.add(X(.17),Y(.5),()=>box3(c,X(.12),Y(.28),W*.08,H*.44,h0*.45,S*.08,'rgba(200,235,250,.8)','rgba(150,205,235,.8)',0));
  D.add(X(.75),Y(.8),()=>{box3(c,X(.62),Y(.66),W*.26,H*.26,0,h0*2,rf,gl,1);owins(c,X(.62),Y(.66),W*.26,H*.26,0,h0*2,1,shade(gl,-.2));box3(c,X(.66),Y(.7),W*.18,H*.18,h0*2,h0*.4,rf,shade(gl,.1),0);cyl(c,X(.75),Y(.79),m*.05,S*.04,'#eef1f4',1,h0*2.4)})}
}
