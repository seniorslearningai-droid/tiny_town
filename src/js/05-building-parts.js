// ---------- building variety library ----------
let DEFQ=null,PQ=[],DEFD=new Set();
const DS=()=>{const L=[];return {add:(px,py,fn)=>L.push([GM[1]*px+GM[3]*py,L.length,fn]),run:()=>{if(DEFQ){const tn=TINT;for(const p of L)DEFQ.push({d:p[0],k:DEFQ.length,fn:p[2],tint:tn,gm:GM,ageFactor:AGEF,salt:HSALT});return}L.sort((u,v)=>u[0]-v[0]||u[1]-v[1]);for(const p of L)p[2]()}}};
function runQ(c,q){BOXES=[];BBM=null;TINT=q.tint;CURM=null;if(q.gm)setG(q.gm);setM(c,GM);
 const prevAge=AGEF,prevSalt=HSALT;
 try{AGEF=q.ageFactor??prevAge;HSALT=q.salt??prevSalt;q.fn()}finally{AGEF=prevAge;HSALT=prevSalt}
 BOXES=[];BBM=null;TINT=null;setM(c,GM)}
const tc_=col=>TINT&&col[0]==='#'?mix(col,TINT,.3):col;
// upright cylinder (tanks, silos, chimneys); optional dome
function cyl(c,px,py,r,h,col,dome=0,z0=0){cylo(c,px,py,r,h,col,dome,z0);const m0=CURM;if(IHD===1&&r>=S*.05&&h>=S*.18){IHD=2;try{hvyCyl(c,px,py,r,h,z0)}finally{IHD=1;if(m0)setM(c,m0)}}}
function hvyBox(c,x,y,w,d,z0,h){const sd=((x*7+y*13)|0)&1023;{const e2=S*.018,pc2='#8a8f96',ps2='#6f747a';box3o(c,x,y,w,e2,z0+h,e2,pc2,ps2,0);box3o(c,x,y,e2,d,z0+h,e2,pc2,ps2,0);box3o(c,x+w-e2,y,e2,d,z0+h,e2,pc2,ps2,0);box3o(c,x,y+d-e2,w,e2,z0+h,e2,pc2,ps2,0)}
 faceDo(c,x,y,w,d,()=>{const fy=y+d-z0;c.fillStyle='rgba(140,80,40,.16)';for(let k=0;k<3;k++){const rx=x+w*(.15+.3*k+.05*((sd>>k)&1));c.fillRect(rx,fy-h*.78,Math.max(1,S*.02),h*(.25+.1*k))}
  if(h>S*.2)for(let k=0;k<2;k++){const fx=x+w*(.55+k*.14),fz=fy-h*.62,fr=Math.min(S*.035,h*.09);c.fillStyle='#4a4e57';c.beginPath();c.arc(fx,fz,fr,0,7);c.fill();const an=Date.now()/150+k;c.strokeStyle='#9aa0a8';c.lineWidth=Math.max(.6,fr*.3);c.beginPath();c.moveTo(fx+Math.cos(an)*fr*.8,fz+Math.sin(an)*fr*.8);c.lineTo(fx-Math.cos(an)*fr*.8,fz-Math.sin(an)*fr*.8);c.moveTo(fx+Math.sin(an)*fr*.8,fz-Math.cos(an)*fr*.8);c.lineTo(fx-Math.sin(an)*fr*.8,fz+Math.cos(an)*fr*.8);c.stroke()}
  if(h>S*.32&&w>S*.35){const sx=x+w*.68,sw=w*.16,fl=Math.max(2,Math.round(h/(S*.14)));c.strokeStyle='#3f444b';c.lineWidth=Math.max(.7,S*.012);c.beginPath();for(let k=0;k<fl;k++){const z1=fy-h*k/fl,z2=fy-h*(k+1)/fl;k%2?(c.moveTo(sx+sw,z1),c.lineTo(sx,z2)):(c.moveTo(sx,z1),c.lineTo(sx+sw,z2));c.moveTo(sx-S*.01,z2);c.lineTo(sx+sw+S*.01,z2)}c.stroke()}
  if(w>S*.3){c.fillStyle='#c9ced3';const ax=x+w*.3,az=fy-h*.4;c.fillRect(ax,az,S*.07,S*.05);c.fillStyle='#7d868f';for(let k=0;k<3;k++)c.fillRect(ax+S*.01,az+S*.01+k*S*.013,S*.05,Math.max(.5,S*.006))}});
 faceDo(c,x,y,w,d,()=>{const fy=y+d-z0;c.fillStyle='rgba(0,0,0,.10)';for(let k=1;k<w/(S*.045);k++)c.fillRect(x+k*S*.045,fy-h,Math.max(.5,S*.008),h);
  if(h>S*.22){c.fillStyle='rgba(205,228,242,.9)';const n=Math.max(2,Math.round(w/(S*.12)));for(let k=0;k<n;k++)c.fillRect(x+w*(k+.2)/n,fy-h*.86,w*.55/n,h*.08)}
  c.fillStyle='#f5c518';c.fillRect(x,fy-S*.03,w,S*.03);c.fillStyle='#2b2f36';for(let k=0;k<w/(S*.05);k++)c.fillRect(x+k*S*.05,fy-S*.03,S*.02,S*.03);
  c.strokeStyle='#4a4e57';c.lineWidth=Math.max(.6,S*.01);const lx=x+w*.9;c.beginPath();c.moveTo(lx,fy);c.lineTo(lx,fy-h);c.moveTo(lx+S*.03,fy);c.lineTo(lx+S*.03,fy-h);for(let k=1;k<h/(S*.035);k++){c.moveTo(lx,fy-k*S*.035);c.lineTo(lx+S*.03,fy-k*S*.035)}c.stroke()});
 faceDo(c,x,y,w,d,()=>{const fy=y+d-z0;c.fillStyle='rgba(60,64,70,.7)';for(const f of [0,1])c.fillRect(x+(f?w-S*.02:S*.005),fy-h,Math.max(.8,S*.015),h);
  if(w>S*.45&&h>S*.2){const cols=['#1f5fbf','#c0392b','#2f7a4a','#e8a91c','#5b3fa0','#14808a'],cc=cols[sd%cols.length],sw=Math.min(w*.4,S*.4),sx=x+w*.1,sy=fy-h*.72;c.fillStyle=cc;c.fillRect(sx,sy,sw,h*.14);c.fillStyle='#ffffff';c.beginPath();c.arc(sx+h*.07,sy+h*.07,h*.045,0,7);c.fill();c.fillRect(sx+h*.15,sy+h*.04,sw-h*.2,h*.025);c.fillRect(sx+h*.15,sy+h*.085,(sw-h*.2)*.6,h*.02)}});
 if(w*d>S*S*.18){const n=Math.max(2,Math.round(w/(S*.18)));for(let k=0;k<n;k++)box3o(c,x+w*(k+.3)/n,y+d*.3,w*.4/n,d*.4,z0+h,S*.012,'#bfe0f5','#9cc3d8',0)}
 for(let k=0;k<(w*d>S*S*.15?2:1);k++){const vx=x+w*(.25+k*.4),vy=y+d*(.35+.2*(k%2));cyl(c,vx,vy,S*.03,S*.05,'#9aa0a8',1,z0+h);if(k===0){const tt=Date.now()/1000;for(let q=0;q<3;q++){const p=(tt*.35+q/3+sd*.01)%1;c.globalAlpha=(1-p)*.55;sdot(c,P(vx+p*S*.06,vy,z0+h+S*.07+p*S*.35),Math.max(1.5,S*(.03+p*.06)),'#ffffff')}c.globalAlpha=1}}
 if(w*d>S*S*.2)box3o(c,x+w*.55,y+d*.15,S*.14,S*.1,z0+h,S*.06,'#b9bcc0','#8a939c',0)}
function hvyCyl(c,px,py,r,h,z0){const cp=P(px,py,z0),ring=z=>{const pts=[];for(let k=0;k<=24;k++){const a=k/24*6.283;pts.push(P(px+Math.cos(a)*r,py+Math.sin(a)*r,z))}return pts};
 scr(c,()=>{c.strokeStyle='rgba(0,0,0,.22)';c.lineWidth=Math.max(.6,S*.012);for(let q=1;q<4;q++){const pts=ring(z0+h*q/4),cy=P(px,py,z0+h*q/4)[1];c.beginPath();let on=0;for(const p of pts){if(p[1]>=cy-.5){on?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]);on=1}else on=0}c.stroke()}
  let fp=null,bestY=-1e9;for(let k=0;k<24;k++){const a=k/24*6.283,p=P(px+Math.cos(a)*r,py+Math.sin(a)*r,z0);if(p[1]>bestY){bestY=p[1];fp=[px+Math.cos(a+.5)*r,py+Math.sin(a+.5)*r]}}
  const b0=P(fp[0],fp[1],z0),b1=P(fp[0],fp[1],z0+h);c.strokeStyle='#4a4e57';c.lineWidth=Math.max(.6,S*.012);c.beginPath();c.moveTo(b0[0]-S*.015,b0[1]);c.lineTo(b1[0]-S*.015,b1[1]);c.moveTo(b0[0]+S*.015,b0[1]);c.lineTo(b1[0]+S*.015,b1[1]);c.stroke();
  if(h>S*.4&&r>=S*.07){const gz=z0+h*.55,g=[];for(let k=0;k<=24;k++){const a=k/24*6.283;g.push(P(px+Math.cos(a)*(r+S*.03),py+Math.sin(a)*(r+S*.03),gz))}const gcy=P(px,py,gz)[1];c.strokeStyle='#5a6068';c.lineWidth=Math.max(1,S*.022);c.beginPath();let on=0;for(const p of g){if(p[1]>=gcy-.5){on?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]);on=1}else on=0}c.stroke();c.strokeStyle='#e8c11c';c.lineWidth=Math.max(.6,S*.01);c.beginPath();on=0;for(const p of g){if(p[1]>=gcy-.5){on?c.lineTo(p[0],p[1]-S*.05):c.moveTo(p[0],p[1]-S*.05);on=1}else on=0}c.stroke();
   const lp=P(fp[0],fp[1],z0+h*.8);c.fillStyle='rgba(255,255,255,.85)';c.fillRect(lp[0]-S*.09,lp[1]-S*.03,S*.07,S*.05);c.fillStyle='#2b2f36';c.fillRect(lp[0]-S*.08,lp[1]-S*.02,S*.015,S*.03);c.fillRect(lp[0]-S*.055,lp[1]-S*.02,S*.015,S*.03)}
  if(h>S*.55&&r<S*.09){for(const [z,col] of [[.86,'#e5484d'],[.9,'#ffffff'],[.94,'#e5484d']]){const pts=ring(z0+h*z),cy=P(px,py,z0+h*z)[1];c.strokeStyle=col;c.lineWidth=Math.max(1.5,h*ZK*.035);c.beginPath();let on=0;for(const p of pts){if(p[1]>=cy-.5){on?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]);on=1}else on=0}c.stroke()}const bp=P(px,py,z0+h+S*.06);c.fillStyle=((Date.now()/700)|0)%2?'#ff3b30':'#7a1f1f';c.beginPath();c.arc(bp[0],bp[1],Math.max(1.2,S*.025),0,7);c.fill()}
  else if(r>S*.08){const dp=P(fp[0],fp[1],z0+h*.45),q=Math.max(2,S*.05);c.fillStyle='#ffffff';c.beginPath();c.moveTo(dp[0]+S*.05,dp[1]-q);c.lineTo(dp[0]+S*.05+q,dp[1]);c.lineTo(dp[0]+S*.05,dp[1]+q);c.lineTo(dp[0]+S*.05-q,dp[1]);c.fill();c.fillStyle='#e5484d';c.beginPath();c.moveTo(dp[0]+S*.05,dp[1]-q*.7);c.lineTo(dp[0]+S*.05+q*.7,dp[1]);c.lineTo(dp[0]+S*.05,dp[1]+q*.7);c.lineTo(dp[0]+S*.05-q*.7,dp[1]);c.fill();
   const p0=P(fp[0],fp[1],z0+S*.06),p1=P(fp[0]+S*.15,fp[1]+S*.1,z0+S*.06);c.strokeStyle='#8a939c';c.lineWidth=Math.max(1,S*.025);c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke()}
  const top=ring(z0+h+S*.04);c.strokeStyle='#e8c11c';c.lineWidth=Math.max(.6,S*.012);c.beginPath();top.forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()})}
function cylo(c,px,py,r,h,col,dome=0,z0=0){col=tc_(col);const b=P(px,py,z0),ry=r*.55,tH=h*ZK;
 scr(c,()=>{if(!z0){c.fillStyle='rgba(20,40,20,.18)';c.beginPath();c.ellipse(b[0]+r*.5,b[1]+ry*.3,r*1.1,ry,0,0,7);c.fill()}
  c.fillStyle=shade(col,-.12);c.beginPath();c.moveTo(b[0]-r,b[1]);c.ellipse(b[0],b[1],r,ry,0,Math.PI,0,true);c.lineTo(b[0]+r,b[1]-tH);c.ellipse(b[0],b[1]-tH,r,ry,0,0,Math.PI,true);c.closePath();c.fill();
  c.fillStyle='rgba(255,255,255,.22)';c.fillRect(b[0]-r*.62,b[1]-tH,r*.28,tH);c.fillStyle='rgba(0,0,0,.12)';c.fillRect(b[0]+r*.5,b[1]-tH,r*.5,tH);
  c.fillStyle=shade(col,.12);c.beginPath();c.ellipse(b[0],b[1]-tH,r,ry,0,0,7);c.fill();
  if(S>=DETAIL_ZOOM&&!FLATV&&r>=7&&tH>=9){
   c.save();c.lineWidth=Math.max(.75,S*.012);
   for(const f of [.18,.82]){
    c.strokeStyle='rgba(19,30,44,.34)';c.beginPath();c.ellipse(b[0],b[1]-tH*f,r,ry,0,0,Math.PI);c.stroke();
    c.strokeStyle='rgba(255,255,245,.6)';c.beginPath();c.ellipse(b[0],b[1]-tH*f-1,r,ry,0,0,Math.PI);c.stroke()
   }
   if(!dome){c.strokeStyle='rgba(20,34,50,.28)';c.beginPath();c.ellipse(b[0],b[1]-tH,r*.79,ry*.79,0,0,7);c.stroke()}
   c.restore()
  }
  if(dome){c.fillStyle=shade(col,.2);c.beginPath();c.ellipse(b[0],b[1]-tH,r,r*.75,0,Math.PI,0);c.fill()}})}
// sawtooth-roof factory hall
function saw(c,x,y,w,d,h,n,roof,glass,wall){roof=tc_(roof);box3(c,x,y,w,d,0,h,wall,wall);const r=Math.min(w/n,d)*.55;
 const ks=[...Array(n).keys()];if(GM[1]<0)ks.reverse();
 for(const k of ks){const x0=x+k*w/n,x1=x0+w/n;
  const gl=()=>poly(c,[P(x1,y,h),P(x1,y,h+r),P(x1,y+d,h+r),P(x1,y+d,h)],'#9cc3dd');
  const sl=()=>poly(c,[P(x0,y,h),P(x1,y,h+r),P(x1,y+d,h+r),P(x0,y+d,h)],roof);
  if(GM[1]>0){sl();gl()}else{gl();sl()}
  const ey=GM[3]>0?y+d:y;poly(c,[P(x0,ey,h),P(x1,ey,h),P(x1,ey,h+r)],shade(wall[0]==='#'?wall:'#c8bfae',-.15))}}
// big doors on the visible walls of a box
function doors(c,x,y,w,d,h,n,col){for(const m of faceMs({x,y,w,d})){setM(c,m);c.fillStyle=col;for(let k=0;k<n;k++){const a=x+(k+.2)*w/n;c.fillRect(a,y+d-h*.62,w/n*.6,h*.62)}
 if(S>=18){const tn=Math.max(.5,S*.008);for(let k=0;k<n;k++){const a=x+(k+.2)*w/n,dw=w/n*.6,top=y+d-h*.62;
 if(S>=FINE_ZOOM&&!FLATV&&dw>=10){
  c.fillStyle='#385467';c.fillRect(a+dw*.12,top+h*.13,dw*.76,h*.095);
  c.fillStyle='#bfdde7';for(let j=0;j<3;j++)c.fillRect(a+dw*(.15+j*.245),top+h*.14,dw*.2,h*.06);
  c.fillStyle='#ffc952';c.fillRect(a,top+h*.58,dw,h*.035)
 }
 c.fillStyle='rgba(0,0,0,.16)';for(let s=1;s<6;s++)c.fillRect(a,top+s*h*.62/6,dw,tn);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(a-tn*2,top-tn*2,dw+tn*4,tn*2);c.fillRect(a-tn*2,top,tn*2,h*.62);c.fillRect(a+dw,top,tn*2,h*.62)}c.fillStyle=col}}CURM=null}
const CONT=['#f15bb5','#00bbf9','#fee440','#9b2226','#6a994e','#bc4749','#5e548e','#ffffff','#e5484d','#3d8bfd','#3fb85c','#e8a91c','#7a5cd6','#14a3a3','#ff6b4a','#2f4f8f'];
function truck(c,x,y,S,col,vert){if(vert){box3(c,x,y,S*.13,S*.34,0,S*.12,'#f2f2f2',col,1);box3(c,x,y+S*.36,S*.13,S*.1,0,S*.1,col,shade(col,-.2),0)}
 else{box3(c,x,y,S*.34,S*.13,0,S*.12,'#f2f2f2',col,1);box3(c,x+S*.36,y,S*.1,S*.13,0,S*.1,col,shade(col,-.2),0)}}
const IBIG=['bighall','distrib','arch','brewery','mfg','lumber','grain','foundry','refinery'];
function indBig(c,m,bx,by,bw,bd,S,t,sd,l){const pc=(k,A)=>A[(hh(sd,k)*A.length)|0],X=f=>bx+bw*f,Y=f=>by+bd*f,lw=Math.max(.8,S*.02),along=bw>=bd;
 if(m==='distrib'){/* distribution centre: one long low box, a row of dock doors with trucks backed up to them */
  const h=S*(.28+l*.04),wl=pc(1,['#e8e4dc','#d9dde2','#cfd6dc','#e6dccb']);box3(c,X(0),Y(0),bw,bd*.62,0,h,'#c9ccd1',wl,1);doors(c,X(0),Y(0),bw,bd*.62,h,Math.max(4,Math.round(bw/S*4)),'#5d6670');
  faceDo(c,X(0),Y(0),bw,bd*.62,()=>{c.fillStyle=pc(2,['#3d8bfd','#e5484d','#3fb85c','#e8a91c']);c.fillRect(X(.05),Y(.62)-h*.95,bw*.25,h*.16)});
  const n=Math.max(2,Math.round(bw/S*2));for(let k=0;k<n;k++)if(hh(sd,10+k)<.7)truck(c,X((k+.3)/n),Y(.68),S,pc(20+k,['#e5484d','#f2f2f2','#3d8bfd','#3fb85c','#e8a91c']),1)}
 else if(m==='arch'){/* barrel-roof hall: curved roof built from stepped slices, big end door */
  const h=S*(.2+l*.03),rf=pc(1,['#9aa3ab','#7d8a96','#b5864f','#6f8f6a']),wl=pc(2,['#d9dde2','#c9b69a','#e6e8ea']);box3(c,X(0),Y(0),bw,bd,0,h,rf,wl,1);
  const r=(along?bd:bw)/2,N=6;for(let k=1;k<=N;k++){const a=k/N*Math.PI/2,inset=r*(1-Math.cos(a)),z=h+r*.7*Math.sin(a)-r*.7*Math.sin((k-1)/N*Math.PI/2);
   const zb=h+r*.7*Math.sin((k-1)/N*Math.PI/2);if(along)box3(c,X(0),by+inset,bw,bd-inset*2,zb,z,shade(rf,.04*k),shade(rf,-.03*k),0);else box3(c,bx+inset,Y(0),bw-inset*2,bd,zb,z,shade(rf,.04*k),shade(rf,-.03*k),0)}
  doors(c,X(0),Y(0),bw,bd,h,1,'#4a525a')}
 else if(m==='brewery'){/* brewery: brick brewhouse with a gable roof and chimney, copper kettles and tall steel fermenters */
  const h=S*(.32+l*.04),br=pc(1,['#a85a3c','#9a4f3a','#b8704a']);box3(c,X(0),Y(.3),bw*.55,bd*.7,0,h,br,br,1);gable(c,X(0),Y(.3),bw*.55,bd*.7,h,S*.16,'#5d4a3a','#4a3a2e',br);owins(c,X(0),Y(.3),bw*.55,bd*.7,0,h,2,'#ffd88a');
  box3(c,X(.4),Y(.35),S*.08,S*.08,h,S*.35,'#7a4030','#6a3528',0);for(let k=0;k<3;k++)cyl(c,X(.68+(k%2)*.16),Y(.3+(k>>1)*.3+(k%2)*.08),S*.11,S*.28,'#c8783e',1);
  for(let k=0;k<4;k++)cyl(c,X(.12+k*.2),Y(.12),S*.08,S*.5,'#d9dde2',1)}
 else if(m==='mfg'){/* modern factory: big flat box with rooftop units, a glass office at the front and a car park */
  const h=S*(.34+l*.05),wl=pc(1,['#eef1f4','#d9dde2','#cfd6dc','#e3e9ee']);box3(c,X(0),Y(0),bw,bd*.6,0,h,'#c9ccd1',wl,1);faceDo(c,X(0),Y(0),bw,bd*.6,()=>{c.fillStyle=pc(2,['#3d8bfd','#14a3a3','#7a5cd6','#e5484d']);c.fillRect(X(0),Y(.6)-h*.75,bw,h*.12)});
  for(let k=0;k<Math.max(2,Math.round(bw/S*2));k++)box3(c,X(.08+k*.22),Y(.15),S*.12,S*.12,h,S*.06,'#b9bec4','#8f969d',0);
  box3(c,X(.05),Y(.6),bw*.3,bd*.16,0,h*1.2,'#9aa0a8',pc(3,TGLASS),1);owins(c,X(.05),Y(.6),bw*.3,bd*.16,0,h*1.2,1,'#dff0fb');
  Rc(c,X(.4),Y(.7),bw*.58,bd*.28,'#8a8f96');for(let k=0;k<5;k++)if(hh(sd,30+k)<.7)miniCar(c,X(.42+k*.11),Y(.74),S*.1,S*.06,CARC[(k+sd)%CARC.length],1)}
 else if(m==='lumber'){/* lumber yard: open-sided sheds on posts over timber stacks, log piles */
  const h=S*.3;for(let k=0;k<2;k++){const y0=Y(.08+k*.45),d0=bd*.34;for(let q=0;q<4;q++)box3(c,X(.06+q*.28),y0+d0*.3,S*.12,d0*.4,0,S*.1,'#e0c08a','#c9a46a',0);
   for(const [fx,fy] of [[.05,0],[.93,0],[.05,1],[.93,1]]){const p0=P(X(fx),y0+d0*fy,0),p1=P(X(fx),y0+d0*fy,h);seg(c,p0,p1,'#6b4f37',lw*1.4)}
   box3(c,X(.02),y0-S*.02,bw*.96,d0+S*.04,h,S*.025,'#8a949e','#6f7882',0)}
  for(let q=0;q<3;q++)cyl(c,X(.85),Y(.9)-q*S*.05,S*.05,S*.02,'#a0703f',0,q*S*.05)}
 else if(m==='grain'){/* grain elevator: a row of tall joined concrete silos with a head house on top and a loading conveyor */
  const n=Math.max(3,Math.round((along?bw:bd)/(S*.24))),r=Math.min((along?bw:bd)/n/2,(along?bd:bw)*.3),hs=S*(.9+l*.15),col=pc(1,['#e3ddd0','#d9d2c2','#cfc8b8']);
  for(let k=0;k<n;k++){const cx=along?X((k+.5)/n):X(.4),cy=along?Y(.4):Y((k+.5)/n);cyl(c,cx,cy,r,hs,col,0)}
  const [hx,hy,hw,hd]=along?[X(.3),Y(.4)-r*.6,bw*.25,r*1.2]:[X(.4)-r*.6,Y(.3),r*1.2,bd*.25];box3(c,hx,hy,hw,hd,hs,S*.3,'#b9b09c',col,0);
  seg(c,P(hx+hw,hy+hd/2,hs+S*.15),P(X(.95),Y(.95),S*.1),'#7d868f',lw*2)}
 else if(m==='foundry'){/* foundry: tall dark brick shed with a raised roof lantern, glowing doors and a tall chimney */
  const h=S*(.5+l*.08),br=pc(1,['#5d4a3e','#6b4f42','#4a4038']);box3(c,X(0),Y(0),bw,bd,0,h,'#3d3a36',br,1);
  if(along)box3(c,X(.05),Y(.38),bw*.9,bd*.24,h,S*.12,'#2f2c29','#8fa3b5',0);else box3(c,X(.38),Y(.05),bw*.24,bd*.9,h,S*.12,'#2f2c29','#8fa3b5',0);
  faceDo(c,X(0),Y(0),bw,bd,()=>{const g=(t*3|0)%2?'#ff8a3d':'#ffb347';c.fillStyle=g;for(let k=0;k<3;k++)c.fillRect(X(.12+k*.3),Y(1)-h*.45,bw*.12,h*.45)});
  const cx=X(.88),cy=Y(.15);cyl(c,cx,cy,S*.07,h+S*1.1,'#6f625a',0);const q=P(cx,cy,h+S*1.15);scr(c,()=>smoke(c,q[0],q[1],S,t+sd,'#8a8a8a',1.3))}
 else if(m==='refinery'){/* refinery: distillation columns with platforms, a pipe rack, a flare stack */
  for(let k=0;k<3;k++){const cx=X(.18+k*.22),cy=Y(.3+(k%2)*.15),hh2=S*(1+k*.35+l*.1);cyl(c,cx,cy,S*.07,hh2,'#d9dde2',1);for(let p=1;p<4;p++)cyl(c,cx,cy,S*.1,S*.015,'#e8a91c',0,hh2*p/4)}
  for(let k=0;k<2;k++)seg(c,P(X(.05),Y(.75+k*.06),S*.2),P(X(.95),Y(.75+k*.06),S*.2),k?'#e8a91c':'#7d868f',lw*2.2);
  for(let k=0;k<4;k++)seg(c,P(X(.1+k*.27),Y(.78),0),P(X(.1+k*.27),Y(.78),S*.2),'#5d6670',lw*1.2);
  const fx=X(.88),fy=Y(.2),fh=S*(1.4+l*.15);seg(c,P(fx,fy,0),P(fx,fy,fh),'#9aa3ab',lw*1.6);const q=P(fx,fy,fh);scr(c,()=>{const f=1+Math.sin(t*9+sd)*.25;c.fillStyle='#ff8a3d';c.beginPath();c.ellipse(q[0],q[1]-S*.08*f,S*.05,S*.1*f,0,0,6.3);c.fill();c.fillStyle='#ffd34d';c.beginPath();c.ellipse(q[0],q[1]-S*.05*f,S*.025,S*.05*f,0,0,6.3);c.fill()})}}
function indMod(c,m,bx,by,bw,bd,S,t,sd,l){
 if(INDN.includes(m)){indModN(c,m,bx,by,bw,bd,S,t,sd,l);return}
 if(INDW.includes(m)){indModW(c,m,bx,by,bw,bd,S,t,sd,l);return}
 if(['pump','solar','vats','green','mill','chem'].includes(m)){indModX(c,m,bx,by,bw,bd,S,t,sd,l);return}
 if(INDY.includes(m)){indModY(c,m,bx,by,bw,bd,S,t,sd,l);return}
 if(INDZ.includes(m)){indModZ(c,m,bx,by,bw,bd,S,t,sd,l);return}
 const LC=['#d08c60','#a4ac86','#b6ad90','#7d8597','#c2c5aa','#e9d8a6','#94d2bd','#ee9b00','#ca6702','#bb3e03','#005f73','#0a9396','#9b2226','#adb5bd','#6c584c','#a98467','#b7a58b','#a9b4bd','#c7b08a','#9fa8a0','#c9a98a','#8fa9b8','#b38b8b','#9db59a','#c4b6d4','#d9c27a','#7f9aa8','#c97f5a','#6f8f7a','#e0d6c2','#2f5d7a','#8f4a3a','#c9a23a','#5a8f7b','#7a3f4a','#e8b4a0','#3f6f5f','#b5c99a','#d4a373','#6d6875','#457b9d','#e76f51','#2a9d8f','#f4a261','#8d99ae','#a3b18a','#bc6c25','#588157'],lowC=LC[(hh(sd,1)*LC.length)|0];
 if(m==='hall'){const h=S*(.24+l*.04);saw(c,bx,by,bw,bd,h,Math.max(2,Math.round(bw/S*3)),IROOF[(hh(sd,2)*IROOF.length)|0],0,lowC);doors(c,bx,by,bw,bd,h,Math.max(1,Math.round(bw/S*2)),'#5d5a55');
  for(let k=0;k<2;k++)box3(c,bx+bw*(.2+k*.4),by+bd*.3,S*.06,S*.06,h+S*.1,S*.05,'#cfd4d8','#9aa3ab',0)}
 else if(m==='box'){const h=S*(.22+l*.05);box3(c,bx,by,bw,bd,0,h,IROOF2[(hh(sd,9)*IROOF2.length)|0],lowC);doors(c,bx,by,bw,bd,h,Math.max(2,Math.round(bw/S*3)),'#6d6458');
  for(let k=0;k<3;k++)box3(c,bx+bw*(.15+k*.28),by+bd*.35,S*.08,S*.08,h,S*.05,'#e6e8ea','#aab3bd',0);
  const ly=GM[3]>0?by+bd+S*.03:by-S*.05;Rc(c,bx,ly,bw,S*.03,['#f5c518','#e5484d','#3d8bfd'][(hh(sd,3)*3)|0])}
 else if(m==='tanks'){const n=bw*bd>S*S*.3?4:2,r=Math.min(bw,bd)*(n===4?.2:.28),D=DS();
  for(let k=0;k<n;k++){const px=bx+bw*(n===4?(k%2?.72:.28):(k?.72:.28)),py=by+bd*(n===4?(k>1?.72:.28):.5);D.add(px,py,()=>cyl(c,px,py,r,S*(.28+hh(sd,k)*.2+l*.04),['#c4ccd3','#e8e4da','#9fb0bf','#d9d2c3','#f2f2f2','#e8c35a','#9ec9a1','#e5484d','#6fa8dc'][(hh(sd,k+5)*9)|0],0))}D.run();
  seg(c,P(bx+bw*.28,by+bd*.5,S*.2),P(bx+bw*.72,by+bd*.5,S*.2),'#8a8580',Math.max(1,S*.03))}
 else if(m==='silos'){const n=3,r=Math.min(bw/n*.42,bd*.4),D=DS();for(let k=0;k<n;k++){const px=bx+bw*(k+.5)/n,py=by+bd*.5;D.add(px,py,()=>cyl(c,px,py,r,S*(.6+l*.08),'#d8d2c4',1))}D.run();
  seg(c,P(bx-S*.05,by+bd,0),P(bx+bw*.5/n,by+bd*.5,S*(.6+l*.08)),'#7d6a52',Math.max(1,S*.035))}
 else if(m==='stack'){const px=bx+bw/2,py=by+bd/2,h=S*(.9+l*.15),r=S*.07;cyl(c,px,py,r,h,'#b8b1a7');const b=P(px,py);
  scr(c,()=>{c.fillStyle='#e5484d';for(let k=0;k<3;k++)c.fillRect(b[0]-r,b[1]-h*ZK+k*S*.1,r*2,S*.05)});const tp=P(px,py,h);withBB(c,tp[0],tp[1],()=>{});
  const L0=LIT;scr(c,()=>smoke(c,tp[0],tp[1],S,t+sd,'#7a7a7a',1.7))}
 else if(m==='cool'){const px=bx+bw/2,py=by+bd/2,r=Math.min(bw,bd)*.42,h=S*(.75+l*.1),b=P(px,py);
  scr(c,()=>{const tH=h*ZK,ry=r*.5,col=tc_('#d6d2ca');c.fillStyle='rgba(20,40,20,.18)';c.beginPath();c.ellipse(b[0]+r*.5,b[1]+ry*.3,r*1.2,ry,0,0,7);c.fill();
   c.fillStyle=col;c.beginPath();c.moveTo(b[0]-r,b[1]);c.ellipse(b[0],b[1],r,ry,0,Math.PI,0,true);c.quadraticCurveTo(b[0]+r*.55,b[1]-tH*.6,b[0]+r*.72,b[1]-tH);c.lineTo(b[0]-r*.72,b[1]-tH);c.quadraticCurveTo(b[0]-r*.55,b[1]-tH*.6,b[0]-r,b[1]);c.fill();
   c.fillStyle='rgba(0,0,0,.12)';c.beginPath();c.moveTo(b[0]+r*.3,b[1]+ry*.9);c.quadraticCurveTo(b[0]+r*.3,b[1]-tH*.5,b[0]+r*.4,b[1]-tH);c.lineTo(b[0]+r*.72,b[1]-tH);c.quadraticCurveTo(b[0]+r*.55,b[1]-tH*.6,b[0]+r,b[1]);c.fill();
   c.fillStyle='#8f8a84';c.beginPath();c.ellipse(b[0],b[1]-tH,r*.72,ry*.72,0,0,7);c.fill();
   c.fillStyle='rgba(40,40,40,.55)';for(let k=0;k<7;k++){const f=-1+k/3;c.beginPath();c.moveTo(b[0]+f*r*.95,b[1]+ry*.85*Math.sqrt(Math.max(0,1-f*f)));c.lineTo(b[0]+f*r*.9+S*.015,b[1]+ry*.85*Math.sqrt(Math.max(0,1-f*f))-tH*.06);c.lineTo(b[0]+f*r*.9+S*.035,b[1]+ry*.85*Math.sqrt(Math.max(0,1-f*f)));c.fill()}
   for(const [z,colB] of [[.9,'#e5484d'],[.95,'#ffffff']]){const rr=r*(.72+.02*(1-z));c.strokeStyle=colB;c.lineWidth=Math.max(1,tH*.04);c.beginPath();c.ellipse(b[0],b[1]-tH*z,rr,ry*.72,0,0,Math.PI);c.stroke()}
   c.strokeStyle='rgba(60,60,60,.6)';c.lineWidth=Math.max(.6,S*.01);c.beginPath();c.moveTo(b[0]-r*.15,b[1]+ry*.95);c.quadraticCurveTo(b[0]-r*.12,b[1]-tH*.5,b[0]-r*.1,b[1]-tH*.9);c.stroke();
   c.strokeStyle='rgba(255,255,255,.25)';for(let k=1;k<6;k++){const f=-.9+k*.3;c.beginPath();c.moveTo(b[0]+f*r,b[1]+ry*.6);c.quadraticCurveTo(b[0]+f*r*.55,b[1]-tH*.6,b[0]+f*r*.72,b[1]-tH*.9);c.stroke()}
   for(let k=0;k<4;k++){const p=(t*.25+k/4+sd)%1;c.globalAlpha=(1-p)*.7;c.fillStyle='#ffffff';c.beginPath();c.arc(b[0]+p*S*.3*Math.sin(k),b[1]-tH-p*S*.9,r*(.35+p*.6),0,7);c.fill()}c.globalAlpha=1})}
 else if(m==='cont'){const cw=S*.24,cd=S*.1,nx=Math.max(1,Math.floor(bw/(cw+S*.03))),ny=Math.max(1,Math.floor(bd/(cd+S*.04))),D=DS();
  for(let yy=0;yy<ny;yy++)for(let xx=0;xx<nx;xx++){const px=bx+xx*(cw+S*.03),py=by+yy*(cd+S*.04),st2=1+((hh(sd+xx*7+yy*13,4)*3)|0);
   D.add(px+cw/2,py+cd/2,()=>{for(let k=0;k<st2;k++){const col=CONT[(hh(sd+xx+yy*5+k*11,6)*CONT.length)|0];box3(c,px,py,cw,cd,k*S*.09,S*.09,shade(col,.1),col,k?0:1)}})}D.run()}
 else if(m==='crane'){indMod(c,'cont',bx+bw*.08,by+bd*.15,bw*.84,bd*.7,S,t,sd,l);const lh2=S*(.55+l*.05),u=(Math.sin(t*.4+sd)*.5+.5);
  for(const lx of [bx,bx+bw-S*.06])box3(c,lx,by+bd*.1,S*.06,S*.06,0,lh2,'#f2b705','#e0a400',1),box3(c,lx,by+bd*.84,S*.06,S*.06,0,lh2,'#f2b705','#e0a400',1);
  for(const ly of [by+bd*.1,by+bd*.84])box3(c,bx,ly,bw,S*.06,lh2,S*.06,'#f2b705','#e0a400',0);
  const tx=bx+bw*(.15+u*.7);box3(c,tx-S*.05,by+bd*.1,S*.1,bd*.8,lh2+S*.06,S*.05,'#3d8bfd','#2a6cd0',0);seg(c,P(tx,by+bd*.5,lh2),P(tx,by+bd*.5,lh2*.45),'#333',Math.max(.7,S*.015))}
 else if(m==='logs'){const D=DS(),rows=Math.max(1,Math.floor(bd/(S*.22)));for(let k=0;k<rows;k++){const py=by+bd*(k+.5)/rows;D.add(bx+bw/2,py,()=>{box3(c,bx,py-S*.07,bw,S*.14,0,S*.1,'#a5774d','#8a5f3a',1);
   const fy2=GM[3]>0?py+S*.07:py-S*.07;for(let q=0;q<Math.round(bw/S*5);q++){const lx=bx+(q+.5)*bw/Math.round(bw/S*5);withBB(c,lx,fy2,()=>{Ci(c,lx,fy2-S*.05,S*.04,'#d9b07a');Ci(c,lx,fy2-S*.05,S*.015,'#a5774d')})}})}D.run()}
 else if(m==='trucks'){box3(c,bx,by,bw,bd*.25,0,S*.12,'#c9c2b0','#a89f8c',1);const n=Math.max(1,Math.round(bw/S*2.2)),D=DS();
  for(let k=0;k<n;k++){const tx=bx+k*bw/n+S*.04,mv=k===0?Math.max(0,Math.sin(t*.3+sd))*bd*.4:0;D.add(tx,by+bd*.6+mv,()=>truck(c,tx,by+bd*.27+mv,S,CONT[(hh(sd,k+20)*CONT.length)|0],1))}D.run()}
 else if(m==='water'){const px=bx+bw/2,py=by+bd/2,h=S*(.55+l*.05),r=Math.min(bw,bd)*.35;for(const [dx,dy] of [[-1,-1],[1,-1],[-1,1],[1,1]])seg(c,P(px+dx*r*.7,py+dy*r*.7,0),P(px+dx*r*.5,py+dy*r*.5,h),'#7d868f',Math.max(1,S*.025));
  cyl(c,px,py,r,S*.18,'#9fb0bf',1,h)}
 else if(m==='office'){const h=S*(.3+l*.05);box3(c,bx,by,bw,bd,0,h,'#e6e8ea','#c9d1d8',1);owins(c,bx,by,bw,bd,0,h,1,'#8fc3e8')}
 else if(m==='scrap'){const D=DS();for(let k=0;k<3;k++){const px=bx+bw*(.25+k*.25),py=by+bd*(.35+hh(sd,k+30)*.3);D.add(px,py,()=>withBB(c,px,py,()=>{c.fillStyle=tc_(['#8a7a6a','#9a5b47','#7d868f'][k]);c.beginPath();c.moveTo(px-S*.16,py);c.lineTo(px-S*.04,py-S*.16);c.lineTo(px+S*.06,py-S*.12);c.lineTo(px+S*.16,py);c.fill()}))}D.run()}
 else if(m==='pipes'){for(let k=0;k<3;k++){const z=S*(.12+k*.06),col=['#c96f4a','#7d868f','#e8a91c'][k];seg(c,P(bx,by+bd*(.3+k*.2),z),P(bx+bw,by+bd*(.3+k*.2),z),col,Math.max(1,S*.035))}
  for(let k=0;k<=3;k++)seg(c,P(bx+bw*k/3,by+bd*.5,0),P(bx+bw*k/3,by+bd*.5,S*.25),'#5d5a55',Math.max(1,S*.025))}}
const IND_L=[[['lab',.06,.06,.88,.88]],[['garage',.06,.06,.88,.88]],[['bottle',.06,.06,.88,.88]],[['furn',.06,.06,.88,.88]],[['cold',.06,.06,.88,.88]],[['data',.06,.06,.88,.88]],[['nursery',.06,.06,.88,.88]],[['mini',.06,.06,.88,.88]],[['lab',.06,.06,.88,.5],['nursery',.06,.6,.88,.36]],[['garage',.06,.06,.5,.88],['mini',.6,.06,.34,.88]],[['saw',.06,.08,.88,.5],['trucks',.1,.64,.5,.3]],[['dairy',.06,.06,.88,.88]],[['chip',.1,.1,.8,.55],['solar',.1,.7,.8,.24]],[['green',.06,.06,.88,.5],['office',.1,.64,.36,.28],['trucks',.52,.62,.42,.32]],[['solar',.06,.32,.88,.6],['water',.1,.04,.22,.22]],[['mill',.06,.06,.88,.88]],[['solar',.06,.06,.5,.5],['cont',.6,.1,.34,.8],['trucks',.06,.62,.5,.32]],[['hall',.08,.38,.84,.52],['cont',.08,.06,.6,.26]],[['box',.1,.42,.58,.48],['trucks',.7,.3,.24,.62],['water',.12,.08,.24,.24]],[['logs',.08,.08,.84,.36],['hall',.1,.52,.62,.4]],
 [['crane',.06,.08,.88,.84]],[['office',.08,.6,.36,.3],['hall',.5,.32,.44,.6],['scrap',.08,.08,.38,.36]],[['box',.08,.08,.84,.4],['trucks',.08,.55,.84,.38]],[['green',.06,.06,.4,.88],['solar',.5,.06,.44,.4],['office',.52,.56,.4,.36]],[['scrap',.06,.06,.88,.4],['crane',.06,.5,.5,.44],['trucks',.6,.55,.34,.38]],[['water',.06,.06,.3,.3],['box',.4,.06,.54,.5],['cont',.06,.62,.88,.3]],
 [['brew',.06,.08,.88,.5],['trucks',.08,.62,.84,.32]],[['robot',.06,.06,.88,.88]],[['bake',.06,.06,.88,.88]],[['recy',.06,.06,.88,.88]],[['quarry',.06,.06,.88,.88]],[['kiln',.06,.06,.6,.6],['office',.6,.6,.34,.32]],[['conv',.06,.06,.88,.88]]];
const IND_H=[[['cement',.06,.06,.88,.88]],[['smelt',.06,.06,.88,.88]],[['tyre',.06,.06,.88,.88]],[['pulp',.06,.06,.88,.88]],[['glass',.06,.06,.88,.88]],[['sphere',.06,.06,.88,.88]],[['magnet',.06,.06,.88,.88]],[['subst',.06,.06,.88,.88]],[['sphere',.06,.06,.88,.44],['glass',.06,.52,.88,.42]],[['paint',.06,.06,.88,.6],['tanks',.1,.7,.3,.26]],[['textile',.06,.06,.88,.88]],[['print',.06,.06,.88,.88]],[['vats',.06,.06,.88,.4],['hall',.1,.55,.8,.38]],[['pump',.08,.08,.4,.4],['pump',.54,.5,.4,.4],['tanks',.54,.04,.4,.4]],[['chem',.06,.06,.55,.62],['tanks',.62,.08,.34,.34],['pipes',.06,.74,.88,.2]],[['tanks',.06,.06,.5,.5],['hall',.08,.62,.84,.3],['stack',.72,.2,.12,.12]],[['silos',.08,.08,.84,.32],['box',.1,.52,.8,.4]],[['cool',.12,.06,.76,.7],['pipes',.08,.78,.84,.16]],
 [['hall',.06,.38,.6,.54],['stack',.78,.6,.1,.1],['stack',.78,.3,.1,.1],['tanks',.66,.04,.3,.22]],[['scrap',.06,.06,.5,.4],['tanks',.5,.5,.44,.44],['pipes',.06,.55,.4,.3]],[['silos',.06,.06,.4,.88],['mill',.5,.06,.44,.6],['trucks',.5,.7,.44,.24]],[['chem',.06,.06,.4,.5],['vats',.5,.06,.44,.4],['stack',.2,.7,.1,.1],['pipes',.5,.6,.44,.3]],[['cool',.06,.06,.5,.5],['tanks',.6,.06,.34,.34],['hall',.06,.62,.88,.32]],
 [['steel',.06,.06,.88,.88]],[['gas',.06,.06,.88,.88]],[['flare',.06,.06,.44,.88],['tanks',.52,.06,.42,.42],['pipes',.52,.55,.42,.38]],[['steel',.06,.06,.6,.88],['gas',.66,.06,.3,.4],['conv',.66,.5,.3,.44]],[['quarry',.06,.06,.5,.88],['conv',.56,.06,.38,.88]]];
/* single-square factories: varied ground, and nearly half of them pair two random kinds of works, so neighbours rarely match */
const IND_MIX_H=['tanks','stack','silos','pipes','box','scrap','hall','pump','vats','chem','steel','gas','flare','conv','kiln','paint','textile','print','column','fuel','blast','wtower','cement','smelt','tyre','pulp','glass','sphere','magnet','subst','robot','brew'],
 IND_MIX_L=['cont','logs','trucks','box','water','office','hall','scrap','green','solar','mill','brew','robot','bake','recy','saw','dairy','chip','dock','pallets','yardco','lab','garage','bottle','furn','cold','data','nursery','mini','print','paint'],
 IND_GND_H=['#bdb4a0','#9ea3a8','#b8ab92','#a8a196','#c2b49a','#8f949a','#b5a48c','#a59b8b'],IND_GND_L=['#cfc6b2','#c4c8cc','#d6cbb4','#c9c0ae','#bfc4b8','#d3c7b8'];
/* one candidate layout for a single-square factory; try n gives a different roll */
function indPick(i,dn,l,n){const q=n*41,set=dn?IND_H:IND_L;let k=(hh(i,92+q)*set.length)|0;if(dn&&k===14&&l<2)k=0;
 if(hh(i,93+q)>=.45)return set[k];const L2=dn?IND_MIX_H:IND_MIX_L,a1=L2[(hh(i,94+q)*L2.length)|0];let a2=L2[(hh(i,95+q)*L2.length)|0];if(a2===a1)a2=L2[(L2.indexOf(a1)+5)%L2.length];
 const r=.3+hh(i,98+q)*.4;return hh(i,96+q)<.5?[[a1,.06,.06,r*.88,.88],[a2,.06+r*.88+.04,.06,.84-r*.88,.88]]:[[a1,.06,.06,.88,r*.88],[a2,.06,.06+r*.88+.04,.88,.84-r*.88]]}
/* the same kind of works within 2 squares makes a layout unlikely: each clash is kept only 15% of the time; remembered until the next month */
const INDC=new Map();
function indLay(i,dn,l){const key=i*8+dn*4+l;let r=INDC.get(key);if(r)return r;const x=i%COLS,y=(i/COLS)|0,near=new Set();
 for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){if(!a&&!b)continue;const j=T(x+a,y+b);if(j<0||j>i||kind[j]!==3||zt[j]!==3||tech[j]||anc[j]!==j||lw[j]*lh[j]!==1)continue;
  for(const e of (j<i?indLay(j,den[j]?1:0,Math.max(1,lv[j])):[]))near.add(e[0])} /* squares are settled in order, each avoiding the ones already chosen around it */
 let best=null,bc=1e9;for(let n=0;n<8;n++){const L=indPick(i,dn,l,n);let cl=0;for(const e of L)if(near.has(e[0])&&hh(i,300+n*7+cl)>=.15)cl++;if(cl<bc){bc=cl;best=L}if(!cl)break}
 INDC.set(key,best);return best}
/* heavy industry detail: concrete joints and oil stains, a hazard-striped walkway, drums and gas bottles, workers in hi-vis; bigger works add a barbed-wire fence with a gatehouse and barrier, an overhead pipe rack, floodlight masts with beacons and a truck coming and going */
function indHvy(c,x,y,W,H,S,t,a,l,D){const lw2=Math.max(.8,S*.015),big=W>S*1.5||H>S*1.5,e=S*.04;
 for(let k=1;k<Math.round(W/S*3);k++)Rc(c,x+W*k/Math.round(W/S*3),y+S*.05,Math.max(.5,S*.008),H-S*.1,'rgba(60,60,60,.18)');for(let k=1;k<Math.round(H/S*3);k++)Rc(c,x+S*.05,y+H*k/Math.round(H/S*3),W-S*.1,Math.max(.5,S*.008),'rgba(60,60,60,.18)');
 for(let k=0;k<2+l;k++)Ci(c,x+W*(.15+.7*hh(a+k,710)),y+H*(.2+.6*hh(a+k,711)),S*(.04+.04*hh(a+k,712)),'rgba(40,35,30,.22)');
 const wy=y+H-S*.13;Rc(c,x+S*.07,wy,W-S*.14,S*.06,'#f5c518');for(let k=0;k<(W-S*.14)/(S*.07);k++)Rc(c,x+S*.08+k*S*.07,wy+S*.005,S*.025,S*.05,'#2b2f36');
 /* drums and gas bottles */const dx=x+S*.14,dy=y+H-S*.3;D.add(dx,dy,()=>{for(let k=0;k<4;k++)cyl(c,dx+(k%2)*S*.06,dy+(k>>1)*S*.06,S*.026,S*.07,['#2f6fd6','#f5c518','#2f6fd6','#e5484d'][(k+a)%4]);for(let k=0;k<3;k++)cyl(c,dx+S*.16+k*S*.035,dy+S*.02,S*.014,S*.1,'#3fb85c',1)});
 /* workers in hi-vis vests and white hard hats walking the walkway */for(let k=0;k<1+l;k++){const f=((t*.03*(k%2?1:-1)+hh(a+k,713))%1+1)%1,px=x+S*.1+(W-S*.2)*f,py=wy+S*.03;D.add(px,py,()=>{sdot(c,P(px,py,S*.04),Math.max(1,S*.03),'#f28c28');sdot(c,P(px,py,S*.075),Math.max(.9,S*.024),'#f1c27d');sdot(c,P(px,py,S*.095),Math.max(.8,S*.02),'#ffffff')})}
 /* yard clutter: a skip, stacked pallets, a cable drum and puddles */const kx=x+W-S*.3,ky=y+H-S*.32;Ci(c,x+W*(.3+.4*hh(a,720)),y+H*(.4+.3*hh(a,721)),S*.05,'rgba(140,170,190,.35)');
 D.add(kx,ky,()=>{box3(c,kx,ky,S*.14,S*.09,0,S*.07,'#f5c518','#d9a90f',0);box3(c,kx+S*.01,ky+S*.01,S*.12,S*.07,S*.07,S*.01,'#6b5d4f','#5a4d40',0);for(let k=0;k<3;k++)box3(c,kx-S*.14,ky+S*.02,S*.1,S*.08,k*S*.025,S*.02,'#c9a27a','#a8845c',0);
  cyl(c,kx+S*.2,ky+S*.12,S*.04,S*.03,'#8a5a3c',0,0);cyl(c,kx+S*.2,ky+S*.12,S*.015,S*.032,'#2b2f36',0,S*.0)});
 const mast=(mx,my,h)=>{D.add(mx,my,()=>{for(const [ox,oy] of [[-1,-1],[1,-1],[1,1],[-1,1]])seg(c,P(mx+ox*S*.025,my+oy*S*.025,0),P(mx,my,h),'#7d868f',Math.max(.6,S*.012));seg(c,P(mx,my,0),P(mx,my,h),'#9aa0a8',Math.max(1,S*.025));
   box3(c,mx-S*.07,my-S*.02,S*.14,S*.04,h,S*.06,'#5a6068','#3f444b',0);faceDo(c,mx-S*.07,my-S*.02,S*.14,S*.04,()=>{c.fillStyle='#fff6c8';for(let q=0;q<3;q++)c.fillRect(mx-S*.06+q*S*.045,my+S*.02-h-S*.05,S*.035,S*.04)});sdot(c,P(mx,my,h+S*.1),Math.max(1.2,S*.03),(t*1.5|0)%2?'#ff3b30':'#7a1f1f')})};
 if(!big){if(hh(a,714)<.35)mast(x+W-S*.1,y+S*.1,S*.7);return}
 /* barbed-wire fence on posts with a gate gap at the front */
 const fence=(x0,y0,x1,y1,gap)=>{const L=Math.hypot(x1-x0,y1-y0),n=Math.max(2,Math.round(L/(S*.22)));D.add((x0+x1)/2,(y0+y1)/2,()=>{for(let k=0;k<=n;k++){const f=k/n;if(gap&&Math.abs(f-.5)<.09)continue;const px=x0+(x1-x0)*f,py=y0+(y1-y0)*f;seg(c,P(px,py,0),P(px,py,S*.16),'#7d868f',Math.max(.6,S*.014))}
   for(const z of [.05,.1,.15]){if(gap){seg(c,P(x0,y0,S*z),P(x0+(x1-x0)*.41,y0+(y1-y0)*.41,S*z),'#9aa0a8',Math.max(.5,S*.008));seg(c,P(x0+(x1-x0)*.59,y0+(y1-y0)*.59,S*z),P(x1,y1,S*z),'#9aa0a8',Math.max(.5,S*.008))}else seg(c,P(x0,y0,S*z),P(x1,y1,S*z),'#9aa0a8',Math.max(.5,S*.008))}})};
 fence(x+e,y+e,x+W-e,y+e);fence(x+e,y+e,x+e,y+H-e);fence(x+W-e,y+e,x+W-e,y+H-e);fence(x+e,y+H-e,x+W-e,y+H-e,1);
 /* gatehouse and barrier */const gx=x+W*.5+S*.16,gy=y+H-S*.24;D.add(gx,gy,()=>{box3(c,gx,gy,S*.14,S*.12,0,S*.14,'#e8e4dc','#c9c3b8',1);faceDo(c,gx,gy,S*.14,S*.12,()=>{c.fillStyle='#8fc4de';c.fillRect(gx+S*.02,gy+S*.12-S*.11,S*.1,S*.05)});box3(c,gx-S*.01,gy-S*.01,S*.16,S*.14,S*.14,S*.02,'#e5484d','#c33a3e',0);
   const up=Math.max(0,Math.sin(t*.7))>.6,bz=S*.08;seg(c,P(gx-S*.02,y+H-S*.05,0),P(gx-S*.02,y+H-S*.05,bz),'#555',lw2);const end=up?P(gx-S*.06,y+H-S*.05,bz+S*.28):P(gx-S*.32,y+H-S*.05,bz);scr(c,()=>{const p0=P(gx-S*.02,y+H-S*.05,bz);c.lineCap='butt';for(let k=0;k<6;k++){const f0=k/6,f1=(k+1)/6;c.strokeStyle=k%2?'#ffffff':'#e5484d';c.lineWidth=Math.max(1.2,S*.025);c.beginPath();c.moveTo(p0[0]+(end[0]-p0[0])*f0,p0[1]+(end[1]-p0[1])*f0);c.lineTo(p0[0]+(end[0]-p0[0])*f1,p0[1]+(end[1]-p0[1])*f1);c.stroke()}})});
 /* overhead pipe rack along the back */const ry=y+S*.12,rz=S*.34;D.add(x+W/2,ry,()=>{for(let k=0;k<=Math.round(W/(S*.45));k++){const px=x+S*.1+(W-S*.2)*k/Math.round(W/(S*.45));for(const oy of [-.03,.03])seg(c,P(px,ry+S*oy,0),P(px,ry+S*oy,rz),'#6b7179',Math.max(.8,S*.018));seg(c,P(px,ry-S*.04,rz),P(px,ry+S*.04,rz),'#6b7179',Math.max(.8,S*.018))}
   [['#c9ced3',0],['#c0392b',.025],['#3f8f3a',-.025]].forEach(([col,oy],q)=>seg(c,P(x+S*.08,ry+S*oy,rz+S*(.03+q*.025)),P(x+W-S*.08,ry+S*oy,rz+S*(.03+q*.025)),col,Math.max(1.2,S*.03)))});
 mast(x+S*.12,y+S*.3,S*.9);mast(x+W-S*.12,y+H-S*.4,S*.9);
 /* electrical substation: a fenced gravel pad with transformers and insulators; a parked lorry trailer */const ssx=x+W-S*.55,ssy=y+S*.25;Rc(c,ssx,ssy,S*.42,S*.32,'#a59b8b');
 D.add(ssx+S*.2,ssy+S*.16,()=>{for(let k=0;k<2;k++){const tx2=ssx+S*.06+k*S*.18;box3(c,tx2,ssy+S*.08,S*.12,S*.12,0,S*.12,'#7d868f','#5f666e',0);for(let q=0;q<3;q++){const ix=tx2+S*.02+q*S*.04;seg(c,P(ix,ssy+S*.14,S*.12),P(ix,ssy+S*.14,S*.2),'#c9a27a',Math.max(.8,S*.015));sdot(c,P(ix,ssy+S*.14,S*.2),Math.max(.8,S*.018),'#8a5a3c')}}
  for(const [f0,f1] of [[[0,0],[1,0]],[[1,0],[1,1]],[[0,1],[1,1]],[[0,0],[0,1]]]){seg(c,P(ssx+S*.42*f0[0],ssy+S*.32*f0[1],S*.1),P(ssx+S*.42*f1[0],ssy+S*.32*f1[1],S*.1),'#9aa0a8',Math.max(.5,S*.008));seg(c,P(ssx+S*.42*f0[0],ssy+S*.32*f0[1],0),P(ssx+S*.42*f0[0],ssy+S*.32*f0[1],S*.1),'#7d868f',Math.max(.5,S*.01))}});
 const trx=x+S*.25,try_=y+H-S*.55;D.add(trx+S*.3,try_,()=>{box3(c,trx,try_,S*.6,S*.14,S*.05,S*.18,'#f2f2f2','#d6d6d6',0);faceDo(c,trx,try_,S*.6,S*.14,()=>{c.fillStyle=['#1f5fbf','#c0392b','#2f7a4a'][a%3];c.fillRect(trx+S*.05,try_+S*.14-S*.18,S*.5,S*.05)});for(const f of [.1,.2])cyl(c,trx+S*.6*f,try_+S*.14,S*.025,S*.02,'#2b2f36',0,0);seg(c,P(trx+S*.55,try_+S*.07,0),P(trx+S*.55,try_+S*.07,S*.05),'#555',Math.max(.8,S*.015))});
 /* staff car park by the gate and a forklift shuttling along the walkway */const cpx=x+W*.5-S*.7;Rc(c,cpx,y+H-S*.32,S*.5,S*.16,'#7d8288');for(let k=0;k<4;k++){Rc(c,cpx+k*S*.125,y+H-S*.32,Math.max(.5,S*.01),S*.16,'#ffffff');if(hh(a+k,716)<.7){const cx2=cpx+S*.02+k*S*.125,cc=['#e5484d','#3d8bfd','#f5f5f5','#2b2f36','#9aa0a8'][(a+k)%5];D.add(cx2,y+H-S*.25,()=>{box3(c,cx2,y+H-S*.3,S*.08,S*.12,S*.015,S*.04,cc,shade(cc,-.2),0);box3(c,cx2+S*.01,y+H-S*.28,S*.06,S*.07,S*.055,S*.03,'#bfe0f5',shade(cc,-.2),0)})}}
 const fp2=((t*.05+hh(a,717))%1),fx2=x+S*.2+(W-S*.4)*(fp2<.5?fp2*2:2-fp2*2),fy2=wy-S*.12;D.add(fx2,fy2,()=>{box3(c,fx2,fy2,S*.1,S*.07,S*.01,S*.06,'#f5c518','#d9a90f',0);seg(c,P(fx2+S*.1,fy2,S*.01),P(fx2+S*.1,fy2,S*.16),'#333',Math.max(.8,S*.02));seg(c,P(fx2+S*.1,fy2+S*.07,S*.01),P(fx2+S*.1,fy2+S*.07,S*.16),'#333',Math.max(.8,S*.02));box3(c,fx2+S*.11,fy2,S*.08,S*.07,S*.03,S*.04,'#a0704f','#7a5235',0);box3(c,fx2+S*.01,fy2+S*.01,S*.05,S*.05,S*.07,S*.06,'rgba(0,0,0,0)','#555',0)});
 /* a truck driving in through the gate and out again */const ph=(t*.06+hh(a,715))%1,tp=ph<.5?ph*2:2-ph*2,tx=x+W*.5-S*.06,ty=y+H-S*.05-tp*H*.35;D.add(tx,ty,()=>{box3(c,tx,ty,S*.12,S*.24,S*.02,S*.1,'#e5484d','#c33a3e',0);box3(c,tx+S*.01,ty+S*.18,S*.1,S*.06,S*.12,S*.06,'#bfe0f5','#8fc4de',0);box3(c,tx,ty-S*.02,S*.12,S*.16,S*.12,S*.1,'#9aa0a8','#7d868f',0)})}
function indOne(c,x,y,S,i,l,dn,t){const GL=dn?IND_GND_H:IND_GND_L;Rc(c,x+S*.03,y+S*.03,S*.94,S*.94,GL[(hh(i,97)*GL.length)|0]);const lay=indLay(i,dn?1:0,l);
 const D=DS();for(const [m,fx,fy,fw,fd] of lay){const bx=x+S*fx,by=y+S*fy,bw=S*fw,bd=S*fd;D.add(bx+bw/2,by+bd/2,()=>indMod(c,m,bx,by,bw,bd,S,t,i*3+fx*7,l))}
 if(dn)indHvy(c,x,y,S,S,S,t,i,l,D);const zk0=ZK;if(dn){ZK*=INDZK[l]||1;IHD=1}try{D.run()}finally{ZK=zk0;IHD=0}}
const INDZK=[1,1.1,1.4,1.8]; /* heavy industry grows much taller than light */
// big industrial complexes: halls, tank farms, stacks, cooling towers, container yards with cranes
function indLot(c,a,x,y,W,H,S,t){const w=lw[a],h=lh[a],dn=den[a],l=lv[a],area=w*h;
 Rc(c,x+S*.03,y+S*.03,W-S*.06,H-S*.06,dn?'#b9b09c':'#cbc2ae');
 for(let k=1;k<h;k++)Rc(c,x+S*.05,y+k*S-S*.06,W-S*.1,S*.12,'#8c8f93');
 const occ=new Uint8Array(area),mods=[],put=(cx,cy,cw,ch,m)=>{for(let yy=cy;yy<cy+ch;yy++)for(let xx=cx;xx<cx+cw;xx++)occ[yy*w+xx]=1;mods.push([m,cx,cy,cw,ch])};
 const fitsC=(cx,cy,cw,ch)=>{if(cx+cw>w||cy+ch>h)return false;for(let yy=cy;yy<cy+ch;yy++)for(let xx=cx;xx<cx+cw;xx++)if(occ[yy*w+xx])return false;return true};
 const BIGL=['bighall','distrib','arch','brewery','mfg','lumber','grain'],BIGH=['bighall','foundry','refinery','grain','bighall','foundry'],big=[];if(area>=4)big.push((dn?BIGH:BIGL)[(hh(a,711)*(dn?BIGH:BIGL).length)|0]);if(dn&&area>=9&&l>=2)big.push('cool');if(!dn&&area>=6)big.push('crane');if(dn&&area>=6)big.push('tankfarm');
 let n=0;for(const m of big){const [cw,ch]=IBIG.includes(m)?(area>=9&&hh(a,1)<.6?[2,2]:w>=2?[2,1]:[1,2]):m==='crane'?(w>=2?[2,1]:[1,2]):[2,2];
  for(let tries=0;tries<12;tries++){const cx=(hh(a,10+tries+n*13)*(w-cw+1))|0,cy=(hh(a,30+tries+n*13)*(h-ch+1))|0;if(fitsC(cx,cy,cw,ch)){put(cx,cy,cw,ch,m);break}}n++}
 const singles=dn?['tanks','stack','silos','pipes','box','scrap','tanks','hall','pump','vats','chem','solar','steel','gas','flare','conv','kiln','paint','textile','print','column','fuel','blast','wtower','column','blast','cement','smelt','tyre','pulp','glass','sphere','magnet','subst','cement','smelt','tyre','pulp','glass','sphere','magnet','subst']:['cont','logs','trucks','box','water','office','hall','scrap','green','solar','mill','brew','robot','bake','recy','quarry','saw','dairy','chip','dock','pallets','wtower','dock','yardco','lab','garage','bottle','furn','cold','data','nursery','mini','lab','garage','bottle','furn','cold','data','nursery','mini'];
 for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++)if(!occ[yy*w+xx])put(xx,yy,1,1,singles[(hh(a*7+xx*3+yy*11,50)*singles.length)|0]);
 const D=DS();
 for(const [m,cx,cy,cw,ch] of mods){const bx=x+cx*S+S*.08,by=y+cy*S+S*.1,bw=cw*S-S*.16,bd=ch*S-S*.2,sd=a*5+cx*17+cy*29;
  const mm=m==='bighall'?'hall':m==='tankfarm'?'tanks':m;if(IBIG.includes(m)&&m!=='bighall'){D.add(bx+bw/2,by+bd/2,()=>indBig(c,m,bx,by,bw,bd,S,t,sd,l));continue}D.add(bx+bw/2,by+bd/2,()=>indMod(c,mm,bx,by,bw,bd,S,t,sd,l));
  if(m==='bighall'&&dn)D.add(bx+bw*.9,by+bd*.15,()=>indMod(c,'stack',bx+bw*.85,by+bd*.08,S*.1,S*.1,S,t,sd+1,l))}
 if(!dn)for(const [px,py] of [[x+S*.15,y+H-S*.12],[x+W-S*.15,y+S*.15]])D.add(px,py,()=>treeAt(c,px,py,S*.12));else indHvy(c,x,y,W,H,S,t,a,l,D);
 const zk0=ZK;if(dn){ZK*=INDZK[l]||1;IHD=1}try{D.run()}finally{ZK=zk0;IHD=0}}
// light residential houses: five styles plus bushes, path and mailbox
function lhouse(c,x,y,w,d,h,wall,r0,r1,i,l,t){lhouse0(c,x,y,w,d,h,wall,r0,r1,i,l,t);const m0=CURM;try{houseLife(c,x,y,w,d,h,i,l,t)}finally{if(m0)setM(c,m0)}}
function lhouse0(c,x,y,w,d,h,wall,r0,r1,i,l,t){const sty=i>=0&&i<N?nVar(i,96,34):(hh(i,96)*34)|0,S2=S;
 Rc(c,x+w*.42,y+d,w*.16,S2*.3,'#e3dccb'); // front path
 if(S>=DETAIL_ZOOM&&!FLATV){
  // Paving stones and a low garden lamp beside the path.
  const mid=x+w*.5,fy=y+d,step=S*.045;
  for(let k=0;k<6;k++){
   const py=fy+k*step;
   Rc(c,mid-w*.11,py,w*.22,step*.85,k%2?'#d8d0be':'#eee9db');
   Rc(c,mid-w*.11,py+step*.85,w*.22,step*.15,'#999184')
  }
  if(S>=FINE_ZOOM){
   const lx=mid+w*.23,ly=fy+S*.16;
   box3(c,lx,ly,S*.021,S*.021,0,S*.075,'#485261','#374251',0);
   box3(c,lx-S*.007,ly-S*.007,S*.035,S*.035,S*.075,S*.027,'#fff0c5',NIGHT?'#ffcd69':'#d3e1e8',0);
   box3(c,lx-S*.011,ly-S*.011,S*.043,S*.043,S*.102,S*.01,'#536373','#2e3944',0)
  }
 }
 const bush=()=>{const n=Math.max(2,Math.round(w/S2*5));for(let k=0;k<n;k++){const bx2=x+(k+.5)*w/n,by2=y+d+S2*.04;if(Math.abs(bx2-(x+w/2))<w*.1)continue;withBB(c,bx2,by2,()=>Ci(c,bx2,by2-S2*.03,S2*.04,k%3?'#3fa860':'#2f8a3f'))}};
 const mail=()=>{const mx=x-S2*.06,my=y+d+S2*.22;withBB(c,mx,my,()=>{Rc(c,mx-S2*.008,my-S2*.08,S2*.016,S2*.08,'#6b4a30');Rc(c,mx-S2*.03,my-S2*.11,S2*.06,S2*.035,['#3d8bfd','#e5484d','#333'][i%3])})};
 if(sty===1){house(c,x,y,w*.8,d,h,wall,r0,r1);const gx=x+w*.8,gy=y+d*.25,gw=w*.32,gd=d*.75,gh=h*.7;block(c,gx,gy,gw,gd,gh,shade(r0,-.1),wall);Rc(c,gx+gw*.12,gy+gd-gh*.75,gw*.76,gh*.75,'#cfd3d8');
  for(let k=1;k<4;k++)Rc(c,gx+gw*.12,gy+gd-gh*.75+k*gh*.18,gw*.76,Math.max(.5,S2*.008),'#aab1b8')}
 else if(sty===2){const h1=h*.75,ww=tc_('#b07a4a');block(c,x,y,w,d,h1,'#e9e9e9',wall);Rc(c,x+w*.08,y+d-h1*.75,w*.5,h1*.55,'#8fc3e8');Rc(c,x+w*.68,y+d-h1*.7,w*.14,h1*.7,'#5b4636');
  box3(c,x+w*.35,y,w*.65,d*.85,h1,h*.55,'#f0f0f0',ww,0);setM(c,roofM(h1+h*.55));c.fillStyle='#2b4c86';for(let k=0;k<3;k++)c.fillRect(x+w*(.42+k*.18),y+d*.15,w*.14,d*.5);CURM=null}
 else if(sty===3){const fv=GM[3]>0,porch=()=>{const py2=fv?y+d:y-S2*.09;for(const px2 of [x+w*.12,x+w*.88])seg(c,P(px2,py2+(fv?S2*.08:0),0),P(px2,py2+(fv?S2*.08:0),h*.6),'#f4f2ec',Math.max(1,S2*.02));
   box3(c,x+w*.08,py2,w*.84,S2*.09,h*.6,S2*.025,r0,r1,0)};if(!fv)porch();house(c,x,y,w,d,h,wall,r0,r1);if(fv)porch()}
 else if(sty===4){house(c,x+w*.08,y,w*.84,d,h*1.45,wall,r0,r1);box3(c,x+w*.3,y+d*.55,w*.16,d*.2,h*1.45,h*.25,shade(r0,-.1),wall,0)}
 else if(sty>=26)lhouseZ(c,x,y,w,d,h,wall,r0,r1,i,l,t,sty);
 else if(sty>=5)lhouseX(c,x,y,w,d,h,wall,r0,r1,i,l,t,sty);
 else house(c,x,y,w,d,h,wall,r0,r1);
 if(GM[3]>0)bush();if(hh(i,97)>.3)mail()}
// apartments: slab, balconies, townhouses, terraces, twin towers, courtyard block
const ABR=['#9c6644','#7f5539','#b08968','#e6ccb2','#a3b18a','#588157','#457b9d','#a8dadc','#e63946','#f1faee','#ffb703','#8338ec','#3a86ff','#fb5607','#ff006e','#606c38','#dda15e','#bc6c25','#cdb4db','#264653','#e06666','#6fa8dc','#ffd966','#8e7cc3','#45818e','#bf9000','#a64d79','#38761d','#f4cccc','#cfe2f3','#fff2cc','#d9d2e9','#ead1dc','#c27ba0','#93c47d','#76a5af','#e69138','#6fa8dc','#c9785a','#d9b48f','#9fb0c2','#e3d6c4','#b9a0c9','#a8c29a','#d6a2a2','#e8d7b0','#8fa8a0','#cf9f7a','#f0e6d2','#b5c7d3'];
const ARF=['#8a6e5c','#6d7a86','#5e6b5a','#7a6a8a','#4a4e69','#9a8c98','#5e503f','#3d405b','#6b705c','#a5a58d','#7f5539','#2b2d42','#b08968','#585123'];
function apt(c,bx,by,bw,bd,th,seed,l,t){apt0(c,bx,by,bw,bd,th,seed,l,t);const m0=CURM;try{aptLife(c,bx,by,bw,bd,Math.min(th,CAPH),seed,l,t)}finally{if(m0)setM(c,m0)}}
/* everyday life round homes, added on top of every house and apartment style: the seasons (chimney smoke in winter, lights in December, pumpkins in October, bunting in July), mailboxes, bins on collection day, someone mowing, a sprinkler, a kid on a bike; on apartments pigeons, dishes, aerials with warning lights, delivery vans, bike racks and the odd moving day */
const LIGHTC=['#ff4d4d','#ffd23f','#3fb85c','#3d8bfd','#ff8fd0'];
function eaveLights(c,pts,t,sd,S2){for(let s2=0;s2<pts.length-1;s2++){const [a,b]=[pts[s2],pts[s2+1]],n=Math.max(3,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/(S2*.07)));for(let k=0;k<=n;k++){const u=k/n,on=((t*2|0)+k+sd)%3!==0;if(!on&&!NIGHT)continue;sdot(c,P(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]),Math.max(1,S2*.012),LIGHTC[(k+sd)%5])}}}
function houseLife(c,x,y,w,d,h,i,l,t){if(t===0||!st||S<26)return;const big=S>=40;const m=((st.month%12)+12)%12,r=k=>hh(i,700+k),S2=S,fy=y+d,lw2=Math.max(.7,S2*.012);
 /* chimney smoke on cold months */
 if((m>=10||m<=2)&&r(0)<.55)for(let k=0;k<3;k++){const ph=((t*.35+k/3+r(1))%1),p=P(x+w*.72+ph*S2*.1,y+d*.5,h+S2*.1+ph*S2*.35);scr(c,()=>{c.fillStyle='rgba(225,228,232,'+(.6*(1-ph)).toFixed(2)+')';c.beginPath();c.arc(p[0],p[1],Math.max(1.5,S2*(.025+.045*ph)),0,7);c.fill()})}
 /* seasonal decorations */
 if(m===11&&r(2)<.75)eaveLights(c,[[x,fy,h],[x+w,fy,h],[x+w,y,h]],t,i&7,S2);
 if(m===9&&r(3)<.55)for(let k=0;k<(r(4)<.5?1:2);k++){const px=x+w*(.3-k*.12),py=fy+S2*.05;sdot(c,P(px,py,S2*.02),Math.max(1.5,S2*.03),'#f28c28');sdot(c,P(px,py,S2*.05),Math.max(.8,S2*.01),'#3f7a2a');if(NIGHT)sdot(c,P(px,py,S2*.022),Math.max(.8,S2*.012),'#ffe066')}
 if(m===6&&r(5)<.4){const a=[x,fy,h*.95],b=[x+w,fy,h*.95],n=7;for(let k=0;k<n;k++){const u=(k+.5)/n,q=P(a[0]+(b[0]-a[0])*u,fy,h*.95-Math.sin(u*Math.PI)*S2*.03),wv=Math.sin(t*3+k)*S2*.006;scr(c,()=>{c.fillStyle=LIGHTC[k%5];c.beginPath();c.moveTo(q[0]-S2*.018,q[1]);c.lineTo(q[0]+S2*.018,q[1]);c.lineTo(q[0]+wv,q[1]+S2*.04);c.fill()})}}
 /* mailbox by the path */
 if(big&&r(6)<.6){const mx=x+w*.3,my=fy+S2*.22,col=['#2b2f36','#3d8bfd','#e5484d','#f2f4f6'][(r(7)*4)|0];seg(c,P(mx,my,0),P(mx,my,S2*.08),'#8a5a3c',Math.max(1,S2*.015));box3(c,mx-S2*.02,my-S2*.012,S2*.04,S2*.024,S2*.08,S2*.026,col,shade(col,-.2),0);if(((t*.05+r(8))%1)<.5)sdot(c,P(mx+S2*.022,my,S2*.11),Math.max(.8,S2*.012),'#e5484d')}
 /* wheelie bins out on collection day */
 if(big&&((st.month+i)%4===0)&&r(9)<.7)for(let k=0;k<2;k++){const bx=x+w+S2*.03+k*S2*.045,by2=fy+S2*.12,col=k?'#3d8bfd':'#3f7a4a';box3(c,bx,by2,S2*.035,S2*.035,0,S2*.06,col,shade(col,-.2),0)}
 /* summer: someone mowing the lawn, or a sprinkler */
 if(m>=4&&m<=8){if(r(10)<.14&&Math.sin(t*.2+i*3)>.1){const u=(Math.sin(t*.7+i)+1)/2,mx=x-w*.4+u*w*1.6,my=fy+S2*.13,dir=Math.cos(t*.7+i)>0?1:-1;box3(c,mx+dir*S2*.04-S2*.02,my-S2*.015,S2*.04,S2*.03,0,S2*.025,'#e5484d','#c0392b',0);zPpl(c,mx,my,S2*.85,'#3fb85c')}
  else if(r(11)<.12){const sx=x-w*.25,sy=fy+S2*.12,an=Math.sin(t*1.2+i)*1.2;for(let k=1;k<=5;k++){const q=P(sx+Math.cos(an)*S2*.04*k,sy+Math.sin(an)*S2*.02*k,S2*(.02+.06*Math.sin(k/5*Math.PI)));sdot(c,q,Math.max(.8,S2*.01),'rgba(190,230,255,.9)')}}}
 /* a kid riding a bike along the pavement */
 if(big&&r(12)<.08&&!NIGHT){const u=(t*.12+r(13))%1,bx=x-w*.6+u*w*2.6,by2=fy+S2*.33,wj=T(Math.floor(bx/S2),Math.floor(by2/S2));if(!(wj>=0&&ter[wj]&&kind[wj]!==1)){ /* the bike rides past the neighbours; not over water */for(const o of [-.025,.025])sdot(c,P(bx+o*S2,by2,S2*.015),Math.max(1,S2*.018),'#2b2f36');seg(c,P(bx-S2*.025,by2,S2*.03),P(bx+S2*.025,by2,S2*.03),['#e5484d','#3d8bfd','#f5c518'][(r(14)*3)|0],Math.max(1,S2*.012));zPpl(c,bx,by2,S2*.6,'#f28c28')}}}
function aptLife(c,bx,by,bw,bd,th,seed,l,t){if(t===0||!st||S<26)return;const big=S>=40;const m=((st.month%12)+12)%12,r=k=>hh(seed,720+k),S2=S,fy=by+bd;
 if(m===11&&r(0)<.6)eaveLights(c,[[bx,fy,th],[bx+bw,fy,th],[bx+bw,by,th]],t,seed&7,S2);
 /* roof: satellite dishes, an aerial with a red light on tall blocks, pigeons wheeling */
 if(big&&r(1)<.4)for(let k=0;k<2;k++){const px=bx+bw*(.2+k*.15),py=by+bd*.25;seg(c,P(px,py,th),P(px,py,th+S2*.05),'#9aa0a8',Math.max(.8,S2*.01));sdot(c,P(px,py,th+S2*.06),Math.max(1.5,S2*.03),'#e8ebee')}
 if(th>S2*.9&&r(2)<.55){const px=bx+bw*.8,py=by+bd*.3,top=th+S2*.35;seg(c,P(px,py,th),P(px,py,top),'#8a929a',Math.max(1,S2*.015));for(const f of [.4,.7])seg(c,P(px-S2*.05,py,th+(top-th)*f),P(px+S2*.05,py,th+(top-th)*f),'#8a929a',Math.max(.7,S2*.01));if(((t*1.5)|0)%2||!NIGHT)sdot(c,P(px,py,top),Math.max(1.2,S2*.025),NIGHT?'#ff3b3b':'#c0392b')}
 if(r(3)<.3){const cx=bx+bw/2,cy=by+bd/2;for(let k=0;k<5;k++){const an=t*.8+k*1.25+r(4)*6,q=P(cx+Math.cos(an)*bw*.55,cy+Math.sin(an)*bd*.55,th+S2*(.3+.08*Math.sin(an*2)));scr(c,()=>{c.strokeStyle='#4a4e57';c.lineWidth=Math.max(.8,S2*.012);const f=Math.sin(t*10+k)*S2*.012;c.beginPath();c.moveTo(q[0]-S2*.025,q[1]-f);c.lineTo(q[0],q[1]);c.lineTo(q[0]+S2*.025,q[1]-f);c.stroke()})}}
 /* ground: a bike rack, a delivery van now and then, and once in a while someone moving in */
 if(big&&r(5)<.5)for(let k=0;k<3;k++){const px=bx+bw*.08+k*S2*.05,py=fy+S2*.05;for(const o of [-.018,.018])sdot(c,P(px,py+o*S2,S2*.015),Math.max(.8,S2*.014),'#2b2f36');seg(c,P(px,py-S2*.018,S2*.03),P(px,py+S2*.018,S2*.03),LIGHTC[(k+seed)%5],Math.max(.8,S2*.01))}
 if(Math.sin(t*.12+seed)>.55){const vx=bx+bw*.55,vy=fy+S2*.07;box3(c,vx,vy,S2*.2,S2*.08,S2*.01,S2*.09,'#f2f4f6','#cfd5db',0);box3(c,vx+S2*.2,vy,S2*.06,S2*.08,S2*.01,S2*.06,'#f2f4f6','#cfd5db',0);const u=(Math.sin(t*.9+seed)+1)/2;zPpl(c,vx+S2*.05,vy-u*S2*.07,S2*.8,'#f28c28');box3(c,vx+S2*.03,vy-u*S2*.07-S2*.01,S2*.04,S2*.03,S2*.06,S2*.03,'#c9a27a','#a07850',0)}
 else if(r(6)<.06&&Math.sin(t*.05+seed*2)>.4){const vx=bx+bw*.3,vy=fy+S2*.07;box3(c,vx,vy,S2*.3,S2*.12,S2*.01,S2*.16,'#ffffff','#dfe3e7',0);box3(c,vx+S2*.3,vy+S2*.01,S2*.08,S2*.1,S2*.01,S2*.09,'#e5484d','#c0392b',0);for(let k=0;k<3;k++)box3(c,vx-S2*.12+k*S2*.035,vy+S2*.02,S2*.03,S2*.03,k%2?S2*.03:0,S2*.03,'#c9a27a','#a07850',0);for(let k=0;k<2;k++){const u=(Math.sin(t*.8+k*3)+1)/2;zPpl(c,vx-S2*.05-u*S2*.05,vy-u*S2*.1,S2*.8,LIGHTC[k+1])}}}
function apt0(c,bx,by,bw,bd,th,seed,l,t){th=Math.min(th,CAPH);const sty=(hh(seed,95)*33)|0;if(sty>=25){aptZ(c,bx,by,bw,bd,th,seed,l,t,sty);return}if(sty>=6){aptX(c,bx,by,bw,bd,th,seed,l,t,sty);return}const br=ABR[(hh(seed,94)*ABR.length)|0],rf=ARF[(hh(seed,93)*ARF.length)|0],S2=S,ws=hh(seed,92)<.5?0:2;
 const roofTop=(px,py,z)=>{const rt=(hh(seed,91)*4)|0;if(rt===0)cyl(c,px,py,Math.min(bw,bd)*.14,S2*.14,'#9c7a5a',0,z);else if(rt===1){setM(c,roofM(z));c.fillStyle='#7cc36a';c.fillRect(px-bw*.3,py-bd*.3,bw*.6,bd*.6);CURM=null;treeAt(c,px,py,S2*.08)}
  else if(rt===2)for(let k=0;k<2;k++)box3(c,px-bw*.2+k*bw*.25,py-bd*.1,bw*.14,bd*.14,z,S2*.05,'#dfe3e8','#aab3bd',0)};
 const blink=(px,py,z)=>{if(l>=3&&(t*1.5+seed|0)%2){const q=P(px,py,z);scr(c,()=>{c.fillStyle='#ff3b30';c.fillRect(q[0]-1.5,q[1]-1.5,3,3)})}};
 if(sty===2&&th<S2*.9){const ax=bw>=bd,n=3,cols=[br,ABR[(hh(seed,90)*ABR.length)|0],ABR[(hh(seed,89)*ABR.length)|0]],D=DS();
  for(let k=0;k<n;k++){const hx=ax?bx+k*bw/n:bx,hy=ax?by:by+k*bd/n,hw=ax?bw/n:bw,hd=ax?bd:bd/n,r=ROOF[(hh(seed,k+80)*5)|0];D.add(hx+hw/2,hy+hd/2,()=>house(c,hx+hw*.04,hy,hw*.92,hd,th*.9,cols[k],r[0],r[1]))}D.run();return}
 if(sty===3){const n=3,D=DS();let z=0;for(let k=0;k<n;k++){const dd=bd*(1-k*.25),th2=th/n,z0=z;D.add(bx+bw/2,by+dd/2+k*.001,()=>{box3(c,bx,by,bw,dd,z0,th2,rf,br,z0?0:1);owins(c,bx,by,bw,dd,z0,th2,ws,'#8fc3e8');
   if(k<n-1){setM(c,roofM(z0+th2));c.fillStyle='#8fd16a';c.fillRect(bx+bw*.05,by+bd*(1-(k+1)*.25),bw*.9,bd*.2);CURM=null}});z+=th2}
  const L=[];D.run();blink(bx+bw/2,by+bd*.25,th);return}
 if(sty===4){const ax=bw>=bd,[A1,B1]=ax?[[bx,by,bw*.42,bd],[bx+bw*.58,by,bw*.42,bd]]:[[bx,by,bw,bd*.42],[bx,by+bd*.58,bw,bd*.42]],D=DS();
  for(const [q,m] of [[A1,1],[B1,.8]])D.add(q[0]+q[2]/2,q[1]+q[3]/2,()=>{box3(c,...q,0,th*m,rf,br,1);owins(c,...q,0,th*m,ws,'#8fc3e8');roofTop(q[0]+q[2]/2,q[1]+q[3]/2,th*m)});D.run();blink(A1[0]+A1[2]/2,A1[1]+A1[3]/2,th);return}
 if(sty===5&&bw>S2*.5&&bd>S2*.4){const D=DS(),wd=Math.min(bw,bd)*.3,parts=[[bx,by,bw,wd],[bx,by+wd,wd,bd-wd],[bx+bw-wd,by+wd,wd,bd-wd]];
  for(const q of parts)D.add(q[0]+q[2]/2,q[1]+q[3]/2,()=>{box3(c,...q,0,th,rf,br,1);owins(c,...q,0,th,ws,'#8fc3e8')});
  D.add(bx+bw/2,by+bd*.7,()=>treeAt(c,bx+bw/2,by+bd*.7,S2*.1));D.run();blink(bx+bw/2,by+wd/2,th);return}
 // slab (0) or balconies (1)
 box3(c,bx,by,bw,bd,0,th,rf,br,1);owins(c,bx,by,bw,bd,0,th,ws,'#8fc3e8');
 if(sty===1||sty===5){const fl=Math.max(1,Math.round(th/S2*5)),fh=th/fl,o=S2*.05;
  for(const [nx,ny] of [[0,1],[1,0],[0,-1],[-1,0]]){if(GM[1]*nx+GM[3]*ny<=.001)continue;
   for(let k=1;k<=fl;k++){const z=k*fh-fh*.95;if(ny)box3(c,bx+bw*.06,ny>0?by+bd:by-o,bw*.88,o,z,S2*.015,'#f4f4f4','#d0d0d0',0);else box3(c,nx>0?bx+bw:bx-o,by+bd*.06,o,bd*.88,z,S2*.015,'#f4f4f4','#d0d0d0',0)}}}
 roofTop(bx+bw/2,by+bd/2,th);blink(bx+bw/2,by+bd/2,th)}
// shops: storefront, cafe, gas station, diner, corner store, fast food, twin shops, market
function shop(c,x,y,S,i,l,t){const sty=(hh(i,90)*33)|0;if(sty>=25){shopZ(c,x,y,S,i,l,t,sty);return}if(sty>=8){shopX(c,x,y,S,i,l,t,sty);return}const hf=l===2?1.5:1,sw=SHOPW[(hh(i,61)*SHOPW.length)|0],sw2=SHOPW[(hh(i,63)*SHOPW.length)|0],aw=SHOPA[(hh(i,62)*SHOPA.length)|0],aw2=SHOPA[(hh(i,64)*SHOPA.length)|0],rf=SHOPR[(hh(i,65)*SHOPR.length)|0];
 Rc(c,x+S*.03,y+S*.03,S*.94,S*.94,'#e4e0d6');
 const upper=(bx,by,bw,bd,h)=>{if(l===2)wins(c,bx+bw*.08,by+bd-h+h*.08,bw*.84,h*.3,Math.max(2,Math.round(bw/S*4)),1)};
 const front=(bx,by,bw,bd,h,col)=>{block(c,bx,by,bw,bd,h,rf,sw);wins(c,bx+bw*.1,by+bd-h*.55,bw*.8,h*.3,Math.max(2,Math.round(bw/S*4)),1);awn(c,bx,by+bd-h*.68,bw,S*.07,col||aw);upper(bx,by,bw,bd,h)};
 const pl=(px,py,col)=>withBB(c,px,py,()=>{Rc(c,px-S*.04,py-S*.05,S*.08,S*.05,'#b48a52');Ci(c,px,py-S*.07,S*.04,col)});
 if(sty===1){front(x+S*.1,y+S*.2,S*.7,S*.36,S*.24*hf);for(let k=0;k<3;k++){const ux=x+S*(.2+k*.27),uy=y+S*.78;withBB(c,ux,uy,()=>{Rc(c,ux-S*.006,uy-S*.16,S*.012,S*.16,'#666');c.fillStyle=[aw,'#fff',aw2][k];c.beginPath();c.moveTo(ux-S*.11,uy-S*.13);c.lineTo(ux,uy-S*.2);c.lineTo(ux+S*.11,uy-S*.13);c.fill();Rc(c,ux-S*.06,uy-S*.06,S*.12,S*.02,'#fff')})}}
 else if(sty===2){const D=DS();D.add(x+S*.74,y+S*.25,()=>{block(c,x+S*.55,y+S*.1,S*.38,S*.3,S*.2*hf,rf,sw);wins(c,x+S*.6,y+S*.4-S*.15,S*.28,S*.08,2,1)});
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
function shopLot(c,a,x,y,W,H,S,t){shopLot0(c,a,x,y,W,H,S,t);zmore(c,'shop',x+W-S,y+H-S,S,a,t,lv[a])}
function shopLot0(c,a,x,y,W,H,S,t){const sty=(hh(a,94)*5)|0;if(sty>=3){shopLotX(c,a,x,y,W,H,S,t,sty);return}const l=lv[a],sw=SHOPW[(hh(a,61)*SHOPW.length)|0],aw=SHOPA[(hh(a,62)*SHOPA.length)|0],aw2=SHOPA[(hh(a,64)*SHOPA.length)|0],rf=SHOPR[(hh(a,65)*SHOPR.length)|0];
 Rc(c,x+S*.03,y+S*.03,W-S*.06,H-S*.06,'#d9d2c3');
 if(sty===0){const n=Math.max(2,Math.round(W/S*2)),h=S*(.32+l*.05);for(let k=0;k<n;k++){const bw=(W-S*.2)/n,bx=x+S*.1+k*bw,col=SHOPW[(hh(a,k+100)*SHOPW.length)|0],ac=SHOPA[(hh(a,k+110)*SHOPA.length)|0],hk=h*(.85+hh(a,k+120)*.35);
   block(c,bx,y+S*.1,bw*.96,H*.4,hk,rf,col);wins(c,bx+bw*.1,y+S*.1+H*.4-hk*.55,bw*.76,hk*.3,2,1);awn(c,bx,y+S*.1+H*.4-hk*.68,bw*.96,S*.07,ac);BOXES=[]}
  const D=DS();for(let k=0;k<Math.round(W/S*1.5);k++){const px=x+S*.3+k*S*.66,py=y+H*.75;D.add(px,py,()=>treeAt(c,px,py,S*.1))}
  for(let k=0;k<3;k++){const u=(t*.05+hh(a,k+130))%1,px=x+S*.1+u*(W-S*.2),py=y+H*.58+k*S*.06;D.add(px,py,()=>withBB(c,px,py,()=>{Rc(c,px-S*.02,py-S*.09,S*.04,S*.06,CONT[(a+k)%8]);Ci(c,px,py-S*.11,S*.018,'#f3c79a')}))}D.run()}
 else if(sty===1){const h=S*(.5+l*.06);block(c,x+W*.08,y+H*.1,W*.84,H*.5,h,rf,'#2f2f45');Rc(c,x+W*.15,y+H*.6-h*.75,W*.7,h*.25,aw);
  for(let k=0;k<8;k++)if(((t*4|0)+k)%2)Rc(c,x+W*(.17+k*.085),y+H*.6-h*.79,W*.03,S*.03,'#fff3b0');Rc(c,x+W*.35,y+H*.6-h*.42,W*.3,h*.42,'#5a6a7a');
  for(let k=0;k<Math.round(W/S*3);k++)miniCar(c,x+W*.06+k*S*.33,y+H*.8,S*.24,S*.13,CONT[(a+k)%8],0)}
 else{const h=S*(.3+l*.05);block(c,x+W*.08,y+H*.08,W*.5,H*.36,h,rf,'#dfe9f3');wins(c,x+W*.1,y+H*.44-h*.85,W*.46,h*.7,4,1);Rc(c,x+W*.62,y+H*.08-S*.02,W*.3,S*.12,aw);BOXES=[];
  for(let r=0;r<Math.max(1,Math.round(H/S*1.4));r++)for(let k=0;k<Math.round(W/S*3);k++){const px=x+W*.06+k*S*.33,py=y+H*.55+r*S*.3;if(py>y+H-S*.2)continue;miniCar(c,px,py,S*.24,S*.13,CONT[(a+k+r*3)%8],0)}
  for(let k=0;k<6;k++)Rc(c,x+W*(.1+k*.15),y+H*.5,S*.06,S*.02,k%2?aw:aw2)}}
// ---------- more styles ----------
// a gable roof of any height sitting on a box top at height z
// Interpolate within the projected slopes so courses follow the roof as the view rotates.
function roofTiles(c,p,w,rise){
 if(w<11||rise<3)return;
 c.save();
 if(p.length===3){
  const x=(p[0][0]+p[1][0]+p[2][0])/3,y=(p[0][1]+p[1][1]+p[2][1])/3;
  const r=Math.min(3,Math.abs(p[1][0]-p[0][0])*.085,rise*.14);
  if(r>=1){c.fillStyle='#4d5157';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle='#efe7d4';c.lineWidth=.8;c.stroke()}
 }else{
  const rows=Math.min(9,Math.max(3,Math.round(rise/4))),cols=Math.min(24,Math.ceil(w/8));
  const point=(u,v)=>[p[0][0]+u*(p[1][0]-p[0][0])+v*(p[3][0]-p[0][0]),p[0][1]+u*(p[1][1]-p[0][1])+v*(p[3][1]-p[0][1])];
  c.lineWidth=.72;c.strokeStyle='rgba(38,19,12,.27)';c.beginPath();
  for(let j=0;j<rows;j++){
   c.moveTo(...point(0,j/rows));c.lineTo(...point(1,j/rows));
   if(S>=FINE_ZOOM)for(let k=j%2?.5:1;k<cols;k++){
    c.moveTo(...point(k/cols,j/rows));c.lineTo(...point(k/cols,(j+1)/rows))
   }
  }
  c.stroke();c.strokeStyle='rgba(255,239,206,.55)';c.lineWidth=1.2;
  c.beginPath();c.moveTo(...p[2]);c.lineTo(...p[3]);c.stroke()
 }
 c.restore()
}
function gable(c,x,y,w,d,z,rh,roof,roof2,wall){if(TINT){roof=mix(roof,TINT,.28);roof2=mix(roof2,TINT,.28)}const e=w*.05,ym=y+d/2,z2=z+rh,x0=x-e,x1=x+w+e,y0=y-e*.7,y1=y+d+e*.7;
 const Fs=[[[x0,y0,z],[x1,y0,z],[x1,ym,z2],[x0,ym,z2],0,-1],[[x0,y1,z],[x1,y1,z],[x1,ym,z2],[x0,ym,z2],0,1],[[x,y,z],[x,y+d,z],[x,ym,z2],null,-1,0],[[x+w,y,z],[x+w,y+d,z],[x+w,ym,z2],null,1,0]];
 const dp=q=>{let t2=0,n=0;for(let k=0;k<4;k++)if(q[k]){t2+=GM[1]*q[k][0]+GM[3]*q[k][1];n++}return t2/n};Fs.sort((a,b)=>dp(a)-dp(b));
 for(const q of Fs){const pts=q.slice(0,4).filter(Boolean).map(p=>P(p[0],p[1],p[2])),front=GM[1]*q[4]+GM[3]*q[5]>0,sx=GM[0]*q[4]+GM[2]*q[5];poly(c,pts,q[3]?shade(front?roof:roof2,-.1*sx):shade(wall,-.1-.15*sx));
  if(S>=DETAIL_ZOOM&&!FLATV)roofTiles(c,pts,w,rh);
  else if(q[3]&&S>=16){const L=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f],n=Math.max(3,Math.min(7,Math.round(rh/S*12)));c.strokeStyle='rgba(0,0,0,.14)';c.lineWidth=Math.max(.6,S*.01);c.beginPath();for(let k=1;k<n;k++){const f=k/n,p=L(pts[0],pts[3],f),r=L(pts[1],pts[2],f);c.moveTo(p[0],p[1]);c.lineTo(r[0],r[1])}c.stroke();c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=Math.max(.8,S*.018);c.beginPath();c.moveTo(pts[0][0],pts[0][1]);c.lineTo(pts[1][0],pts[1][1]);c.stroke()}}
 if(S>=16){const a=P(x0,ym,z2),b=P(x1,ym,z2);c.strokeStyle=shade(roof,.12);c.lineWidth=Math.max(1,S*.025);c.lineCap='round';c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.lineCap='butt'}}
// coloured fill rectangles on the visible faces of a box (panels, bands, logs, bracing)
function faceDo(c,x,y,w,d,fn){for(const m of faceMs({x,y,w,d})){setM(c,m);fn(m)}setM(c,SCR)} /* back to screen space so roofs drawn next land in the right place */

// ---------- third wave of building styles ----------
function zCone(c,cx,cy,r,z,h,col){setM(c,SCR);col=tc_(col);const pts=[];for(let k=0;k<8;k++){const a=k/8*Math.PI*2;pts.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}
 const tp=P(cx,cy,z+h);for(let k=0;k<8;k++){const a=pts[k],b=pts[(k+1)%8],m=(a[1]+b[1])/2;poly(c,[P(a[0],a[1],z),P(b[0],b[1],z),tp],shade(col,m>cy?-.05:-.18))}
 for(let k=0;k<8;k++){const a=pts[k],b=pts[(k+1)%8];if((a[1]+b[1])/2>cy)poly(c,[P(a[0],a[1],z),P(b[0],b[1],z),tp],shade(col,(a[0]+b[0])/2>cx?-.12:0))}}
function zRing(c,cx,cy,r,z,col,w){const ctr=P(cx,cy,z);setM(c,SCR);c.strokeStyle=col;c.lineWidth=w;c.beginPath();let on=false;for(let k=0;k<=32;k++){const a=k/32*Math.PI*2,q=P(cx+Math.cos(a)*r,cy+Math.sin(a)*r,z);if(q[1]>=ctr[1]-.5){on?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]);on=true}else on=false}c.stroke()}
function zPyr(c,x,y,w,d,z,h,col){setM(c,SCR);col=tc_(col);const tp=P(x+w/2,y+d/2,z+h),A=P(x,y,z),B=P(x+w,y,z),C=P(x+w,y+d,z),D=P(x,y+d,z);
 poly(c,[A,B,tp],shade(col,-.2));poly(c,[D,A,tp],shade(col,-.15));poly(c,[B,C,tp],shade(col,-.08));poly(c,[C,D,tp],col)}
function zBike(c,px,py,S,col){const a=P(px,py,S*.03),b=P(px+S*.06,py,S*.03);scr(c,()=>{c.strokeStyle='#333';c.lineWidth=Math.max(.7,S*.008);for(const q of [a,b]){c.beginPath();c.arc(q[0],q[1],Math.max(1.2,S*.022),0,7);c.stroke()}
 c.strokeStyle=col;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo((a[0]+b[0])/2,a[1]-S*.03);c.lineTo(b[0],b[1]);c.stroke()})}
function zBench(c,px,py,S){box3(c,px,py,S*.12,S*.04,S*.025,S*.012,'#a0703f','#8a5a3c',0);box3(c,px,py,S*.12,S*.008,S*.025,S*.04,'#a0703f','#8a5a3c',0)}
function zLamp(c,px,py,S,h){seg(c,P(px,py,0),P(px,py,h),'#4a4e57',Math.max(.8,S*.012));const q=P(px,py,h);scr(c,()=>{c.fillStyle=NIGHT?'#ffe39a':'#f2f4f6';c.beginPath();c.arc(q[0],q[1],Math.max(1.3,S*.018),0,7);c.fill()})}
function zBins(c,px,py,S){box3(c,px,py,S*.05,S*.05,0,S*.06,'#2f8a3f','#3fa860',0);box3(c,px+S*.06,py,S*.05,S*.05,0,S*.06,'#3d6fd8','#3d8bfd',0)}
function zPlanter(c,px,py,S,k){box3(c,px,py,S*.08,S*.08,0,S*.04,'#9aa3ab','#b9c0c7',0);cyl(c,px+S*.04,py+S*.04,S*.04,S*.05,['#3fa860','#2f8a3f','#6ccd52'][k%3],1,S*.04)}