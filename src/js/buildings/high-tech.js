/* tech campus buildings: a crisp roof rim, rooftop cooling units with fans, solar panels and an antenna, glass mullions, a lit entrance with a canopy and a company logo */
function techBox(c,x,y,w,d,z0,h){const sd=((x*7+y*13)|0)&1023,top=z0+h,e2=S*.015,pc2='#eef1f4',ps2='#c9ced3';drawBoxFaces(c,x,y,w,e2,top,e2,pc2,ps2,0);drawBoxFaces(c,x,y,e2,d,top,e2,pc2,ps2,0);drawBoxFaces(c,x+w-e2,y,e2,d,top,e2,pc2,ps2,0);drawBoxFaces(c,x,y+d-e2,w,e2,top,e2,pc2,ps2,0);
 faceDo(c,x,y,w,d,()=>{const fy=y+d-z0;c.fillStyle='rgba(255,255,255,.28)';const n=Math.max(2,Math.round(w/(S*.09)));for(let k=1;k<n;k++)c.fillRect(x+w*k/n,fy-h,Math.max(.5,S*.007),h);
  const ex=x+w*(.35+.3*((sd>>2)&1)),ew=Math.min(S*.16,w*.3),eh=Math.min(S*.14,h*.5);c.fillStyle='#2b3a4a';c.fillRect(ex,fy-eh,ew,eh);c.fillStyle='rgba(255,233,168,.85)';c.fillRect(ex+ew*.12,fy-eh*.8,ew*.76,eh*.8);c.fillStyle='#ffffff';c.fillRect(ex-ew*.15,fy-eh-S*.02,ew*1.3,S*.02);
  if(h>S*.3){const cols=['#3d8bfd','#1fb5b0','#7a5cd6','#e5484d','#3fb85c','#f28c28'],cc=cols[sd%cols.length],lx=x+w*.08,ly=fy-h*.92,ls=Math.min(S*.09,h*.1);c.fillStyle=cc;c.beginPath();c.arc(lx+ls/2,ly+ls/2,ls/2,0,7);c.fill();c.fillStyle='#ffffff';c.beginPath();c.arc(lx+ls/2,ly+ls/2,ls/4,0,7);c.fill();c.fillStyle=cc;c.fillRect(lx+ls*1.2,ly+ls*.25,Math.min(w*.3,S*.3),ls*.5)}});
 const big=w*d>S*S*.12;for(let k=0;k<(big?2:1);k++){const ux=x+w*(.15+k*.35),uy=y+d*.2;drawBoxFaces(c,ux,uy,S*.12,S*.1,top,S*.05,'#dfe3e7','#aeb5bc',0);const fp=P(ux+S*.06,uy+S*.05,top+S*.05);scr(c,()=>{c.fillStyle='#4a4e57';c.beginPath();c.ellipse(fp[0],fp[1],S*.035,S*.02,0,0,7);c.fill();const an=Date.now()/120+k;c.strokeStyle='#c9ced3';c.lineWidth=Math.max(.6,S*.008);c.beginPath();c.moveTo(fp[0]+Math.cos(an)*S*.03,fp[1]+Math.sin(an)*S*.017);c.lineTo(fp[0]-Math.cos(an)*S*.03,fp[1]-Math.sin(an)*S*.017);c.stroke()})}
 if(w>S*.4&&d>S*.3){const n=Math.min(4,Math.floor(w/(S*.16)));for(let k=0;k<n;k++)drawBoxFaces(c,x+w*.15+k*S*.15,y+d*.55,S*.12,Math.min(d*.3,S*.16),top+S*.01,S*.012,'#2b4c86','#1d3560',0)}
 if(h>S*.6){const ap=x+w*.85,aq=y+d*.25;seg(c,P(ap,aq,top),P(ap,aq,top+S*.35),'#9aa3ab',Math.max(.8,S*.015));if(((Date.now()/700)|0)%2)sdot(c,P(ap,aq,top+S*.37),Math.max(1.2,S*.025),'#ff3b30')}}
/* tech campus grounds along the front edges: a path with lamps, a company sign and flags, bike racks, benches, flower beds and staff walking */
function techYard(c,a,x,y,W,H,S,t){const fy=y+H-S*.11,fx=x+W-S*.11,lw2=Math.max(.8,S*.015);Rc(c,x+S*.1,fy-S*.04,W-S*.2,S*.08,'#e9e4da');Rc(c,fx-S*.04,y+S*.1,S*.08,H-S*.2,'#e9e4da');
 const nl=Math.max(2,Math.round(W/S));for(let k=0;k<nl;k++)uLamp(c,x+S*.25+k*(W-S*.5)/Math.max(1,nl-1),fy+S*.06,S,t);const nr=Math.max(2,Math.round(H/S));for(let k=0;k<nr;k++)uLamp(c,fx+S*.06,y+S*.25+k*(H-S*.5)/Math.max(1,nr-1),S,t);
 for(let k=0;k<Math.max(2,Math.round(W/S*1.2));k++){const bx=x+S*.4+k*S*.85;if(bx>x+W-S*.6)break;RR(c,bx,fy-S*.17,S*.3,S*.08,S*.03,'#6fbf4f');for(let q=0;q<4;q++)sdot(c,P(bx+S*.04+q*S*.07,fy-S*.13,S*.02),Math.max(1,S*.02),['#e5484d','#f5c518','#ffffff','#c86bd6'][(q+k)%4])}
 const sx=x+W-S*.55,sy=y+H-S*.3;box3(c,sx,sy,S*.34,S*.06,0,S*.14,'#f2f4f6','#c9ced3',0);faceDo(c,sx,sy,S*.34,S*.06,()=>{const cc=['#3d8bfd','#1fb5b0','#7a5cd6','#e5484d','#3fb85c'][a%5];c.fillStyle=cc;c.beginPath();c.arc(sx+S*.07,sy+S*.06-S*.07,S*.035,0,7);c.fill();c.fillRect(sx+S*.13,sy+S*.06-S*.09,S*.17,S*.025);c.fillStyle='#8a939c';c.fillRect(sx+S*.13,sy+S*.06-S*.055,S*.12,S*.015)});
 for(let k=0;k<3;k++){const px=x+W-S*.9+k*S*.1,py=y+H-S*.25,h=S*.55,b=P(px,py,h),col=['#3d8bfd','#e5484d','#3fb85c'][(a+k)%3];seg(c,P(px,py,0),b,'#c9ced3',lw2);scr(c,()=>{const wv=Math.sin(t*3+k)*S*.02;c.fillStyle=col;c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[0]+S*.14,b[1]+S*.02+wv);c.lineTo(b[0]+S*.14,b[1]+S*.1+wv);c.lineTo(b[0],b[1]+S*.08);c.fill()})}
 const rx=x+S*.2,ry=y+H-S*.32;for(let k=0;k<4;k++){const px=rx+k*S*.07;seg(c,P(px,ry,0),P(px,ry,S*.06),'#555',lw2);if(hh(a+k,730)<.7)scr(c,()=>{const p=P(px,ry+S*.03,S*.04);c.strokeStyle=['#e5484d','#3d8bfd','#2b2f36','#3fb85c'][(a+k)%4];c.lineWidth=lw2;c.beginPath();c.arc(p[0]-S*.03,p[1],S*.025,0,7);c.arc(p[0]+S*.03,p[1],S*.025,0,7);c.stroke()})}
 uBench(c,x+W*.5,fy-S*.06,S);uBench(c,fx-S*.06,y+H*.5,S);
 const np=Math.max(3,Math.round((W+H)/S));for(let k=0;k<np;k++){const sp=.03+hh(a+k,731)*.03,u=(t*sp+hh(a+k,732))%1,L=W+H-S*.4,dd=u*L*(k%2?1:-1),d2=((dd%L)+L)%L;let px,py;if(d2<W-S*.2){px=x+S*.1+d2;py=fy}else{px=fx;py=y+H-S*.1-(d2-(W-S*.2))}
  const b=P(px,py,0),col=['#2b2f36','#3d8bfd','#ffffff','#7a5cd6','#e5484d','#8a939c'][(a+k)%6];scr(c,()=>{c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(b[0],b[1],S*.03,S*.015,0,0,7);c.fill();c.fillStyle=col;c.fillRect(b[0]-S*.02,b[1]-S*.1,S*.04,S*.08);c.fillStyle='#e8b88a';c.beginPath();c.arc(b[0],b[1]-S*.12,S*.022,0,7);c.fill()})}}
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
function drawTechCampus(c,a,x,y,W,H,S,l,t){IHD=3;try{drawCampusLayout(c,a,x,y,W,H,S,l,t)}finally{IHD=0}if(W>=S*2||H>=S*2)techYard(c,a,x,y,W,H,S,t)}
function drawCampusLayout(c,a,x,y,W,H,S,l,t){const pc=(k,A)=>A[(hh(a,k)*A.length)|0],gl=pc(204,TGLASS),wl=pc(205,IWALL),ac=pc(206,IACC),rf=pc(207,IROOF2),lw2=Math.max(.8,S*.015),D=createDrawQueue(),X=f=>x+W*f,Y=f=>y+H*f,
 m=Math.min(W,H),k=Math.sqrt(W*H)/S,h0=S*(.32+l*.1)*(1+k*.08),th=(hh(a,208)*14)|0;
 lotSurface(c,x+S*.03,y+S*.03,W-S*.06,H-S*.06,'#cfd8cc');
 const wing=(fx,fy,fw,fd,h,green)=>D.add(X(fx+fw/2),Y(fy+fd/2),()=>{box3(c,X(fx),Y(fy),W*fw,H*fd,0,h,rf,gl,1);owins(c,X(fx),Y(fy),W*fw,H*fd,0,h,1,shade(gl,-.18));if(green)box3(c,X(fx)+S*.03,Y(fy)+S*.03,W*fw-S*.06,H*fd-S*.06,h,S*.02,'#7fcf5f','#5fae4a',0)});
 const cars=(fx,fy,fw,fd)=>{Rc(c,X(fx),Y(fy),W*fw,H*fd,'#8a8f96');const n=Math.max(2,Math.round(W*fw/(S*.16)));for(let r=0;r<2;r++)for(let q=0;q<n;q++)if(hh(a,240+q+r*20)<.75)D.add(X(fx)+W*fw*(q+.5)/n,Y(fy)+H*fd*(.3+r*.4),()=>miniCar(c,X(fx)+W*fw*(q+.2)/n,Y(fy)+H*fd*(.15+r*.45),S*.1,S*.06,CARC[(q*3+r*5+a)%CARC.length],0))};
 const site={c,a,x,y,W,H,S,l,t,pc,gl,wl,ac,rf,lw2,D,X,Y,m,k,h0,th,wing,cars};
 if(th>=10&&th<=13)buildingTint=null;
 switch(th){
case 0: drawHeadquartersCampus(site);break;
case 1: drawChipFabCampus(site);break;
case 2: drawCarFactoryCampus(site);break;
case 3: drawDataCenterCampus(site);break;
case 5: drawBiotechCampus(site);break;
case 6: drawAerospaceCampus(site);break;
case 7: drawBatteryPlantCampus(site);break;
case 8: drawRoboticsCampus(site);break;
case 9: drawStudioCampus(site);break;
case 10: drawRocketWorksCampus(site);break;
case 11: drawVerticalFarmCampus(site);break;
case 12: drawFusionLabCampus(site);break;
case 13: drawTurbineWorksCampus(site);break;
default: drawResearchParkCampus(site);break;
}
D.run()}
/* four more single-square clean-tech kinds: a startup with solar canopies and car chargers, an AI server hall with spinning fans, a drone delivery hub and a 3D-printing workshop */
function drawSpecializedTechCell(c,bx,by,bw,bd,S,t,sd,l,v){const T0=buildingTint;buildingTint=null;const D=createDrawQueue(),X=f=>bx+bw*f,Y=f=>by+bd*f,pc=(k,A)=>A[(hh(sd,k)*A.length)|0],gl=pc(204,TGLASS),ac=pc(206,IACC),rf=pc(207,IROOF2),h=S*(.3+l*.1),lw=Math.max(.8,S*.015);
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
 D.run();buildingTint=T0}
/* one clean-tech building: glass offices, biotech lab, data centre, battery farm, chip fab, robot plant, wind-turbine works, electric car plant, research tower or vertical farm */
function techV(i){const x=i%COLS,y=(i/COLS)|0,near=new Set();for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){if(!a&&!b)continue;const j=T(x+a,y+b);if(j>=0&&kind[j]===3&&zt[j]===3&&tech[j]&&lw[anc[j]]*lh[anc[j]]===1)near.add((hh(j*7+3,201)*14)|0)}
 return pickAvoid(i*7+3,201,14,near)}
/* roll a variant 0..n-1, re-rolling (up to 8 times) while it is in 'used'; a clash is kept 15% of the time */
function pickAvoid(sd,k,n,used){let v=(hh(sd,k)*n)|0;for(let r=1;r<8&&used.has(v)&&hh(sd,k+500+r)>=.15;r++)v=(hh(sd,k+r*13)*n)|0;return v}
function drawTechCell(c,bx,by,bw,bd,S,t,sd,l,big,vF){const v=vF!=null?vF:big?[0,8,4,7][(hh(sd,203)*4)|0]:(hh(sd,201)*14)|0;if(v>=10){drawSpecializedTechCell(c,bx,by,bw,bd,S,t,sd,l,v);return}const pc=(k,A)=>A[(hh(sd,k)*A.length)|0],gl=pc(204,TGLASS),wl=pc(205,IWALL),ac=pc(206,IACC),rf=pc(207,IROOF2),lw=Math.max(.8,S*.015),D=createDrawQueue(),X=f=>bx+bw*f,Y=f=>by+bd*f,u=Math.min(bw,bd)/S;
 if(v===1){drawIndustrialFacilities(c,'lab',bx,by,bw,bd,S,t,sd,l);return}if(v===2){drawIndustrialFacilities(c,'data',bx,by,bw,bd,S,t,sd,l);return}if(v===5){drawIndustrialModule(c,'robot',bx,by,bw,bd,S,t,sd,l);return}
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
