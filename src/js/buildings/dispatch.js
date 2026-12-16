// one big building on a combined lot, drawn from the lot's top-left corner
const TL={'1x2':[[.12,.5,.76,.42,1]],'2x1':[[.06,.3,.4,.6,1],[.54,.4,.4,.5,.75]],'2x2':[[.08,.5,.5,.42,1.25],[.64,.62,.3,.3,.8]],
 '2x3':[[.08,.2,.5,.26,1],[.5,.68,.42,.26,1.35]],'3x2':[[.05,.45,.3,.45,1],[.38,.5,.3,.42,1.45],[.72,.55,.24,.35,.8]],
 '3x3':[[.06,.25,.3,.24,.9],[.38,.62,.3,.3,1.6],[.72,.4,.24,.26,1.1]],'4x4':[[.06,.2,.26,.22,1],[.68,.2,.26,.2,1.1],[.06,.7,.24,.22,1.2],[.38,.6,.28,.32,2.1],[.72,.72,.22,.2,.9]]};
// big high-density lots: a few towers set in open space with lawns, trees, a plaza, fountain, sculpture and people
const TL2={'2x3':[[[.1,.06,.5,.28,1.2],[.5,.64,.4,.28,1.5]],[[.25,.36,.5,.3,1.7]]],
 '3x2':[[[.06,.1,.28,.42,1],[.6,.48,.32,.42,1.5]],[[.36,.3,.3,.45,1.8],[.06,.62,.2,.3,.7]]],
 '3x3':[[[.08,.08,.28,.28,1.1],[.6,.56,.3,.3,1.7]],[[.36,.36,.3,.3,2]],[[.08,.56,.26,.34,1.2],[.56,.08,.34,.26,1.4],[.64,.64,.24,.24,.9]]],
 '4x4':[[[.08,.08,.24,.24,1.2],[.66,.1,.24,.22,1],[.38,.56,.26,.3,2.3]],[[.08,.6,.22,.3,1.3],[.6,.6,.3,.3,1.8],[.4,.1,.22,.22,1.4]],[[.38,.38,.24,.24,2.6]]]};
/* keeps towers from getting absurdly tall: anything above 2 squares high grows only half as fast, so the tallest are about 40% lower */
function tallK(h,S){const k=S*2;return Math.min(h<=k?h:k+(h-k)*.5,CAPH)}
let CAPH=Infinity;
const HCAP=area=>1.3+(Math.sqrt(area)-1)*1.6,capLot=(area,S)=>{CAPH=S*HCAP(area)};
function bld(c,k,x,y,S,t,id=-1,Wo=0){bld0(c,k,x,y,S,t,id,Wo);if(t&&SVCL[k]&&S>=26){const W=Wo||S*((id>=0&&blds[id]?.t===k&&blds[id].s)||B[k].s),m0=CURM;try{SVCL[k](c,x,y,W,S,t,id)}finally{if(m0)setM(c,m0)}}}
/* life round the city services: officers on foot and a bike patrol at the police station, firefighters washing the engine and drilling with a hose, an air ambulance landing on the clinic roof, kids at play time in the schoolyard, story time on the library lawn, a guided tour queueing at the museum */
const SVCL={
 police:(c,x,y,W,S,t,id)=>{const X=f=>x+W*f,Y=f=>y+W*f;for(let k=0;k<2;k++){const u=((t*.03*(k?1:-1)+k*.5)%1+1)%1;zPpl(c,X(.06+u*.5),Y(.96),S*.85,'#1f3f8a')}
  {const an=t*.35+(id||0),bx=X(.33)+Math.cos(an)*W*.3,by2=Y(.8)+Math.sin(an)*W*.06;for(const o of [-.02,.02])sdot(c,P(bx+o*S,by2,S*.015),Math.max(1,S*.016),'#2b2f36');seg(c,P(bx-S*.02,by2,S*.03),P(bx+S*.02,by2,S*.03),'#2f5ec4',Math.max(1,S*.012));zPpl(c,bx,by2,S*.6,'#1f3f8a');sdot(c,P(bx,by2,S*.14),Math.max(1,S*.012),(t*4|0)%2?'#3d8bfd':'#e5484d')}},
 firest:(c,x,y,W,S,t,id)=>{const X=f=>x+W*f,Y=f=>y+W*f,home=Math.sin(t*.25)<=.2;if(!home)return;
  const ph=Math.sin(t*.4+(id||0));for(const [fx,col] of [[.25,'#f5c518'],[.55,'#2b2f36']])zPpl(c,X(fx),Y(.9),S*.85,col);
  if(ph>.2){const a=[X(.55),Y(.9),S*.08],b=[X(.85),Y(.25),W*.5];for(let k=0;k<12;k++){const u=((k/12+t*.8)%1),q=P(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u+Math.sin(u*Math.PI)*W*.18);sdot(c,q,Math.max(1,S*.018*(1-u*.4)),'rgba(170,215,255,.9)')}}
  else{for(let k=0;k<6;k++){const an=t*3+k;sdot(c,P(X(.3)+Math.cos(an)*S*.06,Y(.88),S*(.05+.05*Math.abs(Math.sin(an)))),Math.max(1,S*.014),'rgba(220,240,255,.9)')}}
  const dx=X(.7)+Math.sin(t*.6)*W*.06;sdot(c,P(dx,Y(.93),S*.03),Math.max(1.2,S*.025),'#ffffff');sdot(c,P(dx+S*.03,Y(.93),S*.05),Math.max(1,S*.016),'#ffffff');sdot(c,P(dx-S*.005,Y(.93),S*.035),Math.max(.8,S*.01),'#2b2f36')},
 clinic:(c,x,y,W,S,t,id)=>{const X=f=>x+W*f,Y=f=>y+W*f,h=W*.62,ph=((t*.04+(id||0)*.13)%1+1)%1;if(ph>.9)return;const z=ph<.3?h+W*.9*(1-ph/.3):ph<.6?h+W*.02:h+W*.9*((ph-.6)/.3),hx=X(.33)+(ph<.3?(1-ph/.3)*W*.5:ph>.6?-(ph-.6)/.3*W*.5:0),hy=Y(.33);
  box3(c,hx-W*.07,hy-W*.035,W*.14,W*.07,z,W*.06,'#ffffff','#e5484d',0);seg(c,P(hx+W*.07,hy,z+W*.04),P(hx+W*.17,hy,z+W*.05),'#e5484d',Math.max(1,S*.02));const r=P(hx,hy,z+W*.08),an=t*25;scr(c,()=>{c.strokeStyle='rgba(40,45,52,.8)';c.lineWidth=Math.max(1,S*.015);c.beginPath();c.moveTo(r[0]-Math.cos(an)*W*.14,r[1]-Math.sin(an)*W*.04);c.lineTo(r[0]+Math.cos(an)*W*.14,r[1]+Math.sin(an)*W*.04);c.stroke()});
  sdot(c,P(hx,hy,z+W*.065),Math.max(1,S*.015),(t*4|0)%2?'#e5484d':'#ffffff')},
 school:(c,x,y,W,S,t,id)=>{const X=f=>x+W*f,Y=f=>y+W*f;if(Math.sin(t*.12+(id||0))<-.2||NIGHT)return;for(let k=0;k<7;k++){const an=t*(.6+k*.07)+k*.9,px=X(.74)+Math.cos(an)*W*.15,py=Y(.24)+Math.sin(an*1.3)*W*.1;zPpl(c,px,py,S*.6,CROWD[(k+3)%CROWD.length])}
  const bx=X(.74)+Math.sin(t*.9)*W*.12,by2=Y(.24)+Math.cos(t*.7)*W*.08;sdot(c,P(bx,by2,S*.02+Math.abs(Math.sin(t*4))*S*.12),Math.max(1.2,S*.022),'#ffffff')},
 library:(c,x,y,W,S,t,id)=>{const X=f=>x+W*f,Y=f=>y+W*f,cx=X(.85),cy=Y(.9);if(!NIGHT&&Math.sin(t*.1+(id||0))>-.3){zPpl(c,cx,cy-S*.08,S*.85,'#7a5cd6');sdot(c,P(cx+S*.02,cy-S*.08,S*.09),Math.max(1,S*.02),'#e5484d');for(let k=0;k<4;k++){const an=Math.PI*.15+k*.25;zPpl(c,cx+Math.cos(an)*S*.14-S*.07,cy+Math.sin(an)*S*.06,S*.5,CROWD[(k+1)%CROWD.length])}}
  for(let k=0;k<2;k++){const u=((t*.025*(k?1:-1)+k*.4)%1+1)%1;zPpl(c,X(.08+u*.6),Y(.97),S*.85,CROWD[(k+5)%CROWD.length])}},
 museum:(c,x,y,W,S,t,id)=>{const X=f=>x+W*f,Y=f=>y+W*f;if(NIGHT)return;const gx=X(.3)+Math.sin(t*.2)*W*.1,gy=Y(.8);zPpl(c,gx,gy,S*.85,'#3fb85c');const b=P(gx+S*.03,gy,S*.32);seg(c,P(gx+S*.03,gy,S*.1),b,'#8a5a3c',Math.max(1,S*.012));scr(c,()=>{c.fillStyle='#f5c518';c.fillRect(b[0],b[1],S*.07,S*.045)});
  for(let k=0;k<6;k++)zPpl(c,gx-S*(.08+k*.06),gy+S*((k%2)*.04),S*.8,CROWD[(k+2)%CROWD.length]);
  if(Math.sin(t*.08+(id||0))>.5){const vx=X(.55),vy=Y(.92);box3(c,vx,vy,W*.35,W*.1,S*.02,W*.12,'#3d8bfd','#2f6fd0',0);faceDo(c,vx,vy,W*.35,W*.1,()=>{c.fillStyle='#bfe0f5';for(let q=0;q<5;q++)c.fillRect(vx+W*(.02+q*.065),vy+W*.1-W*.11,W*.05,W*.04)})}}};
function bld0(c,k,x,y,S,t,id=-1,Wo=0){const W=Wo||S*((id>=0&&blds[id]?.t===k&&blds[id].s)||B[k].s);
 switch(k){
case 'coal':return drawCoalPlantBuilding(c,x,y,W,S,t);
case 'wind':return drawWindTurbineBuilding(c,x,y,W,t);
case 'nuclear':nuke3d(c,x,y,W,S,t);break;
case 'solar':return drawSolarPlantBuilding(c,x,y,W,S,t,k);
case 'pump':return drawPumpStationBuilding(c,x,y,W,S,t);
case 'sewage':return drawTreatmentPlantBuilding(c,x,y,W,S,t,k);
case 'dump':return drawLandfillBuilding(c,x,y,W,S,t,k);
case 'recycle':return drawRecyclingCenterBuilding(c,x,y,W,S,t,k);
case 'police':return drawPoliceBuilding(c,x,y,W,S,t,k);
case 'firest':return drawFireStationBuilding(c,x,y,W,S,t,k);
case 'clinic':return drawClinicBuilding(c,x,y,W,S,t);
case 'school':return drawSchoolBuilding(c,x,y,W,S,t);
case 'library':return drawLibraryBuilding(c,x,y,W,S,k);
case 'museum':return drawMuseumBuilding(c,x,y,W,k);
case 'univ':return drawUniversityBuilding(c,x,y,W,S,t,k);
case 'park':return drawParkBuilding(c,x,y,W,t,id,k);
case 'playground':return drawPlaygroundBuilding(c,x,y,W,t);
case 'fountain':return drawFountainBuilding(c,x,y,W,t,k);
case 'restaurant':return drawRestaurantBuilding(c,x,y,W,S,t,k);
case 'pool':return drawPoolBuilding(c,x,y,W,t,k);
case 'lawn':
case 'grove':return drawGroveOrLawnBuilding(c,x,y,W,S,k);
case 'monument':return drawMonumentBuilding(c,x,y,W,S);
case 'meadow':return drawMeadowBuilding(c,x,y,W,S,t,k);
case 'rosegarden':return drawRosegardenBuilding(c,x,y,W,k);
case 'formal':return drawFormalBuilding(c,x,y,W,k);
case 'ballfield':return drawBallfieldBuilding(c,x,y,W,k);
case 'track':return drawTrackBuilding(c,x,y,W,S,t,k);
case 'rink':return drawRinkBuilding(c,x,y,W,t,k);
case 'zoo':return drawZooBuilding(c,x,y,W,S,t,k);
case 'theme':return drawThemeParkBuilding(c,x,y,W,S,t,k);
case 'casino':return drawCasinoBuilding(c,x,y,W,S,t,k);
case 'stadium':return drawStadiumBuilding(c,x,y,W,S,t,k);
case 'seaport':return drawSeaportBuilding(c,x,y,W,S,t,k);
case 'airport':return drawAirportBuilding(c,x,y,W,t,k);
case 'station':return drawStationBuilding(c,x,y,W,S,t,id,k);
}}
