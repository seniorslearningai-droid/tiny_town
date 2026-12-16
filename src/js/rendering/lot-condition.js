function trash(c,x,y,S,i,n){for(let k=0;k<Math.min(n,7);k++){const a=x+S*(.12+hh(i,30+k)*.76),b=y+S*(.12+hh(i,40+k)*.76),kd=k%3;
 if(kd===0)Ci(c,a,b,S*.045,'#f4f1ea');else if(kd===1)Rc(c,a,b,S*.07,S*.04,['#e5484d','#3d8bfd','#3fb85c'][k%3]);else Ci(c,a,b,S*.06,'#4a4f57')}}
function tag(c,x,y,S,i){withBB(c,x+S*.5,y+S*.85,()=>drawGraffitiSprite(c,x,y,S,i))}
function drawGraffitiSprite(c,x,y,S,i){const cols=['#ff3fa4','#7a5cd6','#21c7c7','#f5c518'];c.lineWidth=Math.max(1,S*.05);c.lineCap='round';
 for(let k=0;k<2;k++){c.strokeStyle=cols[(i+k)%4];c.beginPath();const bx=x+S*(.18+k*.32),by=y+S*(.8+k*.03);
  for(let s2=0;s2<=6;s2++){const px=bx+s2*S*.045,py=by+Math.sin(s2*1.7+i)*S*.05;s2?c.lineTo(px,py):c.moveTo(px,py)}c.stroke()}c.lineCap='butt'}
function drawBurnSite(c,x,y,S,i){
 // Scorched slab, broken walls, upright beams and scattered ash.
 Rc(c,x,y,S+.4,S+.4,'#312f30');
 Rc(c,x+S*.08,y+S*.08,S*.84,S*.84,'#18181c');
 if(S<8)return;
 const r=k=>hh(i,k+843);
 for(let k=0;k<16;k++){
  const a=x+S*(.12+r(k)*.7),b=y+S*(.12+r(k+20)*.7);
  Rc(c,a,b,S*(.035+.1*r(k+40)),S*.055,['#08090c','#48474a','#736d66','#252528'][k%4])
 }
 if(FLATV)return;
 for(let k=0;k<5;k++){
  const h=S*(.04+.18*r(k+60));
  box3(c,x+S*(.12+k*.15),y+S*.13,S*.145,S*.08,0,h,'#716b67','#222125',0)
 }
 for(const [a,b,k] of [[.14,.18,71],[.85,.19,72],[.15,.8,73]]){
  const h=S*(.18+.28*r(k));
  box3(c,x+S*a,y+S*b,S*.046,S*.046,0,h,'#99918a','#101013',0)
 }
 seg(c,P(x+.2*S,y+.78*S,0),P(x+.75*S,y+.3*S,.06*S),'#080809',Math.max(1,S*.05))
}
function ruin(c,x,y,S,i,crumb){withBB(c,x+S*.5,y+S*.92,()=>drawRuinSprite(c,x,y,S,i,crumb))}
function drawRuinSprite(c,x,y,S,i,crumb){c.strokeStyle='#6b4a30';c.lineWidth=Math.max(1,S*.05);c.beginPath(); // boarded-up door
 c.moveTo(x+S*.38,y+S*.72);c.lineTo(x+S*.62,y+S*.9);c.moveTo(x+S*.62,y+S*.72);c.lineTo(x+S*.38,y+S*.9);c.stroke();
 for(let k=0;k<4;k++)Ci(c,x+S*(.1+hh(i,50+k)*.8),y+S*(.88+hh(i,60+k)*.08),S*.035,'#5c8f3a'); // weeds
 if(!crumb)return;c.strokeStyle='#3b3430';c.lineWidth=Math.max(1,S*.03);c.beginPath();c.moveTo(x+S*.2,y+S*.3);c.lineTo(x+S*.32,y+S*.45);c.lineTo(x+S*.26,y+S*.6);
 c.moveTo(x+S*.75,y+S*.4);c.lineTo(x+S*.68,y+S*.55);c.stroke();Ci(c,x+S*.6,y+S*.25,S*.09,'rgba(60,50,40,.55)');
 for(let k=0;k<5;k++)Ci(c,x+S*(.15+hh(i,70+k)*.7),y+S*(.86+hh(i,80+k)*.1),S*(.04+hh(i,90+k)*.04),['#9a948c','#b5aea4','#7d776f'][k%3])}
