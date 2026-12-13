function drawFW(c,now){if(now<FWEND&&Math.random()<.12){const x=W*(.2+Math.random()*.6),y=H*(.12+Math.random()*.3),col=['#ff5d73','#ffd23f','#5fd3ff','#7cf29c','#c38bff','#ffffff'][Math.random()*6|0];
  for(let k=0;k<36;k++){const a=k/36*Math.PI*2,v=1.2+Math.random()*1.4;FW.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:now,col})}}
 FW=FW.filter(p=>now-p.t<1400);for(const p of FW){const a=(now-p.t)/1400,k=(now-p.t)/16;c.globalAlpha=1-a;c.fillStyle=p.col;c.fillRect(p.x+p.vx*k-1.75,p.y+p.vy*k+.012*k*k-1.75,3.5,3.5)}c.globalAlpha=1}
const rankOf=p=>{let r=0;RANKS.forEach(([v],i)=>{if(p>=v)r=i});return r};

/* ---------- advisor & news ---------- */
const FUN=['Local cat elected honorary mayor of Elm Street.','Bakery reports record croissant sales.','Kids petition for a bigger slide.',
 'Retired teacher wins the town pie contest.','Mysterious garden gnome appears in the park.','Mayor spotted eating ice cream. Approval soars.','Pigeons demand more benches.'];
var TOK=9,SVC=.33;
function taxHint(){const el=$('#taxOk');if(el)el.textContent=`With your services (${Math.round(SVC*100)}% coverage), people accept up to ${TOK}% tax. Build police, schools, clinics and fire stations near homes to raise this (up to 15%).`+(st.taxF!=null&&Math.abs(st.taxF-st.tax)>.5?` People still feel it as about ${Math.round(st.taxF)}%; that catches up over the coming months.`:'');$('#tax').style.setProperty('--ok',TOK/20*100+'%')}
/* shortage messages say only that more is needed: working out how much is part of the game */
/* power, water, sewage and trash amounts are shown at 1/100 of the game's internal numbers so they stay short */
const uN=x=>{const v=(x||0)/100;return (v>0&&v<10?Math.round(v*10)/10:Math.round(v)).toLocaleString('en-US')};
function swMsg(){return 'Pipes are backing up: the city makes more sewage than it can treat. Paint more sewage zone next to a road (zones treat more as they grow).'}
function gbMsg(){return 'Garbage is piling up: the city makes more than it can take away. Paint more garbage zone next to a road (zones take more as they grow).'}
{const q=$('#taxQ'),p=$('#taxPop'),show=v=>{p.hidden=!v;q.setAttribute('aria-expanded',v);if(!v)return;
  /* the popup floats over the page next to the ? button: below it when there is room on screen, otherwise above */
  const qr=q.getBoundingClientRect(),w=Math.min(360,innerWidth-16);p.style.width=w+'px';p.style.left=Math.max(8,Math.min(qr.left-12,innerWidth-w-8))+'px';const h=p.offsetHeight;
  p.style.top=(qr.bottom+6+h<=innerHeight-8?qr.bottom+6:Math.max(8,qr.top-6-h))+'px'};
 q.onclick=e=>{e.stopPropagation();show(p.hidden)};$('#taxPopX').onclick=()=>{show(false);q.focus()};p.onclick=e=>e.stopPropagation();
 document.addEventListener('click',()=>{if(!p.hidden)show(false)});addEventListener('resize',()=>{if(!p.hidden)show(false)});document.addEventListener('scroll',e=>{if(!p.hidden&&!p.contains(e.target))show(false)},true);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!p.hidden){show(false);q.focus()}})}
function advise(){taxHint();
 const any=t=>blds.some(b=>b&&b.t===t),zones=kind.some(k=>k===3),roads=kind.some(k=>k===1);let m;
 if(!roads)m='Draw a road first. Zones only grow near roads.';
 else if(!zones)m='Zone some homes (green) next to your road.';
 else if(!U.sup.pw)m='Nothing grows without power. Open Utilities and paint a power zone (at least 3x3) next to a road.';
 else if(!U.sup.wa)m='People need water. Paint a water zone (at least 3x3) next to a road.';
 else if(U.unconn)m='Some buildings are not connected to power. Draw power lines from a power zone to them (look for the flashing bolts).';
 else if(U.netShort||U.rp<1)m='Brownouts! Some buildings have no power. Make your power zone bigger or paint another one.';
 else if(U.rw<1)m='Taps are running dry. Make your water zone bigger or paint another one.';
 else if(U.use.sw>U.sup.sw*1.5)m=swMsg();
 else if(U.use.gb>U.sup.gb*1.5)m=gbMsg();
 else if(stats.prot)m=`Protestors are on the streets! They want ${st.why||'a better town'}. Protests bring crime, and police calm them down.`;
 else if(stats.jam>4)m='Traffic jams! Too few roads for all these cars. Add more roads so traffic spreads out, or connect train stations.';
 else if(stats.abN>4)m='Buildings are being abandoned in rough areas. Fix crime, power, water, roads or jobs and people will move back.';
 else if(stats.litN>15)m=U.gbShort?'Garbage is everywhere! Paint a garbage zone or make yours bigger.':'Unhappy people are dropping litter. Cheer them up, and keep spare garbage-zone space so crews can clean.';
 else if(stats.grafN>10)m='Graffiti is popping up in rough areas. Police and happier residents make it go away.';
 else if(st.money<0)m='We are in the red! Raise taxes a little or cut back on buildings.';
 else if(stats.fires&&!any('firest'))m='Fire! Fire stations put out fires and stop them spreading.';
 else if(U.swShort)m=swMsg();
 else if(U.gbShort)m=gbMsg();
 else if(st.pop>150&&!any('school'))m='No schools: kids hang around, crime goes up and wages go down.';
 else if(stats.eduCap>3)m='Shops and offices need educated workers to grow. Build schools near them (offices need even more schooling).';
 else if(stats.crime>40)m='Crime is rising. Police stations help, and so do schools and parks.';
 else if(stats.pol>40)m='Smog alert! Paint park zones, and build schools: an educated city runs cleaner power zones.';
 else if(st.pop>200&&stats.fam<.2)m='Few families here. Park zones near homes bring them in.';
 else if(stats.unemp>.15)m='Lots of people need work. Zone more industry or shops.';
 else if(D.R>.5)m='People want to move here. Zone more homes!';
 else if(D.C>.5)m='Residents want somewhere to shop. Zone more commercial.';
 else if(D.I>.5)m='Workers want jobs. Zone more industry.';
 else if(st.happy>75)m='Citizens are delighted with their town.';
 else m=FUN[(st.month/6|0)%FUN.length];
 $('#ticker').textContent=m;ADVM=m;
}
let ADVM='';
/* detailed help for each advisor message: [test, title, steps, map view to show] */
const ADVHELP=[
 [/^Draw a road/,'Getting started',['Pick Road in the Build menu.','Drag across the map to draw a road.','Zones only grow within 5 squares of a road.']],
 [/^Zone some homes/,'Zone homes',['Pick Houses (green).','Drag beside your road to paint a zone. Dragging along a road zones both sides of it.','Homes need power and water before they grow.']],
 [/^Nothing grows without power|^Brownouts|not connected to power/,'Power',['Open the Utilities menu and paint a power zone (at least 3x3) next to a road. Bigger zones make much more power.','The better educated the city, the cleaner the power: coal at first, then wind and solar, then nuclear.','Power reaches buildings through anything that touches: zones, roads and buildings pass it on. Draw power lines across gaps.','Buildings with a flashing lightning bolt have no power.','The Power bar on the right shows what you make and what you use; build more before it fills up.'],'util'],
 [/water|Taps/i,'Water',['Paint a water zone from the Utilities menu (at least 3x3, next to a road). Bigger zones pump much more.','Water zones need power to grow.','Buildings with a flashing water drop have no water.','Keep the Water bar on the right below full.'],'util'],
 [/^Protestors/,'Protests',['The message above says what people want.','Fix that complaint: often jobs, taxes, safety, clean air or fun.','Police stations calm protests down and stop crime spreading.'],'crime'],
 [/^Traffic jams/,'Traffic',['Open the Traffic map: red roads are jammed.','Add more roads beside busy ones so cars can spread out.','Lay a second road right beside a busy one: together they make a wide road that carries twice the cars.','Train stations and railways take cars off the roads.','Mix homes, shops and jobs close together so trips are short.'],'cong'],
 [/abandoned/,'Abandoned buildings',['Click an abandoned building with Look to see why people left.','Usual causes: crime, no power or water, no road, or no jobs.','Fix the cause and people move back in.'],'crime'],
 [/Garbage|Trash|litter/i,'Garbage',['Paint a garbage zone from the Utilities menu (at least 3x3, next to a road). An educated city recycles, so the zone takes more.','Keep spare space so crews can clean the streets.','Happier people drop less litter: parks and fun help.']],
 [/Graffiti/,'Graffiti',['Build police stations near the graffiti.','Parks and fun places make residents happier, and graffiti fades.'],'police'],
 [/in the red/,'Money',['Raise the tax slider a little, up to the rate shown under it. Good police, schools, health care and fire coverage near homes lets you charge more.','Check Budget per month on the right: find big costs and cut back.','Bulldoze services that cover nobody.','You can borrow money, but you must pay it back each month.']],
 [/^Fire!/,'Fire',['Build a fire station (Civic menu) near the fire.','Fire stations cover the area around them: check the Fire safety map for gaps.'],'fire'],
 [/sewage/i,'Sewage',['Paint a sewage zone from the Utilities menu (at least 3x3, next to a road). Bigger zones treat much more.','Keep the Sewage bar below full as the town grows.']],
 [/No schools|educated workers/,'Schools',['Build schools (Civic menu) near homes.','Shops need some schooling and offices need a lot: libraries and universities help.','Check the Schools map for areas with little education.'],'edu'],
 [/^Crime/,'Crime',['Build police stations where the Crime map is red.','Schools, parks and jobs also bring crime down.'],'crime'],
 [/^Smog/,'Pollution',['<b>Educate the city.</b> When average schooling reaches 35, power zones stop burning coal and switch to solar, and garbage zones turn from smoky dumps into recycling. Schools, libraries and colleges raise schooling.','<b>Move industry away from homes.</b> Factories are the worst and their smog spreads the furthest. Workshops near good schools slowly turn into clean tech industry.','<b>Put parks and trees between industry and homes.</b> Park zones, groves and meadows clean the air around them, and woods left standing help too.','<b>Paint enough garbage zone.</b> When garbage piles up, the whole city gets smoggier.','<b>Ease traffic.</b> Busy roads pollute the homes beside them. Wide roads (two roads side by side) and train stations help.','Open the Pollution map to see where the air is dirty.'],'pol'],
 [/Few families/,'Families',['Paint park zones near homes: families want parks, playgrounds and gardens.','Good schools and low crime also attract families.'],'fun'],
 [/need work|want jobs/,'Jobs',['Zone more industry (yellow) or commercial (blue).','Look at "What people want" on the right to see which zone is in demand.']],
 [/move here|somewhere to shop/,'Demand',['Look at "What people want" on the right.','Zone more of whatever has the tallest bar.','Yellow arrow markers on zones mean nobody wants that kind of zone right now.']],
];
function goTile(i){if(i<0)return;ZT=0;S=Math.max(S,Math.min(40,S0*3.5));setG(viewM());const p=P((i%COLS+.5)*S,(((i/COLS)|0)+.5)*S);ox+=W/2-p[0];oy+=H/2-p[1]}
function worst(f){let b=-1,bv=-1e9;for(let i=0;i<N;i++){const v=f(i);if(v!=null&&v>bv){bv=v;b=i}}return b}
const nf=n=>Math.round(n).toLocaleString('en-US');
/* ---------- map hints: "Show me on the map" marks what causes a problem in red and good spots for the fix in green,
   picks the right tool and keeps a short instruction on screen. Green squares disappear as they are used. ---------- */
let HINT=null;
function showHint(h){HINT=h;$('#advH').hidden=true;if(h.tool)selectTool(h.tool);if(h.at>=0)goTile(h.at);$('#hintTxt').innerHTML=h.text;$('#hintBar').hidden=false;$('#tickBox').hidden=true} /* the hint bar stands in for the advisor bar, which would cover the marks */
function clearHint(){HINT=null;$('#hintBar').hidden=true;$('#tickBox').hidden=false}
$('#hintDone').onclick=clearHint;
const emptyOK=i=>i>=0&&!kind[i]&&!ter[i]&&FLAT[i];
const nearT=(i,r,f)=>{const x=i%COLS,y=(i/COLS)|0,o=[];for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){const j=T(x+a,y+b);if(j>=0&&f(j))o.push(j)}return o};
const tDist=(i,j)=>Math.hypot(i%COLS-j%COLS,((i/COLS)|0)-((j/COLS)|0));
const RG='<b class="hr">Red</b>',GG='<b class="hg">green</b>';
function smogHint(){const home=j=>kind[j]===3&&zt[j]===1&&lv[j]&&!aban[j],i=worst(j=>home(j)?M.pol[j]:null);if(i<0)return null;
 const src=j=>kind[j]===3&&zt[j]===3&&lv[j]&&!aban[j]&&!tech[j]||kind[j]===5&&lv[j]&&(pz[j]===8&&!ETIER||pz[j]===10||pz[j]===11||pz[j]<=2)||kind[j]===1&&M.cong[j]>50;
 const red=nearT(i,7,src).sort((a,b)=>tDist(a,i)-tDist(b,i)).slice(0,80);
 const pick=(c,r)=>nearT(c,r,emptyOK).sort((a,b)=>(M.pol[b]-tDist(b,c)*4)-(M.pol[a]-tDist(a,c)*4)).slice(0,14);let green=pick(i,5);if(!green.length)green=pick(i,9);let at=i;
 /* no room there: find the smokiest empty land beside homes anywhere in the city */
 if(!green.length){let b=-1,bv=0;for(let j=0;j<N;j++){if(!emptyOK(j)||M.pol[j]<25)continue;const h=nearT(j,3,home).length;if(h<2)continue;const v=M.pol[j]*h;if(v>bv){bv=v;b=j}}if(b>=0){green=pick(b,4);at=b}}
 let text=(red.length?RG+': what makes the smog here. ':'The smog drifts in from further away. ')+(green.length?'Paint <b>park zone</b> on the '+GG+' squares: parks clean the air around them.':'There is no empty land next to these homes: bulldoze some of the red squares, or paint parks nearby.');
 if(at!==i&&green.length)text=RG+': what makes the smog. The land next to the smoggiest homes is full, so the '+GG+' squares are the smokiest free land beside other homes: paint <b>park zone</b> there.';
 if(!ETIER)text+=` For good: build schools. At average schooling 35 (now ${Math.round(EDUAVG)}) power zones stop burning coal.`;
 return {red,green,text,tool:green.length?'PK':null,at}}
function trafficHint(){const j=worst(k=>kind[k]===1?M.cong[k]:null);if(j<0||M.cong[j]<50)return null;
 const red=nearT(j,9,k=>kind[k]===1&&M.cong[k]>70),g=new Set;
 for(const r of red){const x=r%COLS,y=(r/COLS)|0,ax=RAX[r],ds=ax===1?[[0,-1],[0,1]]:ax===2?[[-1,0],[1,0]]:[[0,-1],[0,1],[-1,0],[1,0]];for(const [a,b] of ds){const k=T(x+a,y+b);if(emptyOK(k))g.add(k)}}
 const green=[...g].slice(0,60);
 return {red,green,text:RG+' roads are jammed. '+(green.length?'Draw a <b>road</b> along the '+GG+' squares, right beside the busy one: the two join into a wide road that carries twice the cars.':'There is no room beside them for a second road: add roads on other routes, or a train station.'),tool:green.length?'road':'station',at:j}}
const UZ={pw:['EZ',8,'power'],wa:['WZ',9,'water'],sw:['XZ',10,'sewage'],gb:['GZ',11,'garbage']};
function utilHint(k){const [zk,port,name]=UZ[k],sp=U.sup[k]||0,us=U.use[k]||0,per=URATE[k]*(k==='gb'&&ETIER?1.35:1),need=Math.max(0,Math.ceil((us*1.1-sp)/per));
 const red=[];if(k==='pw'||k==='wa')for(let i=0;i<N&&red.length<120;i++)if(kind[i]===3&&lv[i]&&!aban[i]&&!(k==='pw'?pow[i]:wat[i]))red.push(i);
 let green=[];if(need>0){const want=9 /* a starting patch, not the exact amount */,seen=new Set,q=[];for(let i=0;i<N;i++)if(kind[i]===5&&pz[i]===port){seen.add(i);q.push(i)}
  /* grow the zone you already have; with none yet, start a new 3x3 next to a road, away from homes for smoky kinds */
  if(!q.length){const smoky=k!=='wa';let best=-1,bv=-1e9;for(let y=0;y<ROWS-2;y++)for(let x=0;x<COLS-2;x++){let ok=true,rd=false;for(let b=0;b<3&&ok;b++)for(let a=0;a<3&&ok;a++)if(!emptyOK(T(x+a,y+b)))ok=false;if(!ok)continue;
    for(let a=-1;a<=3&&!rd;a++)for(const b of [-1,3]){const t2=T(x+a,y+b),t3=T(x+b,y+a);if(t2>=0&&kind[t2]===1||t3>=0&&kind[t3]===1)rd=true}if(!rd)continue;
    let hm=0;if(smoky)for(const j of nearT(T(x+1,y+1),6,j=>kind[j]===3&&zt[j]===1&&lv[j]))hm++;const v=-hm*3-Math.hypot(x-COLS/2,y-ROWS/2)*.05;if(v>bv){bv=v;best=T(x,y)}}
   if(best>=0)for(let b=0;b<3;b++)for(let a=0;a<3;a++){const t2=best+b*COLS+a;green.push(t2);seen.add(t2);q.push(t2)}}
  for(let h=0;h<q.length&&green.length<want;h++){const x=q[h]%COLS,y=(q[h]/COLS)|0;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const j=T(x+a,y+b);if(j>=0&&!seen.has(j)&&emptyOK(j)){seen.add(j);q.push(j);green.push(j);if(green.length>=want)break}}}}
 if(!red.length&&!green.length)return null;
 let text='';if(red.length)text+=RG+`: buildings with no ${name}. `;
 if(green.length)text+=`Paint more <b>${Z[zk].n.toLowerCase()}</b>: the ${GG} squares are a good place to start.`+(k!=='wa'?' Keep it away from homes.':'');
 else if(k==='pw')text+='You make enough power: draw <b>power lines</b> from a powered area to the red buildings.';else text+='They need to be joined to the rest of the city by road.';
 return {red,green,text,tool:green.length?zk:k==='pw'?'pline':null,at:green[0]??red[0]??-1}}
/* the best place for a police station, school or fire station: covers the most homes that need it */
function serviceHint(k,need,what){const s=B[k].s,r=B[k].r||8,H=[];for(let j=0;j<N;j++)if(kind[j]===3&&lv[j]&&!aban[j]){const v=need(j);if(v>0)H.push([j%COLS+.5,((j/COLS)|0)+.5,v,j])}
 if(!H.length)return null;let best=null,bv=0;for(let y=0;y<=ROWS-s;y++)for(let x=0;x<=COLS-s;x++){if(!fits(k,x,y))continue;const cx=x+s/2,cy=y+s/2;let v=0;for(const h of H){const d=Math.hypot(h[0]-cx,h[1]-cy);if(d<r)v+=h[2]*(1-d/r)}if(v>bv){bv=v;best=[x,y]}}
 if(!best)return null;const green=[];for(let b=0;b<s;b++)for(let a=0;a<s;a++)green.push(T(best[0]+a,best[1]+b));
 const red=H.filter(h=>Math.hypot(h[0]-best[0]-s/2,h[1]-best[1]-s/2)<r).sort((a,b)=>b[2]-a[2]).slice(0,120).map(h=>h[3]);
 return {red,green,text:RG+`: ${what}. Build a <b>${B[k].n.toLowerCase()}</b> on the ${GG} spot (${fmt(B[k].cost)}): it covers the most of them.`,tool:k,at:green[0]}}
function advX(m){const F=[],A=[],tool=(k,lab)=>A.push([lab||'Build '+B[k].n.toLowerCase()+' ('+fmt(B[k].cost)+')',()=>{selectTool(k);$('#advH').hidden=true}]),go=(i,lab,ovk)=>{if(i>=0)A.push([lab,()=>{$('#advH').hidden=true;if(ovk)$('#ovl').querySelector(`[data-ov="${ovk}"]`)?.click();goTile(i);showInspect(i)}])};
 const home=i=>kind[i]===3&&zt[i]===1&&lv[i]&&!aban[i];
 const util=(k,name,zk)=>{const sp=U.sup[k]||0,us=U.use[k]||0,per=URATE[k]*(k==='gb'&&ETIER?1.35:1),need=Math.max(0,Math.ceil((us*1.1-sp)/per));
  F.push(need?(k==='sw'||k==='gb'?`Your city makes more ${name} than it can handle.`:`Your city uses more ${name} than it makes.`)+` Paint more <b>${Z[zk].n.toLowerCase()}</b>. Zones take a few years to grow fully, so give it time before painting even more.`:(k==='sw'||k==='gb'?`Your city handles all its ${name} right now, with a little to spare.`:`Your city makes enough ${name} right now, with a little to spare.`))},
  ztool=(k,lab)=>A.push([lab,()=>{selectTool(k);$('#advH').hidden=true}]),
  hint=fn=>A.unshift(['📍 Show me on the map',()=>{const h=fn();if(h)showHint(h);else{$('#advH').hidden=true;toast('Nothing to point at right now.')}}]);
 /* smog first: its message also mentions power and schooling */
 if(/^Smog/.test(m)){const i=worst(j=>home(j)?M.pol[j]:null);if(i>=0){F.push(`The smoggiest homes have pollution <b>${Math.round(M.pol[i])}</b> out of 100.`);
  /* what is near those homes (within 5 squares) that dirties the air */
  const hx=i%COLS,hy=(i/COLS)|0,c={hi:0,li:0,pw:0,gb:0,sw:0,port:0,road:0,green:0};for(let y=hy-5;y<=hy+5;y++)for(let x=hx-5;x<=hx+5;x++){const j=T(x,y);if(j<0)continue;
   if(kind[j]===3&&zt[j]===3&&lv[j]&&!aban[j]&&!tech[j])den[j]?c.hi++:c.li++;else if(kind[j]===5&&lv[j]){if(pz[j]===8&&!ETIER)c.pw++;else if(pz[j]===11)c.gb++;else if(pz[j]===10)c.sw++;else if(pz[j]<=2)c.port++}else if(kind[j]===1&&M.traf[j]>40)c.road++;else if(kind[j]===6||kind[j]===4&&blds[bid[j]]?.pk||tree[j]&&!kind[j])c.green++}
  const near=[[c.hi,'factories'],[c.li,'workshops'],[c.pw,'coal-burning power zone'],[c.gb,'garbage zone'],[c.sw,'sewage zone'],[c.port,'seaport or airport'],[c.road,'busy road']].filter(a=>a[0]).sort((a,b)=>b[0]-a[0]).map(([n,w])=>`<b>${n}</b> square${n>1?'s':''} of ${w}`);
  F.push(near.length?'Close to them: '+near.join(', ')+'.':'Nothing big pollutes right next to them; the smog drifts in from further away.');
  F.push(c.green<6?'There is almost no park or woodland near them to clean the air.':`There are <b>${c.green}</b> squares of park and woodland near them.`)}
  F.push(ETIER?'Your power zones run clean (solar or nuclear) because the city is educated.':`Your power zones burn <b>coal</b>. They switch to clean solar when average schooling reaches <b>35</b>; it is <b>${Math.round(EDUAVG)}</b> now.`);
  if(U.gbShort)F.push('Garbage is piling up, which makes the air dirtier <b>everywhere</b>. Paint more garbage zone.');
  {let hi=0;for(let j=0;j<N;j++)if(kind[j]===3&&zt[j]===3&&den[j]&&lv[j]&&!aban[j])hi++;if(hi)F.push(`The city has <b>${hi}</b> squares of factories, the dirtiest kind of industry.`)}
  go(i,'Show the smoggiest homes','pol');tool('PK','Paint park zones');tool('school');if(U.gbShort)ztool('GZ','Paint a garbage zone');hint(smogHint)}
 else if(/power/i.test(m)){util('pw','power','EZ');const i=worst(j=>kind[j]===3&&!aban[j]&&(lv[j]||j%3===0)&&!pow[j]?1:null);if(i>=0){F.push('Buildings without power flash a lightning bolt.');go(i,'Show a building with no power','util')}ztool('EZ','Paint a power zone');tool('pline','Draw power lines');hint(()=>utilHint('pw'))}
 else if(/water|Taps/i.test(m)){util('wa','water','WZ');const i=worst(j=>kind[j]===3&&lv[j]&&!wat[j]?1:null);if(i>=0)go(i,'Show a building with no water','util');ztool('WZ','Paint a water zone');hint(()=>utilHint('wa'))}
 else if(/sewage|Pipes/i.test(m)){util('sw','sewage','XZ');ztool('XZ','Paint a sewage zone');hint(()=>utilHint('sw'))}
 else if(/Garbage|Trash|litter/i.test(m)){util('gb','garbage','GZ');ztool('GZ','Paint a garbage zone');hint(()=>utilHint('gb'))}
 else if(/Traffic/.test(m)){const i=worst(j=>kind[j]===1?M.cong[j]:null);let n=0;for(let j=0;j<N;j++)if(kind[j]===1&&M.cong[j]>70)n++;F.push(`<b>${n}</b> road squares are badly jammed.`+(i>=0?' The worst one is shown by the button below.':''));go(i,'Show the worst jam','cong');tool('road','Add roads beside busy ones');tool('station','Build a train station');hint(trafficHint)}
 else if(/abandoned/.test(m)){const i=worst(j=>aban[j]?1+M.crime[j]:null);F.push(`<b>${stats.abN}</b> buildings stand empty. Click one with Look to see why people left.`);go(i,'Show an empty building')}
 else if(/in the red/.test(m)){F.push(`Money: <b>${fmt(st.money)}</b>. Tax is <b>${st.tax}%</b>; people accept up to <b>${TOK}%</b> with your services.`+(st.tax<TOK?' You can raise taxes a little without people leaving.':' Raising taxes further will make people leave, so cut costs or add services first.'));
  A.push(['Raise tax by 1%',()=>{st.tax=Math.min(20,st.tax+1);$('#tax').value=st.tax;$('#taxV').textContent=st.tax+'%';taxHint();openAdvice()}])}
 else if(/Fire!/.test(m)){const i=worst(j=>fire[j]?1:null);go(i,'Show the fire');tool('firest');hint(()=>serviceHint('firest',j=>fire[j]?300:Math.max(0,40-M.fire[j]),'burning or poorly protected buildings'))}
 else if(/schools|educated/.test(m)){const i=worst(j=>home(j)?100-M.edu[j]:null);if(i>=0)F.push(`The least-schooled homes have education <b>${Math.round(M.edu[i])}</b> out of 100.`);go(i,'Show where schools are needed','edu');tool('school');tool('library');hint(()=>serviceHint('school',j=>zt[j]===1?Math.max(0,60-M.edu[j]):0,'homes with little schooling'))}
 else if(/Crime/.test(m)){const i=worst(j=>home(j)?M.crime[j]:null);if(i>=0)F.push(`Average crime is <b>${Math.round(stats.crime)}</b>; the worst homes have <b>${Math.round(M.crime[i])}</b>.`);go(i,'Show the worst area','crime');tool('police');hint(()=>serviceHint('police',j=>Math.max(0,M.crime[j]-15),'the worst crime'))}
 else if(/Graffiti/.test(m)){const i=worst(j=>graf[j]?1:null);go(i,'Show graffiti');tool('police');hint(()=>serviceHint('police',j=>graf[j]?60:Math.max(0,M.crime[j]-25),'graffiti and crime'))}
 else if(/Protestors/.test(m)){const i=worst(j=>home(j)?100-M.hap[j]:null);go(i,'Show the unhappiest homes')}

 else if(/families/.test(m)){tool('PK','Paint park zones');tool('school')}
 else if(/need work|want jobs/.test(m)){F.push(`<b>${Math.round(stats.unemp*100)}%</b> of workers have no job.`);tool('I','Paint workshops');tool('C','Paint shops')}
 else if(/move here/.test(m))tool('R','Paint houses');
 else if(/somewhere to shop/.test(m))tool('C','Paint shops');
 else if(/^Draw a road/.test(m))tool('road','Draw a road');
 else if(/^Zone some homes/.test(m))tool('R','Paint houses');
 const z=[['R','homes',D.R],['C','shops',D.C],['I','industry',D.I]].sort((a,b)=>b[2]-a[2])[0];if(z[2]>.3&&!/move here|somewhere to shop|want jobs|need work/.test(m))F.push(`Right now people most want more <b>${z[1]}</b>.`);
 return {F,A}}
function openAdvice(){const h=ADVHELP.find(h=>h[0].test(ADVM));$('#aT').textContent=h?h[1]:'Advisor';$('#aP').textContent=ADVM;
 $('#aL').innerHTML='';(h?h[2]:['Nothing urgent right now. Keep growing your town!']).forEach(t=>{const li=document.createElement('li');li.innerHTML=t;$('#aL').appendChild(li)});
 const X=advX(ADVM);$('#aF').innerHTML=X.F.join('<br>');$('#aActs').innerHTML='';for(const [lab,fn] of X.A){const b=document.createElement('button');b.className='go';b.textContent=lab;b.onclick=fn;$('#aActs').appendChild(b)}
 const mp=h&&h[3];$('#aMap').hidden=!mp||X.A.length>0;$('#aMap').onclick=()=>{$('#advH').hidden=true;$('#ovl').querySelector(`[data-ov="${mp}"]`)?.click()};$('#advH').hidden=false;$('#aNo').focus()}
$('#tickBox').onclick=openAdvice;
/* happiness breakdown: what pushes it up and down across all homes, and the biggest ways to raise it */
function openHappy(){let w=0;const A={fun:0,police:0,health:0,edu:0,pol:0,crime:0,lit:0,traf:0,nopow:0,nowat:0,graf:0};
 for(let i=0;i<N;i++)if(kind[i]===3&&zt[i]===1&&lv[i]&&!aban[i]){const p=popOf(i);w+=p;A.fun+=p*M.fun[i];A.police+=p*M.police[i];A.health+=p*M.health[i];A.edu+=p*M.edu[i];A.pol+=p*M.pol[i];A.crime+=p*M.crime[i];A.lit+=p*M.lit[i];A.traf+=p*M.traf[i];if(!pow[i])A.nopow+=p;if(!wat[i])A.nowat+=p;if(graf[i])A.graf+=p}
 if(w)for(const k in A)A[k]/=w;const un=stats.unemp||0,TF=st.taxF??st.tax,tx=TF<=TOK?(TOK-TF)*2:-(TF-TOK)*4;
 /* [name, effect now, most it could add, tool, tool label, map view, advice] */
 const R=[['Fun and parks',A.fun*.22,(100-A.fun)*.22,'PK','Paint park zones','fun','Build parks, playgrounds, a zoo, a stadium zone or a theme park near homes.'],
  ['Health care',A.health*.12,(100-A.health)*.12,'clinic','Build a hospital','health','Build hospitals so every neighbourhood is covered.'],
  ['Schools',A.edu*.1,(100-A.edu)*.1,'school','Build a school','edu','Build schools and libraries near homes.'],
  ['Police',A.police*.08,(100-A.police)*.08,'police','Build a police station','police','Build police stations: people feel safer and crime drops.'],
  ['Pollution',-A.pol*.35,A.pol*.35,'PK','Paint park zones','pol','Keep industry and busy roads away from homes; parks and trees clean the air; better schools make power zones cleaner.'],
  ['Crime',-A.crime*.25,A.crime*.25,'police','Build a police station','crime','Add police stations where crime is high; jobs and schools also cut crime.'],
  ['Traffic',-A.traf*.25,A.traf*.25,'road','Add roads beside busy ones','cong','Add roads, wide roads (two side by side) or trains so streets near homes are calmer.'],
  ['Litter',-A.lit*.15,A.lit*.15,'GZ','Paint a garbage zone',null,'Make sure garbage is collected: paint a garbage zone, or make yours bigger.'],
  ['No power',-A.nopow*25,A.nopow*25,'pline','Draw power lines','util','Connect every home to a power zone with power lines.'],
  ['No water',-A.nowat*25,A.nowat*25,'WZ','Paint a water zone','util','Make your water zone bigger so every home has water.'],
  ['Graffiti',-A.graf*4,A.graf*4,'police','Build a police station','crime','Police clean up graffiti; happier, busier neighbourhoods get less of it.'],
  ['Taxes',tx,st.tax>TOK?(st.tax-TOK)*4:0,null,null,null,st.tax>TOK?`Tax is ${st.tax}%, above the ${TOK}% people accept with your services. Lower it, or add police, schools, hospitals and fire stations so people accept more.`:`Tax is ${st.tax}%, within the ${TOK}% people accept. Lower taxes would add a little more happiness.`],
  ['Jobs',-un*40,un*40,'I','Zone industry',null,'Zone more industry, shops and offices so everyone has a job.'],
  ['City in debt',st.money<0?-10:0,st.money<0?10:0,null,null,null,'Get back above $0: raise taxes a little, cut costly buildings or take a loan.'],
  ['Garbage piling up',U.gbShort?-8:0,U.gbShort?8:0,'GZ','Paint a garbage zone',null,'Make your garbage zone bigger, or paint another one.'],
  ['Sewage backing up',U.swShort?-8:0,U.swShort?8:0,'XZ','Paint a sewage zone',null,'Make your sewage zone bigger, or paint another one.']];
 const tot=62+R.reduce((a,r)=>a+r[1],0),mx=Math.max(10,...R.map(r=>Math.abs(r[1])));
 $('#aT').textContent='Happiness';$('#aP').textContent=w?`Happiness is ${Math.round(st.happy)} out of 100. Every home starts at 62, then these push it up or down (averaged over all residents):`:'Nobody lives here yet. Once people move in, this shows what makes them happy or unhappy.';
 $('#aF').innerHTML=w?R.filter(r=>Math.abs(r[1])>=.5).sort((a,b)=>b[1]-a[1]).map(r=>`<div class="hrow"><b>${r[0]}</b><i style="width:${Math.round(Math.abs(r[1])/mx*100)}%;background:${r[1]>0?'#3fb85c':'#e5484d'}"></i><span class="${r[1]>0?'hgood':'hbad'}">${r[1]>0?'+':'−'}${Math.abs(r[1]).toFixed(1)}</span></div>`).join(''):'';
 const top=R.filter(r=>r[2]>=1).sort((a,b)=>b[2]-a[2]).slice(0,3);$('#aL').innerHTML='';
 if(w)(top.length?top:[[0,0,0,0,0,0,'People are about as happy as they can be. Keep it up!']]).forEach(r=>{const li=document.createElement('li');li.innerHTML=(r[0]?`<b>${r[0]}</b> (up to +${Math.round(r[2])}): `:'')+r[6];$('#aL').appendChild(li)});
 $('#aActs').innerHTML='';const seen=new Set();for(const r of top){if(r[3]&&!seen.has(r[3])){seen.add(r[3]);const b=document.createElement('button');b.className='go';b.textContent=r[4];b.onclick=()=>{selectTool(r[3]);$('#advH').hidden=true};$('#aActs').appendChild(b)}
  if(r[5]){const b=document.createElement('button');b.textContent='Show '+r[0].toLowerCase()+' on map';b.onclick=()=>{$('#advH').hidden=true;$('#ovl').querySelector(`[data-ov="${r[5]}"]`)?.click()};$('#aActs').appendChild(b)}
  if(r[0]==='Taxes'&&st.tax>0){const b=document.createElement('button');b.className='go';b.textContent='Lower tax by 1%';b.onclick=()=>{st.tax=Math.max(0,st.tax-1);$('#tax').value=st.tax;$('#taxV').textContent=st.tax+'%';taxHint();openHappy()};$('#aActs').appendChild(b)}}
 $('#aMap').hidden=true;$('#advH').hidden=false;$('#aNo').focus()}
$('#happyBox').onclick=openHappy;$('#happyBox').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openHappy()}};$('#aNo').onclick=()=>$('#advH').hidden=true;
$('#advH').onclick=e=>{if(e.target.id==='advH')$('#advH').hidden=true};
function news(m){st.news.unshift([st.month||0,m]);st.news.length=Math.min(st.news.length,6);if(st.month!==undefined)renderNews()}
function renderNews(){$('#news').innerHTML='';for(const [mo,m] of st.news){const li=document.createElement('li'),s=document.createElement('small');
 s.textContent=MON[mo%12]+' '+(1900+(mo/12|0));li.append(s,m);$('#news').append(li)}}
let tt;function toast(m,ms){if(!m)return;const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),ms||(m.length>90?7000:2600))} /* long messages stay up longer */

/* ---------- UI panels ---------- */
function meter(label,v,col,right,cls){return `<div class="mrow"><span>${label}</span><div class="meter"><b${cls?` class="${cls}"`:''} style="width:${clamp(v,0,100)}%;background:${col}"></b></div><em>${right??Math.round(v)}</em></div>`}
function ui(){
 $('#sDate').textContent=MON[st.month%12]+' '+(1900+(st.month/12|0));
 const sm=$('#sMoney');sm.textContent=fmt(st.money);sm.style.color=st.money<0?'#ff8a80':'';
 $('#sPop').textContent=st.pop.toLocaleString('en-US');
 $('#sHappy').textContent=st.pop?Math.round(st.happy)+' / 100':'–';{const f=$('#hFill');f.style.width=(st.pop?st.happy:0)+'%';f.style.background=st.happy<35?'#ff6b6b':st.happy<60?'#f5c518':'#5fd37a'}
 $('#rank').textContent=RANKS[rankOf(st.peak)][1];{const r=rankOf(st.peak),nx=RANKS[r+1];if(nx){const lo=RANKS[r][0];$('#sGoal').textContent=`${nx[1]} at ${nx[0].toLocaleString('en-US')}`;$('#gFill').style.width=clamp((st.pop-lo)/(nx[0]-lo),0,1)*100+'%'}else{$('#sGoal').textContent='Top rank!';$('#gFill').style.width='100%'}}
 /* the numbers up top only ever get wider: in this font a 1 is much narrower than an 8, so without this the header could re-wrap
    as money changes and push the map up or down while you build */
 for(const id of ['sDate','sMoney','sPop','sGoal','sHappy']){const e=$('#'+id),w=Math.ceil(e.getBoundingClientRect().width);if(w>(e._mw||0)){e._mw=w;e.style.minWidth=w+'px'}}
 for(const [k,col] of [['R','var(--r)'],['C','var(--c)'],['I','var(--i)']]){const v=D[k],b=$('#d'+k);
  b.style.background=v<0?'var(--bad)':col;b.style.height=Math.abs(v)*50+'%';b.style.top=v>=0?(50-v*50)+'%':'50%'}
 const rows=[['Power','pw','#f5c518'],['Water','wa','#4aa8e8'],['Sewage','sw','#8a9a5b'],['Garbage','gb','#a0805a']];
 $('#util').innerHTML=rows.map(([n,k,c])=>{const s=U.sup?.[k]||0,u=U.use?.[k]||0;
  /* green below 80% used, yellow to 90%, red to 100%, flashing red when the city uses more than it has */const p=s?u/s*100:u?101:0;return meter(n,p,p>100?'#e5484d':p>=90?'#e5484d':p>=80?'#f5c518':'#3fb85c','',p>100?'flash':'')}).join('');
 const kv=[['Jobs',Math.round(stats.jobs||0)],['Out of work',Math.round((stats.unemp||0)*100)+'%'],['Family homes',Math.round((stats.fam||0)*100)+'%'],
  ['Crime',Math.round(stats.crime||0)],['Pollution',Math.round(stats.pol||0)],['Education',Math.round(stats.avgEdu||0)],['Home values',Math.round(stats.avgLv||0)],
  ];
 renderBudget();
 $('#kv').innerHTML=kv.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');
 renderNews();if(insp>=0)showInspect(insp);
}
function renderBudget(){const b=st.budget;const el=$('#bud');el.innerHTML='';if(!b){el.innerHTML='<dt>Press play to collect taxes.</dt><dd></dd>';return}
 const IN=[['Taxes from homes','homes'],['Sales tax (shops)','sales'],['Office income tax','offices'],['Property tax (shops & offices)','cprop'],['Taxes from industry','industry'],['Tourism','tourism'],['Exports (seaport)','exports'],['Selling spare power','power'],['Restaurants & casinos','business']],
  OUT=[['Building upkeep','services'],['City workers (wages)','staff'],['Running power, water & garbage','utilRun'],['Roads & rail','roads'],['Heritage upkeep','heritage'],['Loan payments','loans']];
 const row=(n,v,cl,tot)=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=n;dd.textContent=(v<0?'−':'+')+fmt(Math.abs(v));dd.className=cl;if(tot){dt.className='tot';dd.classList.add('tot')}el.append(dt,dd)};
 for(const [n,k] of IN)if(b.inc[k]>=1)row(n,b.inc[k],'g');for(const [n,k] of OUT)if(b.cost[k]>=1)row(n,-b.cost[k],'r');
 const net=st.lastIn-st.lastOut;row('Each month',net,net>=0?'g':'r',1);
 const n=(st.loans||[]).length;$('#loanBtn').disabled=n>=10;$('#loanHint').textContent=n?`${n} loan${n>1?'s':''} active, each paid back monthly for 10 years.`:'Pay back $1,100 a month for 10 years (up to 10 loans).'}
$('#loanBtn').onclick=()=>{if((st.loans||[]).length>=10)return;ask('Borrow $100,000?','You get $100,000 now and pay back $1,100 every month for 10 years ($132,000 in total).','Borrow',()=>{(st.loans=st.loans||[]).push({left:120,pay:1100});st.money+=100000;news('Took out a $100,000 loan.');ui()})};
const OV=[['none','Normal'],['lval','Land value'],['crime','Crime'],['pol','Pollution'],['fun','Fun'],['edu','Schools'],['police','Police'],['fire','Fire safety'],['health','Health'],['cong','Traffic'],['util','Power & water']];
let ov='none';
$('#ovl').innerHTML=OV.map(([k,n])=>`<button data-ov="${k}" aria-pressed="${k==='none'}">${n}</button>`).join('');
$('#ovl').onclick=e=>{const b=e.target.closest('button');if(!b)return;ov=b.dataset.ov;$('#ovl').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))};
$('#tax').oninput=e=>{st.tax=+e.target.value;$('#taxV').textContent=st.tax+'%'};

/* ---------- tools ---------- */
let tool='R',cat=0;
const info=k=>B[k]||Z[k]||MISC[k];
function buildTools(){
 $('#tabs').innerHTML=CATS.map(([n],i)=>`<button data-c="${i}" aria-pressed="${i===cat}">${n}</button>`).join('');
 const L=$('#tlist');L.innerHTML='';
 const GRP={R:'Residential',C:'Commercial',I:'Industrial',road:'Other'}; /* small headings over each pair of zone tools, matching the demand bars */
 for(const k of CATS[cat][1]){if(GRP[k]){const h=document.createElement('div');h.className='tgrp';h.textContent=GRP[k];L.append(h)}const d=info(k),lock=(d.un||0)>st.peak,b=document.createElement('button');
  b.className='tool';b.dataset.t=k;b.setAttribute('aria-pressed',k===tool);b.disabled=lock;
  const c=document.createElement('canvas');c.width=80;c.height=80;b.append(c);
  const nm=document.createElement('span');nm.className='nm';nm.textContent=d.n;
  if(lock){const s=document.createElement('small');s.textContent=`At ${d.un.toLocaleString('en-US')} people`;nm.append(s)}
  const cs=document.createElement('span');cs.className='cs';cs.textContent=d.cost?fmt(d.cost):'';
  b.append(nm,cs);L.append(b);icon(c,k)}
 showInfo(tool);
}
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b){cat=+b.dataset.c;buildTools()}};
/* ---------- undo: every action remembers the tiles it changed and the money it cost ---------- */
const UA=()=>({pz,cons,anc,lw,lh,kind,zt,lv,tech,bid,fam,aban,den,age,pline,tree,graf,litter,fire});
let pre=null,undos=[];
function beginAction(){pre={a:Object.fromEntries(Object.entries(UA()).map(([k,v])=>[k,v.slice()])),n:blds.length,b:blds.map(b=>b&&{...b}),money:st.money}}
function endAction(){if(!pre)return;const cur=UA(),tiles=[];
 for(let i=0;i<N;i++)for(const k in cur)if(cur[k][i]!==pre.a[k][i]){tiles.push(i);break}
 const removed=pre.b.map((b,id)=>b&&!blds[id]?id:-1).filter(id=>id>=0);
 if(tiles.length||removed.length||blds.length>pre.n){undos.push({tiles:tiles.map(i=>[i,Object.fromEntries(Object.keys(cur).map(k=>[k,pre.a[k][i]]))]),n:pre.n,m:blds.length,removed:removed.map(id=>[id,pre.b[id]]),cost:pre.money-st.money});
  if(undos.length>30)undos.shift()}
 pre=null;$('#undoBtn').disabled=!undos.length}
function undo(quiet){const u=undos.pop();$('#undoBtn').disabled=!undos.length;if(!u){if(!quiet)toast('Nothing to undo.');return}
 const cur=UA();for(const [i,v] of u.tiles)for(const k in v)cur[k][i]=v[k];
 for(let id=u.n;id<(u.m??blds.length);id++)blds[id]=null;for(const [id,b] of u.removed)blds[id]=b;fixBlds(); /* only buildings made by this action go; ones the city built since stay */
 st.money+=u.cost;dirty();if(!quiet)toast(u.cost>0?'Undone. Refunded '+fmt(u.cost)+'.':'Undone.')}
function selectTool(k){tool=k;cat=CATS.findIndex(c=>c[1].includes(k));buildTools()}
$('#tlist').onclick=e=>{const b=e.target.closest('.tool');if(!b||b.disabled)return;tool=b.dataset.t;
 $('#tlist').querySelectorAll('.tool').forEach(x=>x.setAttribute('aria-pressed',x===b));showInfo(tool);if(tool!=='inspect')closeInspect()};
$('#tlist').onmouseover=e=>{const b=e.target.closest('.tool');if(b)showInfo(b.dataset.t)};
$('#tlist').onmouseleave=()=>showInfo(tool);
function showInfo(k){const d=info(k),el=$('#tinfo');el.innerHTML='';
 const h=document.createElement('h3');h.textContent=d.n;const p=document.createElement('p');p.textContent=d.d;el.append(h,p);
 const ch=[];if(d.cost)ch.push(['Costs '+fmt(d.cost)+(Z[k]?' a tile':''),'']);
 if(d.up)ch.push([d.up<0?`Earns ${fmt(-d.up)}/mo`:`${fmt(d.up)}/mo upkeep`,d.up<0?'good':'']);
 for(const [a,n] of [['pw','power'],['wa','water'],['sw','sewage'],['gb','trash']])if(d[a])ch.push([`+${uN(d[a])} ${n}`,'good']);
 if(d.fx)for(const f in d.fx)ch.push([(f==='pol'?(d.fx[f]>0?'+ ':'− '):f==='ugly'?'':'+ ')+FXN[f],(f==='pol'||f==='ugly'||f==='crim')===(d.fx[f]>0)?'bad':'good']);
 if(ch.length){const c=document.createElement('div');c.className='chips';for(const [t,cl] of ch){const s=document.createElement('span');s.className='chip '+cl;s.textContent=t;c.append(s)}el.append(c)}}

function can(cost){if(st.money>=cost)return true;toast('Not enough money!');return false}
function clearTile(i){tree[i]=0}
function lineCost(i){if(i>=0&&elev[i]>=4)return -1;const c0=lineCost0(i);return c0>0&&!ter[i]&&!FLAT[i]?Math.round(c0*1.5):c0}
function lineCost0(i){if(i<0)return -1;
 if(tool==='highway'){if(kind[i]===1)return den[i]===2?0:xr[i]?300:80;if(kind[i]===2)return ter[i]?-1:300;if(kind[i]===4||(kind[i]===3&&lv[i])||(kind[i]&&kind[i]!==3&&kind[i]!==6))return -1;return ter[i]?400:120}
 if(tool==='pline')return pline[i]||(kind[i]&&kind[i]!==1)?-1:(ter[i]?40:15);
 if(tool==='avenue'){if(kind[i]===1)return den[i]?0:ter[i]?100:35;if(kind[i]===2&&!ter[i])return 60;if(kind[i]===4||(kind[i]===3&&lv[i])||(kind[i]&&kind[i]!==3&&kind[i]!==6))return -1;return ter[i]?-1:60}
 if(tool==='rail'&&kind[i]===1)return ter[i]?-1:xr[i]?0:den[i]===2?MISC.rail.cost*4:MISC.rail.cost;
 if((tool==='road'||tool==='bridge')&&kind[i]===2&&!ter[i])return MISC.road.cost;
 const k=tool==='road'||tool==='bridge'?1:2;if(kind[i]===k)return 0;if(kind[i]===4||(kind[i]===3&&lv[i])||(kind[i]&&kind[i]!==3&&kind[i]!==6))return -1;
 return ter[i]?(k===1?150:200):k===1?MISC.road.cost:MISC[tool].cost}
function hwPath(a,b){const L=linePath(a,b),out=new Set,on=new Set(L);
 for(const i of L){const x=i%COLS,y=(i/COLS)|0,hH=on.has(T(x-1,y))||on.has(T(x+1,y)),hV=on.has(T(x,y-1))||on.has(T(x,y+1)),h=hH||!hV&&Math.abs(b.x-a.x)>=Math.abs(b.y-a.y),v=hV;
  out.add(i);if(h&&y+1<ROWS)out.add(T(x,y+1));if(v&&x+1<COLS)out.add(T(x+1,y));if(h&&v&&x+1<COLS&&y+1<ROWS)out.add(T(x+1,y+1))}return [...out]}
const pathFor=(a,b)=>tool==='highway'?hwPath(a,b):linePath(a,b);
function linePath(a,b){const cl=p=>({x:clamp(p.x,0,COLS-1),y:clamp(p.y,0,ROWS-1)});a=cl(a);b=cl(b);const out=[];let {x,y}=a;
 const xf=Math.abs(b.x-a.x)>=Math.abs(b.y-a.y);out.push(T(x,y));
 for(const leg of xf?['x','y']:['y','x'])if(leg==='x')while(x!==b.x){x+=Math.sign(b.x-x);out.push(T(x,y))}else while(y!==b.y){y+=Math.sign(b.y-y);out.push(T(x,y))}
 return out}
function buildLine(a,b){const path=pathFor(a,b);let cost=0;
 if(tool==='avenue'&&path.some(i=>i>=0&&ter[i]&&kind[i]!==1))toast('Avenues stop at water. Drag a road across first (it becomes a bridge), then widen it.');for(const i of path){const c=lineCost(i);if(c>0)cost+=c}

 if(!cost)return;if(st.money<cost){toast(`Not enough money! This costs ${fmt(cost)}.`);return}
 for(const i of path)if(lineCost(i)>0)paint(i)}
function paint(i){
 if(i<0)return;
 if(tool==='pline'){if(pline[i]||(kind[i]&&kind[i]!==1))return;const c=ter[i]?40:15;if(!can(c))return;st.money-=c;pline[i]=1;if(!kind[i])tree[i]=0;dirty();return}
 if(tool==='avenue'||tool==='highway'){const c=lineCost(i);if(c<=0||!can(c))return;st.money-=c;if(kind[i]===2){kind[i]=1;xr[i]=1}else if(kind[i]!==1){clearTile(i);kind[i]=1;zt[i]=0;lv[i]=0;age[i]=0}den[i]=tool==='highway'?2:1;dirty();return}
 if(tool==='rail'&&kind[i]===1&&!ter[i]){if(xr[i])return;const c=lineCost(i);if(c<=0||!can(c))return;st.money-=c;xr[i]=1;dirty();return}
 if((tool==='road'||tool==='bridge')&&kind[i]===2&&!ter[i]){const c=lineCost(i);if(c<=0||!can(c))return;st.money-=c;kind[i]=1;xr[i]=1;den[i]=0;dirty();return}
 if(tool==='road'||tool==='bridge'||tool==='rail'){const k=tool==='rail'?2:1;if(kind[i]===k)return;
  if(kind[i]===4||(kind[i]===3&&lv[i])||(kind[i]&&kind[i]!==3&&kind[i]!==6))return;
  const c=ter[i]?(k===1?150:200):k===1?MISC.road.cost:MISC[tool].cost;if(!can(c))return;st.money-=c;clearTile(i);kind[i]=k;zt[i]=0;lv[i]=0;age[i]=0;den[i]=0;dirty()}
 else if(tool==='bulldoze'){
  if(kind[i]===4){removeB(bid[i]);if(kind[i]!==6)return} /* a park comes down and its park zone goes with it */
  if(!kind[i]&&!tree[i]&&!pline[i])return;if(!can(MISC.bulldoze.cost))return;st.money-=MISC.bulldoze.cost;
  breakLot(i);kind[i]=0;zt[i]=0;lv[i]=0;tech[i]=0;fam[i]=0;fire[i]=0;tree[i]=0;age[i]=0;aban[i]=0;graf[i]=0;pline[i]=0;pz[i]=0;xr[i]=0;her[i]=0;hv[i]=0;dirty()}
}
function rectCells(a,b){const L=[];for(let y=Math.min(a.y,b.y);y<=Math.max(a.y,b.y);y++)for(let x=Math.min(a.x,b.x);x<=Math.max(a.x,b.x);x++)L.push(T(x,y));return L}
const dozeable=i=>i>=0&&(kind[i]||tree[i]||pline[i]);
function dozeRect(a,b){const L=rectCells(a,b).filter(dozeable);const t0=tool;tool='bulldoze';for(const i of L)paint(i);tool=t0}
function zoneRect(a,b,z,dn=0){const L=[];for(let y=Math.min(a.y,b.y);y<=Math.max(a.y,b.y);y++)for(let x=Math.min(a.x,b.x);x<=Math.max(a.x,b.x);x++)L.push(T(x,y));zoneCells(L,z,dn)}
const zoneOK=(i,z,dn)=>!(i<0||ter[i]||kind[i]||!FLAT[i]);
const busyMsg=L=>{if(L.some(i=>i>=0&&!ter[i]&&!FLAT[i]))toast('Too steep here: zones and buildings need flat ground. Roads and power lines can climb slopes.');else if(L.some(i=>i>=0&&!ter[i]&&kind[i]))toast('Only empty land can be zoned. Bulldoze it first (press B and drag).')};
// dragging a zone tool along a road zones both sides of it, deep enough for big lots
function alongCells(a,b,dn){const path=linePath(a,b).filter(i=>i>=0&&kind[i]===1),out=new Set(),dep=dn?4:3;
 path.forEach((i,k)=>{const x=i%COLS,y=(i/COLS)|0,nx=path[k+1]??path[k-1];let hz;
  if(nx!==undefined&&nx!==i)hz=((nx/COLS)|0)===y;else{const h=[[1,0],[-1,0]].some(([dx,dy])=>kind[T(x+dx,y+dy)]===1),v=[[0,1],[0,-1]].some(([dx,dy])=>kind[T(x+dx,y+dy)]===1);hz=h||!v}
  for(const sg of [-1,1])for(let d=1;d<=dep;d++){const j=hz?T(x,y+sg*d):T(x+sg*d,y);if(j<0||ter[j]||(kind[j]&&kind[j]!==3))break;out.add(j)}});return [...out]}
function zoneCells(L,z,dn=0){let cost=0;const pc2=Z[['','R','C','I'][z]+(dn?'H':'')].cost;const cells=[];
 for(const i of L){if(!zoneOK(i,z,dn))continue;cells.push(i);cost+=pc2}
 if(!cells.length){busyMsg(L);return}if(!can(cost))return;st.money-=cost;
 for(const i of cells){breakLot(i);pline[i]=0;her[i]=0;hv[i]=0;kind[i]=3;zt[i]=z;den[i]=dn;age[i]=0;aban[i]=0;graf[i]=0;lv[i]=0;tech[i]=0;fam[i]=0;tree[i]=0}dirty()}
// park zones: kind 6, filled over time by the parks department
function parkRect(a,b){const cells=[];
 for(let y=Math.min(a.y,b.y);y<=Math.max(a.y,b.y);y++)for(let x=Math.min(a.x,b.x);x<=Math.max(a.x,b.x);x++){const i=T(x,y);
  if(i<0||ter[i]||kind[i]||!FLAT[i])continue;cells.push(i)}
 const cost=cells.length*Z.PK.cost;if(!cells.length){busyMsg(rectCells(a,b));return}if(!can(cost))return;st.money-=cost;
 for(const i of cells){breakLot(i);kind[i]=6;zt[i]=0;den[i]=0;lv[i]=0;aban[i]=0;graf[i]=0;tech[i]=0;fam[i]=0;tree[i]=0;pline[i]=0;age[i]=0;cons[i]=0}
 dirty();toast('Park zone painted. Parks will appear here near roads.')}
const PKOPT=[['lawn',2],['grove',2],['monument',1],['park',5],['meadow',4],['playground',4],['rosegarden',2],['fountain',2],['formal',2],['pool',2],['ballfield',2],['track',2],['rink',1]];
/* slow redevelopment: now and then a university (or, more slowly, any other special zone) tears down one of its older buildings and puts up a different one (it takes about 8 months), and the parks department clears a worn-out park so something new can be built there */
function zoneRedev(){let ch=0;for(let i=0;i<N;i++)if(rdv[i]){rdv[i]--;if(!rdv[i])ch=1}
 for(const C of PCOMP){const ut=C.type!==3;if(C.type<3||C.stage<2||C.cons||!C.blocks||Math.random()>(ut?1/240:1/90))continue; /* every other special zone (zoo, theme park, casino, stadium, power, water, sewage, waste) modernises too, but more slowly (about once every 20 years each); airports and seaports have no separate blocks to rebuild */const mods=C.blocks.filter(b=>b.on&&!b.main&&!b.redo);if(!mods.length)continue;const b=mods[(Math.random()*mods.length)|0];
  const bump=()=>{for(const j of b.tiles)rbn[j]=(rbn[j]%250)+1};for(const j of b.tiles)rdv[j]=ut?10:8;bump();const k0=b.x+","+b.y;for(let n=0;n<12;n++){zLayout(C);const nb=C.blocks.find(q=>q.x+","+q.y===k0);if(!nb||!C.blocks.some(q=>q!==nb&&!q.main&&q.v===nb.v))break;bump()}ch=1;if(ut){const kk='lastR'+C.type;if(st.month-(st[kk]??-99)>48){st[kk]=st.month;news({4:'The zoo is rebuilding one of its old enclosures as something new.',5:'The theme park is tearing down an old attraction to build a new one.',6:'The casino is renovating part of its resort.',7:'The stadium district is rebuilding part of its grounds.',8:'The power works is replacing some of its old equipment with something newer.',9:'The waterworks is replacing some of its old equipment with something newer.',10:'The sewage works is replacing some of its old equipment with something newer.',11:'The garbage works is rebuilding part of its site with newer equipment.'}[C.type])}}else if(st.month-(st.lastUR??-99)>36){st.lastUR=st.month;news('The university is replacing one of its old buildings with something new.')}}
 if(ch)portsScan();
 const old=[];blds.forEach((b,id)=>{if(b&&b.pk&&age[T(b.x,b.y)]>=180)old.push(id)});
 if(old.length&&Math.random()<Math.min(.35,old.length/250)){removeB(old[(Math.random()*old.length)|0]);if(st.month-(st.lastPR??-99)>36){st.lastPR=st.month;news('The parks department is clearing a worn-out old park to build something new.')}}}
function parkGrow(){const cand=[];for(let i=0;i<N;i++)if(kind[i]===6)cand.push(i);if(!cand.length)return;
 const tries=1+Math.min(5,cand.length/25|0);
 for(let n=0;n<tries;n++){if(Math.random()>.4)continue;const i=cand[(Math.random()*cand.length)|0];if(kind[i]!==6)continue;const x=i%COLS,y=(i/COLS)|0;
  const far=M.rd[i]>3; /* squares deep inside a park, far from roads, become lawn, trees or a monument */
  const opts=PKOPT.filter(([t])=>(!far||B[t].fill)&&(B[t].un||0)<=st.peak&&st.money>=B[t].cost+(B[t].fill?0:1000));if(!opts.length)continue;
  /* only choose among things that fit here; big ones get extra weight while there is room for them */
  const fitAt=t=>{const sz=B[t].s,all6=(ax,ay)=>{for(let dy=0;dy<sz;dy++)for(let dx=0;dx<sz;dx++){const j=T(ax+dx,ay+dy);if(j<0||kind[j]!==6||(dx||dy)&&Math.abs(((j/COLS)|0)-ay-dy)>0)return false}return ax>=0&&ay>=0&&ax+sz<=COLS&&ay+sz<=ROWS};
  const tries2=[];for(let oy2=0;oy2<sz;oy2++)for(let ox2=0;ox2<sz;ox2++)tries2.push([x-ox2,y-oy2]);return tries2.find(([ax,ay])=>all6(ax,ay))};
  let fit=opts.map(([t,w])=>[t,w*(B[t].s>=4?3:1),fitAt(t)]).filter(o=>o[2]);if(!fit.length)continue;
  /* a lone square with no room for anything bigger mostly becomes lawn, trees or a monument */
  if(!fit.some(o=>B[o[0]].s>1))fit=fit.map(o=>[o[0],o[1]*(B[o[0]].fill?4:1),o[2]]);
  let r=Math.random()*fit.reduce((a,o)=>a+o[1],0),pk=fit[0];for(const o of fit)if((r-=o[1])<0){pk=o;break}
  place(pk[0],pk[2][0],pk[2][1])}
 if(Math.random()<.12)mergeParks()}
function mergeParks(){const big=PKOPT.map(o=>o[0]).filter(t=>B[t].s===4&&(B[t].un||0)<=st.peak&&st.money>=B[t].cost+1000);if(!big.length)return;
 const small=[];blds.forEach((b,id)=>{if(b&&b.pk&&b.s<=2)small.push(id)});if(!small.length)return;const b0=blds[small[(Math.random()*small.length)|0]];
 for(let oy=b0.y+b0.s-4;oy<=b0.y;oy++)for(let ox=b0.x+b0.s-4;ox<=b0.x;ox++){if(ox<0||oy<0||ox+4>COLS||oy+4>ROWS)continue;const ids=new Set;let ok=true;
  for(let dy=0;dy<4&&ok;dy++)for(let dx=0;dx<4&&ok;dx++){const i=T(ox+dx,oy+dy);if(ter[i]||!FLAT[i])ok=false;else if(kind[i]===4){const b=blds[bid[i]];if(!b||!b.pk||b.s>2||b.x<ox||b.y<oy||b.x+b.s>ox+4||b.y+b.s>oy+4)ok=false;else ids.add(bid[i])}else if(kind[i]!==6)ok=false}
  if(!ok||ids.size<2)continue;const t=big[(Math.random()*big.length)|0];ids.forEach(removeB);place(t,ox,oy);if(kind[T(ox,oy)]===4)news(`Small parks joined up into a new ${B[t].n.toLowerCase()}.`);return}}
function portRect(a,b,pt){const cost1=Object.values(Z).find(z=>z.port===pt).cost;let cells=[];
 for(let y=Math.min(a.y,b.y);y<=Math.max(a.y,b.y);y++)for(let x=Math.min(a.x,b.x);x<=Math.max(a.x,b.x);x++){const i=T(x,y);
  if(i<0||kind[i])continue;if(ter[i]?pt===2&&ter[i]===1:FLAT[i])cells.push(i)}
 if(pt===2&&cells.some(i=>ter[i])){/* piers must join land or an existing seaport */const set=new Set(cells),ok=new Set(cells.filter(i=>!ter[i])),q=[...ok];
  for(const i of cells)if(ter[i]&&!ok.has(i)){const x=i%COLS,y=(i/COLS)|0;if([[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>{const j=T(x+dx,y+dy);return j>=0&&kind[j]===5&&pz[j]===2})){ok.add(i);q.push(i)}}
  for(let h=0;h<q.length;h++){const x=q[h]%COLS,y=(q[h]/COLS)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const j=T(x+dx,y+dy);if(j>=0&&set.has(j)&&!ok.has(j)){ok.add(j);q.push(j)}}}
  const n0=cells.length;cells=cells.filter(i=>ok.has(i));if(cells.length<n0&&!cells.length){toast('Piers must start from the shore or from a seaport.');return}}
 const cost=cells.reduce((a,i)=>a+cost1*(ter[i]?3:1),0);if(!cells.length){busyMsg(rectCells(a,b));return}if(!can(cost))return;st.money-=cost;
 for(const i of cells){breakLot(i);kind[i]=5;pz[i]=pt;zt[i]=0;den[i]=0;lv[i]=0;aban[i]=0;graf[i]=0;tech[i]=0;fam[i]=0;tree[i]=0;pline[i]=0;age[i]=0;cons[i]=0}
 dirty();const C=PCOMP[PCI[cells[0]]];
 if(pt>=3)toast(C&&C.tiles.length<9?'Make the zone at least 3x3 so it can open.':['','','','University zone painted. A campus grows here as the town grows.','Zoo zone painted. It opens as the town grows.','Theme park zone painted. Rides go up as the town grows.'][pt]);else if(pt===2&&C&&!C.quay.length)toast('Seaports must touch the water to grow.');else if(pt===1&&C&&C.tiles.length<30)toast('An airport needs at least 30 squares of zone to open.');else toast(pt===1?'Airport zone painted. It grows as the town grows.':'Seaport zone painted. Ships will come as industry grows.')}
const openT=i=>!kind[i]||kind[i]===6||kind[i]===3&&!lv[i]&&!cons[i]&&!aban[i]&&!fire[i]; // empty land, or a zone with nothing built yet
function fits(t,x,y){const s=B[t].s;
 for(let dy=0;dy<s;dy++)for(let dx=0;dx<s;dx++){const i=T(x+dx,y+dy);if(i<0||ter[i]||!openT(i)||!FLAT[i])return false}
 const touches=f=>{for(let k=-1;k<=s;k++)for(const [a,b] of [[x+k,y-1],[x+k,y+s],[x-1,y+k],[x+s,y+k]]){const i=T(a,b);if(i>=0&&f(i))return true}return false};
 if(t==='seaport')return touches(i=>ter[i]===1);
  return true}
function place(t,x,y){const d=B[t];
 if(!fits(t,x,y)){toast(steepAt(t,x,y)?'Too steep here: buildings need flat ground.':!fitsIgnoringRail(t,x,y)?'No room here.':t==='station'?'Stations go right next to a railway.':t==='seaport'?'Seaports must touch the water.':'No room here.');return}
 if(blds.length>=32000){toast('This city has reached the most buildings it can hold.');return}if(!can(d.cost))return;st.money-=d.cost;const id=blds.length,pk=kind[T(x,y)]===6?1:0;blds.push({t,x,y,s:d.s,born:st.month,pk});
 for(let dy=0;dy<d.s;dy++)for(let dx=0;dx<d.s;dx++){const i=T(x+dx,y+dy);if(kind[i]===3)breakLot(i);zt[i]=0;den[i]=0;lv[i]=0;kind[i]=4;bid[i]=id;tree[i]=0;age[i]=0;pline[i]=0}
 if(!st.seen[t]){st.seen[t]=1;news(`Ribbon cut on the first ${d.n.toLowerCase()}!`)}dirty();if(t==='station'){const b=blds[id];if(!b.comps||!b.comps.size)toast('Station built. Draw a railway into either end of its track to connect it.')}}
function fitsIgnoringRail(t,x,y){const s=B[t].s;for(let dy=0;dy<s;dy++)for(let dx=0;dx<s;dx++){const i=T(x+dx,y+dy);if(i<0||ter[i]||!openT(i)||!FLAT[i])return false}return true}
function steepAt(t,x,y){const s=B[t].s;for(let dy=0;dy<s;dy++)for(let dx=0;dx<s;dx++){const i=T(x+dx,y+dy);if(i>=0&&!ter[i]&&!FLAT[i])return true}return false}
/* keep buildings and their squares in step: a square marked as built with no building is cleared, and a building whose squares are gone is removed (older saves could have these after an undo) */
function fixBlds(){let n=0;for(let i=0;i<N;i++)if(kind[i]===4&&!blds[bid[i]]){kind[i]=0;bid[i]=-1;n++}
 blds.forEach((b,id)=>{if(!b)return;let ok=true;for(let dy=0;dy<b.s;dy++)for(let dx=0;dx<b.s;dx++){const i=T(b.x+dx,b.y+dy);if(i<0||kind[i]!==4||bid[i]!==id)ok=false}if(ok)return;for(let dy=0;dy<b.s;dy++)for(let dx=0;dx<b.s;dx++){const i=T(b.x+dx,b.y+dy);if(i>=0&&kind[i]===4&&bid[i]===id){kind[i]=b.pk?6:0;bid[i]=-1}}blds[id]=null;n++});return n}
function removeB(id){const b=blds[id];if(!b)return;for(let dy=0;dy<b.s;dy++)for(let dx=0;dx<b.s;dx++){const i=T(b.x+dx,b.y+dy);kind[i]=b.pk?6:0;bid[i]=-1;age[i]=0}blds[id]=null;dirty()}