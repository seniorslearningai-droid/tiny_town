function bolt(c,cx,cy,r){const P=[[.05,-1],[.55,-1],[.15,-.15],[.55,-.15],[-.3,1],[-.05,.2],[-.45,.2]];c.beginPath();P.forEach(([a,b],k)=>k?c.lineTo(cx+a*r,cy+b*r):c.moveTo(cx+a*r,cy+b*r));c.closePath();
 c.fillStyle='#ffd23f';c.fill();c.strokeStyle='#7a4a00';c.lineWidth=Math.max(1,r*.12);c.stroke()}
function whyIcon(c,x,y,r,w,z){c.lineWidth=Math.max(1,r*.14);
 const bg={road:'#4f555d',crime:'#e5484d',smog:'#8a8f6a',demand:['','#3fb85c','#3d8bfd','#e8a91c'][z]}[w];c.fillStyle=bg;c.strokeStyle='#fff';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke();
 c.fillStyle='#fff';c.strokeStyle='#fff';
 if(w==='road'){c.fillRect(x-r*.12,y-r*.7,r*.24,r*.3);c.fillRect(x-r*.12,y-r*.15,r*.24,r*.3);c.fillRect(x-r*.12,y+r*.4,r*.24,r*.3);c.strokeStyle='#ff6b6b';c.lineWidth=Math.max(1.5,r*.22);c.beginPath();c.moveTo(x-r*.6,y-r*.6);c.lineTo(x+r*.6,y+r*.6);c.stroke()}
 else if(w==='demand'){c.beginPath();c.moveTo(x-r*.55,y);c.lineTo(x+r*.55,y);c.lineTo(x,y+r*.6);c.closePath();c.fill();c.fillRect(x-r*.18,y-r*.6,r*.36,r*.62)}
 else if(w==='crime'){c.fillRect(x-r*.13,y-r*.62,r*.26,r*.75);c.beginPath();c.arc(x,y+r*.45,r*.15,0,7);c.fill()}
 else{for(let k=0;k<3;k++){c.beginPath();c.arc(x-r*.35+k*r*.35,y+(k%2?-r*.15:r*.1),r*.28,0,7);c.fill()}}}
function drop(c,cx,cy,r){c.beginPath();c.moveTo(cx,cy-r);c.quadraticCurveTo(cx+r*.9,cy+r*.1,cx,cy+r*.8);c.quadraticCurveTo(cx-r*.9,cy+r*.1,cx,cy-r);c.fillStyle='#4aa8e8';c.fill();c.strokeStyle='#fff';c.lineWidth=Math.max(1,r*.12);c.stroke()}
let coins=[];
function spawnCoins(inc){const now=performance.now(),cand=[];
 for(let n=0;n<40&&cand.length<6;n++){const i=(Math.random()*N)|0;if(kind[i]===3&&lv[i]&&!aban[i])cand.push(i)}
 for(const i of cand)coins.push({x:i%COLS+.5,y:(i/COLS|0)+.3,t:now});
 for(const b of blds)if(b&&(B[b.t].up<0||B[b.t].tour)&&Math.random()<.5)coins.push({x:b.x+b.s/2,y:b.y,t:now});
 if(coins.length>80)coins=coins.slice(-80)}
function drawCoins(c,S){const now=performance.now();coins=coins.filter(k=>now-k.t<1500);
 for(const k of coins){const a=(now-k.t)/1500,pp=P(k.x*S,k.y*S,S*.8+a*S*1.3/ZK),x=pp[0],y=pp[1],r=Math.max(4,S*.18);c.globalAlpha=1-a;
  Ci(c,x,y,r,'#f5c518');Ci(c,x,y,r*.75,'#ffd84d');c.fillStyle='#8a6500';c.font=`800 ${r*1.3}px Nunito`;c.textAlign='center';c.textBaseline='middle';c.fillText('$',x,y+r*.05)}c.globalAlpha=1}
function protesters(c,x,y,S,t,i){withBB(c,x+S*.5,y+S*.8,()=>drawProtesterSprites(c,x,y,S,t,i))}
function drawProtesterSprites(c,x,y,S,t,i){const shirts=['#e5484d','#7a5cd6','#3d8bfd','#e8a91c'];
 for(let k=0;k<3;k++){const bx=x+S*(.2+k*.3),by=y+S*.62+Math.sin(t*6+k*2+i)*S*.04,up=Math.abs(Math.sin(t*3+k))*S*.06;
  Ci(c,bx+S*.04,y+S*.86,S*.08,'rgba(0,0,0,.2)');RR(c,bx-S*.07,by-S*.1,S*.14,S*.2,S*.05,shirts[(k+i)%4]);Ci(c,bx,by-S*.16,S*.065,'#f0c8a0');
  Rc(c,bx+S*.07,by-S*.42-up,Math.max(1,S*.025),S*.34,'#7a5238');Rc(c,bx-S*.02,by-S*.52-up,S*.2,S*.13,'#fff');Rc(c,bx+S*.01,by-S*.47-up,S*.14,Math.max(1,S*.03),'#e5484d')}}
