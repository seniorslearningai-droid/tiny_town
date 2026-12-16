function portGround(c,i,px,py,S,t){let C=PCOMP[PCI[i]];if(!C)return;if(C.type>=3){zGround(c,C,i,px,py,S);return}const s=C.stage;let [u,v]=pUV(C,i),bd=false;if(C.type===1&&s)[C,u,v,bd]=apIn(C,i);
 if(C.type===1){if(!s){Rc(c,px,py,S+.5,S+.5,'#d9d4ea');c.strokeStyle='#7a5cd6';c.lineWidth=Math.max(1,S*.06);c.setLineDash([S*.15,S*.1]);setM(c,GM);c.strokeRect(px+S*.12,py+S*.12,S*.76,S*.76);c.setLineDash([]);CURM=null;return}
  Rc(c,px,py,S+.5,S+.5,'#5fc24a');if(bd){if(s===4)apServiceRoad(c,C,u,v);return}
  const r=apRole(C,u,v);
  if(s===4&&C.wing)Rc(c,px,py,S+.3,S+.3,'#a6adaf');
  if(r==='gapark'||r==='thangar'||r==='carpark'||r==='fuel1'||r==='school'){Rc(c,px,py,S+.5,S+.5,r==='gapark'?'#b9bec4':r==='school'?'#5fc24a':'#a9afb6');if(r==='carpark'){c.fillStyle='#eef1f4';for(let k=1;k<4;k++)c.fillRect(px+S*k*.25,py+S*.1,Math.max(1,S*.02),S*.3)}return}
  if(r==='heli1'){Ci(c,px+S*.5,py+S*.5,S*.36,'#5d636a');return}
  if(r==='buffer'){
   if(C.wing){
    const [x,y,w,h]=pRect(C,u,v,0,.35,1,.3);Rc(c,x,y,w,h,'#71787e');
    const [a,b,d,e]=pRect(C,u,v,.22,.49,.56,.025);Rc(c,a,b,d,e,'#f1d06b')
   }
   return
  }
  if(r==='cross'){
   const y=apLay(C);
   if(v===(C.wing?.row??0)||y.rw2&&v===C.W-1){
    // Leave uninterrupted asphalt through the crossing.
    Rc(c,px,py,S+.3,S+.3,'#4d535a');
    for(const d of [0,.78]){
     Rc(c,px+d*S,py+.48*S,.22*S,.04*S,'#fff');
     Rc(c,px+.48*S,py+d*S,.04*S,.22*S,'#fff');
    }
   }else{
    if((!C.wing&&v===1)||(y.rw2&&v===C.W-2)||v===y.vl){
     const [x,y0,w,h]=pRect(C,u,v,0,.25,1,.5);Rc(c,x,y0,w,h,'#5d636a');
    }
    apRunway(c,C.transverse,v+C.pad,u,S,t,C.cols.length>1,C.cols[0]);
   }
   return
  }
  if(r==='run'){if(s===1){const [x,y,w,h]=pRect(C,u,v,0,.25,1.02,.5);Rc(c,x,y,w,h,'#c9b98a')}
   else apRunway(c,C.wing?.row===v?C.wing.axis:C,u,v,S,t,apLay(C).rw2,C.wing?.row??0)}
  else if(r==='taxi'){const [x,y,w,h]=pRect(C,u,v,0,.25,1.02,.5);Rc(c,x,y,w,h,'#5d636a');for(const fv of [.27,.73]){const [la,lb]=pRect(C,u,v,.5,fv,0,0);Ci(c,la,lb,Math.max(.8,S*.022),'#4a7dff')}const [a,b,ww,hh2]=pRect(C,u,v,0,.49,1,.03);Rc(c,a,b,ww,hh2,'#f5c518');
   if(C.pad&&v===1&&u===C.cols[C.cols.length-1]+1){
    for(const a of [.04,.1]){const [hx,hy,hw,hd]=pRect(C,u,v,a,.25,.025,.5);Rc(c,hx,hy,hw,hd,'#f5c518')}
   }
   const sp=[];if(u===1||u===C.L-2)sp.push(v>1?.7:-.1);if(v===1&&(u===1||u===C.L-2||C.L>=14&&u===(C.L>>1)))sp.push(.7);for(const fv of sp){const [a2,b2,w2,h2]=pRect(C,u,v,.3,fv,.4,.4);Rc(c,a2,b2,w2,h2,'#5d636a')}
   /* holding lines: two solid and two dashed yellow lines across each taxiway that joins a runway; planes wait behind them */
   if(S>=8)for(const fv of sp){if(!(fv<0||v>1))continue;const up=fv<0;for(const [o,dash] of [[0,1],[.035,1],[.075,0],[.11,0]]){const vv=up?.0+o:1.0-o-.018;if(!dash){const [a5,b5,w5,h5]=pRect(C,u,v,.3,vv,.4,.018);Rc(c,a5,b5,w5,h5,'#f5c518')}else for(let q=0;q<4;q++){const [a5,b5,w5,h5]=pRect(C,u,v,.31+q*.1,vv,.06,.018);Rc(c,a5,b5,w5,h5,'#f5c518')}}}}
  else if(r==='taxc'){const [x,y,w,h]=pRect(C,u,v,.25,-.02,.5,1.04);Rc(c,x,y,w,h,'#5d636a');const [a,b,ww,hh2]=pRect(C,u,v,.485,0,.03,1.02);Rc(c,a,b,ww,hh2,'#f5c518');for(const fu of [.27,.73]){const [la,lb]=pRect(C,u,v,fu,.5,0,0);Ci(c,la,lb,Math.max(.8,S*.022),'#4a7dff')}}
  else if(s===1&&(r==='tower'||r==='term')){const [x,y,w,h]=pRect(C,u,v,.08,.08,.84,.84);Rc(c,x,y,w,h,'#cdbf98')}
  else if(r==='heli'){Rc(c,px+S*.02,py+S*.02,S*.96,S*.96,'#8f969d');const [hx,hy]=pXY(C,u,v),mx=hx+S*.5,my=hy+S*.5;Ci(c,mx,my,S*.42,'#3a4048');Ci(c,mx,my,S*.38,'#f5c518');Ci(c,mx,my,S*.33,'#3a4048');
   for(const [a,b,w2,h2] of [[-.13,-.15,.06,.3],[.07,-.15,.06,.3],[-.13,-.03,.26,.06]])Rc(c,mx+S*a,my+S*b,S*w2,S*h2,'#ffffff');
   if((t*1.5|0)%2)for(const [a,b] of [[-.42,0],[.42,0],[0,-.42],[0,.42]])Ci(c,mx+S*a,my+S*b,S*.035,'#7fff8a')}
  else if(r==='tplaza'){Rc(c,px,py,S+.5,S+.5,'#dcd5c6');for(const [fu,fv] of [[.08,.1],[.62,.1],[.08,.62],[.62,.62]]){const [a,b,ww,hh2]=pRect(C,u,v,fu,fv,.3,.28);Rc(c,a,b,ww,hh2,'#6cc456')}}
  else if(r==='monost'){Rc(c,px,py,S+.5,S+.5,'#c9ccd0');const [gx,gy,gw,gh]=pRect(C,u,v,0,.6,1.02,.4);Rc(c,gx,gy,gw,gh,'#5d636a');const [lx2,ly2,lw2,lh2]=pRect(C,u,v,0,.7,1.02,.01);Rc(c,lx2,ly2,lw2,lh2,'#e8e8e8')}
  else if(s>=2&&(r==='park'||r==='rental'||r==='lstay')){Rc(c,px,py,S+.5,S+.5,'#6b7178');for(let k=0;k<=4;k++)for(const fv of [.08,.62]){const [a,b,ww,hh2]=pRect(C,u,v,.06+k*.22,fv,.015,.3);Rc(c,a,b,ww,hh2,'#e8e8e8')}
   for(let k=0;k<4;k++)for(const [fv,q] of [[.1,0],[.64,1]])if(hh(C.k+u*13+v*7+k*3+q,27)<.75){const [a,b,ww,hh2]=pRect(C,u,v,.1+k*.22,fv+.02,.14,.24);Rc(c,a,b,ww,hh2,CARC[(u+v+k+q)%CARC.length]);const [a2,b2,w2,h2]=pRect(C,u,v,.12+k*.22,fv+.06,.1,.07);Rc(c,a2,b2,w2,h2,'#bfe0ff')}
   const [la,lb,lw2,lh2]=pRect(C,u,v,0,.5,1,.012);Rc(c,la,lb,lw2,lh2,'rgba(255,255,255,.35)')}
  else if(s>=2&&r!=='grass'&&r!=='sock'){Rc(c,px,py,S+.5,S+.5,r==='lane'?'#868b92':r==='term'||r==='tower'?'#c9ccd0':'#bfc2c6');if((u+v)%3===0){const [a5,b5,w5,h5]=pRect(C,u,v,0,0,1,.012);Rc(c,a5,b5,w5,h5,'rgba(0,0,0,.05)')}if(r==='gate'){const [a,b,ww,hh2]=pRect(C,u,v,.49,.05,.025,.9);Rc(c,a,b,ww,hh2,'#f5c518');const [a2,b2,w2,h2]=pRect(C,u,v,.35,.82,.3,.03);Rc(c,a2,b2,w2,h2,'#f5c518')}
   else if(r==='pgate'){const [a,b,ww,hh2]=pRect(C,u,v,.05,.49,.9,.025);Rc(c,a,b,ww,hh2,'#f5c518')}
   else if(r==='plane'||r==='stand'){const [a,b,ww,hh2]=pRect(C,u,v,.08,.5,.84,.025);Rc(c,a,b,ww,hh2,'#f5c518');const [a2,b2,w2,h2]=pRect(C,u,v,.86,.3,.03,.4);Rc(c,a2,b2,w2,h2,'#ffffff');for(const fv of [.06,.92]){const [a3,b3,w3,h3]=pRect(C,u,v,0,fv,1,.02);Rc(c,a3,b3,w3,h3,'rgba(255,255,255,.55)')}}
   else if(r==='lane'){const [a,b,ww,hh2]=pRect(C,u,v,0,.49,1.02,.03);Rc(c,a,b,ww,hh2,'#f5c518');if(C.wing&&u===C.wing.arm-1){
    for(const a of [.04,.1]){const [hx,hy,hw,hd]=pRect(C,u,v,a,.25,.025,.5);Rc(c,hx,hy,hw,hd,'#f5c518')}
   }else if(u%3===0){const [a2,b2,w2,h2]=pRect(C,u,v,.45,.1,.1,.08);Rc(c,a2,b2,w2,h2,'#2b2f36')}}
   else if(r==='cargo'){const [a,b,ww,hh2]=pRect(C,u,v,.08,.5,.84,.025);Rc(c,a,b,ww,hh2,'#f5c518')}}
  return}
 if(ter[i]){Rc(c,px+S*.05,py+S*.07,S,S,'rgba(15,45,80,.3)');const x=i%COLS,y=(i/COLS)|0;for(const [dx,dy] of [[0,-1],[1,0],[0,1],[-1,0]]){const j=T(x+dx,y+dy);if(j>=0&&kind[j]===5)continue;
   for(let k=0;k<3;k++){const bx=dx?px+(dx>0?S*.97:S*.03):px+S*(.17+k*.33),by=dy?py+(dy>0?S*.97:S*.03):py+S*(.17+k*.33);Ci(c,bx,by,S*.045,s>=2?'#7d868f':'#5a3d22')}}}
 if(!s){Rc(c,px,py,S+.5,S+.5,'#cfe3e3');c.strokeStyle='#14a3a3';c.lineWidth=Math.max(1,S*.06);c.setLineDash([S*.15,S*.1]);setM(c,GM);c.strokeRect(px+S*.12,py+S*.12,S*.76,S*.76);c.setLineDash([]);CURM=null;return}
 Rc(c,px,py,S+.5,S+.5,s===1?'#c9b48a':'#b8bcc0');setM(c,GM);c.strokeStyle='rgba(0,0,0,.08)';c.lineWidth=1;c.strokeRect(px+S*.02,py+S*.02,S*.96,S*.96);CURM=null;
 const q=C.quay.find(e=>e[0]===i);if(q){const [,dx,dy]=q;const ex=px+(dx>0?S*.9:dx<0?0:0),ey=py+(dy>0?S*.9:dy<0?0:0);Rc(c,dx?ex:px,dy?ey:py,dx?S*.1:S,dy?S*.1:S,s===1?'#8a5f3a':'#f5c518');
  for(let k=0;k<3;k++){const bx=dx?px+(dx>0?S*.95:S*.05):px+S*(.2+k*.3),by=dy?py+(dy>0?S*.95:S*.05):py+S*(.2+k*.3);Ci(c,bx,by,S*.03,'#333')}}
 else if(s>=3&&hh(i,3)<.3){Rc(c,px+S*.1,py+S*.45,S*.8,S*.03,'#f5c518')}}
