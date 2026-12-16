function zGround(c,C,i,px,py,S){if(!C.stage){const [f,s2]=ZEM[C.type];Rc(c,px,py,S+.5,S+.5,f);c.strokeStyle=s2;c.lineWidth=Math.max(1,S*.06);c.setLineDash([S*.15,S*.1]);setM(c,GM);c.strokeRect(px+S*.12,py+S*.12,S*.76,S*.76);c.setLineDash([]);CURM=null;return}
 const [g,p]=ZGR[C.type];Rc(c,px,py,S+.5,S+.5,g);const b=C.bAt.get(i);if(b&&b.on)return;
 if(C.mainP&&C.mainP.has(i)){Rc(c,px,py,S+.5,S+.5,'#e9dcb8');const x=i%COLS,y=(i/COLS)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const j=T(x+dx,y+dy);if(j>=0&&C.mainP.has(j))continue;Rc(c,dx>0?px+S*.94:px,dy>0?py+S*.94:py,dx?S*.06:S+.5,dy?S*.06:S+.5,'#7fc65a')}if((x+y)%2)Rc(c,px+S*.3,py+S*.3,S*.4,S*.4,'#e2d2a8');return}const x=i%COLS,y=(i/COLS)|0,inn=(dx,dy)=>{const j=T(x+dx,y+dy);return j>=0&&PCI[j]===PCI[i]};
 Rc(c,px+S*.38,py+S*.38,S*.24,S*.24,p);if(inn(1,0))Rc(c,px+S*.5,py+S*.38,S*.5+.5,S*.24,p);if(inn(-1,0))Rc(c,px,py+S*.38,S*.5,S*.24,p);if(inn(0,1))Rc(c,px+S*.38,py+S*.5,S*.24,S*.5+.5,p);if(inn(0,-1))Rc(c,px+S*.38,py,S*.24,S*.5,p)}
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
function zMod(c,tp,v,x,y,W,S,t,sd){const D=DS(),X=f=>x+W*f,Y=f=>y+W*f,lw2=Math.max(.8,S*.015);
 if(tp>=8){if(tp===11&&v>=12)utilMod(c,10,v-12,x,y,W,S,t,sd,D,X,Y);else utilMod(c,tp,v,x,y,W,S,t,sd,D,X,Y);D.run();return}
 if(tp===6){zCasinoMod(c,v,x,y,W,S,t,sd,D,X,Y);D.run();return}
 if(tp===7){zStadMod(c,v,x,y,W,S,t,sd,D,X,Y);D.run();return}
 if(tp===3){if(drawUniversityModule(c,tp,v,x,y,W,S,t,sd,D,X,Y,lw2)===false)return}
 else if(tp===4){Rc(c,X(.03),Y(.03),W*.94,W*.94,'#cfae55');yardFence(c,x,y,W,W,S,5,X(.4),X(.6));zZooMod(c,v,x,y,W,S,t,sd,D,X,Y)}
 else{if(drawThemeParkModule(c,tp,v,x,y,W,S,t,sd,D,X,Y,lw2)===false)return}
 D.run()}
