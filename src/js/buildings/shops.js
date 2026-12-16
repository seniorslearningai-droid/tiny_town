// shops: storefront, cafe, gas station, diner, corner store, fast food, twin shops, market
function shop(c,x,y,S,i,l,t){const sty=(hh(i,90)*33)|0;if(sty>=25){drawShopStyles25To32(c,x,y,S,i,l,t,sty);return}if(sty>=8){drawShopStyles8To24(c,x,y,S,i,l,t,sty);return}const hf=l===2?1.5:1,sw=SHOPW[(hh(i,61)*SHOPW.length)|0],sw2=SHOPW[(hh(i,63)*SHOPW.length)|0],aw=SHOPA[(hh(i,62)*SHOPA.length)|0],aw2=SHOPA[(hh(i,64)*SHOPA.length)|0],rf=SHOPR[(hh(i,65)*SHOPR.length)|0];
 Rc(c,x+S*.03,y+S*.03,S*.94,S*.94,'#e4e0d6');
 const upper=(bx,by,bw,bd,h)=>{if(l===2)wins(c,bx+bw*.08,by+bd-h+h*.08,bw*.84,h*.3,Math.max(2,Math.round(bw/S*4)),1)};
 const front=(bx,by,bw,bd,h,col)=>{block(c,bx,by,bw,bd,h,rf,sw);wins(c,bx+bw*.1,by+bd-h*.55,bw*.8,h*.3,Math.max(2,Math.round(bw/S*4)),1);awn(c,bx,by+bd-h*.68,bw,S*.07,col||aw);upper(bx,by,bw,bd,h)};
 const pl=(px,py,col)=>withBB(c,px,py,()=>{Rc(c,px-S*.04,py-S*.05,S*.08,S*.05,'#b48a52');Ci(c,px,py-S*.07,S*.04,col)});
 if(sty===1){front(x+S*.1,y+S*.2,S*.7,S*.36,S*.24*hf);for(let k=0;k<3;k++){const ux=x+S*(.2+k*.27),uy=y+S*.78;withBB(c,ux,uy,()=>{Rc(c,ux-S*.006,uy-S*.16,S*.012,S*.16,'#666');c.fillStyle=[aw,'#fff',aw2][k];c.beginPath();c.moveTo(ux-S*.11,uy-S*.13);c.lineTo(ux,uy-S*.2);c.lineTo(ux+S*.11,uy-S*.13);c.fill();Rc(c,ux-S*.06,uy-S*.06,S*.12,S*.02,'#fff')})}}
 else if(sty===2){const D=createDrawQueue();D.add(x+S*.74,y+S*.25,()=>{block(c,x+S*.55,y+S*.1,S*.38,S*.3,S*.2*hf,rf,sw);wins(c,x+S*.6,y+S*.4-S*.15,S*.28,S*.08,2,1)});
  const cz=S*.24;for(const [px,py] of [[.15,.5],[.6,.5],[.15,.85],[.6,.85]])D.add(x+S*px,y+S*py,()=>seg(c,P(x+S*px,y+S*py,0),P(x+S*px,y+S*py,cz),'#dcdcdc',Math.max(1,S*.025)));
  for(const px of [.28,.47])D.add(x+S*px,y+S*.68,()=>box3(c,x+S*px,y+S*.62,S*.06,S*.1,0,S*.1,aw,'#f2f2f2',0));
  D.add(x+S*.36,y+S*.8,()=>miniCar(c,x+S*.3,y+S*.74,S*.14,S*.24,CONT[i%8],1));D.run();box3(c,x+S*.1,y+S*.44,S*.56,S*.46,cz,S*.05,'#ffffff',aw,0);
  const sx=x+S*.9,sy=y+S*.9;withBB(c,sx,sy,()=>{Rc(c,sx-S*.01,sy-S*.4,S*.02,S*.4,'#888');Rc(c,sx-S*.07,sy-S*.5,S*.14,S*.12,aw);Rc(c,sx-S*.05,sy-S*.46,S*.1,S*.05,'#fff')})}
 else if(sty===3){const h=S*.22*hf;block(c,x+S*.08,y+S*.22,S*.84,S*.34,h,rf,sw);Rc(c,x+S*.08,y+S*.56-h*.5,S*.84,S*.035,'#dfe6ec');wins(c,x+S*.12,y+S*.56-h*.85,S*.76,h*.3,6,1);upper(x+S*.08,y+S*.22,S*.84,S*.34,h);
  Rc(c,x+S*.3,y+S*.22-h-S*.14,S*.4,S*.12,aw);Rc(c,x+S*.33,y+S*.22-h-S*.12,S*.34,S*.04,'#fff');
  for(let k=0;k<2;k++)miniCar(c,x+S*(.18+k*.4),y+S*.7,S*.24,S*.13,CONT[(i+k)%8],0)}
 else if(sty===4){const h=S*.3*hf;front(x+S*.15,y+S*.3,S*.7,S*.42,h);Rc(c,x+S*.22,y+S*.3-h-S*.26,S*.56,S*.2,aw2);Rc(c,x+S*.26,y+S*.3-h-S*.22,S*.48,S*.06,'#fff');pl(x+S*.1,y+S*.86,'#ff8fa3');pl(x+S*.9,y+S*.86,'#f5c518')}
 else if(sty===5){Rc(c,x+S*.05,y+S*.05,S*.12,S*.9,'#b9bcc0');const h=S*.24*hf;block(c,x+S*.25,y+S*.35,S*.5,S*.36,h,aw,sw);wins(c,x+S*.3,y+S*.71-h*.6,S*.4,h*.35,3,1);upper(x+S*.25,y+S*.35,S*.5,S*.36,h);
  const sx=x+S*.86,sy=y+S*.86;withBB(c,sx,sy,()=>{Rc(c,sx-S*.012,sy-S*.5,S*.024,S*.5,'#888');Ci(c,sx,sy-S*.56,S*.1,aw);Ci(c,sx,sy-S*.56,S*.06,'#fff3b0')});miniCar(c,x+S*.07,y+S*.3+((t*.15+hh(i,3))%1)*S*.5,S*.08,S*.14,CONT[(i+3)%8],1)}
 else if(sty===6){for(const [a,col,ac] of [[.05,sw,aw],[.52,sw2,aw2]]){const h=S*(.34+hh(i+a,5)*.1)*hf;block(c,x+S*a,y+S*.42,S*.43,S*.4,h,rf,col);wins(c,x+S*a+S*.04,y+S*.82-h*.85,S*.35,h*.35,2,2);awn(c,x+S*a,y+S*.82-h*.3,S*.43,S*.06,ac)}}
 else if(sty===7){front(x+S*.12,y+S*.22,S*.76,S*.36,S*.25*hf);for(let k=0;k<5;k++)RR(c,x+S*(.16+k*.14),y+S*.64,S*.1,S*.08,1,['#e5484d','#f5c518','#3fb85c','#ff8f3d','#7a5cd6'][k]);pl(x+S*.12,y+S*.88,'#3fa860');pl(x+S*.88,y+S*.88,'#ff8fa3')}
 else{front(x+S*.12,y+S*.45,S*.76,S*.4,S*.26*hf);withBB(c,x+S*.5,y+S*.92,()=>{Rc(c,x+S*.38,y+S*.9,S*.24,S*.03,'#a0703f')})}}
// big light commercial lots: plaza mall, cinema, car dealership
function shopLot(c,a,x,y,W,H,S,t){drawShopLotStructure(c,a,x,y,W,H,S,t);zmore(c,'shop',x+W-S,y+H-S,S,a,t,lv[a])}
function drawShopLotStructure(c,a,x,y,W,H,S,t){const sty=(hh(a,94)*5)|0;if(sty>=3){drawShopLotStyles3To4(c,a,x,y,W,H,S,t,sty);return}const l=lv[a],sw=SHOPW[(hh(a,61)*SHOPW.length)|0],aw=SHOPA[(hh(a,62)*SHOPA.length)|0],aw2=SHOPA[(hh(a,64)*SHOPA.length)|0],rf=SHOPR[(hh(a,65)*SHOPR.length)|0];
 Rc(c,x+S*.03,y+S*.03,W-S*.06,H-S*.06,'#d9d2c3');
 if(sty===0){const n=Math.max(2,Math.round(W/S*2)),h=S*(.32+l*.05);for(let k=0;k<n;k++){const bw=(W-S*.2)/n,bx=x+S*.1+k*bw,col=SHOPW[(hh(a,k+100)*SHOPW.length)|0],ac=SHOPA[(hh(a,k+110)*SHOPA.length)|0],hk=h*(.85+hh(a,k+120)*.35);
   block(c,bx,y+S*.1,bw*.96,H*.4,hk,rf,col);wins(c,bx+bw*.1,y+S*.1+H*.4-hk*.55,bw*.76,hk*.3,2,1);awn(c,bx,y+S*.1+H*.4-hk*.68,bw*.96,S*.07,ac);BOXES=[]}
  const D=createDrawQueue();for(let k=0;k<Math.round(W/S*1.5);k++){const px=x+S*.3+k*S*.66,py=y+H*.75;D.add(px,py,()=>treeAt(c,px,py,S*.1))}
  for(let k=0;k<3;k++){const u=(t*.05+hh(a,k+130))%1,px=x+S*.1+u*(W-S*.2),py=y+H*.58+k*S*.06;D.add(px,py,()=>withBB(c,px,py,()=>{Rc(c,px-S*.02,py-S*.09,S*.04,S*.06,CONT[(a+k)%8]);Ci(c,px,py-S*.11,S*.018,'#f3c79a')}))}D.run()}
 else if(sty===1){const h=S*(.5+l*.06);block(c,x+W*.08,y+H*.1,W*.84,H*.5,h,rf,'#2f2f45');Rc(c,x+W*.15,y+H*.6-h*.75,W*.7,h*.25,aw);
  for(let k=0;k<8;k++)if(((t*4|0)+k)%2)Rc(c,x+W*(.17+k*.085),y+H*.6-h*.79,W*.03,S*.03,'#fff3b0');Rc(c,x+W*.35,y+H*.6-h*.42,W*.3,h*.42,'#5a6a7a');
  for(let k=0;k<Math.round(W/S*3);k++)miniCar(c,x+W*.06+k*S*.33,y+H*.8,S*.24,S*.13,CONT[(a+k)%8],0)}
 else{const h=S*(.3+l*.05);block(c,x+W*.08,y+H*.08,W*.5,H*.36,h,rf,'#dfe9f3');wins(c,x+W*.1,y+H*.44-h*.85,W*.46,h*.7,4,1);Rc(c,x+W*.62,y+H*.08-S*.02,W*.3,S*.12,aw);BOXES=[];
  for(let r=0;r<Math.max(1,Math.round(H/S*1.4));r++)for(let k=0;k<Math.round(W/S*3);k++){const px=x+W*.06+k*S*.33,py=y+H*.55+r*S*.3;if(py>y+H-S*.2)continue;miniCar(c,px,py,S*.24,S*.13,CONT[(a+k+r*3)%8],0)}
  for(let k=0;k<6;k++)Rc(c,x+W*(.1+k*.15),y+H*.5,S*.06,S*.02,k%2?aw:aw2)}}
function drawRestaurantBuilding(c,x,y,W,S,t){
lot(c,x,y,W,'#d9cfc1');const D=createDrawQueue(),bx=x+W*.12,by=y+W*.12,bw=W*.76,bd=W*.42,h=W*.3;
  D.add(bx+bw/2,by+bd/2,()=>{box3(c,bx,by,bw,bd,0,h,'#7b4a3a','#f6eedd',1);gable(c,bx,by,bw,bd,h,W*.1,'#7b4a3a','#5e382c','#f6eedd');faceDo(c,bx,by,bw,bd,()=>{const fy=by+bd;c.fillStyle='#ffd88a';c.fillRect(bx+bw*.08,fy-h*.6,bw*.3,h*.35);c.fillRect(bx+bw*.62,fy-h*.6,bw*.3,h*.35);c.fillStyle='#5b4636';c.fillRect(bx+bw*.44,fy-h*.6,bw*.12,h*.6);for(let k=0;k<8;k++){c.fillStyle=k%2?'#fff':'#e5484d';c.fillRect(bx+bw*k/8,fy-h*.75,bw/8,h*.12)}});
   box3(c,bx+bw*.75,by+bd*.2,W*.06,W*.06,h,W*.18,'#8a5a3c','#6b4430',0);const q=P(bx+bw*.78,by+bd*.23,h+W*.2);scr(c,()=>smoke(c,q[0],q[1],S,t,'#e8e8e8',.4))});
  for(let k=0;k<3;k++){const tx=x+W*(.22+k*.28),ty=y+W*.76;D.add(tx,ty,()=>{Ci(c,tx,ty,W*.05,'#f4f4f4');seg(c,P(tx,ty,0),P(tx,ty,W*.2),'#888',Math.max(.8,S*.012));const q=P(tx,ty,W*.2);scr(c,()=>{c.fillStyle=['#e5484d','#3fb85c','#f5c518'][k];c.beginPath();c.ellipse(q[0],q[1],W*.1,W*.04,0,0,7);c.fill()})})}D.run();
}
