// tile helpers: u along the long side, v across
function pUV(C,i){const x=i%COLS,y=(i/COLS)|0;return C.horiz?[x-C.x0,y-C.y0]:[y-C.y0,x-C.x0]}
function pXY(C,u,v){return C.horiz?[(C.x0+u)*S,(C.y0+v)*S]:[(C.x0+v)*S,(C.y0+u)*S]}
function pRect(C,u,v,fu,fv,wu,wv){const [x,y]=pXY(C,u,v);return C.horiz?[x+fu*S,y+fv*S,wu*S,wv*S]:[x+fv*S,y+fu*S,wv*S,wu*S]}
const AP_PARK_WIDTH=4,AP_PARK_DEPTH=2;
function apIn(C,i){const [u,v]=pUV(C,i);if(C.type!==1||C.L<3||C.W<3)return [C,u,v,false];
 // Inset the parallel strips so crosswind runways continue past their intersections.
 // Keep the full fenced perimeter, even when the runway ends extend beyond the core.
 if(!C.inn||C.inn.layoutStage!==C.stage){
  const L=C.L-2,W=C.W-2,inner=C.inn=Object.create(C);
  const cross=C.stage===4&&L>=8&&W>=7&&C.tiles.length===C.L*C.W;
  const pad=cross?Math.min(3,Math.floor((W-(W>=11?9:5))/2)):0;
  const cols=!cross?[]:L>=16&&W>=11?[3,6]:[Math.max(1,Math.min(3,L-AP_PARK_WIDTH-4))];
  Object.assign(inner,{layoutStage:C.stage,L,W:W-2*pad,pad,cols,
   x0:C.x0+1+(C.horiz?0:pad),y0:C.y0+1+(C.horiz?pad:0)});
  if(cross)inner.transverse={horiz:!C.horiz,L:W,W:L,x0:C.x0+1,y0:C.y0+1};
 }
 return u===0||v===0||u===C.L-1||v===C.W-1?[C,u,v,true]:[C.inn,u-1,v-1-C.inn.pad,false]}
function apFence(c,i,px,py,S){const h=S*.42,o=S*.1,post=Math.max(1,S*.025);
 for(const [dx,dy] of [[0,-1],[1,0],[0,1],[-1,0]]){const j=T(i%COLS+dx,((i/COLS)|0)+dy);if(j>=0&&kind[j]===5&&pz[j]===1&&PCI[j]===PCI[i])continue;
  const [ax,ay,bx,by]=dx?[dx>0?px+S-o:px+o,py,dx>0?px+S-o:px+o,py+S]:[px,dy>0?py+S-o:py+o,px+S,dy>0?py+S-o:py+o];
  setM(c,SCR);c.globalAlpha=.38;poly(c,[P(ax,ay,0),P(bx,by,0),P(bx,by,h),P(ax,ay,h)],'#9aa6b2');c.globalAlpha=1;
  c.strokeStyle='rgba(90,100,110,.5)';c.lineWidth=.6;c.beginPath();for(let k=0;k<=6;k++){const f=k/6,p=P(ax+(bx-ax)*f,ay+(by-ay)*f,0),q=P(ax+(bx-ax)*Math.min(1,f+.17),ay+(by-ay)*Math.min(1,f+.17),h);c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1])}c.stroke();
  seg(c,P(ax,ay,h),P(bx,by,h),'#6b7580',Math.max(1,S*.02));seg(c,P(ax,ay,h*1.12),P(bx,by,h*1.12),'#8a939c',Math.max(.6,S*.01));
  for(const f of [0,.5,1]){const x=ax+(bx-ax)*f,y=ay+(by-ay)*f;seg(c,P(x,y,0),P(x,y,h*1.15),'#5d6670',post)}}}
// where the tower and terminal go: the row furthest from the runway that has a long enough stretch of real
// airport tiles (zones painted around existing buildings have gaps), terminal centred in that stretch
// where the tower and terminal go: the row(s) furthest from the runway with a long enough stretch of real
// airport tiles (zones painted around existing buildings have gaps). Two rows deep when there is room:
// a 2x2 control tower and a two-deep terminal; otherwise one row.
function apLay(C){const s=C.stage;if(Object.prototype.hasOwnProperty.call(C,'lay')&&C.lay.s===s)return C.lay;
 const L=C.L,W=C.W,has=new Set();for(const j of C.tiles){const [u,v]=pUV(C,j);if(u>=0&&v>=0&&u<L&&v<W)has.add(u*64+v)}
 const reserve=C.pad?C.cols[C.cols.length-1]+1+AP_PARK_WIDTH:0;
 const rw2=s>=2&&W>=9,vmax=rw2?W-3:W-1,minRow=s>=2&&W>=3?2:1,tsp=s===1?1:s===2?3:s===3?Math.max(4,(L*.5)|0):L>=14?L-6-(L>=20?2:0):Math.max(6,L-6);
 const find=(D,need)=>{let best=null;for(let v=vmax;v>=minRow+D-1;v--){const ok=x=>{for(let d=0;d<D;d++)if(!has.has(x*64+v-d))return false;return true};
   for(let u=reserve;u<L;){if(!ok(u)){u++;continue}let e=u;while(e<L&&ok(e))e++;const r={v,a:u,e,len:e-u};if(!best||r.len>best.len&&best.len<need)best=r;u=e}
   if(best&&best.len>=need)break}return best};
 let D=2,tw=2,b=find(2,s===1?4:2+tsp);if(reserve&&b&&b.len===2)tw=1;else if(!b||b.len<3){D=1;tw=1;b=find(1,s===1?3:1+tsp)}if(!b){D=1;tw=1;b={v:vmax,a:0,e:L,len:L}}
 if(reserve)b.len-=Math.min(2,Math.max(0,b.len-4)); // space for hangars
 let span,tu,t0;if(s===1){tu=b.a;t0=b.a+tw;span=1}
 else{span=Math.max(1,Math.min(tsp,b.len-tw-(reserve&&b.len>=14?4:0)));tu=b.a+Math.max(0,s===4&&L>=14?b.len-tw-span-1:Math.floor((b.len-tw-span)/2));t0=tu+tw}
 // Leave room for the garage beside the hotel without moving the far terminal end.
 if(s===4&&!reserve&&D===2&&span>=9&&tu-b.a===AP_PARK_WIDTH+1){tu++;t0++;span--}
 const heli=[],want=s>=4?2:s>=2?1:0,okH=(u,v)=>u>=reserve&&has.has(u*64+v)&&!heli.some(h=>Math.abs(h[0]-u)<2&&Math.abs(h[1]-v)<2);
 if(want){for(let u=L-3;u>=t0+span+(s>=3?1:0)&&heli.length<want;u--)if(okH(u,b.v)&&!(s===4&&u===0))heli.push([u,b.v]);
  for(let v=b.v-D;v>=2&&heli.length<want;v--)for(let u=L-1;u>=0&&heli.length<want;u--){if(v===b.v-D&&u>=t0&&u<t0+span)continue;if(okH(u,v))heli.push([u,v])}
  if(!heli.length&&okH(L-2,b.v))heli.push([L-2,b.v])}
 const lay={s,tr:b.v,D,tw,tu,a:b.a,e:b.e,t0,span,top:b.v-D+1,rw2,heli};
 /* a large airport has two terminals with a plaza and monorail station between them; the monorail runs along the kerb to a station by the car parks and hotel */
 lay.mono=s===4&&D===2&&tu>=reserve+3&&span>=8?{a:tu-2,m0:t0+(span>>1)-1}:null;if(C.pad){
  lay.strips=[[C,0,1,0]];
  if(rw2)lay.strips.push([C,W-1,-1,.06]);
  C.cols.forEach((col,i)=>lay.strips.push([C.transverse,col,i? -1:1,.5+i*.06]));
 }
 lay.pc=s>=3?apPiers(C,lay):null;lay.vl=Math.max(2,lay.pc?lay.pc.v0-1:lay.top-2);
 if(s===4&&!C.pad&&rw2&&lay.vl>=8&&C.tiles.length<(L+2)*(W+2)){
  // An L-shaped airport can use the narrow arm for crosswind traffic.
  // Only use continuous pavement. Keep the established terminal and its gate lane.
  const width=v=>{let u=0;while(u<L&&has.has(u*64+v))u++;return u};
  const row=lay.vl-1,end=lay.vl+3,len=width(row);
  let arm=L;
  for(let v=0;v<end;v++)arm=Math.min(arm,width(v));
  if(arm>=6&&arm<len&&len>=12&&width(lay.vl)>=len&&width(W-1)===L&&end<lay.top){
   const axis={x0:C.x0,y0:C.y0,horiz:C.horiz,L:len};
   C.cols=[1,arm-2];
   C.transverse={...axis,horiz:!C.horiz,L:end};
   C.wing={row,axis,arm};
   lay.strips=[[axis,row,1,0],[C,W-1,-1,.06],[C.transverse,1,1,.5],[C.transverse,arm-2,-1,.56]];
  }
 }
 C.lay=lay;
 // Reserve four tiles along the terminal and two deep. A leftover strip becomes a service apron.
 lay.parking=new Map();
 const free=new Set(['garage','park','lstay','mstorey','carpark']);
 for(let v=lay.tr-1;v>=2;v--){
  if(s!==1&&v!==lay.tr-1)break;
  for(let u=0;u<=L-AP_PARK_WIDTH;u++){
   const cells=[];
   for(let a=0;a<AP_PARK_WIDTH;a++)for(let b=0;b<AP_PARK_DEPTH;b++)cells.push([u+a,v+b]);
   if(!cells.every(([a,b])=>has.has(a*64+b)&&!lay.parking.has(a*64+b)))continue;
   const roles=cells.map(([a,b])=>apBaseRole(C,a,b,lay));
   if(!roles.every(r=>free.has(r)||(s===1&&r==='gapark')))continue;
   const lot={u,v,role:s===1?'carpark':'garage'};
   for(const [a,b] of cells)lay.parking.set(a*64+b,lot);
  }
 }
 return lay}
function apTower(c,cx,cy,s,t,k){const m=k===2?1.75:1,th=S*(s===1?.55:.75+s*.2)*(k===2?1.4:1),cw=S*(s===1?.13:.16+s*.02)*m;
 if(s===1){for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])seg(c,P(cx+a*S*.14*m,cy+b*S*.14*m,0),P(cx+a*S*.08*m,cy+b*S*.08*m,th),'#9aa3ab',Math.max(1,S*.025*m));
  for(const f of [.33,.66])seg(c,P(cx-S*.12*m,cy,th*f),P(cx+S*.12*m,cy,th*f),'#9aa3ab',Math.max(1,S*.018*m));
  box3(c,cx-S*.3*m,cy+S*.2*m,S*.6*m,S*.3*m,0,S*.18,'#e9e2d0','#d9cfb8',1)}
 else{const bw=S*.36*m,bd=S*.3*m;box3(c,cx-bw,cy-bd,bw*2,bd*2,0,S*.22*m,'#d9dde1','#b9c0c7',1);owins(c,cx-bw,cy-bd,bw*2,bd*2,0,S*.22*m,1,'#dff0fb');cyl(c,cx,cy,S*.1*m,th-S*.22*m,'#eef0f2',0,S*.22*m)}
 box3(c,cx-cw*1.15,cy-cw*1.15,cw*2.3,cw*2.3,th,S*.03*m,'#cfd5db','#aab3bd',0);box3(c,cx-cw,cy-cw,cw*2,cw*2,th+S*.03*m,S*.14*m,'#2f3a45','#7fc0ea',0);
 const top=th+S*.17*m;box3(c,cx-cw*1.05,cy-cw*1.05,cw*2.1,cw*2.1,top,S*.025,'#4a5560','#4a5560',0);seg(c,P(cx,cy,top),P(cx,cy,top+S*.22*m),'#5d6670',Math.max(1,S*.02*m));
 if(s>=3){const a=t*2,rx=Math.cos(a)*S*.1*m,ry=Math.sin(a)*S*.1*m;seg(c,P(cx-rx,cy-ry,top+S*.08*m),P(cx+rx,cy+ry,top+S*.08*m),'#e6e8ea',Math.max(1.2,S*.035*m))}
 if((t*2|0)%2){const q=P(cx,cy,top+S*.22*m);scr(c,()=>{c.fillStyle='#e5484d';c.fillRect(q[0]-2,q[1]-2,4,4)})}}
/* a large airport's four airlines (made-up names): the first two fly from terminal 1, the others from terminal 2; their colours go on tails, check-in signs and gates */
const AIRL=[['LARKAIR','#e5484d'],['TEALSKY','#14a3a3'],['POPJET','#f28c28'],['HONEYWING','#e8a91c'],['BLUEFINCH','#3d8bfd'],['PLUMLINE','#7a5cd6'],['FERNWAY','#3fb85c'],['CLOUDBERRY','#c2185b']];
function apAir(C){if(C.air)return C.air;const o=AIRL.map((a,k)=>[hh(C.k*3+k,49),a]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);return C.air=o.slice(0,4)}
function apPiers(C,y){const top=y.top,v0=Math.max(top-4,3);if(top-1<v0)return null;if(y.mono){const m=y.mono;return top-1>=v0+2?{cols:[Math.floor((y.t0+m.m0-1)/2),Math.floor((m.m0+2+y.t0+y.span-1)/2)],v0,sat:1}:null}const cols=[];for(let k=0;;k++){const cu=y.t0+1+k*4;if(cu+1>=y.t0+y.span||cu+1>=C.L-1)break;cols.push(cu)}if(!cols.length&&y.span>=3)cols.push(y.t0+1);return cols.length?{cols,v0}:null}
/* one plane's round trip: it waits in front of the terminal, taxis out across the grass, lines up, speeds down the runway
   and climbs away; a little later it comes back in to land, slows down, and taxis back to the terminal */
function apFP(C){if(Object.prototype.hasOwnProperty.call(C,'fp')&&C.fp.s===C.stage)return C.fp;const y=apLay(C),L=C.L,vl=y.vl+.5,um=Math.min(L-2.5,Math.max(2.5,y.t0+(y.span>>1)+.5)),a=1.5,b=L-1.5,sg=[];
 const add=(p,q,d,e,dir)=>sg.push({p,q,d,e,dir}),tx=(p,q)=>add(p,q,Math.max(.3,Math.hypot(q[0]-p[0],q[1]-p[1])/.7),0);
 add([um,vl,0],[um,vl,0],6,0,[-1,0]);tx([um,vl,0],[a,vl,0]);tx([a,vl,0],[a,1.5,0]);tx([a,1.5,0],[a,.5,0]);add([a,.5,0],[a,.5,0],1.2,0,[1,0]);
 add([a,.5,0],[L*.6,.5,0],5,1);add([L*.6,.5,0],[L+8,.5,4],4,0);add(null,null,6,0);add([-8,.5,4],[a,.5,0],6,0);add([a,.5,0],[b,.5,0],6,2);
 tx([b,.5,0],[b,1.5,0]);tx([b,1.5,0],[b,vl,0]);tx([b,vl,0],[um,vl,0]);let T0=0;for(const g of sg){g.t0=T0;T0+=g.d}return C.fp={s:C.stage,sg,T:T0}}
function apFly(c,C,u,v,S,t,col){const f=apFP(C),tc=((t+C.k*7.3)%f.T+f.T)%f.T;let g=null;for(const q of f.sg)if(tc>=q.t0&&tc<q.t0+q.d){g=q;break}if(!g||!g.p)return;
 let p=(tc-g.t0)/g.d;p=g.e===1?p*p:g.e===2?1-(1-p)*(1-p):p; /* speeds up for take-off, slows down after landing */
 const U=g.p[0]+(g.q[0]-g.p[0])*p,V=g.p[1]+(g.q[1]-g.p[1])*p,Zt=g.p[2]+(g.q[2]-g.p[2])*p;
 if(Math.min(C.L-1,Math.max(0,Math.floor(U)))!==u||Math.min(C.W-1,Math.max(0,Math.floor(V)))!==v)return; /* drawn with the square under it (or the nearest edge square once it is off the field) */
 let du=g.q[0]-g.p[0],dv=g.q[1]-g.p[1];if(g.dir)[du,dv]=g.dir;const n=Math.hypot(du,dv)||1;du/=n;dv/=n;
 const [x,y]=pRect(C,0,0,U,V,0,0);plane(c,x,y,S*.85,C.horiz?du:dv,C.horiz?dv:du,Zt*S,col||['#e5484d','#3d8bfd','#3fb85c'][Math.abs(C.k|0)%3],0)}
function apTaxi(C,v,t){const k=v===1?0:v===C.W-2?1:2,sp=[.03,.026,.02][k],p=((t*sp+C.k*.37+k*.41)%1)*(C.L+3)-1.5;return {pu:k===0?p:C.L-1-p,sg:k===0?1:-1}}
/* a small airfield fills its spare grass with general aviation: rows of small hangars, tied-down light planes, a flying school, fuel, a helipad and a car park */
function apGA(C,u,v,y){if(v<=1)return 'grass';const L=C.L;if(v>y.tr)return u%4===3?'carpark':'thangar';if(v===2&&u===1)return 'heli1';if(v===2&&u===L-2)return 'school';if(v===y.tr-1&&u===y.t0+2)return 'fuel1';if(v===2)return 'thangar';return 'gapark'}
function apRole(C,u,v){
 const y=apLay(C),lot=y.parking.get(u*64+v);
 if(lot&&v>=0&&v<C.W)return lot.role;
 const role=apBaseRole(C,u,v,y);
 if(role==='carpark')return 'thangar';
 if(role==='park'||role==='mstorey'||role==='garage'||role==='lstay')return 'capron';
 return role
}
function apBaseRole(C,u,v,y){const s=C.stage,L=C.L,W=C.W;
 if(C.wing){
  const {row,axis,arm}=C.wing;
  if(C.cols.includes(u)&&v<C.transverse.L)return 'cross';
  if(v===row)return u<axis.L?'run':'capron';
  if(v===y.vl)return 'lane';
  if(v<row){
   if(u===2||u===arm-3)return 'taxc';
   if(v===0||v===row-1)return 'buffer';
   if(u===0||u>=arm)return ['hangar','cdolly','plane','capron'][v%4];
   if(u===arm-1)return v%3===0?'plane':'stand';
   return v%4===1?'plane':v%4===3?'cdolly':'stand';
  }
  if(v<C.transverse.L&&u<arm)return v===y.vl+1?'capron':'cdolly';
 }
 if(C.pad){
  if(C.cols.includes(u))return 'cross';
  if(v<0||v>=W)return 'buffer';
  if(u<C.cols[C.cols.length-1]&&v>=2&&v<W-(W>=9?2:0))return v===apLay(C).vl?'lane':'buffer';
 }
 if(v===0)return 'run';if(y.rw2&&v===W-1)return 'run';if(W>=3&&s>=2&&(v===1||y.rw2&&v===W-2))return 'taxi';
 const tr=y.tr,top=y.top,inB=v>=top&&v<=tr;
 if(inB&&u>=y.tu&&u<y.tu+y.tw)return 'tower';
 if(s===1){if(v!==tr)return apGA(C,u,v,y);const k=u-y.t0;return k===0?'term':k===1?'hangar':k===2?'sock':k>2&&u<y.e?'plane':'thangar'}
 const span=y.span,t0=y.t0,mo=y.mono;if(mo&&inB&&(u===mo.m0||u===mo.m0+1))return v===tr?'monost':'tplaza';if(inB&&u>=t0&&u<t0+span)return 'term';if(y.heli.some(h=>h[0]===u&&h[1]===v))return 'heli';
 if(v===tr){if(u>=L-2)return mo?(u===L-1?'mhang':'mhang0'):'hangar';if(s===4&&u===0)return mo?'lstay':'garage';if(s>=3&&u===t0+span)return 'fuel'}
 if(mo&&inB&&u===mo.a)return v===tr?'monost':'hotel';if(mo&&inB&&v<tr&&u===t0+span)return 'mstorey';if(mo&&inB&&u===mo.a+1&&v<tr)return 'rental';
 if(C.pad&&inB&&u===y.tu-1)return 'garage';
 if(s>=3&&inB&&(u<y.tu||u>t0+span&&u<L-4))return u===y.tu-1||u===t0+span+1?'mstorey':'park';
 if(mo){const pc=apPiers(C,y);if(pc&&v>=pc.v0&&v<top&&u<=pc.cols[0]-3)return v===top-1?'cshed':v===top-2?'cdolly':v===top-3&&u%2===0&&u+1<=pc.cols[0]-3?'freight':'capron'}
 if(mo){const pc=apPiers(C,y);if(pc&&v>=pc.v0&&v<top){if(pc.cols.includes(u))return v===pc.v0?'apron':v===pc.v0+1?'sat':'pier';if(pc.cols.some(c=>Math.abs(c-u)===1))return 'apron'}}
 if(s>=3&&!mo){const pc=apPiers(C,y);if(pc&&v>=pc.v0&&v<top){if(pc.cols.includes(u))return 'pier';if(pc.cols.includes(u-1)||pc.cols.includes(u+1))return 'pgate'}}
 const vl=y.vl;if(mo&&v===top-1&&v>vl&&(u===mo.m0||u===mo.m0+1))return 'apron';if(v===top-1&&v>vl&&u>=t0&&u<t0+span)return y.pc?(u-t0)%2===1&&!y.pc.cols.some(c=>Math.abs(c-u)<=2)?'gate':'apron':(u-t0)%2===0?'gate':'apron';if(s>=3&&v===tr&&u>=L-4)return 'cargo';
 /* planes taxi along one lane in front of the gates; between it and the runway's taxiway lies grass, crossed by a few taxiways */
 if(v===vl)return 'lane';if(v<vl)return u===1||u===L-2||L>=14&&u===(L>>1)?'taxc':'grass';
 return v===top-1&&(u<t0||u>=t0+span)?(hh(C.k*7+u*3+v,5)<.4?'plane':'stand'):'apron'}
/* large airport extras: an airport hotel, a car rental lot, monorail stations and the plaza between the two terminals */
function apExtra(c,C,u,v,r,S,t,i){
 if(r==='sat'){/* round satellite terminal: a glass drum with a white roof, jet bridges going out all round and planes parked nose-in at each one; the walkway joins on the terminal side */
  const [cx,cy]=pRect(C,u,v,.5,0,0,0),A=[0,1,2,3,4,5].map(k=>(k*60+30)*Math.PI/180).filter(a=>Math.sin(a)<.9),wd=(du,dv)=>C.horiz?[du,dv]:[dv,du],AL=apAir(C),ab=u===apLay(C).pc.cols[0]?0:2,cl=k=>AL[ab+(k%2)][1];
  const gate=(a,k)=>{const cs=Math.cos(a),sn=Math.sin(a),[b0x,b0y]=pRect(C,u,v,.5+cs*.42,sn*.42,0,0);
   /* each gate goes round a cycle: pushed back by a tug, empty, the next plane taxis in, then fuel truck and baggage carts while it waits */
   const at=(rr,lat)=>pRect(C,u,v,.5+cs*rr-sn*lat,sn*rr+cs*lat,0,0),ph=((t*.025+hh(C.k+u*7+k,33))%1+1)%1,ez=q=>q*q*(3-2*q);let d=-1,tug=false;
   if(ph<.2){d=ez(ph/.2)*.75;tug=true}else if(ph<.32)d=-1;else if(ph<.45)d=(1-ez((ph-.32)/.13))*.75;else d=0;
   /* the jet bridge swings out to the door once the plane has stopped, and pulls back in before it is pushed back */
   const ex=d===0&&ph>=.45?(ph<.49?ez((ph-.45)/.04):ph>.95?ez((1-ph)/.05):1):0,re=.58+.32*ex,[b1x,b1y]=pRect(C,u,v,.5+cs*re,sn*re,0,0);seg(c,P(b0x,b0y,S*.13),P(b1x,b1y,S*.13),'#c9d2da',Math.max(1.5,S*.07));
   box3(c,b1x-S*.04,b1y-S*.04,S*.08,S*.08,S*.06,S*.1,'#e9eef2','#aab3bd',0);seg(c,P(b1x,b1y,0),P(b1x,b1y,S*.07),'#5d636a',Math.max(1,S*.025));
   const [gx,gy]=pRect(C,u,v,.5+cs*.5,sn*.5,0,0);box3(c,gx-S*.03,gy-S*.03,S*.06,S*.06,S*.2,S*.05,cl(k),shade(cl(k),-.2),0);
   if(d>=0&&hh(C.k+u*7+k,32)<.85){const [px2,py2]=at(1.12+d,0),[dx,dy]=wd(cs,sn);plane(c,px2,py2,S*.66,dx,dy,0,cl(k),0);
    if(tug){const [tx,ty]=at(1.12+d-.42,0);box3(c,tx-S*.05,ty-S*.05,S*.1,S*.1,0,S*.06,'#f5c518','#c9a00f',0)}
    if(d===0){if(ph>.5&&ph<.72){const [fx,fy]=at(1.05,.42);box3(c,fx-S*.08,fy-S*.06,S*.16,S*.12,0,S*.1,'#f2f2f2','#c9ced3',0);box3(c,fx-S*.04,fy-S*.05,S*.08,S*.1,S*.1,S*.03,'#3d8bfd','#2f6fd0',0)}
     if(ph>.55&&ph<.92){const [lx,ly]=at(1.3,-.3);seg(c,P(lx,ly,0),P(lx,ly,S*.14),'#2b2f36',Math.max(1,S*.03));for(let q=0;q<3;q++){const [cx2,cy2]=at(1.5+q*.14,-.38);box3(c,cx2-S*.04,cy2-S*.035,S*.08,S*.07,S*.01,S*.06,q?LIGHTC[(k+q)%5]:'#f5c518','#7d868f',0)}}
     const m=((st.month%12)+12)%12;if((m===11||m<=1)&&k===0){const [ix,iy]=at(1.0,.5);box3(c,ix-S*.07,iy-S*.06,S*.14,S*.12,0,S*.09,'#e5484d','#c33a3f',0);const tip=P(ix,iy,S*.42);seg(c,P(ix,iy,S*.09),tip,'#c9ced3',Math.max(1,S*.025));for(let q=0;q<6;q++){const f=((t*1.5+q/6)%1),[sx,sy]=at(1.0-f*.35,.5-f*.3);c.globalAlpha=.5*(1-f);sdot(c,P(sx,sy,S*(.42-f*.2)),Math.max(1,S*.04),'#ffb347');c.globalAlpha=1}}}}};
  A.forEach((a,k)=>{if(Math.sin(a)<0)gate(a,k)});
  cyl(c,cx,cy,S*.46,S*.2,'#8fc3e8',0,0);cyl(c,cx,cy,S*.46,S*.04,'#e9eef2',0,S*.2);cyl(c,cx,cy,S*.36,S*.06,'#f2f4f6',0,S*.24);cyl(c,cx,cy,S*.1,S*.08,'#3d8bfd',0,S*.3);
  const [kx,ky,kw,kh]=pRect(C,u,v,.26,.4,.48,.62);box3(c,kx,ky,kw,kh,S*.08,S*.22,'#e9eef2','#9cc8e8',0);
  A.forEach((a,k)=>{if(Math.sin(a)>=0)gate(a,k)});return}
 if(r==='hotel'){const [x,y,w,h]=pRect(C,u,v,.14,.14,.72,.72),th=S*1.7;box3(c,x,y,w,h,0,th,'#ece6da','#6fa8d6',1);owins(c,x,y,w,h,0,th,1,NIGHT?'#ffe9a8':'#dff0fb');
  box3(c,x-S*.03,y-S*.03,w+S*.06,h+S*.06,th,S*.06,'#c9ced3','#9aa3ab',0);box3(c,x+w*.25,y+h*.25,w*.5,h*.5,th+S*.06,S*.14,'#e5484d','#c33a3f',0);
  const [ex,ey,ew,eh]=pRect(C,u,v,.3,.86,.4,.1);box3(c,ex,ey,ew,eh,S*.14,S*.02,'#e5484d','#c33a3f',0);return}
 if(r==='lstay'){/* long-stay car park: rows of parked cars and a shuttle bus that calls at its shelter and runs to the terminals */
  for(let k=0;k<8;k++)if(hh(C.k+u*3+k,48)<.8){const [a,b,ww,dd]=pRect(C,u,v,.08+(k%4)*.22,.06+((k/4)|0)*.3,.14,.22);box3(c,a,b,ww,dd,0,S*.06,CARC[(k+u)%CARC.length],'#555',0)}
  const [sx,sy,sw,sh]=pRect(C,u,v,.55,.9,.32,.06);box3(c,sx,sy,sw,sh,0,S*.15,'#cfe9f7','#9cc8e8',0);box3(c,sx-S*.01,sy-S*.02,sw+S*.02,sh+S*.04,S*.15,S*.02,'#3d8bfd','#2f6fd0',0);
  const ph=((t*.05+C.k*.3)%1+1)%1;let bu=null;if(ph<.3)bu=1.05-(ph/.3)*.75;else if(ph<.6)bu=.3;else if(ph<.85)bu=.3-((ph-.6)/.25)*1.4;
  if(bu!=null&&bu>=-.02&&bu<=.6){const [bx,by,bw,bh]=pRect(C,u,v,bu,.68,.4,.14);box3(c,bx,by,bw,bh,S*.02,S*.14,'#ffffff','#3fb85c',0);const [wx,wy,ww,wh]=pRect(C,u,v,bu+.02,.67,.36,.16);box3(c,wx,wy,ww,wh,S*.09,S*.03,'#2f3a45','#9cc8e8',0)}
  const [px2,py2]=pRect(C,u,v,.92,.62,0,0);seg(c,P(px2,py2,0),P(px2,py2,S*.36),'#5d636a',Math.max(1,S*.025));const q=P(px2,py2,S*.36);
  scr(c,()=>{const r=Math.max(3,S*.1);c.fillStyle='#2f6fd0';c.fillRect(q[0]-r,q[1]-r*2,r*2,r*2);if(r>=5){c.fillStyle='#fff';c.font='bold '+Math.round(r*1.6)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('P',q[0],q[1]-r)}if(S>=60){c.font='700 '+Math.round(S*.07)+'px sans-serif';c.fillStyle='#2f6fd0';c.fillText('LONG STAY',q[0],q[1]-r*2-S*.05)}});return}
 if(r==='rental'){for(let k=0;k<8;k++)if(hh(C.k+u*5+k,50)<.85){const [a,b,ww,dd]=pRect(C,u,v,.08+(k%4)*.22,.45+((k/4)|0)*.27,.14,.2);box3(c,a,b,ww,dd,0,S*.06,['#ffffff','#f5c518','#d9dde2'][k%3],'#777',0)}
  const [x,y,w,h]=pRect(C,u,v,.1,.08,.42,.3),th=S*.18;box3(c,x,y,w,h,0,th,'#ffffff','#e8eef2',1);box3(c,x,y,w,h,th,S*.05,'#f5c518','#d9a800',0);
  for(const fu of [.62,.78]){const [fx,fy]=pRect(C,u,v,fu,.16,0,0);seg(c,P(fx,fy,0),P(fx,fy,S*.3),'#9aa3ab',Math.max(1,S*.015));box3(c,fx,fy,S*.08,S*.01,S*.24,S*.06,fu<.7?'#f5c518':'#3fb85c','#888',0)}return}
 if(r==='tplaza'){/* airport rail station: an open cut between the two terminals with platforms, a train that comes out from under one terminal and runs on under the other, and an arched glass roof */
  const y0=apLay(C),a=y0.mono.m0,b=a+2,ph=((t*.03)%1+1)%1,ez=q=>q*q*(3-2*q),tl=1.6;let p0;if(ph<.25)p0=a-tl+ez(ph/.25)*(tl+.2);else if(ph<.6)p0=a+.2;else if(ph<.85)p0=a+.2+ez((ph-.6)/.25)*(b-a-.2+.05);else p0=-99;
  for(let q=0;q<4;q++){const s0=p0+q*.4,s1=s0+.37,c0=Math.max(s0,u),c1=Math.min(s1,u+1);if(c1<=c0||c0<a||c1>b)continue;const [x,yy,w,h]=pRect(C,u,v,c0-u,.4,c1-c0,.2);box3(c,x,yy,w,h,0,S*.12,'#f2f2f2',q===0||q===3?'#e5484d':'#3d8bfd',0)}
  for(const fv of [.3,.62]){const [x,yy,w,h]=pRect(C,u,v,0,fv,1.01,.08);box3(c,x,yy,w,h,0,S*.04,'#d9dde2','#aab3bd',0)}
  for(let q=0;q<3;q++){const [ax,ay]=pRect(C,u,v,.15+q*.35,.28,0,0),[bx,by]=pRect(C,u,v,.15+q*.35,.72,0,0);seg(c,P(ax,ay,0),P(ax,ay,S*.3),'#9aa3ab',Math.max(1,S*.02));seg(c,P(bx,by,0),P(bx,by,S*.3),'#9aa3ab',Math.max(1,S*.02))}
  const [rx,ry,rw,rh]=pRect(C,u,v,-.01,.26,1.02,.5);c.globalAlpha=.55;box3(c,rx,ry,rw,rh,S*.3,S*.04,'#cfe9f7','#a9d4ee',0);c.globalAlpha=1;for(let q=0;q<2;q++)zPpl(c,...pRect(C,u,v,.3+q*.4,.34+q*.3,0,0),S*.8,CROWD[(u+q)%CROWD.length]);return}
 /* cargo area: a long cargo shed with lorries at its loading docks, container dollies and tractors, freighters with their nose doors open, and a forklift */
 if(r==='cshed'){const [x,y,w,h]=pRect(C,u,v,0,.12,1.01,.48);box3(c,x,y,w,h,0,S*.38,'#d9dde2','#aab3bd',1);const [x2,y2,w2,h2]=pRect(C,u,v,0,.12,1.01,.48);box3(c,x2,y2,w2,h2,S*.38,S*.04,'#f28c28','#c96f1c',0);
  if(hh(C.k+u,41)<.75){const col=['#3d8bfd','#e5484d','#3fb85c','#f2f2f2'][(u+C.k)%4],[tx,ty,tw,th2]=pRect(C,u,v,.25,.62,.5,.26);box3(c,tx,ty,tw,th2,S*.03,S*.16,col,shade(col,-.2),0);const [kx,ky,kw,kh]=pRect(C,u,v,.3,.88,.4,.1);box3(c,kx,ky,kw,kh,0,S*.14,'#2b2f36','#1d2026',0)}return}
 if(r==='cdolly'){for(let q=0;q<3;q++){if(hh(C.k+u*5+q,42)<.35)continue;const [x,y]=pRect(C,u,v,.08+q*.3,.6,0,0);box3(c,x,y,S*.22,S*.2,S*.03,S*.16,['#c9ced3','#b8bec5','#d9dde2'][q],'#8a939c',0)}
  const f=((t*.07+u*.31)%1+1)%1;for(let q=0;q<4;q++){const fu=f*1.3-.15-q*.17;if(fu<0||fu>1)continue;const [x,y]=pRect(C,u,v,fu,.22,0,0);if(!q)box3(c,x-S*.05,y-S*.04,S*.1,S*.08,0,S*.07,'#f5c518','#c9a00f',0);else box3(c,x-S*.05,y-S*.05,S*.1,S*.1,S*.02,S*.09,'#c9ced3','#8a939c',0)}return}
 if(r==='capron'){if(hh(C.k+u*3+v,43)<.5){const f=(Math.sin(t*.5+u)+1)/2,[x,y]=pRect(C,u,v,.2+f*.6,.5,0,0);box3(c,x-S*.06,y-S*.05,S*.12,S*.1,0,S*.08,'#f28c28','#c96f1c',0);seg(c,P(x,y,S*.08),P(x,y,S*.22),'#2b2f36',Math.max(1,S*.02));box3(c,x-S*.05,y-S*.05,S*.1,S*.1,S*.08,S*.08,'#c9ced3','#8a939c',0)}
  return}
 if(r==='freight'){const [x,y]=pRect(C,u,v,1,.55,0,0),[dx,dy]=C.horiz?[0,1]:[1,0],len=S*1.15,col=['#f28c28','#6b4f37','#ffffff','#3d5a80'][(hh(C.k+u,44)*4)|0];plane(c,x,y,len,dx,dy,0,col,0);
  const nx=x+dx*len*.52,ny=y+dy*len*.52;box3(c,nx-S*.06,ny-S*.06,S*.12,S*.12,S*.2,S*.12,col,shade(col,-.2),0);const [kx,ky]=pRect(C,u,v,1,1.05,0,0);box3(c,kx-S*.1,ky-S*.08,S*.2,S*.16,0,S*.1,'#f5c518','#c9a00f',0);box3(c,kx-S*.08,ky-S*.06,S*.16,S*.12,S*.1,S*.04,'#c9ced3','#8a939c',0);return}
 /* maintenance hangar: open to the taxiway, a plane inside with a work platform round its tail, and engineers */
 if(r==='mhang0')return;
 if(r==='mhang'){const n=apRole(C,u-1,v)==='mhang0'?2:1,R=(fu,fv,wu,wv)=>pRect(C,u-n+1,v,fu*n/2,fv,wu*n/2,wv),H=S*(n===2?.62:.45);let [x,y,w,h]=R(.04,.06,1.92,.04);box3(c,x,y,w,h,0,H,'#c4ccd3','#aab3bd',0);
  [x,y,w,h]=R(.04,.06,.05,.84);box3(c,x,y,w,h,0,H,'#c4ccd3','#aab3bd',0);const [px2,py2]=R(1,.5,0,0),[dx,dy]=C.horiz?[0,1]:[1,0];plane(c,px2,py2,S*(n===2?1.05:.62),dx,dy,0,'#ffffff',0);
  const [tx,ty,tw,th2]=R(.8,.1,.4,.22);box3(c,tx,ty,tw,th2,0,S*.3,'#f28c28','#c96f1c',0);for(let q=0;q<2;q++)zPpl(c,...R(.5+q*.9,.75,0,0),S*.8,'#f28c28');
  [x,y,w,h]=R(1.91,.06,.05,.84);box3(c,x,y,w,h,0,H,'#c4ccd3','#aab3bd',0);[x,y,w,h]=R(.02,.04,1.96,.5);box3(c,x,y,w,h,H,S*.05,'#9aa3ab','#7d868f',0);
  for(let q=0;q<5;q++){const [a1,b1]=R(.04+q*.47,.54,0,0),[a2,b2]=R(.04+q*.47,.9,0,0);seg(c,P(a1,b1,H),P(a2,b2,H),'#8a939c',Math.max(1,S*.02))}
  {const [a1,b1]=R(.04,.9,0,0),[a2,b2]=R(1.96,.9,0,0);seg(c,P(a1,b1,H),P(a2,b2,H),'#8a939c',Math.max(1,S*.03))}return}
 if(r==='monost'){const ZM=S*.72,[x,y,w,h]=pRect(C,u,v,0,.62,1,.36);for(const fu of [.08,.92]){const [qx,qy]=pRect(C,u,v,fu,.92,0,0);seg(c,P(qx,qy,0),P(qx,qy,ZM),'#9aa3ab',Math.max(1,S*.035))}
  box3(c,x,y,w,h,ZM-S*.06,S*.06,'#d9dde2','#9aa3ab',0);const [lx,ly,lw,lh]=pRect(C,u,v,.42,.36,.16,.22);box3(c,lx,ly,lw,lh,0,ZM+S*.3,'#e9eef2','#8fc3e8',0);
  const [rx,ry,rw,rh]=pRect(C,u,v,-.02,.6,1.04,.4);box3(c,rx,ry,rw,rh,ZM+S*.32,S*.04,'#3d8bfd','#2f6fd0',0)}}
/* the monorail: a beam on T-shaped pillars over the kerb road, and a three-car train shuttling between the stations */
function apMono(c,C,u,y,S,t){const ZM=S*.72,a=y.mono.a,b=y.mono.m0+1,v=y.tr,[px0,py0]=pRect(C,u,v,.5,.86,0,0);
 seg(c,P(px0,py0,0),P(px0,py0,ZM-S*.08),'#b9c0c7',Math.max(1.5,S*.06));const [bx,by,bw,bh]=pRect(C,u,v,u===a?.3:0,.82,u===b?.7:1,.08);box3(c,bx,by,bw,bh,ZM-S*.08,S*.08,'#e3e7eb','#aab3bd',0);
 const len=1.5,span=b+1-a-len;if(span<=0)return;const q=(t*.05)%2,f0=q<1?q:2-q,f=clamp((f0-.12)/.76,0,1),pos=a+span*(f*f*(3-2*f));
 for(let k=0;k<3;k++){const c0=pos+k*.5,cu=Math.floor(c0+.25);if(cu!==u)continue;const [x,yy,w,h]=pRect(C,u,v,c0-u+.03,.8,.44,.12);box3(c,x,yy,w,h,ZM,S*.16,'#ffffff','#e5484d',0);
  const [wx,wy,ww,wh]=pRect(C,u,v,c0-u+.06,.79,.38,.14);box3(c,wx,wy,ww,wh,ZM+S*.08,S*.05,'#2f3a45','#9cc8e8',0)}}
// Open concrete parking decks with twin round ramp towers on the street facade.
function apCarPark(c,C,u,v,S,n){
 const R=(a,b,w=0,d=0)=>pRect(C,u,v,AP_PARK_WIDTH*a,AP_PARK_DEPTH*b,AP_PARK_WIDTH*w,AP_PARK_DEPTH*d),hz=S*.125,slab=S*.045;
 const [x,y,w,d]=R(.04,.05,.92,.5),[px,py,pw,pd]=R(0,0,1,1);
 Rc(c,px,py,pw,pd,'#777e84');
 const ramps=[R(.265,.62),R(.735,.62)];
 for(let l=0;l<=n;l++){
  const z=l*hz;
  box3(c,x,y,w,d,z,slab,'#dddcd6','#b2b3b0',0);
  if(l<n){
   const [a,b,ww,dd]=R(.07,.08,.86,.43);
   box3(c,a,b,ww,dd,z+slab,hz-slab,'#42474c','#292f36',0);
   for(const f of [.07,.5,.93]){
    const [sx,sy]=R(f,.53);seg(c,P(sx,sy,z+slab),P(sx,sy,z+hz),'#acaaa4',Math.max(1,S*.022))
   }
  }
  for(const [cx,cy] of ramps){
   cyl(c,cx,cy,S*.222,slab,'#dedbd4',0,z);
   if(l<n)cyl(c,cx,cy,S*.196,hz-slab,'#343940',0,z+slab);
   else cyl(c,cx,cy,S*.16,S*.009,'#777d82',0,z+slab)
  }
 }
 for(let k=0;k<11;k++)if(hh(C.k+u*5+v+k,30)<.72){
  const [a,b,ww,dd]=R(.075+k*.08,.12,.052,.2);
  box3(c,a,b,ww,dd,n*hz+slab,S*.055,CARC[(u+k)%CARC.length],'#555',0)
 }
 const [a,b,ww,dd]=R(.03,.84,.94,.1);
 box3(c,a,b,ww,dd,S*.12,S*.04,'#cccac2','#9a9c99',0);
 for(const f of [.09,.54,.91]){const [tx,ty]=R(f,.92);treeAt(c,tx,ty,S*.095)}
 const [sx,sy]=R(.12,.12,0,0),top=n*hz+S*.06;seg(c,P(sx,sy,n*hz),P(sx,sy,top+S*.12),'#5d636a',Math.max(1,S*.025));const p=P(sx,sy,top+S*.12);
 scr(c,()=>{const r=Math.max(3,S*.1);c.fillStyle='#2f6fd0';c.fillRect(p[0]-r,p[1]-r*2,r*2,r*2);if(r>=5){c.fillStyle='#fff';c.font='bold '+Math.round(r*1.6)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('P',p[0],p[1]-r)}})}
function apLife4(c,C,u,v,r,y,S,t,last){const m=((st.month%12)+12)%12,winter=m===11||m<=1,wd=(du,dv)=>C.horiz?[du,dv]:[dv,du];
 if(r==='grass'&&v===2&&u===3){/* airport fire station beside the runway: two bays, fire engines, and now and then a drill with lights flashing */const R=(a,b,w,d)=>pRect(C,u,v,a,b,w,d);let [x,yy,w,h]=R(.12,.4,.76,.48);box3(c,x,yy,w,h,0,S*.28,'#f2f2f2','#d9dde2',1);box3(c,x,yy,w,h,S*.28,S*.04,'#e5484d','#c33a3f',0);
  for(let q=0;q<2;q++){[x,yy,w,h]=R(.18+q*.36,.38,.28,.03);box3(c,x,yy,w,h,0,S*.2,'#3a3f45','#2b2f36',0)}
  const drill=((t*.02+C.k)%1)<.25;for(let q=0;q<2;q++){const out=drill&&q===0?.12:0;[x,yy,w,h]=R(.2+q*.36,.08-out,.24,.24);box3(c,x,yy,w,h,S*.02,S*.12,'#e5484d','#c33a3f',0);if(drill&&q===0){const on=(t*6|0)%2;box3(c,x+w*.2,yy+h*.3,w*.6,h*.3,S*.14,S*.03,on?'#3d8bfd':'#e5484d','#999',0)}}
  if(S>=60){const [lx,ly]=R(.5,.4,0,0),q=P(lx,ly,S*.22);scr(c,()=>{c.fillStyle='#e5484d';c.font='700 '+Math.round(S*.07)+'px sans-serif';c.textAlign='center';c.fillText('FIRE',q[0],q[1])})}}
 if(r==='grass'&&v===2&&u===C.L-3){/* windsock: an orange and white cone that swings with the wind */const [sx,sy]=pRect(C,u,v,.5,.5,0,0),H=S*.5;seg(c,P(sx,sy,0),P(sx,sy,H),'#d9dde2',Math.max(1,S*.025));
  const w=.8+.5*Math.sin(t*.15)+.1*Math.sin(t*1.7),fl=.85+.15*Math.sin(t*2.3),dx=Math.cos(w)*S*.07*fl,dy=Math.sin(w)*S*.07*fl;for(let q=0;q<4;q++)seg(c,P(sx+dx*q,sy+dy*q,H-q*S*.01),P(sx+dx*(q+1),sy+dy*(q+1),H-(q+1)*S*.01),q%2?'#ffffff':'#f28c28',Math.max(1,S*(.07-q*.012)))}
 if(r==='run'&&v===0&&u===0){/* approach lights: bars of lights on posts leading in to the runway end */for(let q=0;q<4;q++){const fu=-.12-q*.22;for(let k=0;k<5;k++){const [lx,ly]=pRect(C,u,v,fu,.3+k*.1,0,0);if(k===2)seg(c,P(lx,ly,0),P(lx,ly,S*.08),'#8a939c',Math.max(1,S*.02));const on=NIGHT&&((t*8)|0)%4===3-q;sdot(c,P(lx,ly,S*.08),Math.max(1,S*(on?.05:.022)),NIGHT?(on?'#ffffff':'#ffd27a'):'#c9ced3')}
  const [ax,ay]=pRect(C,u,v,fu,.3,0,0),[bx,by]=pRect(C,u,v,fu,.7,0,0);seg(c,P(ax,ay,S*.08),P(bx,by,S*.08),'#8a939c',Math.max(1,S*.015))}}
 if(r==='run'&&v===0&&u===C.L-1){/* blast fence behind the runway end: slanted slats that turn jet blast upwards */for(let q=0;q<9;q++){const [ax,ay]=pRect(C,u,v,1.06,.12+q*.095,0,0),[bx,by]=pRect(C,u,v,1.16,.12+q*.095,0,0);seg(c,P(ax,ay,0),P(bx,by,S*.22),'#b9c0c7',Math.max(1,S*.05))}
  const [ax,ay]=pRect(C,u,v,1.16,.1,0,0),[bx,by]=pRect(C,u,v,1.16,.9,0,0);seg(c,P(ax,ay,S*.22),P(bx,by,S*.22),'#8a939c',Math.max(1,S*.02))}
 if(r==='term'&&v===y.tr){/* check-in signs in each airline's colour, and a departures board, on the front of the terminals */const T2=u>y.mono.m0+1,th=S*(.4+4*.12)*(T2?1.12:1),A=apAir(C);
  if(u===y.t0||u===y.mono.m0+2){const [ax,ay]=pRect(C,u,v,.12,.6,0,0),[bx,by]=pRect(C,u,v,.88,.6,0,0),z0=th*.52,hb=S*.22;setM(c,SCR);poly(c,[P(ax,ay,z0),P(bx,by,z0),P(bx,by,z0+hb),P(ax,ay,z0+hb)],'#1d2026');
   for(let k=0;k<5;k++){const z=z0+hb*(.15+k*.17);for(let q=0;q<4;q++){const f0=.15+q*.18,on=hh(k*5+q+((t*.5)|0)*3,51)<.85;if(!on)continue;const [p1x,p1y]=pRect(C,u,v,f0,.6,0,0),[p2x,p2y]=pRect(C,u,v,f0+.13,.6,0,0);seg(c,P(p1x,p1y,z),P(p2x,p2y,z),q===3?(hh(k+((t*.2)|0),52)<.2?'#e5484d':'#7fff8a'):'#ffd27a',Math.max(.8,S*.018))}}
   if(S>=60){const p=P((ax+bx)/2,(ay+by)/2,z0+hb+S*.05);scr(c,()=>{c.fillStyle='#1d2026';c.font='700 '+Math.round(S*.06)+'px sans-serif';c.textAlign='center';c.fillText('DEPARTURES',p[0],p[1])})}}
  else{const al=A[(T2?2:0)+(u%2)],[ax,ay]=pRect(C,u,v,.2,.6,0,0),[bx,by]=pRect(C,u,v,.8,.6,0,0),z0=th*.62,hb=S*.08;setM(c,SCR);poly(c,[P(ax,ay,z0),P(bx,by,z0),P(bx,by,z0+hb),P(ax,ay,z0+hb)],al[1]);
   if(S>=60){const p=P((ax+bx)/2,(ay+by)/2,z0+hb*.25);scr(c,()=>{c.fillStyle='#ffffff';c.font='700 '+Math.round(S*.055)+'px sans-serif';c.textAlign='center';c.fillText(al[0],p[0],p[1])})}}}
 if(NIGHT&&r==='run'){for(const fv of [.14,.84]){const [lx,ly]=pRect(C,u,v,.5,fv,0,0);sdot(c,P(lx,ly,S*.02),Math.max(1,S*.03),'#fff3a0')}
  if(u===0||u===C.L-1)for(let q=0;q<4;q++){const on=((t*8)|0)%4===q,[lx,ly]=pRect(C,u,v,u===0?.8-q*.2:.2+q*.2,.49,0,0);sdot(c,P(lx,ly,S*.03),Math.max(1,S*(on?.06:.025)),on?'#ffffff':'#ffd27a')}}
 if(r==='term'&&v===y.top&&(u===y.t0||u===y.t0+1)){/* viewing terrace on the roof of terminal 1 */const th=S*(.4+4*.12),[ax,ay]=pRect(C,u,v,0,.14,0,0),[bx,by]=pRect(C,u,v,1,.14,0,0);seg(c,P(ax,ay,th+S*.07),P(bx,by,th+S*.07),'#e9eef2',Math.max(1,S*.02));
  for(let q=0;q<3;q++){const [qx,qy]=pRect(C,u,v,.2+q*.3,.2+(q%2)*.1,0,0);const p=P(qx,qy,th);scr(c,()=>{c.fillStyle=CROWD[(u+q)%CROWD.length];c.fillRect(p[0]-S*.02,p[1]-S*.07,S*.04,S*.06);c.fillStyle='#f1c27d';c.beginPath();c.arc(p[0],p[1]-S*.09,S*.022,0,7);c.fill()})}
  if(u===y.t0){const [kx,ky]=pRect(C,u,v,.7,.55,0,0);box3(c,kx-S*.08,ky-S*.08,S*.16,S*.16,th,S*.12,'#ffffff','#e8eef2',0);box3(c,kx-S*.1,ky-S*.1,S*.2,S*.2,th+S*.12,S*.03,'#e5484d','#c33a3f',0)}}
 if(r==='term'&&v===y.tr){/* buses and a taxi rank at the kerb */if((u-y.t0)%3===0){const [bx,by,bw,bh]=pRect(C,u,v,.08,.72,.66,.1);box3(c,bx,by,bw,bh,S*.02,S*.12,'#ffffff','#3fb85c',0);const [wx,wy,ww,wh]=pRect(C,u,v,.1,.71,.62,.12);box3(c,wx,wy,ww,wh,S*.08,S*.03,'#2f3a45','#9cc8e8',0)}
  else for(let q=0;q<2;q++){const [tx,ty,tw,th2]=pRect(C,u,v,.12+q*.42,.73,.24,.08);box3(c,tx,ty,tw,th2,S*.02,S*.06,'#f5c518','#d9a800',0);const [sx,sy]=pRect(C,u,v,.22+q*.42,.77,0,0);box3(c,sx-S*.02,sy-S*.015,S*.04,S*.03,S*.08,S*.02,'#ffffff','#ddd',0)}}
 if(!C.pad&&r==='taxi'&&v===1&&(u===3||u===5)&&hh(C.k+u,45)<.7){/* planes waiting their turn to take off */const [px2,py2]=pRect(C,u,v,.5,.5,0,0),[dx,dy]=wd(-1,0);plane(c,px2,py2,S*.78,dx,dy,0,['#e5484d','#3d8bfd','#3fb85c','#7a5cd6'][(u+C.k)%4],0)}
 if(winter&&!C.pad&&r==='taxi'&&v===1){const f=((t*.04)%1+1)%1,pu=f*C.L;if(Math.floor(pu)===u){const [x,yy]=pRect(C,u,v,pu-u,.5,0,0);box3(c,x-S*.08,yy-S*.07,S*.16,S*.14,0,S*.12,'#f28c28','#c96f1c',0);const [bx,by]=pRect(C,u,v,pu-u+.14,.5,0,0);box3(c,bx-S*.02,by-S*.12,S*.04,S*.24,0,S*.06,'#f5c518','#c9a00f',0);for(let q=0;q<4;q++){const [sx,sy]=pRect(C,u,v,pu-u+.18,.25+q*.17,0,0);sdot(c,P(sx,sy,S*(.08+.06*Math.abs(Math.sin(t*6+q)))),Math.max(1,S*.03),'#ffffff')}}}
 if(last){/* arrivals lined up in the sky beyond the runway end, landing lights on */for(let q=0;q<3;q++){const k=((t*.04+q/3)%1+1)%1,du=-1.5-(1-k)*5-q*.4,[ax,ay]=pRect(C,du,0,0,.5,0,0),z=S*(.4+(1-k)*3.2),[dx,dy]=wd(1,0);plane(c,ax,ay,S*.55,dx,dy,z,'#ffffff',0);if(NIGHT||(t*2|0)%2){const p=P(ax+dx*S*.3,ay+dy*S*.3,z);scr(c,()=>{c.fillStyle='rgba(255,255,230,.9)';c.beginPath();c.arc(p[0],p[1],Math.max(1.2,S*.05),0,7);c.fill()})}}}}
// Both orientations share markings in local strip coordinates.
function apRunway(c,C,u,v,S,t,paired,first){const [x,y,w,h]=pRect(C,u,v,0,.12,1.02,.76);Rc(c,x,y,w,h,'#4d535a');for(const fv of [.15,.83]){const [ea,eb,ew,eh]=pRect(C,u,v,0,fv,1.02,.015);Rc(c,ea,eb,ew,eh,'#e8e8e8')}const [a,b,ww,hh2]=pRect(C,u,v,.15,.48,.4,.04);Rc(c,a,b,ww,hh2,'#ffffff');
    if(u===1||u===C.L-2)for(const fv of [.28,.62]){const [a4,b4,w4,h4]=pRect(C,u,v,.2,fv,.6,.1);Rc(c,a4,b4,w4,h4,'#ffffff')}
    if(u===2||u===C.L-3)for(const fv of [.3,.36,.58,.64]){const [a4,b4,w4,h4]=pRect(C,u,v,.3,fv,.35,.03);Rc(c,a4,b4,w4,h4,'#ffffff')}
    if(u===0||u===C.L-1)for(let k=0;k<5;k++){const [a2,b2,w2,h2]=pRect(C,u,v,u===0?.08:.72,.18+k*.13,.2,.06);Rc(c,a2,b2,w2,h2,'#ffffff')}
    /* runway numbers at each end, written to be read by a pilot coming in to land; on two runways, left and right */
    if((u===0||u===C.L-1)&&S>=12){const a=u===0,hz=C.horiz,num=hz?(a?'09':'27'):(a?'18':'36'),suf=paired?((v>first)===a?'R':'L'):'',[nx,ny]=pRect(C,u,v,a?.6:.4,.5,0,0);
     setM(c,GM);c.save();c.translate(nx,ny);c.rotate(hz?(a?Math.PI/2:-Math.PI/2):(a?Math.PI:0));c.fillStyle='#ffffff';c.font='700 '+(S*.24)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(num+suf,0,0);c.restore()}
    if(((t*2|0)+u)%3===0)for(const fv of [.14,.84]){const [a3,b3]=pRect(C,u,v,.5,fv,0,0);Rc(c,a3-S*.02,b3-S*.02,S*.04,S*.04,'#fff3a0')}}
// A paved patrol road follows the fenced perimeter. Join adjacent edge tiles at corners.
function apServiceRoad(c,C,u,v){
 const [x,y]=pXY(C,u,v);
 Rc(c,x+.09*S,y+.09*S,.82*S,.82*S,'#989e9f');
 for(const [du,dv] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const a=u+du,b=v+dv;
  if(a<0||a>=C.L||b<0||b>=C.W||a!==0&&a!==C.L-1&&b!==0&&b!==C.W-1)continue;
  const [tx,ty]=pXY(C,a,b);
  if(PCI[T(Math.round(tx/S),Math.round(ty/S))]!==C.k)continue;
  const [rx,ry,rw,rh]=pRect(C,u,v,du<0?0:du?.5:.09,dv<0?0:dv?.5:.09,du?.51:.82,dv?.51:.82);
  Rc(c,rx,ry,rw,rh,'#989e9f');
  const [lx,ly,lw,lh]=pRect(C,u,v,.5+du*.31-(du?.11:.014),.5+dv*.31-(dv?.11:.014),du?.22:.028,dv?.22:.028);
  Rc(c,lx,ly,lw,lh,'#f3efdf')
 }
}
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
function plane(c,cx,cy,len,dx,dy,z,col,small){const ox=-dy,oy=dx,pt=(a,b,zz)=>P(cx+dx*a*len+ox*b*len,cy+dy*a*len+oy*b*len,zz);
 const fus=zz=>[pt(.5,0,zz),pt(.44,.07,zz),pt(-.38,.07,zz),pt(-.5,.02,zz),pt(-.5,-.02,zz),pt(-.38,-.07,zz),pt(.44,-.07,zz)],wing=(sg,zz)=>[pt(.14,.07*sg,zz),pt(-.12,.5*sg,zz),pt(-.2,.5*sg,zz),pt(-.08,.07*sg,zz)],tail=(sg,zz)=>[pt(-.36,.06*sg,zz),pt(-.47,.2*sg,zz),pt(-.52,.2*sg,zz),pt(-.47,.05*sg,zz)];
 const lw=Math.max(.7,len*.014),pf=(p,f)=>{poly(c,p,f);c.strokeStyle='rgba(35,45,58,.6)';c.lineWidth=lw;c.beginPath();c.moveTo(p[0][0],p[0][1]);for(let k=1;k<p.length;k++)c.lineTo(p[k][0],p[k][1]);c.closePath();c.stroke()};
 setM(c,SCR);const sh=len*.04;c.globalAlpha=z>0?.22:.3;for(const p of [fus(0),wing(1,0),wing(-1,0)])poly(c,p.map(q=>[q[0]+sh,q[1]+sh*.6]),'#1d2630');c.globalAlpha=1; /* ground shadow lifts the plane off the tarmac */
 for(const sg of [1,-1]){pf(wing(sg,z),small?'#e5484d':'#aeb7c1');pf(tail(sg,z),small?'#e5484d':col)}
 if(!small)for(const sg of [1,-1]){const ez=z+len*.015,e=[pt(.13,.17*sg-.035,ez),pt(.13,.17*sg+.035,ez),pt(-.03,.17*sg+.035,ez),pt(-.03,.17*sg-.035,ez)];pf(e,'#e9edf1');const n0=pt(.13,.17*sg,ez);c.fillStyle='#3a434d';c.beginPath();c.arc(n0[0],n0[1],Math.max(.8,len*.028),0,7);c.fill()} /* engine pods match the body, dark intake at the front */
 const zf=z+len*.05;pf(fus(zf),'#ffffff');poly(c,[pt(.42,.04,zf),pt(-.4,.04,zf),pt(-.4,.06,zf),pt(.42,.06,zf)],col);poly(c,[pt(.42,-.04,zf),pt(-.4,-.04,zf),pt(-.4,-.06,zf),pt(.42,-.06,zf)],col);
 poly(c,[pt(.5,0,zf),pt(.43,.055,zf),pt(.41,0,zf),pt(.43,-.055,zf)],'#2f3a45');
 pf([pt(-.36,0,zf),pt(-.5,0,zf),pt(-.53,0,zf+len*.24),pt(-.44,0,zf+len*.24)],col);poly(c,[pt(-.4,0,zf+len*.12),pt(-.5,0,zf+len*.12),pt(-.52,0,zf+len*.2),pt(-.43,0,zf+len*.2)],'#ffffff')}
function portObj(c,i,px,py,S,t){portObj0(c,i,px,py,S,t);const C=PCOMP[PCI[i]];if(C&&C.type===1&&C.stage===4){const [C2,u,v,bd]=apIn(C,i);if(!bd&&C2.stage===4){const y=apLay(C2);if(y.mono){apLife4(c,C2,u,v,apRole(C2,u,v),y,S,t,i===C.tiles[C.tiles.length-1]);if(v===y.tr&&u>=y.mono.a&&u<=y.mono.m0+1)apMono(c,C2,u,y,S,t)}}}if(C&&C.stage&&t&&S>=26){const m0=CURM;try{zoneLife(c,C,i,px,py,S,t)}finally{if(m0)setM(c,m0)}}}
/* life inside the special zones, square by square: baggage trains and travellers at the airport, gulls and dock workers at the seaport, students, cyclists and frisbee on campus (caps thrown in June), balloons and a mascot in the theme park, fireworks over the theme park and stadium at night, searchlights over the casino */
function zoneLife(c,C,i,px,py,S,t){const r=k=>hh(i,900+k),X=f=>px+S*f,Y=f=>py+S*f,m=((st.month%12)+12)%12,last=i===C.tiles[C.tiles.length-1];
 if(C.type===1){let [u,v]=pUV(C,i),C2=C,bd=false;[C2,u,v,bd]=apIn(C,i);if(bd)return;const role=apRole(C2,u,v);
  if(role==='apron'&&r(0)<.35){const hz=C.horiz,ph=((t*.08+r(1))%1),k0=ph*1.4-.2;for(let k=0;k<4;k++){const f=k0-k*.16;if(f<0||f>1)continue;const cx=hz?X(f):X(.7),cy=hz?Y(.7):Y(f);if(!k)box3(c,cx-S*.04,cy-S*.03,S*.08,S*.06,0,S*.05,'#f5c518','#c9a00f',0);else{box3(c,cx-S*.035,cy-S*.03,S*.07,S*.06,S*.01,S*.03,'#9aa0a8','#7d868f',0);box3(c,cx-S*.03,cy-S*.025,S*.06,S*.05,S*.04,S*.03,LIGHTC[(k+i)%5],shade(LIGHTC[(k+i)%5],-.2),0)}}
   if(r(2)<.5){zPpl(c,X(.3),Y(.3),S*.85,'#f28c28');const w=Math.sin(t*4)*S*.04;sdot(c,P(X(.3)+S*.04,Y(.3),S*.12+w),Math.max(1,S*.02),'#ff8a3d');sdot(c,P(X(.3)-S*.04,Y(.3),S*.12-w),Math.max(1,S*.02),'#ff8a3d')}}
  if(role==='carpark'&&r(3)<.5){for(let k=0;k<2;k++){const u2=((t*.05*(k?1:-1)+r(4+k))%1+1)%1,hz=C.horiz,ppx=hz?X(u2):X(.4+k*.2),ppy=hz?Y(.4+k*.2):Y(u2);zPpl(c,ppx,ppy,S*.8,CROWD[(i+k)%CROWD.length]);box3(c,ppx+S*.03,ppy-S*.015,S*.035,S*.03,0,S*.05,LIGHTC[(i+k+2)%5],shade(LIGHTC[(i+k+2)%5],-.2),0)}}
  return}
 if(C.type===2){if(r(6)<.25)for(let k=0;k<2;k++){const an=t*(.7+k*.2)+r(7)*6+k*3,q=P(X(.5)+Math.cos(an)*S*.4,Y(.5)+Math.sin(an)*S*.3,S*(.7+.15*Math.sin(an*1.7)));scr(c,()=>{c.strokeStyle='#ffffff';c.lineWidth=Math.max(1,S*.015);const f=Math.sin(t*9+k)*S*.025;c.beginPath();c.moveTo(q[0]-S*.05,q[1]-f);c.quadraticCurveTo(q[0]-S*.02,q[1]-S*.02,q[0],q[1]);c.quadraticCurveTo(q[0]+S*.02,q[1]-S*.02,q[0]+S*.05,q[1]-f);c.stroke()})}
  if(r(8)<.2&&!NIGHT){const u2=(Math.sin(t*.4+i)+1)/2;zPpl(c,X(.2+u2*.6),Y(.75),S*.85,'#f28c28')}return}
 if(C.type<3)return;const b=C.bAt&&C.bAt.get(i);
 /* sky shows, one per zone, drawn from its last square so they sit on top */
 if(last&&NIGHT&&C.stage>=2&&(C.type===5||C.type===7&&Math.sin(t*.05+C.k)>.3)){const cx=(C.x0+C.x1+1)/2*S,cy=(C.y0+C.y1+1)/2*S;for(let k=0;k<3;k++){const f=t*.35+k/3,ph=f%1,sd2=Math.floor(f)*3+k,bx=cx+(hh(sd2,910)-.5)*(C.x1-C.x0+1)*S*.8,by=cy+(hh(sd2,911)-.5)*(C.y1-C.y0+1)*S*.8,bz=S*(3+hh(sd2,912)*2),col=LIGHTC[(sd2)%5];
   if(ph<.25){const q=P(bx,by,bz*ph/.25);sdot(c,q,Math.max(1,S*.02),'#fff3c0')}else{const g=(ph-.25)/.75;for(let n=0;n<14;n++){const an=n/14*6.283,q=P(bx+Math.cos(an)*S*.9*g,by+Math.sin(an)*S*.9*g,bz-g*g*S*.6+Math.sin(an)*S*.5*g);scr(c,()=>{c.globalAlpha=Math.max(0,1-g);c.fillStyle=col;c.beginPath();c.arc(q[0],q[1],Math.max(1,S*.03),0,7);c.fill();c.globalAlpha=1})}}}}
 if(last&&NIGHT&&C.type===6&&C.stage>=2){const cx=(C.x0+C.x1+1)/2*S,cy=(C.y0+C.y1+1)/2*S,b0=P(cx,cy,S*.3);for(let k=0;k<2;k++){const an=t*.5+k*Math.PI,tp=P(cx+Math.cos(an)*S*3,cy+Math.sin(an)*S*2,S*9),tp2=P(cx+Math.cos(an+.12)*S*3,cy+Math.sin(an+.12)*S*2,S*9);scr(c,()=>{c.fillStyle='rgba(255,250,210,.13)';c.beginPath();c.moveTo(b0[0],b0[1]);c.lineTo(tp[0],tp[1]);c.lineTo(tp2[0],tp2[1]);c.fill()})}}

 /* stadium by day: a blimp in team colours circling on game days (a plane towing a banner on other days), fans in scarves streaming in with flags, scarf sellers, and joggers on quiet days */
 if(C.type===7&&!NIGHT){const tc=zTeam(C.k),gd=Math.sin(t*.04+C.k)>-.2,cx=(C.x0+C.x1+1)/2*S,cy=(C.y0+C.y1+1)/2*S,Rz=Math.max(1.5,(C.x1-C.x0+1)*.35)*S;
  if(last){const an=t*.12,bx=cx+Math.cos(an)*Rz,by=cy+Math.sin(an)*Rz*.7,bz=S*5,hd=an+Math.PI/2,ux=Math.cos(hd),uy=Math.sin(hd);
   if(gd){const L=S*1.1,Hh=S*.32,q=P(bx,by,bz),q1=P(bx+ux*L*.5,by+uy*L*.5,bz),q0=P(bx-ux*L*.5,by-uy*L*.5,bz),rot=Math.atan2(q1[1]-q0[1],q1[0]-q0[0]),len=Math.max(S*.3,Math.hypot(q1[0]-q0[0],q1[1]-q0[1]));
    scr(c,()=>{c.save();c.translate(q[0],q[1]);c.rotate(rot);
     c.fillStyle='#eef1f4';c.beginPath();c.ellipse(0,0,len*.55,Hh,0,0,7);c.fill();c.fillStyle=tc[0];c.fillRect(-len*.3,-Hh*.25,len*.6,Hh*.5);c.fillStyle=tc[1]==='#ffffff'?'#2b2f36':tc[1];c.fillRect(-len*.3,-Hh*.06,len*.6,Hh*.12);
     c.fillStyle='#9aa3ab';c.beginPath();c.moveTo(-len*.55,0);c.lineTo(-len*.7,-Hh*.6);c.lineTo(-len*.62,0);c.lineTo(-len*.7,Hh*.6);c.fill();c.fillStyle='#2b2f36';c.fillRect(-len*.08,Hh*.9,len*.16,Hh*.3);c.restore()})}
   else{const z=bz*.8,pt=(f,dz=0)=>P(bx-ux*S*f,by-uy*S*f,z+dz),q=pt(0),wv=k=>Math.sin(t*6+k)*S*.04;scr(c,()=>{const n0=pt(-.3),t0=pt(.3);c.lineCap='round';c.strokeStyle='#5d6670';c.lineWidth=Math.max(3,S*.13);c.beginPath();c.moveTo(n0[0],n0[1]);c.lineTo(t0[0],t0[1]);c.stroke();c.strokeStyle='#ffffff';c.lineWidth=Math.max(2,S*.09);c.beginPath();c.moveTo(n0[0],n0[1]);c.lineTo(t0[0],t0[1]);c.stroke();c.strokeStyle='#e5484d';c.lineWidth=Math.max(1.5,S*.05);const w0=P(bx-uy*S*.35,by+ux*S*.35,z),w1=P(bx+uy*S*.35,by-ux*S*.35,z);c.beginPath();c.moveTo(w0[0],w0[1]);c.lineTo(w1[0],w1[1]);c.stroke();c.lineCap='butt';const r0=pt(.9),r1=pt(3);c.strokeStyle='#888';c.lineWidth=Math.max(.6,S*.01);c.beginPath();c.moveTo(t0[0],t0[1]);c.lineTo(r0[0],r0[1]);c.stroke();const a0=pt(.9,S*.18),a1=pt(3,S*.18+wv(1)),b1=pt(3,-S*.18+wv(1)),b0=pt(.9,-S*.18);c.fillStyle=tc[0];c.beginPath();c.moveTo(a0[0],a0[1]);c.lineTo(a1[0],a1[1]);c.lineTo(b1[0],b1[1]);c.lineTo(b0[0],b0[1]);c.fill();const m0=pt(1.1,S*.03),m1=pt(2.8,S*.03+wv(1)*.8),m2=pt(2.8,-S*.03+wv(1)*.8),m3=pt(1.1,-S*.03);c.fillStyle=tc[1]==='#ffffff'?'#ffffff':tc[1];c.beginPath();c.moveTo(m0[0],m0[1]);c.lineTo(m1[0],m1[1]);c.lineTo(m2[0],m2[1]);c.lineTo(m3[0],m3[1]);c.fill()})}}
  if(!b){if(gd){if(r(21)<.6)for(let k=0;k<3;k++){const hz=r(22)<.5,u2=((t*.06+k/3+r(23))%1),ppx=hz?X(u2):X(.35+k*.15),ppy=hz?Y(.35+k*.15):Y(u2),col=tc[k%2];zPpl(c,ppx,ppy,S*.8,col);if(k===1){const fq=P(ppx,ppy,S*.42),wv=Math.sin(t*5+i)*S*.03;seg(c,P(ppx+S*.02,ppy,S*.15),fq,'#8a5a3c',Math.max(.6,S*.01));scr(c,()=>{c.fillStyle=tc[0];c.fillRect(fq[0],fq[1]+wv*.3,S*.09,S*.03);c.fillStyle=tc[1];c.fillRect(fq[0],fq[1]+S*.03+wv*.3,S*.09,S*.03)})}}
    else if(r(24)<.35){const sx=X(.6),sy=Y(.4);box3(c,sx-S*.12,sy-S*.06,S*.24,S*.12,0,S*.1,'#8a5a3c','#6b4428',0);zUmb(c,sx,sy,S*.6,tc[0],t);for(let k=0;k<4;k++){const q=P(sx-S*.1+k*S*.065,sy+S*.06,S*.1);seg(c,q,[q[0],q[1]+S*.06],tc[k%2],Math.max(1,S*.03))}zPpl(c,sx,sy-S*.1,S*.8,'#2b2f36');zPpl(c,X(.4),Y(.7),S*.8,tc[0])}}
   else if(r(25)<.4){const an=t*.4+r(26)*6;zPpl(c,X(.5)+Math.cos(an)*S*.3,Y(.5)+Math.sin(an)*S*.25,S*.8,CROWD[i%CROWD.length])}}}
 if(b)return;
 if(C.type===3){if(NIGHT)return;if(r(9)<.45){const hz=r(10)<.5,u2=((t*.04*(r(11)<.5?1:-1)+r(12))%1+1)%1,ppx=hz?X(u2):X(.5),ppy=hz?Y(.5):Y(u2),col=CROWD[(i)%CROWD.length];zPpl(c,ppx,ppy,S*.8,col);box3(c,ppx-S*.035,ppy-S*.01,S*.025,S*.03,S*.07,S*.04,LIGHTC[i%5],shade(LIGHTC[i%5],-.2),0)}
  else if(r(13)<.2){const u2=((t*.09+r(14))%1),cx=X(u2),cy=Y(.3);for(const o of [-.025,.025])sdot(c,P(cx+o*S,cy,S*.015),Math.max(1,S*.016),'#2b2f36');seg(c,P(cx-S*.025,cy,S*.03),P(cx+S*.025,cy,S*.03),'#3d8bfd',Math.max(1,S*.012));zPpl(c,cx,cy,S*.6,CROWD[(i+2)%CROWD.length])}
  else if(r(15)<.2){zPpl(c,X(.25),Y(.6),S*.85,'#e5484d');zPpl(c,X(.75),Y(.4),S*.85,'#3d8bfd');const f=(Math.sin(t*1.2)+1)/2;sdot(c,P(X(.25+f*.5),Y(.6-f*.2),S*(.12+.12*Math.sin(f*Math.PI))),Math.max(1.2,S*.025),'#f5c518')}
  if(m===5&&r(16)<.3){for(let k=0;k<4;k++){zPpl(c,X(.3+k*.13),Y(.75),S*.8,'#1d2026');const up=((t*.5+k*.25)%1),q=P(X(.3+k*.13),Y(.75),S*(.15+up*.5));scr(c,()=>{c.fillStyle='#1d2026';c.save();c.translate(q[0],q[1]);c.rotate(t*3+k);c.fillRect(-S*.03,-S*.012,S*.06,S*.024);c.restore()})}}
  return}
 if(C.type===5){if(r(17)<.35){const cx=X(.4),cy=Y(.6);zPpl(c,cx,cy,S*.6,CROWD[(i+1)%CROWD.length]);const bob=Math.sin(t*2+i)*S*.02,q=P(cx+S*.03,cy,S*.42+bob);seg(c,P(cx+S*.02,cy,S*.12),q,'#ffffff',Math.max(.6,S*.006));sdot(c,q,Math.max(2,S*.045),LIGHTC[i%5])}
  if(r(18)<.15){const up=((t*.08+r(19))%1),q=P(X(.6)+Math.sin(up*9)*S*.05,Y(.4),S*(.4+up*3.5));scr(c,()=>{c.globalAlpha=1-up;c.fillStyle=LIGHTC[(i+3)%5];c.beginPath();c.arc(q[0],q[1],Math.max(2,S*.045),0,7);c.fill();c.globalAlpha=1})}
  if(r(20)<.12&&!NIGHT){const u2=(Math.sin(t*.3+i)+1)/2,mx=X(.2+u2*.6),my=Y(.5);sdot(c,P(mx,my,S*.08),Math.max(2,S*.07),'#f5c518');sdot(c,P(mx,my,S*.22),Math.max(2,S*.07),'#f5c518');for(const o of [-.04,.04])sdot(c,P(mx+o*S,my,S*.3),Math.max(1.2,S*.03),'#c9a00f');sdot(c,P(mx,my+S*.02,S*.22),Math.max(.8,S*.012),'#1d2026');for(let k=0;k<2;k++)zPpl(c,mx+S*(.1+k*.06),my+S*.06,S*.55,CROWD[(i+k)%CROWD.length])}}}
function portObj0(c,i,px,py,S,t){let C=PCOMP[PCI[i]];if(!C)return;if(C.type>=3){zObj(c,C,i,px,py,S,t);return}const s=C.stage;let [u,v]=pUV(C,i),bd=false;if(C.type===1&&s)[C,u,v,bd]=apIn(C,i);if(bd){apFence(c,i,px,py,S);return}const dirx=C.horiz?1:0,diry=C.horiz?0:1;
 if(C.cons&&s>0&&hh(i,4)<.35){for(let k=0;k<3;k++){const cx=px+S*(.25+k*.25),cy=py+S*.8;withBB(c,cx,cy,()=>{c.fillStyle='#ff8a3d';c.beginPath();c.moveTo(cx-S*.035,cy);c.lineTo(cx,cy-S*.09);c.lineTo(cx+S*.035,cy);c.fill();Rc(c,cx-S*.02,cy-S*.05,S*.04,S*.012,'#fff')})}
  seg(c,P(px+S*.3,py+S*.4,0),P(px+S*.3,py+S*.4,S*.5),'#f2b705',Math.max(1,S*.04));seg(c,P(px+S*.3,py+S*.4,S*.5),P(px+S*.8,py+S*.3,S*.6),'#f2b705',Math.max(1,S*.03))}
 if(C.type===1){if(!s)return;if(s>=2&&t&&!apLay(C).strips){/* a large airport runs three flights round the full trip (gate, taxi, take-off, landing, back); how many fly each round comes in busy and quiet waves */const n=s===4&&apLay(C).mono?3:1,f=apFP(C),A=n>1?apAir(C):null;for(let k=0;k<n;k++){const tt=t+k*f.T/n,cy=Math.floor((tt+C.k*7.3)/f.T);if(k&&hh(cy*13+k*7+C.k,47)>.45+.45*Math.sin(cy*.9+k))continue;apFly(c,C,u,v,S,tt,A?A[(cy+k)%4][1]:null)}}const r=apRole(C,u,v),cl=['#e5484d','#3d8bfd','#3fb85c','#7a5cd6','#e8a91c','#14a3a3'][(hh(C.k+u,9)*6)|0];
  if(r==='gapark'){const n=hh(i,616)<.35?0:hh(i,616)<.8?1:2;for(let k=0;k<n;k++){const [x,y]=pXY(C,u,v),ox=n===1?.5:.28+k*.44,cl2=['#ffffff','#e5484d','#f5c518','#3d8bfd'][(hh(i,617+k)*4)|0];plane(c,x+S*(C.horiz?ox:.5),y+S*(C.horiz?.5:ox),S*.36,dirx,diry,0,cl2,true)}return}
  if(r==='hotel'||r==='rental'||r==='lstay'||r==='monost'||r==='tplaza'||r==='sat'||r==='cshed'||r==='cdolly'||r==='capron'||r==='freight'||r==='mhang'||r==='mhang0'){apExtra(c,C,u,v,r,S,t,i);return}
  if(r==='thangar'){const [x,y,w,h]=pRect(C,u,v,.06,.2,.88,.6),th=S*.16;box3(c,x,y,w,h,0,th,'#d7dce1','#b9c0c7',1);box3(c,x,y,w,h,th,S*.02,'#8a949e','#77808a',0);doors(c,x,y,w,h,th,3,'#6d747c');return}
  if(r==='carpark'){for(let k=0;k<3;k++)if(hh(i,620+k)<.75){const cx2=px+S*(.12+k*.25),cy2=py+S*.15;miniCar(c,cx2,cy2,S*.12,S*.2,CARC[(i+k)%CARC.length],0)}return}
  if(r==='fuel1'){const cx2=px+S*.3,cy2=py+S*.4;cyl(c,cx2,cy2,S*.13,S*.2,'#f2f2f2');cyl(c,cx2,cy2,S*.13,S*.05,'#e5484d',1,S*.2);box3(c,px+S*.6,py+S*.55,S*.1,S*.08,0,S*.12,'#e5484d','#c33a3f',0);if(hh(i,618)<.6)truck(c,px+S*.5,py+S*.15,S*.8,'#f5c518',C.horiz?0:1);return}
  if(r==='school'){const [x,y,w,h]=pRect(C,u,v,.12,.2,.76,.5),th=S*.22;box3(c,x,y,w,h,0,th,'#ffffff','#e8eef2',1);gable(c,x,y,w,h,th,S*.1,'#e5484d','#c33a3f','#ffffff');owins(c,x,y,w,h,0,th,1,'#bfe0f5');const q=P(px+S*.85,py+S*.85,S*.45);seg(c,P(px+S*.85,py+S*.85,0),q,'#ddd',Math.max(.8,S*.015));scr(c,()=>{c.fillStyle='#3d8bfd';c.fillRect(q[0],q[1],S*.14,S*.08)});return}
  if(r==='heli1'){const p=P(px+S*.5,py+S*.5,S*.01);scr(c,()=>{c.strokeStyle='#ffffff';c.lineWidth=Math.max(1,S*.025);c.beginPath();c.ellipse(p[0],p[1],S*.3,S*.16,0,0,7);c.stroke();c.fillStyle='#fff';c.font='700 '+Math.max(6,S*.2)+'px sans-serif';c.textAlign='center';c.fillText('H',p[0],p[1]+S*.06)});
   if(hh(C.k,619)<.7){const b=P(px+S*.5,py+S*.5,S*.1),rt=P(px+S*.5,py+S*.5,S*.2);scr(c,()=>{c.fillStyle='#e5484d';c.beginPath();c.ellipse(b[0],b[1],S*.12,S*.07,0,0,7);c.fill();c.fillStyle='#bfe0f5';c.beginPath();c.ellipse(b[0]-S*.05,b[1]-S*.01,S*.05,S*.04,0,0,7);c.fill();c.strokeStyle='#e5484d';c.lineWidth=Math.max(1,S*.03);c.beginPath();c.moveTo(b[0]+S*.1,b[1]);c.lineTo(b[0]+S*.25,b[1]-S*.04);c.stroke();
    c.strokeStyle='#333';c.lineWidth=Math.max(1,S*.02);const an=t*12;c.beginPath();c.moveTo(rt[0]-Math.cos(an)*S*.22,rt[1]-Math.sin(an)*S*.06);c.lineTo(rt[0]+Math.cos(an)*S*.22,rt[1]+Math.sin(an)*S*.06);c.stroke()})}return}
  if(r==='sock'){const sx=px+S*.5,sy=py+S*.5;withBB(c,sx,sy,()=>{Rc(c,sx-S*.008,sy-S*.3,S*.016,S*.3,'#ddd');const fl=Math.sin(t*3)*S*.02;c.fillStyle='#ff8a3d';c.beginPath();c.moveTo(sx,sy-S*.3);c.lineTo(sx+S*.16,sy-S*.27+fl);c.lineTo(sx,sy-S*.22);c.fill()})}
  else if(r==='hangar'){const [x,y,w,h]=pRect(C,u,v,.08,.15,.84,.75);box3(c,x,y,w,h,0,S*(.18+s*.04),'#c4ccd3','#aab3bd',1);gable(c,x,y,w,h,S*(.18+s*.04),S*.12,'#8a949e','#77808a','#aab3bd');doors(c,x,y,w,h,S*(.18+s*.04),1,'#5d5a55')}
  else if(r==='plane'){const [x,y]=pXY(C,u,v);plane(c,x+S*.5,y+S*.5,S*(s===1?.42:s===2?.6:.85),dirx,diry,0,cl,s===1)}
  else if(r==='term'&&s===1){const [x,y,w,h]=pRect(C,u,v,.14,.22,.72,.56),th=S*.2;box3(c,x,y,w,h,0,th,'#f1e6d2','#f1e6d2',1);gable(c,x,y,w,h,th,S*.1,'#3d8bfd','#2f6fd0','#f1e6d2');doors(c,x,y,w,h,th,1,'#5d5a55');
   const q=P(x+w/2,y+h/2,th+S*.16);scr(c,()=>{c.font='700 '+Math.max(7,S*.22)+'px Fredoka';c.textAlign='center';c.fillStyle='#fff';c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=2;c.strokeText('✈',q[0],q[1]);c.fillText('✈',q[0],q[1])})}
  else if(r==='term'){const y0=apLay(C),f0=v>y0.top?0:.1,f1=v<y0.tr?1:s>=2?.6:.9,[x,y,w,h]=pRect(C,u,v,0,f0,1,f1-f0),T2=y0.mono&&u>y0.mono.m0+1,th=S*(.4+s*.12)*(T2?1.12:1);box3(c,x,y,w,h,0,th,T2?'#f3ebdc':'#f2f4f6',T2?'#7fcfb8':'#8fc3e8',1);owins(c,x,y,w,h,0,th,1,NIGHT?'#ffe39a':T2?'#e4f7f0':'#dff0fb');
   if(v===y0.top){const [cx2,cy2,cw2,ch2]=pRect(C,u,v,0,-.06,1,.18);box3(c,cx2,cy2,cw2,ch2,th*.45,S*.03,'#c9d2da','#aab3bd',0)}
   if(v===y0.tr&&s>=2){const [gx,gy,gw,gh]=pRect(C,u,v,0,.6,1,.4);Rc(c,gx,gy,gw,gh,'#5d636a');const [lx2,ly2,lw2,lh2]=pRect(C,u,v,0,.7,1,.01);Rc(c,lx2,ly2,lw2,lh2,'#e8e8e8');
    const car=(fu,fv,z,col,len)=>{const [a,b,ww,hh2]=pRect(C,u,v,fu,fv,len||.16,.08);box3(c,a,b,ww,hh2,z,S*.05,col,col,0)};
    for(let k=0;k<2;k++){const f=(t*.06+k*.5+u*.29)%1;car(f*.84,.62,0,k?'#f5c518':CARC[(u+k)%CARC.length])}
    if(hh(C.k+u,28)<.35)car(.3,.74,0,'#3d8bfd',.4);
    const dz=th*.3;for(const fu of [.12,.88]){const [qx,qy]=pRect(C,u,v,fu,.9,0,0);seg(c,P(qx,qy,0),P(qx,qy,dz),'#9aa3ab',Math.max(1,S*.035))}
    const [dx2,dy2,dw2,dh2]=pRect(C,u,v,0,.78,1,.22);box3(c,dx2,dy2,dw2,dh2,dz,S*.03,'#c9ced3','#9aa3ab',0);
    for(let k=0;k<2;k++){const f=(t*.05+k*.5+u*.37+.2)%1;car(.84-f*.84,.84,dz+S*.03,k?'#f5c518':CARC[(u+k+3)%CARC.length])}
    for(const fu of [.05,.95]){const [qx,qy]=pRect(C,u,v,fu,.8,0,0);seg(c,P(qx,qy,dz),P(qx,qy,dz+S*.2),'#c9d2da',Math.max(1,S*.02))}
    const [cx4,cy4,cw4,ch4]=pRect(C,u,v,0,.6,1,.24);box3(c,cx4,cy4,cw4,ch4,dz+S*.2,S*.02,'#eef2f5','#c9d2da',0)}
   else if(v===y0.tr){const [kx,ky,kw,kh]=pRect(C,u,v,0,.9,1,.1);Rc(c,kx,ky,kw,kh,'#5d636a');for(let k=0;k<3;k++)if(hh(C.k+u*3+k,24)<.6){const [mx,my]=pRect(C,u,v,.1+k*.3,.93,0,0);miniCar(c,mx,my,S*.16,S*.06,k%2?'#f5c518':CARC[(u+k)%CARC.length],C.horiz?0:1)}
    const [cx3,cy3,cw3,ch3]=pRect(C,u,v,0,.84,1,.14);box3(c,cx3,cy3,cw3,ch3,th*.3,S*.025,'#eef2f5','#c9d2da',0)}
   if(s>=3){const wv=S*.06*(1+Math.sin(u*1.3)),[ra,rb,rw,rh]=pRect(C,u,v,0,.2,1,.6);box3(c,ra,rb,rw,rh,th,wv,'#e6ebef','#c9d2da',0);const [sa,sb,sw,sh]=pRect(C,u,v,0,.46,1,.08);box3(c,sa,sb,sw,sh,th+wv,S*.02,'#9cd3f2','#7fc0ea',0)}
   if(s>=2){faceDo(c,x,y,w,h,()=>{c.fillStyle='rgba(30,60,90,.25)';for(let k=1;k<6;k++)c.fillRect(x+w*k/6,y+h-th,Math.max(1,S*.012),th)})}
   if(u===y0.t0+(y0.span>>1)&&v===y0.top){const [sx,sy,sw,sh2]=pRect(C,u,v,.15,.35,.7,.3);box3(c,sx,sy,sw,sh2,th,S*.14,'#3d8bfd','#2f6fd0',0);const q=P(sx+sw/2,sy+sh2/2,th+S*.24);scr(c,()=>{c.font='700 '+Math.max(9,S*.3)+'px Fredoka';c.textAlign='center';c.fillStyle='#fff';c.fillText('✈',q[0],q[1])})}}
  else if(r==='gate'){const [x,y]=pXY(C,u,v),nx=C.horiz?0:1,ny=C.horiz?1:0,[px2,py2]=pRect(C,u,v,.5,.38,0,0);plane(c,px2,py2,S*.85,nx,ny,0,cl,0);
   const [bx,by,bw,bd]=pRect(C,u,v,.6,.62,.1,.4);for(const [fu,fv] of [[.63,.66]]){const [lx,ly]=pRect(C,u,v,fu,fv,0,0);seg(c,P(lx,ly,0),P(lx,ly,S*.12),'#7d868f',Math.max(1,S*.03))}
   box3(c,bx,by,bw,bd,S*.12,S*.08,'#dfe3e7','#b9c1c9',0);const [rx,ry,rw,rh]=pRect(C,u,v,.56,.58,.18,.1);box3(c,rx,ry,rw,rh,S*.11,S*.1,'#c9d2da','#9aa3ab',0);
   if(hh(C.k+u,21)<.6){const [tx,ty]=pRect(C,u,v,.25,.55,0,0);box3(c,tx-S*.05,ty-S*.04,S*.1,S*.08,0,S*.06,'#f5c518','#d9a800',0);const [fx,fy]=pRect(C,u,v,.78,.3,0,0);box3(c,fx-S*.06,fy-S*.04,S*.12,S*.08,0,S*.08,'#e5484d','#b8363a',0)}}
  else if(r==='pier'){const y0=apLay(C),pc=apPiers(C,y0),end=v===pc.v0,ph=S*.3,[x,y,w,h]=pRect(C,u,v,.26,end?.12:0,.48,end?.88:1.02);box3(c,x,y,w,h,S*.08,ph,'#e9eef2','#9cc8e8',0);
   for(const fv of [.3,.75]){const [lx,ly]=pRect(C,u,v,.5,fv,0,0);seg(c,P(lx,ly,0),P(lx,ly,S*.08),'#8a939c',Math.max(1,S*.03))}owins(c,x,y,w,h,S*.08,ph,1,'#dff0fb');
   const [sx,sy,sw,sh]=pRect(C,u,v,.42,end?.12:0,.16,end?.88:1.02);box3(c,sx,sy,sw,sh,S*.38,S*.02,'#9cd3f2','#7fc0ea',0);
   if(end){const [rx,ry]=pRect(C,u,v,.5,.3,0,0);cyl(c,rx,ry,S*.36,S*.34,'#e9eef2',0,S*.06);cyl(c,rx,ry,S*.3,S*.05,'#9cd3f2',1,S*.4)}}
  else if(r==='pgate'){const y0=apLay(C),pc=apPiers(C,y0),sg=pc.cols.includes(u+1)?1:-1,nx=C.horiz?sg:0,ny=C.horiz?0:sg,[px2,py2]=pRect(C,u,v,.5-sg*.06,.5,0,0);
   if((v-pc.v0)%2===0){plane(c,px2,py2,S*.82,nx,ny,0,cl,0);const [bx,by,bw,bd]=pRect(C,u,v,sg>0?.62:.08,.5,.3,.1);box3(c,bx,by,bw,bd,S*.14,S*.08,'#dfe3e7','#b9c1c9',0)}
   if((v-pc.v0)%2===0&&hh(C.k+u*3+v,26)<.6){const [tx,ty]=pRect(C,u,v,.5,.18,0,0);box3(c,tx-S*.05,ty-S*.04,S*.1,S*.08,0,S*.06,'#f5c518','#d9a800',0)}}
  else if(r==='cargo'){const [x,y]=pRect(C,u,v,.5,.5,0,0);if(hh(C.k+u*5,22)<.6){plane(c,x,y,S*.95,dirx,diry,0,'#6b4f37',0)}else{for(let k=0;k<4;k++){const [cx,cy]=pRect(C,u,v,.15+k*.2,.25,0,0);box3(c,cx,cy,S*.14,S*.12,0,S*.1,['#8a6a4c','#c9a227','#5d6670','#e5484d'][(k+u)%4],'#555',0)}}}
  else if(s>=2&&!C.pad&&r==='taxi'&&v>1&&v===C.W-2&&Math.floor(apTaxi(C,v,t).pu)===u){const q=apTaxi(C,v,t),[x,y]=pRect(C,u,v,q.pu-u,.5,0,0);plane(c,x,y,S*.85,dirx*q.sg,diry*q.sg,0,cl,0)}
  else if(r==='garage'){
   const lot=apLay(C).parking.get(u*64+v),[x,y]=pXY(C,lot.u,lot.v);
   if(i===frontT(Math.round(x/S),Math.round(y/S),C.horiz?AP_PARK_WIDTH:AP_PARK_DEPTH,C.horiz?AP_PARK_DEPTH:AP_PARK_WIDTH))apCarPark(c,C,lot.u,lot.v,AP_PARK_DEPTH*S,s===4?5:4)
  }
  else if((r==='lane'||r==='stand')&&u%4===2&&hh(C.k+u*3+v,25)<.5){const [mx,my]=pRect(C,u,v,.9,.05,0,0);seg(c,P(mx,my,0),P(mx,my,S*.9),'#8a939c',Math.max(1,S*.025));box3(c,mx-S*.06,my-S*.03,S*.12,S*.06,S*.9,S*.04,'#d9dde2','#9aa3ab',0);if(NIGHT){const q=P(mx,my,S*.88);scr(c,()=>{c.fillStyle='rgba(255,246,194,.5)';c.beginPath();c.arc(q[0],q[1]+S*.15,S*.25,0,7);c.fill()})}}
  else if(r==='lane'&&!C.wing&&hh(C.k*5+u*7+v,23)<.12){const [x,y]=pXY(C,u,v),m=((t*.15+u*.37)%1);const cx=C.horiz?x+m*S:x+.5*S,cy=C.horiz?y+.5*S:y+m*S;box3(c,cx-S*.07,cy-S*.05,S*.14,S*.1,0,S*.08,'#f5c518','#d9a800',0)}
  else if(r==='tower'){const y0=apLay(C),key=-1-C.k;if(!DEFD.has(key)){DEFD.add(key);
    const [x1,y1]=pXY(C,y0.tu,y0.top),[x2,y2]=pXY(C,y0.tu+y0.tw-1,y0.tr),cx=(x1+x2)/2+S/2,cy=(y1+y2)/2+S/2,k=y0.tw;
    PQ.push({d:GM[1]*cx+GM[3]*cy,k:PQ.length,fn:()=>apTower(c,cx,cy,s,t,k),tint:TINT,gm:GM});PQ.sort((p,q)=>p.d-q.d||p.k-q.k)}}
  else if(r==='heli'){const k=apLay(C).heli.findIndex(h=>h[0]===u&&h[1]===v),h=heliSt(C,k,t);if(h&&h.pad)heliDraw(c,h)}
  else if(r==='apron'&&hh(C.k*3+u*5+v,8)<(v===apLay(C).top-1?.3:.06)){const [x,y]=pXY(C,u,v),m=Math.sin(t*.5+u*1.7+v)*.22;
   for(let k=0;k<3;k++){const a=.5+m-k*.17,cx=C.horiz?x+a*S:x+.5*S,cy=C.horiz?y+.5*S:y+a*S,hw=S*.065;box3(c,cx-hw,cy-hw,hw*2,hw*2,0,S*(k?.07:.1),k?'#9fb4c8':'#f5c518',k?'#6f8296':'#d9a800',0);
    if(k)box3(c,cx-hw*.7,cy-hw*.7,hw*1.4,hw*1.4,S*.07,S*.04,['#8a5f3a','#3d8bfd','#e5484d'][(u+v+k)%3],'#555',0)}}
  else if(r==='fuel'){const [x,y]=pXY(C,u,v);cyl(c,x+S*.3,y+S*.5,S*.16,S*.22,'#f2f2f2');cyl(c,x+S*.7,y+S*.5,S*.16,S*.22,'#f2f2f2')}
  return}
 if(!s)return;const q=C.quay.find(e=>e[0]===i),qi=q?C.quay.indexOf(q):-1;
 if(q){const [,dx,dy]=q,cx=px+S*.5,cy=py+S*.5;
  if(s===1&&qi===Math.floor(C.quay.length/2)){const [x,y,w,h]=dx?[dx>0?px+S:px-S*.7,py+S*.4,S*.7,S*.2]:[px+S*.4,dy>0?py+S:py-S*.7,S*.2,S*.7];box3(c,x,y,w,h,S*.03,S*.02,'#a0703f','#7d5530',0)}
  else if(s===2&&qi%2===0){cyl(c,cx,cy,S*.18,S*.12,'#5d6670');cyl(c,cx,cy,S*.08,S*.65,'#e8a91c',0,S*.12);box3(c,cx-S*.14,cy-S*.12,S*.28,S*.24,S*.62,S*.14,'#f2b705','#d99a00',0);const an=Math.sin(t*.3+qi)*.6,bx=dx||-Math.sin(an)*.3,by=dy||Math.sin(an)*.3,tip=P(cx+bx*S*1.4+(dy?Math.sin(an)*S*.6:0),cy+by*S*1.4+(dx?Math.sin(an)*S*.6:0),S*1.15);seg(c,P(cx,cy,S*.72),tip,'#e8a91c',Math.max(1.2,S*.05));seg(c,tip,[tip[0],tip[1]+S*.5],'#333',Math.max(.7,S*.015))}
  else if(s>=3&&qi%2===0){stsCrane(c,px,py,dx,dy,S,t,qi,s)}
  else if(false){const lh=S*.62,col=s===4?'#e5484d':'#3d8bfd';for(const [a,b] of dx?[[.15,.15],[.15,.85],[.75,.15],[.75,.85]]:[[.15,.15],[.85,.15],[.15,.75],[.85,.75]])seg(c,P(px+S*(dx<0?1-a:a),py+S*(dy<0?1-b:b),0),P(px+S*(dx<0?1-a:a),py+S*(dy<0?1-b:b),lh),col,Math.max(1,S*.035));
   const bx=dx?(dx>0?px-S*.2:px+S*1.2):px+S*.42,by=dy?(dy>0?py-S*.2:py+S*1.2):py+S*.42,ex=dx?(dx>0?px+S*2:px-S):px+S*.42,ey=dy?(dy>0?py+S*2:py-S):py+S*.42;
   box3(c,Math.min(bx,ex),Math.min(by,ey),dx?Math.abs(ex-bx):S*.16,dy?Math.abs(ey-by):S*.16,lh,S*.08,shade(col,.15),col,0);
   const u2=(Math.sin(t*.5+qi)*.5+.5),tx=bx+(ex-bx)*u2,ty=by+(ey-by)*u2;box3(c,tx-S*.06+(dy?S*.02:0),ty-S*.06+(dx?S*.02:0),S*.12,S*.12,lh-S*.06,S*.06,'#f2f2f2','#ccc',0);seg(c,P(tx,ty,lh-S*.06),P(tx,ty,lh*.35),'#333',Math.max(.7,S*.015))}}
 else{const r=hh(i,11);
  if(s>=2){const bk=portBlock(C,i);if(bk){if(bk.a===i){const key='pb'+i;if(!DEFD.has(key)){DEFD.add(key);const cx=(bk.x+1)*S,cy=(bk.y+1)*S,r13=hh(i,13),kind2=s>=3?(r13<.3?'yard':r13<.42?'shed':r13<.54?'cold':r13<.64?'silo':r13<.74?'tanks':r13<.86?'cars':'bulk'):(r13<.35?'shed':r13<.55?'cold':r13<.72?'silo':r13<.87?'tanks':'cars');
    PQ.push({d:GM[1]*cx+GM[3]*cy,k:PQ.length,fn:()=>portBig(c,bk.x*S,bk.y*S,S,t,kind2,s,i),tint:TINT,gm:GM});PQ.sort((p,q)=>p.d-q.d||p.k-q.k)}}return}}
  if(s===1){if(r<.5){box3(c,px+S*.2,py+S*.25,S*.6,S*.5,0,S*.2,'#a0703f','#b48a52',1);gable(c,px+S*.2,py+S*.25,S*.6,S*.5,S*.2,S*.12,'#7d5530','#6b4a30','#b48a52')}else for(let k=0;k<3;k++)box3(c,px+S*(.2+k*.2),py+S*.6,S*.12,S*.12,0,S*.1,'#b48a52','#8a5f3a',k?0:1)}
  else if(s===2||r<.25){const h=S*.24;box3(c,px+S*.1,py+S*.15,S*.8,S*.7,0,h,'#d8d2c4',['#b7a58b','#8fa9b8','#c97f5a','#9db59a'][(r*16|0)%4],1);gable(c,px+S*.1,py+S*.15,S*.8,S*.7,h,S*.1,'#8a949e','#77808a','#b7a58b');doors(c,px+S*.1,py+S*.15,S*.8,S*.7,h,2,'#5d5a55')}
  else if(s===4&&r>.92){box3(c,px+S*.2,py+S*.2,S*.6,S*.6,0,S*.8,'#e6ecf2','#5aa2e6',1);owins(c,px+S*.2,py+S*.2,S*.6,S*.6,0,S*.8,1,'#cfe8f8')}
  else if(r>.82)reachStk(c,px+S*.05,py+S*.4,S,t,i,hh(i,47)<.5);else if(r>.74){forklift(c,px+S*.1,py+S*.3,S,t,i);for(let k=0;k<3;k++)box3(c,px+S*(.15+k*.22),py+S*.65,S*.16,S*.12,0,S*.08,'#b48a52','#8a5f3a',k?0:1)}
  else indMod(c,'cont',px+S*.06,py+S*.08,S*.88,S*.84,S,t,i*3,3)}}
/* 2x2 blocks behind the quay (aligned to the port's corner) for big buildings */
function portBlock(C,i){const x=i%COLS,y=(i/COLS)|0,bx=C.x0+((x-C.x0)&~1),by=C.y0+((y-C.y0)&~1),cs=[];
 for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]]){const j=T(bx+a,by+b);if(j<0||kind[j]!==5||PCI[j]!==PCI[i]||C.quay.some(e=>e[0]===j))return null;cs.push(j)}
 if(hh(cs[0],17)<.2)return null;return {a:cs[0],x:bx,y:by}}
/* port machines: a reach stacker carrying a container, a forklift with a pallet, a yard tractor */
function D0(c,x,y,S,k){truck(c,x,y,S*.9,['#e5484d','#3fb85c'][k%2],0)}
function reachStk(c,x,y,S,t,seed,vert){const col=['#f5c518','#e8762c','#3d8bfd'][(hh(seed,40)*3)|0],u=Math.sin(t*.4+seed)*.5+.5,L=S*.9,px=vert?x:x+u*L,py=vert?y+u*L:y,ch=CONT[(hh(seed,41)*CONT.length)|0],up=S*(.1+.1*Math.abs(Math.sin(t*.8+seed)));
 box3(c,px,py,vert?S*.14:S*.24,vert?S*.24:S*.14,0,S*.08,col,shade(col,-.15),1);box3(c,px+(vert?S*.03:S*.04),py+(vert?S*.04:S*.03),S*.08,S*.08,S*.08,S*.08,'#cfe8f8','#5d6670',0);
 seg(c,P(px+(vert?S*.07:S*.2),py+(vert?S*.2:S*.07),S*.1),P(px+(vert?S*.07:S*.34),py+(vert?S*.34:S*.07),up+S*.08),col,Math.max(1,S*.035));box3(c,px+(vert?-S*.04:S*.26),py+(vert?S*.26:-S*.04),vert?S*.22:S*.16,vert?S*.16:S*.22,up,S*.08,shade(ch,.1),ch,0)}
function forklift(c,x,y,S,t,seed){const u=(t*.15+hh(seed,42))%1,px=x+S*.6*(u<.5?u*2:2-u*2);box3(c,px,y,S*.1,S*.08,0,S*.06,'#f5c518','#d9a400',1);seg(c,P(px+S*.02,y+S*.04,S*.06),P(px+S*.02,y+S*.04,S*.15),'#333',Math.max(.6,S*.015));box3(c,px+S*.1,y,S*.08,S*.08,S*.02,S*.05,'#b48a52','#8a5f3a',0)}
function portBig(c,x,y,S,t,k,s,seed){const W=S*2,lw2=Math.max(1,S*.03);
 if(k==='cold'){/* cold store: insulated white shed, roof fans, rows of refrigerated containers plugged in on racks */
  const h=S*(.55+s*.05);box3(c,x+W*.06,y+W*.06,W*.6,W*.55,0,h,'#f4f6f8','#e3e8ec',1);faceDo(c,x+W*.06,y+W*.06,W*.6,W*.55,()=>{c.fillStyle='#3d8bfd';c.fillRect(x+W*.06,y+W*.61-h*.85,W*.6,Math.max(1,S*.05));for(let k2=0;k2<3;k2++){c.fillStyle='#5d6670';c.fillRect(x+W*(.1+k2*.19),y+W*.61-h*.5,W*.12,h*.5)}});
  for(let k2=0;k2<3;k2++){const fx=x+W*(.14+k2*.18),fy=y+W*.2;cyl(c,fx,fy,S*.08,S*.04,'#9aa3ab',0,h);const p=P(fx,fy,h+S*.04);scr(c,()=>{c.strokeStyle='#5d6670';c.lineWidth=Math.max(1,S*.02);const a=t*6+k2;c.beginPath();c.moveTo(p[0]-Math.cos(a)*S*.07,p[1]-Math.sin(a)*S*.03);c.lineTo(p[0]+Math.cos(a)*S*.07,p[1]+Math.sin(a)*S*.03);c.stroke()})}
  for(let r=0;r<3;r++)for(let z=0;z<2;z++)box3(c,x+W*.72,y+W*(.08+r*.17),W*.22,W*.12,z*S*.13,S*.13,'#f4f6f8',z?'#e5484d':'#ffffff',z?0:1);seg(c,P(x+W*.7,y+W*.06,S*.3),P(x+W*.7,y+W*.6,S*.3),'#5d6670',lw2);
  forklift(c,x+W*.1,y+W*.8,S,t,seed);box3(c,x+W*.7,y+W*.72,W*.24,W*.1,0,S*.14,'#f4f6f8','#3d8bfd',1);return}
 if(k==='silo'){/* grain terminal: a row of tall silos, an elevator tower and a covered conveyor out to the quay */
  for(let q=0;q<4;q++)for(let r=0;r<2;r++){const cx=x+W*(.16+q*.18),cy=y+W*(.22+r*.2);cyl(c,cx,cy,W*.085,S*(1.1+s*.1),'#e6e2d8',0,0);cyl(c,cx,cy,W*.087,S*.04,'#cfc9bb',0,S*(1.1+s*.1)*.5)}
  box3(c,x+W*.76,y+W*.12,W*.16,W*.16,0,S*(1.6+s*.1),'#d8d2c4','#b8b0a2',1);owins(c,x+W*.76,y+W*.12,W*.16,W*.16,0,S*(1.6+s*.1),1,'#9aa3ab');
  box3(c,x+W*.06,y+W*.34,W*.86,W*.05,S*(1.1+s*.1),S*.08,'#9aa3ab','#7d868f',0); // gallery on top of the silos
  box3(c,x+W*.82,y+W*.3,W*.06,W*.66,S*.5,S*.08,'#9aa3ab','#7d868f',0);for(const fy of [.5,.75,.95])seg(c,P(x+W*.85,y+W*fy,0),P(x+W*.85,y+W*fy,S*.5),'#7d868f',lw2); // conveyor towards the quay
  for(let q=0;q<2;q++){const u=(t*.12+q*.5)%1;D0(c,x+W*(.1+u*.6),y+W*.78,S,q)}return}
 if(k==='tanks'){/* oil terminal: big tanks inside a bund wall, pipe racks and a pump house */
  Rc(c,x+W*.04,y+W*.04,W*.92,W*.72,'#c9c3b4');for(const [a,b,c2,d] of [[.04,.04,.96,.04],[.04,.76,.96,.76],[.04,.04,.04,.76],[.96,.04,.96,.76]])box3(c,x+W*Math.min(a,c2),y+W*Math.min(b,d),Math.max(S*.04,W*Math.abs(c2-a)),Math.max(S*.04,W*Math.abs(d-b)),0,S*.08,'#bdb6a8','#a39a88',0);
  for(const [fx,fy,r,col] of [[.27,.25,.19,'#f4f6f8'],[.7,.25,.19,'#f4f6f8'],[.27,.58,.15,'#e8e2d0'],[.7,.58,.15,'#f4f6f8']]){const cx=x+W*fx,cy=y+W*fy;cyl(c,cx,cy,W*r,S*.55,col,0,0);cyl(c,cx,cy,W*r*.96,S*.02,'#c9ced3',0,S*.55);seg(c,P(cx+W*r*.7,cy,0),P(cx+W*r*.7,cy,S*.55),'#8a939c',Math.max(.6,lw2*.6))}
  for(let q=0;q<2;q++)seg(c,P(x+W*.08,y+W*(.86+q*.04),S*.12),P(x+W*.92,y+W*(.86+q*.04),S*.12),['#e8a91c','#5d6670'][q],lw2*1.3);for(const fx of [.15,.5,.85])box3(c,x+W*fx,y+W*.84,S*.04,W*.1,0,S*.12,'#7d868f','#5d6670',0);
  box3(c,x+W*.4,y+W*.8,W*.18,W*.12,0,S*.22,'#c9785a','#b5654a',1);return}
 if(k==='cars'){/* car terminal: a multi-deck car park and rows of new cars waiting to ship */
  const dh=S*.18;for(let z=0;z<3;z++){box3(c,x+W*.06,y+W*.06,W*.5,W*.86,z*dh,S*.04,'#c9ced3','#9aa3ab',z?0:1);if(z)for(const [a,b] of [[.06,.06],[.56,.06],[.06,.92],[.56,.92]])seg(c,P(x+W*a,y+W*b,(z-1)*dh),P(x+W*a,y+W*b,z*dh),'#9aa3ab',lw2)}
  box3(c,x+W*.06,y+W*.06,W*.5,W*.86,3*dh,S*.04,'#c9ced3','#9aa3ab',0);for(let r=0;r<4;r++)for(let q=0;q<4;q++)if(hh(seed+r*5+q,44)<.75)box3(c,x+W*(.09+q*.12),y+W*(.12+r*.2),W*.08,W*.05,3*dh+S*.04,S*.05,'#f4f6f8',CARC[(seed+r*3+q)%CARC.length],0);
  for(let r=0;r<6;r++)for(let q=0;q<3;q++)if(hh(seed+r*7+q,45)<.85)miniCar(c,x+W*(.62+q*.11),y+W*(.08+r*.14),S*.1,S*.16,['#ffffff','#2b2f36','#c9ced3','#e5484d'][(r+q+seed)%4],1);
  const u=(t*.1)%1;miniCar(c,x+W*(.6+u*.3),y+W*.95,S*.16,S*.09,'#ffffff',0);return}
 if(k==='bulk'){/* bulk terminal: coal and ore piles with a stacker-reclaimer machine running along its rails */
  for(const [fy,col,col2] of [[.25,'#3a3a3a','#2a2a2a'],[.65,'#a0522d','#7d4022']])for(let q=0;q<3;q++){const cx=x+W*(.2+q*.3),cy=y+W*fy;const p0=P(cx-W*.14,cy,0),p1=P(cx+W*.14,cy,0),p2=P(cx,cy,S*(.35+hh(seed+q,46)*.2)),p3=P(cx,cy+W*.1,0);scr(c,()=>{c.fillStyle=col;c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p2[0],p2[1]);c.lineTo(p1[0],p1[1]);c.lineTo(p3[0],p3[1]);c.fill();c.fillStyle=col2;c.beginPath();c.moveTo(p2[0],p2[1]);c.lineTo(p1[0],p1[1]);c.lineTo(p3[0],p3[1]);c.fill()})}
  for(const fy of [.44,.48])Rc(c,x+W*.04,y+W*fy,W*.92,Math.max(.6,S*.015),'#5d6670');
  const u=Math.sin(t*.25+seed)*.5+.5,mx=x+W*(.1+u*.7),my=y+W*.46;box3(c,mx-S*.12,my-S*.1,S*.24,S*.2,0,S*.3,'#f5c518','#d9a400',1);box3(c,mx-S*.06,my-S*.06,S*.12,S*.12,S*.3,S*.12,'#e6e8ea','#c9ced3',0);
  const an=Math.sin(t*.4+seed)*.6;seg(c,P(mx,my,S*.38),P(mx+Math.sin(an)*S*.7,my-Math.cos(an)*S*.7,S*.18),'#f5c518',Math.max(1.4,S*.05));seg(c,P(mx,my,S*.38),P(mx-Math.sin(an)*S*.4,my+Math.cos(an)*S*.4,S*.5),'#d9a400',lw2);
  const wp=P(mx+Math.sin(an)*S*.7,my-Math.cos(an)*S*.7,S*.18);scr(c,()=>{c.fillStyle='#5d6670';c.beginPath();c.arc(wp[0],wp[1],Math.max(2,S*.08),0,7);c.fill()});return}

 if(k==='shed'){const h=S*(.5+s*.08),col=['#d8d2c4','#c9d6df','#e3d3b8','#cfd8cf'][(hh(seed,3)*4)|0];box3(c,x+W*.06,y+W*.08,W*.88,W*.84,0,h,col,shade(col,.12),1);
  gable(c,x+W*.06,y+W*.08,W*.88,W*.84,h,S*.22,'#7d8a96','#6b7782',shade(col,.12));doors(c,x+W*.06,y+W*.08,W*.88,W*.84,h,4,'#5d5a55');
  const q=P(x+W*.5,y+W*.92,h*.75);scr(c,()=>{c.fillStyle='rgba(255,255,255,.85)';c.font='700 '+Math.max(5,S*.16)+'px Fredoka';c.textAlign='center';c.fillText('PORT '+(1+(hh(seed,5)*9|0)),q[0],q[1])});return}
 /* container yard: rows of stacks with an overhead gantry crane rolling along them */
 const D=DS();for(let r=0;r<4;r++)for(let k2=0;k2<3;k2++){const ox=x+W*(.08+k2*.3),oy=y+W*(.1+r*.21),hgt=1+((hh(seed*7+r*5+k2,4)*(s===4?4:3))|0);
  D.add(ox+W*.12,oy+W*.07,()=>{for(let z=0;z<hgt;z++){const col=CONT[(hh(seed+r*11+k2*3+z,6)*CONT.length)|0];box3(c,ox,oy,W*.26,W*.15,z*S*.13,S*.13,shade(col,.1),col,z?0:1)}})}
D.add(x+W*.5,y+W*.96,()=>reachStk(c,x+W*.04,y+W*.88,S,t,seed,0));D.run();const g=(Math.sin(t*.35+seed)*.5+.5)*W*.7,gx=x+W*.08+g,gh=S*(s===4?1:.85),col='#e8a91c';
 for(const [a,b] of [[0,.04],[0,.92],[.14,.04],[.14,.92]])box3(c,gx+W*a*.5,y+W*b,S*.05,S*.05,0,gh,col,shade(col,.15),0);
 for(const a of [0,.14])box3(c,gx+W*a*.5,y+W*.04,S*.05,W*.92,gh,S*.07,col,shade(col,.15),0);
 box3(c,gx,y+W*(.3+Math.sin(t*.6+seed)*.25),S*.12,S*.12,gh+S*.07,S*.08,'#f2f2f2','#ccc',0)}
/* a ship-to-shore container crane: four legs on the quay, a tall A-frame, boom far out over the water */
function stsCrane(c,px,py,dx,dy,S,t,qi,s){const col=s===4?'#e5484d':'#3d8bfd',sd=shade(col,.15),lh=S*(s===4?1.5:1.25),wl=Math.max(1,S*.045);
 const L=(a,b)=>[px+S*(dx<0?1-a:a),py+S*(dy<0?1-b:b)];const legs=dx?[[.1,.12],[.1,.88],[.8,.12],[.8,.88]]:[[.12,.1],[.88,.1],[.12,.8],[.88,.8]];
 for(const [a,b] of legs){const [lx,ly]=L(a,b);box3(c,lx-S*.03,ly-S*.03,S*.06,S*.06,0,lh,col,sd,0)}
 for(const [a,b,a2,b2] of dx?[[.1,.12,.1,.88],[.8,.12,.8,.88]]:[[.12,.1,.88,.1],[.12,.8,.88,.8]]){const [x1,y1]=L(a,b),[x2,y2]=L(a2,b2);seg(c,P(x1,y1,S*.35),P(x2,y2,S*.35),sd,wl);seg(c,P(x1,y1,lh),P(x2,y2,lh),sd,wl)}
 /* boom: from behind the crane out over the water */
 const out=S*2.4,back=S*.7,mid=L(.5,.5),bx0=mid[0]-(dx||0)*(S*.45+back),by0=mid[1]-(dy||0)*(S*.45+back),bx1=mid[0]+(dx||0)*(S*.5+out),by1=mid[1]+(dy||0)*(S*.5+out),bw=S*.14;
 box3(c,Math.min(bx0,bx1)-(dx?0:bw/2),Math.min(by0,by1)-(dy?0:bw/2),dx?Math.abs(bx1-bx0):bw,dy?Math.abs(by1-by0):bw,lh,S*.1,shade(col,.05),sd,0);
 const ap=P(mid[0],mid[1],lh+S*.75);seg(c,P(mid[0]-(dx||0)*S*.35-(dy?S*.3:0),mid[1]-(dy||0)*S*.35-(dx?S*.3:0),lh+S*.1),ap,col,wl);seg(c,P(mid[0]-(dx||0)*S*.35+(dy?S*.3:0),mid[1]-(dy||0)*S*.35+(dx?S*.3:0),lh+S*.1),ap,col,wl);
 seg(c,ap,P(bx1,by1,lh+S*.1),'#555',Math.max(.6,S*.015));seg(c,ap,P(bx0,by0,lh+S*.1),'#555',Math.max(.6,S*.015));
 box3(c,bx0-(dx?0:S*.15)+(dx<0?-S*.3:0),by0-(dy?0:S*.15)+(dy<0?-S*.3:0),dx?S*.3:S*.3,dy?S*.3:S*.3,lh-S*.05,S*.2,'#e6e8ea','#c9ced3',0);
 const f=Math.sin(t*.5+qi)*.5+.5,tx=mid[0]+(dx||0)*(-S*.2+f*(S*.6+out)),ty=mid[1]+(dy||0)*(-S*.2+f*(S*.6+out));box3(c,tx-S*.08,ty-S*.08,S*.16,S*.16,lh-S*.1,S*.1,'#f2f2f2','#bbb',0);
 const hz=lh*(.45+.35*Math.abs(Math.sin(t*.9+qi)));seg(c,P(tx,ty,lh-S*.1),P(tx,ty,hz),'#333',Math.max(.6,S*.012));box3(c,tx-S*.1,ty-S*.05,S*.2,S*.1,hz-S*.08,S*.08,CONT[qi%CONT.length],shade(CONT[qi%CONT.length],.15),0)}
/* a water treatment plant: intake tower, settling tanks with turning arms, filter beds, a pump hall and a water tower */
function waterPlant(c,x,y,W,S,t){lot(c,x,y,W,'#cdd5c0');Rc(c,x+W*.03,y+W*.03,W*.94,W*.94,'#bfc6b6');Rc(c,x,y+W*.48,W,W*.05,'#a8ae9f');Rc(c,x+W*.48,y,W*.05,W*.48,'#a8ae9f');
 if(utilityDetail())waterWorksYard(c,x,y,W);
 /* filter beds */
 for(let r=0;r<2;r++)for(let q=0;q<3;q++){const bx=x+W*(.56+q*.135),by=y+W*(.06+r*.2),bw=W*.12,bd=W*.17;box3(c,bx,by,bw,bd,0,S*.08,'#9aa3ab','#8a939c',0);setM(c,roofM(S*.08));c.fillStyle=(t*.5+q+r*2)%6<1?'#7cc4f0':'#3a9ad9';c.fillRect(bx+bw*.08,by+bd*.08,bw*.84,bd*.84);
  if(utilityDetail()){
   c.fillStyle='rgba(218,249,255,.66)';
   for(let k=1;k<=5;k++)c.fillRect(bx+bw*(.18+.1*Math.sin(k+t+r)),by+bd*k/6,bw*(.34+.14*(k%2)),S*.017);
   utilityRail(c,bx,by,bw,bd,S*.08)
  }CURM=null}
 /* round settling tanks with turning arms */
 for(const [fx,fy] of [[.2,.7],[.44,.8],[.2,.92]].slice(0,2)){const px=x+W*fx,py=y+W*fy,r=W*.13;cyl(c,px,py,r,S*.12,'#9aa3ab');setM(c,roofM(S*.12));c.fillStyle='#4aa8e8';c.beginPath();c.arc(px,py,r*.9,0,7);c.fill();
  c.strokeStyle='#e6e8ea';c.lineWidth=Math.max(1,S*.03);c.beginPath();const a=t*.4+fx*9;c.moveTo(px-Math.cos(a)*r*.9,py-Math.sin(a)*r*.9);c.lineTo(px+Math.cos(a)*r*.9,py+Math.sin(a)*r*.9);c.stroke();c.fillStyle='#d9dde1';c.beginPath();c.arc(px,py,r*.12,0,7);c.fill();
  if(utilityDetail()){
   c.lineWidth=1;c.strokeStyle='rgba(186,240,255,.68)';
   for(const f of [.42,.71]){c.beginPath();c.arc(px,py,r*f,a+.2,a+4.9);c.stroke()}
   tankWalk(c,px,py,r*.96,S*.12)
  }CURM=null}
 /* pump hall and offices */
 const hx=x+W*.6,hy=y+W*.58,hw=W*.34,hd=W*.3,h=S*.45;box3(c,hx,hy,hw,hd,0,h,'#c9785a','#b5654a',1);gable(c,hx,hy,hw,hd,h,S*.18,'#6b7580','#59626b','#c9785a');doors(c,hx,hy,hw,hd,h,3,'#5b4636');
 box3(c,x+W*.62,y+W*.9,W*.18,W*.06,0,S*.25,'#e6e2d8','#cfc9bb',1);
 /* water tower */
 const cx=x+W*.22,cy=y+W*.22,lz=S*1.1,tr=S*.32,th=S*.4,lw=Math.max(1,S*.05);for(const [dx,dy] of [[-1,-1],[1,-1],[-1,1],[1,1]])seg(c,P(cx+dx*S*.3,cy+dy*S*.3,0),P(cx+dx*S*.2,cy+dy*S*.2,lz),'#7d868f',lw);
 for(const z of [lz*.35,lz*.7])for(const [p,q] of [[[-1,-1],[1,-1]],[[1,-1],[1,1]],[[1,1],[-1,1]],[[-1,1],[-1,-1]]]){const f=.3-(z/lz)*.09;seg(c,P(cx+p[0]*S*f,cy+p[1]*S*f,z),P(cx+q[0]*S*f,cy+q[1]*S*f,z),'#9aa3ab',Math.max(.6,S*.02))}
 if(utilityDetail()){
  seg(c,P(cx,cy,0),P(cx,cy,lz),'#3478ae',S*.085);
  for(const sign of [-1,1])for(const j of [-1,1]){
   seg(c,P(cx+sign*.3*S,cy+j*.3*S,0),P(cx-sign*.2*S,cy+j*.2*S,lz),'#637786',S*.025);
   seg(c,P(cx+j*.3*S,cy+sign*.3*S,0),P(cx+j*.2*S,cy-sign*.2*S,lz),'#637786',S*.025)
  }
 }
 cyl(c,cx,cy,tr,th,'#4aa8e8',0,lz);cyl(c,cx,cy,tr*1.01,S*.06,'#f2f4f6',0,lz+th*.45);cyl(c,cx,cy,tr*1.04,S*.12,'#3a7fc0',1,lz+th);
 if(utilityDetail()){
  tankWalk(c,cx,cy,tr*1.02,lz+th);
  servicePipe(c,x,y,W,[[.22,.48],[.2,.57]],'#267bb3');
  servicePipe(c,x,y,W,[[.3,.78],[.33,.78]],'#267bb3');
  servicePipe(c,x,y,W,[[.55,.8],[.6,.8]],'#267bb3');
  return
 }
 /* pipes joining it all */
 for(const [a,b,c2,d] of [[.22,.22,.22,.7],[.22,.7,.44,.8],[.44,.8,.6,.72],[.6,.2,.6,.6]])seg(c,P(x+W*a,y+W*b,S*.05),P(x+W*c2,y+W*d,S*.05),'#3a7fc0',Math.max(1.2,S*.06))}
function shipAt(c,wi,px,py,S,t){const e=SHIPAT.get(wi);if(!e||shipPos(e,t))return;const {C,dx,dy}=e,s=C.stage,bob=Math.sin(t*1.2+wi)*S*.01;
 if(s===1){for(let k=0;k<2;k++){const bx=px+S*(.25+k*.4),by=py+S*(.4+k*.15)+Math.sin(t+k)*S*.02;box3(c,bx-S*.12,by-S*.05,S*.24,S*.1,0,S*.05,'#f2f2f2',['#3d8bfd','#e5484d'][k],0);seg(c,P(bx,by,S*.05),P(bx,by,S*.3),'#8a5f3a',Math.max(1,S*.015))}return}
 const len=S*(s===2?1.3:s===3?2:2.6),wd=S*(s===2?.36:.46),cx=px+S*.5+dx*S*.1,cy=py+S*.5+dy*S*.1,along=dx?0:1;
 const x=along?cx-len/2:cx-wd/2,y=along?cy-wd/2:cy-len/2,w=along?len:wd,d=along?wd:len,hull=['#2f4f8f','#c0392b','#264653','#3a3f4a'][(hh(wi,2)*4)|0];
 box3(c,x,y,w,d,bob,S*.12,'#7d868f',hull,0);
 if(s>=3){const n=Math.floor(len/(S*.26)),D=DS();for(let k=1;k<n;k++)for(let r=0;r<2;r++){const ox=along?x+k*S*.26-S*.1:x+wd*(r*.5)+S*.02,oy=along?y+wd*(r*.5)+S*.02:y+k*S*.26-S*.1,cw=along?S*.2:wd*.44,cd=along?wd*.44:S*.2,hgt=1+((hh(wi*7+k*3+r,4)*3)|0);
   D.add(ox+cw/2,oy+cd/2,()=>{for(let z=0;z<hgt;z++)box3(c,ox,oy,cw,cd,S*.12+z*S*.07+bob,S*.07,shade(CONT[(hh(wi+k*5+r+z,6)*CONT.length)|0],.1),CONT[(hh(wi+k*5+r+z,6)*CONT.length)|0],0)})}D.run()}
 else{const ox=along?x+len*.3:x+wd*.2,oy=along?y+wd*.2:y+len*.3;box3(c,ox,oy,along?len*.4:wd*.6,along?wd*.6:len*.4,S*.12+bob,S*.06,'#b48a52','#8a5f3a',0)}
 const sx=along?x+len*.06:x+wd*.15,sy=along?y+wd*.15:y+len*.06;box3(c,sx,sy,along?S*.22:wd*.7,along?wd*.7:S*.22,S*.12+bob,S*.26,'#ffffff','#e6e8ea',0);
 const fx=along?sx+S*.05:sx+wd*.25,fy=along?sy+wd*.25:sy+S*.05;box3(c,fx,fy,S*.08,S*.08,S*.38+bob,S*.12,'#e5484d','#c0392b',0);const sp=P(fx+S*.04,fy+S*.04,S*.5);scr(c,()=>smoke(c,sp[0],sp[1],S,t+wi,'#9a9a9a',.8))}
// sailing ships join the depth queue so buildings in front hide them
function queueShips(c,t){for(const e of SHIPAT.values()){const p=shipPos(e,t);if(p)PQ.push({d:GM[1]*p.x+GM[3]*p.y,k:PQ.length,fn:()=>shipBody(c,p.x,p.y,p.hx,p.hy,e.C.stage,e.n+e.j,t),tint:null,gm:VG})}PQ.sort((p,q)=>p.d-q.d||p.k-q.k)}
function portMovers(c,t){
 for(const C0 of PCOMP){if(C0.type!==1||C0.stage<1)continue;setG(tileG(C0.tiles[0]));const C=C0.L>=3&&C0.W>=3?(apIn(C0,C0.tiles[0]),C0.inn):C0;if(C.L<4)continue;const s=C.stage,Tp=s===1?30:40,ly=apLay(C);
  ly.heli.forEach((h,k)=>{const q=heliSt(C,k,t);if(q&&!q.pad)heliDraw(c,q)});
  if(ly.strips){
   // Taxi from the terminal side up to the hold line. Keep this traffic clear of the crossing.
   const stop=C.cols[C.cols.length-1]+1.5,far=(C.wing?.axis.L??C.L)-1.5;
   const phase=(t/24+hh(C.k,71))%1;
   const f=Math.min(1,Math.max(0,(phase<.5?phase:1-phase)*2.6-.15));
   const [tx,ty]=pRect(C,0,0,far+(stop-far)*f,C.wing?ly.vl+.5:1.5,0,0);
   const sign=phase<.5?-1:1;
   plane(c,tx,ty,S*.78,C.horiz?sign:0,C.horiz?0:sign,0,'#3d8bfd',0)
  }
  // Ground phases span .78 through .14. Half a cycle separates perpendicular traffic.
  const strips=ly.strips||(ly.rw2?[[C,0,1,0],[C,C.W-1,-1,.5]]:[[C,0,1,0]]);
  for(const [axis,row,dir,off] of strips){const dx=axis.horiz?1:0,dy=1-dx,ph=((t/Tp)+hh(C.k,1)+off)%1;
  const [sx,sy]=pXY(axis,0,row),Lp=axis.L*S,len=S*(s===1?.42:s===2?.6:.9),col=['#e5484d','#3d8bfd','#7a5cd6','#3fb85c'][(t/Tp|0)%4];let a,z;
  const nsg=row===0||axis===C.wing?.axis?-1:1,nx=nsg*dy,ny=nsg*dx,x0=sx+(dx?0:S*.5),y0=sy+(dy?0:S*.5),W2=(a,b)=>{const pos=dir>0?S*.1+a:Lp-S*.1-a;return [x0+dx*pos+nx*b,y0+dy*pos+ny*b]};
  const R=Math.max(S*3,Lp*.3),a1=Lp*.9,a2=Lp*1.25,a0=-Lp*.35,segs=[a2-a1,Math.PI*R,a2-a0,Math.PI*R],tot=segs[0]+segs[1]+segs[2]+segs[3];
  const loop=f=>{let d=f*tot;if(d<segs[0])return [a1+d,0];d-=segs[0];if(d<segs[1]){const th=-Math.PI/2+d/R;return [a2+Math.cos(th)*R,R+Math.sin(th)*R]}d-=segs[1];if(d<segs[2])return [a2-d,2*R];d-=segs[2];const th=Math.PI/2+Math.min(d,segs[3])/R;return [a0+Math.cos(th)*R,R+Math.sin(th)*R]};
  let A;if(ph<.14){const p=ph/.14;A=[a1*p*p,0];z=Math.max(0,(p-.55)/.45)*S*1.6}
  else if(ph<.78){const f=(ph-.14)/.64;A=loop(f);z=S*(1.6+1.6*Math.sin(Math.PI*f)+.4*f)}
  else if(ph<.9){const q=(ph-.78)/.12;A=[a0+(Lp*.08-a0)*q,0];z=S*2*(1-q)}
  else{const r=(ph-.9)/.1;A=[Lp*.08+Lp*.62*(1-(1-r)*(1-r)),0];z=0;if(r>.97)continue}
  const [px,py]=W2(A[0],A[1]);let hx=dx*dir,hy=dy*dir;if(ph>=.14&&ph<.78){const f=(ph-.14)/.64,B=loop(Math.min(1,f+.002)),[qx,qy]=W2(B[0],B[1]),l=Math.hypot(qx-px,qy-py);if(l>1e-6){hx=(qx-px)/l;hy=(qy-py)/l}}
  plane(c,px,py,len,hx,hy,z,col,s===1)}}}
// a convex prism of any footprint (world points), faces drawn back to front
function prism(c,pts,z0,h,top,side){setM(c,SCR);const n=pts.length,z1=z0+h,f=[];
 for(let k=0;k<n;k++){const a=pts[k],b=pts[(k+1)%n];f.push([GM[1]*(a[0]+b[0])+GM[3]*(a[1]+b[1]),a,b])}f.sort((p,q)=>p[0]-q[0]);
 for(const [,a,b] of f){const ex=b[0]-a[0],ey=b[1]-a[1],l=Math.hypot(ex,ey)||1;poly(c,[P(a[0],a[1],z0),P(b[0],b[1],z0),P(b[0],b[1],z1),P(a[0],a[1],z1)],shade(side,(ex*.6-ey*.8)/l*.12))}
 poly(c,pts.map(p=>P(p[0],p[1],z1)),top)}
// helicopters: parked, spin up, lift off, fly away, come back and land
function heliSt(C,i,t){const h=apLay(C).heli[i];if(!h)return null;const [x,y]=pXY(C,h[0],h[1]),cx=x+S*.5,cy=y+S*.5,ph=(t/22+hh(C.k*5+i,3))%1,an=hh(C.k+i*3,7)*6.283,ax=Math.cos(an),ay=Math.sin(an);
 let d=0,z=0,spin=0,back=0;if(ph<.3)spin=0;else if(ph<.4)spin=(ph-.3)/.1;else if(ph<.52){spin=1;z=((ph-.4)/.12)**2*S*1.1}
 let px=cx,py=cy,hx=Math.sin(an),hy=-Math.cos(an);if(ph>=.52&&ph<.86){spin=1;const q=(ph-.52)/.34,Rr=S*7,th=an+Math.PI+q*6.283;px=cx+ax*Rr+Math.cos(th)*Rr;py=cy+ay*Rr+Math.sin(th)*Rr;hx=-Math.sin(th);hy=Math.cos(th);z=S*(1.1+2.2*Math.sin(Math.PI*q))}
 else if(ph>=.86){spin=1;const q=(ph-.86)/.14;z=q>.97?0:(1-q)**1.4*S*1.1}
 return {x:px,y:py,z,hx,hy,spin,rot:t*14*spin+i,col:['#e5484d','#f2f4f6','#3d8bfd','#f5c518'][(hh(C.k+i,5)*4)|0],pad:z<S*.35&&d<S*.1}}
function heliDraw(c,h){const {x,y,z,hx,hy,spin,rot,col}=h,ox=-hy,oy=hx,w=(a,b)=>[x+(hx*a+ox*b)*S,y+(hy*a+oy*b)*S],pp=(a,b,zz)=>{const q=w(a,b);return P(q[0],q[1],zz)},lw=Math.max(1,S*.02);
 if(z>S*.05){c.globalAlpha=.22;Ci(c,x,y,S*.2,'#1a2a1a');c.globalAlpha=1}
 for(const sg of [1,-1]){seg(c,pp(.2,.1*sg,z),pp(-.18,.1*sg,z),'#3a4048',lw);seg(c,pp(.08,.1*sg,z),pp(.08,.06*sg,z+S*.06),'#3a4048',lw);seg(c,pp(-.1,.1*sg,z),pp(-.1,.06*sg,z+S*.06),'#3a4048',lw)}
 seg(c,pp(-.15,0,z+S*.13),pp(-.48,0,z+S*.15),col,Math.max(1.2,S*.045));seg(c,pp(-.46,0,z+S*.13),pp(-.51,0,z+S*.27),col,Math.max(1,S*.03));
 prism(c,[w(.22,0),w(.14,.09),w(-.12,.09),w(-.18,0),w(-.12,-.09),w(.14,-.09)],z+S*.05,S*.13,col,col[0]==='#'?col:'#888888');
 prism(c,[w(.24,0),w(.16,.07),w(.07,.07),w(.07,-.07),w(.16,-.07)],z+S*.08,S*.12,'#9fd3f5','#5a9cc8');
 const zr=z+S*.24;seg(c,pp(0,0,z+S*.18),pp(0,0,zr),'#333',lw);
 if(spin>.5){c.globalAlpha=.16;setM(c,SCR);poly(c,Array.from({length:16},(_,k)=>pp(Math.cos(k/16*6.283)*.46,Math.sin(k/16*6.283)*.46,zr)),'#cfd5db');c.globalAlpha=1}
 c.globalAlpha=spin>.5?.65:1;for(let k=0;k<2;k++){const a=rot+k*Math.PI/2,ca=Math.cos(a)*.46,sa=Math.sin(a)*.46;seg(c,pp(ca,sa,zr),pp(-ca,-sa,zr),'#2b3036',Math.max(1,S*.025))}c.globalAlpha=1}
// ships: wait at the quay, then sail out along open water and come back
function shipPos(e,t){const pa=e.path;if(!pa||pa.length<4)return null;const n=pa.length-1,leg=n*1.1,dock=16,tot=dock+leg*2,ph=(t+hh(e.j,5)*tot)%tot;if(ph<dock)return null;
 let q=ph-dock,out=q<leg;if(!out)q-=leg;let f=q/leg;f=f*f*(3-2*f);if(!out)f=1-f;
 const at=g=>{const p=Math.min(n-1e-6,Math.max(0,g*n)),k=p|0,r=p-k,ix=m=>{const j=pa[Math.max(0,Math.min(n,m))];return [(j%COLS+.5)*S,(((j/COLS)|0)+.5)*S]},
   p0=ix(k-1),p1=ix(k),p2=ix(k+1),p3=ix(k+2),cr=(a,b,c2,d)=>.5*(2*b+(c2-a)*r+(2*a-5*b+4*c2-d)*r*r+(3*b-a-3*c2+d)*r*r*r);return [cr(p0[0],p1[0],p2[0],p3[0]),cr(p0[1],p1[1],p2[1],p3[1])]};
 const a=at(f),b=at(f+(out?.01:-.01));let hx=b[0]-a[0],hy=b[1]-a[1],l=Math.hypot(hx,hy)||1;hx/=l;hy/=l;
 let px=e.dx?0:1,py=e.dx?1:0;if(px*hx+py*hy<0){px=-px;py=-py}const m=Math.min(1,f*5);hx=px*(1-m)+hx*m;hy=py*(1-m)+hy*m;l=Math.hypot(hx,hy)||1;
 return {x:a[0],y:a[1],hx:hx/l,hy:hy/l}}
function shipBody(c,x,y,hx,hy,s,seed,t){const ox=-hy,oy=hx,w=(a,b)=>[x+(hx*a+ox*b)*S,y+(hy*a+oy*b)*S],rf=(a0,a1,b0,b1)=>[w(a0,b0),w(a1,b0),w(a1,b1),w(a0,b1)],bob=Math.sin(t*1.2+seed)*S*.01;
 if(s===1){for(const off of [.22,-.22]){const bx=(a,b)=>w(a,b+off);prism(c,[bx(.18,0),bx(.08,.06),bx(-.14,.06),bx(-.14,-.06),bx(.08,-.06)],bob,S*.05,'#f2f2f2','#3d8bfd');
   const m0=bx(.02,0),b0=P(m0[0],m0[1],S*.05),b1=P(m0[0],m0[1],S*.34),st=bx(-.12,0),sb=P(st[0],st[1],S*.07);seg(c,b0,b1,'#8a5f3a',Math.max(1,S*.015));setM(c,SCR);poly(c,[b1,P(m0[0],m0[1],S*.07),sb],'#ffffff')}return}
 const L=s===2?1.3:s===3?2:2.6,Wd=s===2?.36:.46,hl=['#2f4f8f','#c0392b','#264653','#3a3f4a'][(hh(seed,2)*4)|0];
 c.globalAlpha=.35;setM(c,SCR);poly(c,[P(...w(-L*.5,Wd*.4),0),P(...w(-L*.5-.9,Wd*1.6),0),P(...w(-L*.5-.9,-Wd*1.6),0),P(...w(-L*.5,-Wd*.4),0)],'#ffffff');c.globalAlpha=1;
 prism(c,[w(L*.5,0),w(L*.36,Wd*.5),w(-L*.5,Wd*.5),w(-L*.5,-Wd*.5),w(L*.36,-Wd*.5)],bob,S*.12,'#7d868f',hl);
 const it=[],add=(pts,z0,h,top,side)=>{const m=pts.reduce((p,q)=>[p[0]+q[0]/4,p[1]+q[1]/4],[0,0]);it.push([GM[1]*m[0]+GM[3]*m[1],()=>prism(c,pts,z0,h,top,side)])};
 if(s>=3){const n=Math.floor(L/.26);for(let k=1;k<n-1;k++)for(let r=0;r<2;r++){const a0=-L*.5+.1+k*.26,col=CONT[(hh(seed*7+k*3+r,6)*CONT.length)|0];add(rf(a0,a0+.22,r?.02:-Wd*.46,r?Wd*.46:-.02),S*.12+bob,S*.07*(1+((hh(seed+k*5+r,4)*3)|0)),shade(col,.1),col)}}
 else add(rf(-L*.2,L*.2,-Wd*.3,Wd*.3),S*.12+bob,S*.06,'#b48a52','#8a5f3a');
 add(rf(-L*.5+.04,-L*.5+.26,-Wd*.35,Wd*.35),S*.12+bob,S*.26,'#ffffff','#e6e8ea');it.sort((p,q)=>p[0]-q[0]);for(const [,fn] of it)fn();
 const fn=w(-L*.5+.1,0);prism(c,rf(-L*.5+.06,-L*.5+.14,-.04,.04),S*.38+bob,S*.12,'#e5484d','#c0392b');const sp=P(fn[0],fn[1],S*.5+bob);scr(c,()=>smoke(c,sp[0],sp[1],S,t+seed,'#9a9a9a',.8))}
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