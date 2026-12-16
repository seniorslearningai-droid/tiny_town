// office towers: many shapes, window patterns, rooftops and shades of blue
const SHOPW=['#ff006e','#8338ec','#3a86ff','#06d6a0','#118ab2','#073b4c','#ef476f','#ffd166','#9b5de5','#00bbf9','#00f5d4','#f15bb5','#fee440','#e07a5f','#3d405b','#81b29a','#f2cc8f','#2f4f8f','#7a5cd6','#14a3a3','#3fb85c','#e5484d','#8b5e3c','#264653','#e76f51','#f4a261','#2a9d8f','#ffb703','#c77dff','#f6f1e7','#fde2e4','#e2f0cb','#dcd3f5','#ffe5c4','#d6ecfa','#c9785a','#d98c6a','#fff3b0','#cfe6d8','#f2d7ee','#e8e1d4','#b8d8e8','#f7c9b6'];
const SHOPA=['#06d6a0','#118ab2','#ef476f','#ffd166','#9b5de5','#00bbf9','#f15bb5','#fb5607','#8ac926','#1982c4','#6a4c93','#ff595e','#e5484d','#3d8bfd','#3fb85c','#e8a91c','#7a5cd6','#ff8fa3','#14a3a3','#ff6b4a','#2f4f8f','#9bc53d','#d6336c','#f5c518'];
const SHOPR=['#3d405b','#81b29a','#e07a5f','#264653','#a8dadc','#b08968','#6c757d','#8d99ae','#9fb4c8','#8a5a3c','#7f98b3','#d9d2c3','#6f7d8c','#b5654a','#5e6b78','#c2b49a','#4f6d7a'];
const OGL=['#00a6fb','#0582ca','#006494','#48cae4','#90e0ef','#023e8a','#5e60ce','#7400b8','#56cfe1','#64dfdf','#80ffdb','#4ea8de','#3c6e71','#284b63','#d9ed92','#b5e48c','#99d98c','#e9c46a','#f4a261','#c77dff','#ff8fab','#ffc2d1','#adb5bd','#495057','#b08a5a','#5fae8a','#a9b1ba','#6b7280','#8a7bd1','#c98f8f','#cdb891','#4f9e6e','#9a7b4f','#7d8a96','#5aa2e6','#a6c8ff','#7b8fe0','#46c2c9','#9db7c9','#5d76b8','#87d3e6','#3d9e9a','#6c63b5','#b7cfe6','#2a8fc4','#4fb3a5','#2bb3a3','#7f98b3','#3f78b8','#4a6fa5','#6cc4e8','#2e5c8a','#8fb8de','#3a8fb7','#5b7fd1','#7aa6c2','#1f6f8b','#93a8d6','#4b9cd3','#356aa0','#62b0c9','#8aa0c8','#26476e'];
const OFR=['#212529','#343a40','#f8f9fa','#e9ecef','#c9ada7','#9a8c98','#4a4e69','#22223b','#d4a373','#faedcd','#2b2d42','#8d99ae','#c9d6e3','#3a3f4a','#e9e1d3','#cbb89a','#f4f4f4','#59606b','#e6ecf2','#9fb2c6','#d8dde3','#b8c7d9','#eef2f6','#7d8fa3','#aebfd4','#dfe7ef'];
const OST=['#f2e9e4','#c9ada7','#9a8c98','#e0d5c1','#d8c3a5','#eae0d5','#c6ac8f','#5e503f','#a9927d','#ece4db','#d5dce6','#c3cfdc','#e4e9f0','#b9c6d6','#dde3ea','#e8dcc8','#c9b8a6','#b0b8c0','#f0e8dc','#a9a39a'];
function owins(c,x,y,w,d,z0,h,ws,col){const S2=S,rows=Math.max(1,Math.round(h/S2*5)),cols=Math.max(1,Math.round(Math.max(w,d)/S2*3)),fy=y+d,y0=fy-z0-h,gw=w/cols,gh=h/rows;
 for(const m of faceMs({x,y,w,d})){setM(c,m);c.fillStyle=col;
  if(ws===1)for(let r=0;r<rows;r++){const a=x+w*.03,b=y0+r*gh+gh*.3,ww=w*.94,hh2=gh*.42;c.fillRect(a,b,ww,hh2);if(S>=FINE_ZOOM)paneTrim(c,a,b,ww,hh2);if(LIT&&hh(b*3+m[4])>.25)LIT.push([m,a,b,ww,hh2])}
  else if(ws===2)for(let k=0;k<cols;k++){const a=x+k*gw+gw*.3,b=y0+h*.03,ww=gw*.4,hh2=h*.94;c.fillRect(a,b,ww,hh2);if(S>=FINE_ZOOM)paneTrim(c,a,b,ww,hh2);if(LIT&&hh(a*5+m[4])>.3)LIT.push([m,a,b,ww,hh2])}
  else for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const a=x+k*gw+gw*.18,b=y0+r*gh+gh*.2,ww=gw*.64,hh2=gh*.6;c.fillRect(a,b,ww,hh2);if(S>=FINE_ZOOM)paneTrim(c,a,b,ww,hh2);if(LIT&&hh(a*7+b+m[4])>.3)LIT.push([m,a,b,ww,hh2])}
  if(S2>=22){const tn=Math.max(.6,S2*.01);
   if(ws===1){c.fillStyle='rgba(40,50,60,.35)';for(let r=0;r<rows;r++){const b=y0+r*gh+gh*.3;for(let k=1;k<cols;k++)c.fillRect(x+k*gw,b,tn,gh*.42)}}
   else if(ws===2){c.fillStyle='rgba(40,50,60,.3)';for(let k=0;k<cols;k++)for(let r=1;r<rows;r++)c.fillRect(x+k*gw+gw*.3,y0+r*gh,gw*.4,tn)}
   else{const ac=hh(x*1.7+y*3.1,640)<.45;for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const a=x+k*gw+gw*.18,b=y0+r*gh+gh*.2,ww=gw*.64,hh2=gh*.6,q=hh(a*3.3+b*5.1,641);
    c.fillStyle='rgba(255,255,255,.5)';c.fillRect(a-gw*.04,b+hh2,ww+gw*.08,Math.max(.6,gh*.06));
    if(q<.2){c.fillStyle='rgba(250,244,228,.9)';c.fillRect(a,b,ww,hh2*(.25+q*2.5))}else if(q>.9){c.fillStyle='rgba(255,255,255,.35)';c.fillRect(a+ww*.55,b,ww*.12,hh2)}
    if(ac&&q>.45&&q<.55){c.fillStyle='#d3d7dc';c.fillRect(a+ww*.2,b+hh2+gh*.08,ww*.55,gh*.14);c.fillStyle='#8a929a';c.fillRect(a+ww*.25,b+hh2+gh*.11,ww*.2,gh*.08)}}}
   if(z0===0&&h>S2*.35&&w>S2*.25){const dw=Math.min(w*.22,S2*.18);c.fillStyle='#ffd66b';for(const sx of [-1,1]){const lx=x+w/2+sx*dw*.85-S2*.012,ly=fy-gh*.7;c.fillRect(lx,ly,S2*.024,S2*.03);if(LIT)LIT.push([m,lx-S2*.01,ly-S2*.01,S2*.045,S2*.05])}}}
  if(ws!==1&&rows>1){c.fillStyle='rgba(0,0,0,.11)';for(let r=1;r<rows;r++)c.fillRect(x,y0+r*gh-gh*.05,w,Math.max(.5,gh*.07))}
  if(z0===0&&h>S2*.35&&w>S2*.25){const dw=Math.min(w*.22,S2*.18);c.fillStyle='#2d3440';c.fillRect(x+w/2-dw/2,fy-gh*.85,dw,gh*.85);c.fillStyle='rgba(255,255,255,.85)';c.fillRect(x+w/2-dw*.7,fy-gh*.95,dw*1.4,Math.max(.6,gh*.1))}}
 CURM=null}
