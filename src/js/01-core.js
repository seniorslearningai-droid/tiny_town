{
// cities are 120x80; older, smaller saves are grown to that size with the old map in the middle
// (the new border copies the old edge outward: sea stays sea, rivers run on, land gets a few trees)
const MAPW=120,MAPH=80;
function fixWater(ter,kind,C,R){const T2=(x,y)=>x<0||y<0||x>=C||y>=R?-1:y*C+x,free=i=>i>=0&&!ter[i]&&(!kind||!kind[i]);
 for(let pass=0;pass<2;pass++)for(let y=0;y<R;y++)for(let x=0;x<C;x++){const i=T2(x,y);if(!ter[i])continue;
  for(const [dx,dy] of [[1,1],[-1,1]]){const j=T2(x+dx,y+dy);if(j<0||!ter[j])continue;const a=T2(x+dx,y),b=T2(x,y+dy);if(ter[a]||ter[b])continue;if(free(a))ter[a]=1;else if(free(b))ter[b]=1}}
 for(let y=0;y<R;y++)for(let x=0;x<C;x++){const i=T2(x,y);if(!free(i))continue;const w=(a,b)=>{const j=T2(a,b);return j<0||ter[j]};if((w(x-1,y)&&w(x+1,y)&&ter[T2(x-1,y)]&&ter[T2(x+1,y)])||(ter[T2(x,y-1)]&&ter[T2(x,y+1)]&&T2(x,y-1)>=0&&T2(x,y+1)>=0))ter[i]=1}}
/* saves pack each map layer as runs of equal values ("3*40,0*12,..."); the anchor layer is stored as offsets so it packs too */
const PKEYS=['ter','el','tree','kind','zt','lv','tech','bid','fam','aban','pline','den','age','anc','lw','lh','cons','pz','xr','bt','her','rbn','rdv','hv','charred'];
function pk(a){let o=[],v=a[0],n=1;for(let i=1;i<=a.length;i++){if(i<a.length&&a[i]===v){n++;continue}o.push(n>1?v+'*'+n:''+v);v=a[i];n=1}return o.join(',')}
function upk(s){const o=[];for(const t of s.split(',')){const k=t.indexOf('*');if(k<0)o.push(+t);else{const v=+t.slice(0,k),n=+t.slice(k+1);for(let j=0;j<n;j++)o.push(v)}}return o}
function unpackSave(d){if(!d||d.v!==2)return d;for(const k of PKEYS)if(typeof d[k]==='string')d[k]=upk(d[k]);if(d.anc)d.anc=d.anc.map((x,i)=>x+i);delete d.v;return d}
function growSave(d){d=unpackSave(d);if(!d||!d.kind)return d;const oc=d.cols||44,or=d.rows||30;
 if(!d.sz&&(oc<MAPW||or<MAPH)){const nc=Math.max(MAPW,oc),nr=Math.max(MAPH,or),ox=(nc-oc)>>1,oy=(nr-or)>>1,NN=nc*nr,re=a=>(((a/oc)|0)+oy)*nc+(a%oc)+ox;
  const keys=['ter','el','tree','kind','zt','lv','tech','bid','fam','aban','pline','den','age','anc','lw','lh','cons','pz','xr','bt','her','hv'],out={};
  for(const k of keys){if(!d[k])continue;const a=new Array(NN);for(let Y=0;Y<nr;Y++)for(let X=0;X<nc;X++){const n=Y*nc+X,sx=X-ox,sy=Y-oy,inside=sx>=0&&sy>=0&&sx<oc&&sy<or,src=Math.min(or-1,Math.max(0,sy))*oc+Math.min(oc-1,Math.max(0,sx));
    a[n]=inside?(k==='anc'?re(d.anc[src]):d[k][src]):k==='ter'||k==='el'?d[k][src]:k==='bid'?-1:k==='anc'?n:k==='lw'||k==='lh'?1:k==='tree'?(!d.ter[src]&&Math.random()<.18?1:0):0}out[k]=a}
  if(d.st&&Array.isArray(d.st.origTree)&&d.st.origTree.length===oc*or){const a=new Array(NN);for(let n=0;n<NN;n++){const X=n%nc,Y=(n/nc)|0,sx=X-ox,sy=Y-oy;a[n]=sx>=0&&sy>=0&&sx<oc&&sy<or?d.st.origTree[sy*oc+sx]:out.tree[n]}d.st.origTree=a}
  Object.assign(d,out);d.cols=nc;d.rows=nr;for(const b of d.blds||[])if(b){b.x+=ox;b.y+=oy;delete b._s}}
 if(!d.st?.seen?.water2){const t2=Uint8Array.from(d.ter),k2=Uint8Array.from(d.kind);fixWater(t2,k2,d.cols,d.rows);for(let i=0;i<t2.length;i++)if(t2[i]&&!d.ter[i]){d.ter[i]=1;if(d.tree)d.tree[i]=0}if(d.st){d.st.seen=d.st.seen||{};d.st.seen.water2=1}}
 return d}
/* ---- reading a save safely: a city file may come from another player, so its size, map and numbers are checked before the game uses any of it.
   Step 1 (here) checks the size of the file and the map, then unpacks each map layer with a hard limit; step 2 (checkCity, in the save code) checks the city's numbers and buildings. ---- */
const SAVEMAX=8e6 /* characters: the biggest real cities are well under 1 MB */,MAPMIN=10,MAPMAX=240,NMAX=40000 /* the biggest map is 200x200 */;
const LAYR={ter:[0,1],el:[0,5],tree:[0,1],kind:[0,6],zt:[0,3],lv:[0,4],tech:[0,4],bid:[-1,32767],fam:[0,255],aban:[0,255],pline:[0,1],den:[0,2],age:[0,65535],anc:[0,0],lw:[1,8],lh:[1,8],cons:[0,255],pz:[0,15],xr:[0,255],bt:[-2147483647,2147483647],her:[0,255],rbn:[0,255],rdv:[0,255],hv:[0,255],charred:[0,12]},
 LREQ=['ter','tree','kind','zt','lv','tech','bid','fam'];
class SaveError extends Error{}
const SE=m=>new SaveError(m),BADMAP='Part of the map in this city is damaged.',NOTCITY='That is not a Tinytown city.';
const isObj=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
/* a packed layer ("3*40,0*12,...") is unpacked into exactly n squares; anything longer, shorter or odd stops straight away */
function upkSafe(s,n){if(s.length>n*24)throw SE(BADMAP);const a=new Int32Array(n);let p=0;
 for(const t of s.split(',')){const m=/^(-?\d{1,10})(?:\*(\d{1,6}))?$/.exec(t);if(!m)throw SE(BADMAP);const v=+m[1],c=m[2]?+m[2]:1;if(c<1||p+c>n)throw SE(BADMAP);a.fill(v,p,p+c);p+=c}
 if(p!==n)throw SE(BADMAP);return a}
function parseSave(text){if(typeof text!=='string'||!text)throw SE(NOTCITY);if(text.length>SAVEMAX)throw SE('That city file is too big to be a Tinytown city.');
 let d;try{d=JSON.parse(text)}catch(e){throw SE(NOTCITY)}
 if(!isObj(d)||!isObj(d.st)||d.kind==null)throw SE(NOTCITY);
 if(d.v!=null&&d.v!==2)throw SE('This city was saved by a newer Tinytown. Press F5 to get the newest game, then try again.');
 const c=d.cols??44,r=d.rows??30;if(!Number.isInteger(c)||!Number.isInteger(r)||c<MAPMIN||r<MAPMIN||c>MAPMAX||r>MAPMAX||c*r>NMAX)throw SE('The map size of this city is not one Tinytown can open.');
 if(!Array.isArray(d.blds)||d.blds.length>32000 /* building numbers are 16-bit; bulldozed ones leave an empty slot */||d.blds.some(b=>b!==null&&!isObj(b)))throw SE('The buildings in this city are damaged.');
 if(d.st.seen!=null&&!isObj(d.st.seen))throw SE('This city is damaged.');
 const n=c*r,o={cols:c,rows:r,sz:d.sz===1?1:0,st:d.st,blds:d.blds};
 for(const k of PKEYS){let a=d[k];if(a==null){if(LREQ.includes(k)||(k==='lw'||k==='lh')&&d.anc!=null)throw SE(BADMAP);continue}
  if(typeof a==='string'&&d.v===2)a=upkSafe(a,n);
  else if(Array.isArray(a)&&a.length===n){const b=new Int32Array(n);for(let i=0;i<n;i++){const x=a[i];if(!Number.isInteger(x)||Math.abs(x)>2147483647)throw SE(BADMAP);b[i]=x}a=b}
  else throw SE(BADMAP);
  if(k==='anc'&&d.v===2)for(let i=0;i<n;i++)a[i]+=i;
  const [lo,hi]=k==='anc'?[0,n-1]:LAYR[k];for(let i=0;i<n;i++){const x=a[i];if(x<lo||x>hi)throw SE(BADMAP)}
  o[k]=a}
 if(!(Array.isArray(d.st.origTree)&&d.st.origTree.length===n&&d.st.origTree.every(x=>x===0||x===1)))d.st.origTree=Array.from(o.tree);
 const g=growSave(o);if(g.cols*g.rows>NMAX)throw SE('The map size of this city is not one Tinytown can open.');return g}
/* a new city of another size: the page reloads at that size and reopens the New city window (settings kept for this tab only) */
const MSIZES=[100,125,150,175,200] /* square maps, squares a side */,mapDims=k=>[MSIZES[k],MSIZES[k]],
 _NEW=(()=>{try{const v=JSON.parse(sessionStorage.getItem('tt-new'));return isObj(v)&&MSIZES.some((_,k)=>mapDims(k)[0]===v.w&&mapDims(k)[1]===v.h)?v:null}catch(e){return null}})();
const _SV=_NEW?null:(()=>{try{return parseSave((()=>{const c=localStorage.getItem('tt-current');return c&&localStorage.getItem('tt-city:'+c)||localStorage.getItem('tinytown-v1')})())}catch(e){return null}})(),COLS=_NEW?_NEW.w:_SV?(_SV.cols||44):MAPW,ROWS=_NEW?_NEW.h:_SV?(_SV.rows||30):MAPH,N=COLS*ROWS;let NOSAVE=0;
const $=s=>document.querySelector(s);
const cv=$('#map'),ctx=cv.getContext('2d'),wrap=$('#wrap');
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fmt=n=>(n<0?'-$':'$')+Math.abs(Math.round(n)).toLocaleString('en-US');
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
/* HSALT is set while a lot is drawn: it holds how many times the lot was rebuilt, so a rebuilt lot rolls a fresh design instead of the same one */
let HSALT=0;const hh=(i,k=0)=>{const s=Math.sin((i+HSALT)*127.1+k*311.7)*43758.5453;return s-Math.floor(s)};

/* ---------- definitions ---------- */
const B={
 coal:{n:'Coal plant',s:2,cost:3000,up:40,r:7,fx:{pol:70,ugly:60},pw:800,d:'Lots of cheap power, lots of smog. Keep it far from homes.'},
 wind:{n:'Wind turbine',s:1,cost:700,up:6,pw:100,d:'Clean power. Small, so build a row of them.'},
 solar:{n:'Solar farm',s:4,cost:20000,up:100,pw:6000,un:800,d:'Clean and strong, but pricey.'},
 nuclear:{n:'Nuclear plant',s:6,cost:400000,up:600,pw:60000,un:2000,r:5,fx:{ugly:30},d:'Huge, clean power: 10 times a solar farm, with no smog. Its scientists raise education across the whole city (+12), and factories turn into clean tech far more easily. Costs 20 times a solar farm and needs a 6x6 space.'},
 pump:{n:'Water plant',s:4,cost:8000,up:70,wa:14000,d:'Pumps and cleans fresh water for the whole city. Works best down in the valleys, near rivers and lakes.'},
 sewage:{n:'Waste treatment plant',s:4,cost:6000,up:60,r:6,fx:{pol:20,ugly:45},waste:4000,un:300,d:'Treats wastewater and adds Waste capacity.'},
 dump:{n:'Landfill',s:2,cost:800,up:10,r:5,fx:{pol:40,ugly:60},waste:500,d:'Handles waste. Smelly, so keep it away from homes.'},
 recycle:{n:'Recycling center',s:2,cost:3000,up:30,waste:700,un:800,d:'Takes more waste than a landfill and stays clean.'},
 police:{n:'Police station',s:2,cost:900,up:30,r:12.6,fx:{police:100},d:'Cuts crime and breaks up protests. Strongest right around the station, fading slowly well past the circle. Safer streets raise land value.'},
 firest:{n:'Fire station',s:2,cost:900,up:30,r:18,fx:{fire:100},d:'Puts out fires fast and stops them spreading.'},
 clinic:{n:'Hospital',s:2,cost:2500,up:50,r:20,fx:{health:100},un:300,d:'Keeps people healthy and happy.'},
 school:{n:'School',s:2,cost:1200,up:35,r:12,fx:{edu:100},d:'A neighbourhood school: strong right nearby, not far beyond. Smarter workers earn more, pay more tax and commit less crime. Raises land value.'},
 library:{n:'Library',s:4,cost:3200,up:30,r:12,fx:{edu:45,fun:15,lv:12},un:300,d:'A grand public library with a reading garden: learning and a quiet place to hang out for the whole district.'},
 museum:{n:'Museum',s:2,cost:3500,up:30,tour:25,r:10,fx:{edu:30,fun:35,lv:25},un:800,d:'Learning plus a big land value boost.'},
 univ:{n:'University',s:4,cost:8000,tour:10,up:90,r:22,soft:1,fx:{edu:70,lv:12},use:15,un:1500,d:'A gentle boost to education spread far across town (it fades slowly with distance), plus +10 education across the whole city. Turns factories into clean tech.'},
 park:{n:'Park',s:1,cost:150,up:2,r:4,fx:{fun:35,lv:18,pol:-20},use:0,wuse:1,d:'Fun, cleaner air. Families love parks. Over the years it grows gardens, a running track and a fountain. Next to water it gets a pier.'},
 playground:{n:'Playground',s:1,cost:250,up:3,r:4,fx:{fun:45,lv:8},use:0,wuse:0,d:'Kids love it, so families move in.'},
 fountain:{n:'Fountain',s:1,cost:400,tour:3,up:3,r:3,fx:{fun:20,lv:30},use:1,wuse:2,d:'Pretty. Raises land value a lot for its size.'},
 restaurant:{n:'Restaurant',s:1,cost:600,up:-12,r:5,fx:{fun:25,lv:5},un:300,d:'A fun night out. Earns a little money every month.'},
 lawn:{n:'Lawn',s:1,cost:60,up:1,r:3,fx:{fun:10,lv:10,pol:-8},use:0,wuse:0,fill:1,d:'Grass with a footpath that joins up with the parks next to it.'},
 grove:{n:'Grove',s:1,cost:90,up:1,r:3,fx:{fun:12,lv:14,pol:-18},use:0,wuse:0,fill:1,d:'Grass and a cluster of trees. Cleans the air.'},
 monument:{n:'Monument',s:1,cost:600,tour:2,up:2,r:4,fx:{fun:15,lv:25},use:0,wuse:0,fill:1,un:500,d:'A statue or obelisk on a little plaza. Tourists stop to look.'},
 meadow:{n:'Meadow',s:2,cost:300,up:2,r:5,fx:{fun:25,lv:15,pol:-15},use:0,wuse:0,d:'Open grass with winding paths that join up with the parks around it.'},
 rosegarden:{n:'Rose garden',s:2,cost:900,up:6,r:5,fx:{fun:20,lv:28},use:0,wuse:2,d:'Beds of roses and a rose arch. Lovely for a stroll.'},
 formal:{n:'Formal garden',s:3,cost:2200,tour:8,up:12,r:7,fx:{fun:30,lv:35},use:1,wuse:3,d:'Clipped hedges, topiary and a fountain. Raises land value a lot.'},
 ballfield:{n:'Ball fields',s:4,cost:3000,up:20,r:10,fx:{fun:60,health:20,lv:10},use:3,un:300,d:'Baseball and soccer for the whole neighbourhood. Lit up for night games.'},
 track:{n:'Running track',s:4,cost:2500,up:15,r:9,fx:{fun:40,health:45,lv:8},use:1,un:300,d:'A sports oval around a soccer pitch. Keeps people fit.'},
 pool:{n:'Community pool',s:2,cost:1800,up:25,r:8,fx:{fun:55,health:25,lv:10},un:300,d:'Splashy fun that keeps people fit.'},
 rink:{n:'Ice rink',s:2,cost:2800,up:30,tour:15,r:9,fx:{fun:70,lv:12},un:800,d:'Skating all year round. Big fun.'},
 zoo:{n:'Zoo',s:4,cost:6000,up:30,tour:90,r:13,fx:{fun:85,lv:15},use:10,un:1500,d:'A day out for the whole city. Brings tourists who spend money.'},
 theme:{n:'Theme park',s:4,cost:12000,up:50,tour:220,r:16,fx:{fun:100,lv:10},use:20,un:3000,d:'The biggest fun in town. Tourists bring lots of money.'},
 casino:{n:'Casino',s:4,cost:5000,up:-160,r:7,fx:{fun:30,crim:35},un:800,d:'Earns big money every month, but brings crime nearby. Put police close by.'},
 stadium:{n:'Stadium',s:4,cost:10000,up:40,tour:80,r:12,fx:{fun:60,ugly:10},use:15,un:1500,d:'Game days bring fans and tourists. Loud crowds nearby.'},
 seaport:{n:'Seaport',s:3,cost:8000,up:35,r:5,fx:{pol:25,ugly:30},jobs:40,un:800,d:'Build it on the shore. Ships bring trade: lots of industry demand and jobs. Noisy and a bit dirty.'},
 airport:{n:'Airport',s:4,cost:15000,up:60,r:6,fx:{pol:30,ugly:35},jobs:60,use:20,un:1500,d:'Planes bring visitors and business: boosts shops and industry. Loud, so keep it away from homes.'},
 station:{n:'Train station',s:2,cost:1500,up:20,un:800,d:'Build it anywhere, then run a railway into it (or build it beside one): its track lines up with the railway. Two connected stations take up to 95% of car trips off nearby roads (more on longer lines); the effect is strong for dozens of squares around the station, and every extra station on the line makes each one stronger and reach further and boost business and land value.'},
};
// prices: buildings cost 2.5x their listed base and upkeep doubles (earnings stay as listed)
for(const k in B){B[k].cost=Math.round(B[k].cost*2.5/50)*50;if(B[k].up>0)B[k].up*=2;if(B[k].pw)B[k].pw*=4;if(B[k].wa)B[k].wa*=2}
const UTIL=['coal','wind','solar','nuclear','pump','sewage','dump','recycle'];
const Z={R:{n:'Houses',z:1,cost:12,d:'Low density: single-family houses. Over the years neighbours combine lots into bigger homes (1x2, then 2x2 estates). Families love them. Tip: start your drag on a road to zone both sides of it.'},
 RH:{n:'Apartments',z:1,den:1,cost:20,d:'High density: apartments that grow from small blocks into tower complexes up to 4x4. Lots of people, but more power, water and crime. Tip: start your drag on a road to zone both sides of it.'},
 C:{n:'Shops',z:2,cost:15,d:'Low density: corner stores that grow into strip malls and supermarkets (up to 2x2). Commerce needs educated workers. Pays sales and property tax. Tip: start your drag on a road to zone both sides of it.'},
 CH:{n:'Offices',z:2,den:1,cost:25,d:'High density: office towers that grow into 4x4 skyscrapers. Need well-educated workers (build schools). Pay sales, office and property tax: the richest taxes in town. Tip: start your drag on a road to zone both sides of it.'},
 I:{n:'Workshops',z:3,cost:15,d:'Low density: workshops and warehouses (up to 2x2). Jobs for workers without much schooling. Some pollution. Tip: start your drag on a road to zone both sides of it.'},
 IH:{n:'Factories',z:3,den:1,cost:25,d:'High density: big factories up to 4x4. Lots of jobs for less educated workers and lots of smog. Near schools they turn into clean tech. Tip: start your drag on a road to zone both sides of it.'}};
Z.AP={n:'Airport zone',port:1,cost:60,un:300,d:'Paint a long zone, at least 6 tiles long and 5 wide. The outer ring stays grass behind a high security fence. It starts as a grass airstrip with a small control tower and terminal and grows into a regional, city and finally an international airport as the town grows (the biggest needs about 12x6 tiles). Planes boost shops, industry and tourism. Loud, so keep it away from homes.'};
Z.PK={n:'Park zone',park:1,cost:5,d:'Paint green space near a road. The parks department fills it by itself with parks, playgrounds, lawns, groves, monuments, meadows, rose gardens, formal gardens, fountains, pools, ball fields, running tracks and ice rinks (paid from city funds, as you can afford them). Bulldoze a park and the zone stays.'};
Z.UZ={n:'University zone',port:3,cost:40,un:1500,d:'Paint a campus zone (at least 3x3). A university grows here in four stages as the town grows: first a great hall round a green quad, then lecture halls, labs, dorms, a library and sports fields. The bigger the zone, the bigger the campus and the further its education reaches. Needs a road and power.'};
Z.ZZ={n:'Zoo zone',port:4,cost:40,un:1500,d:'Paint a zoo zone (at least 3x3). It opens with a first set of enclosures and grows in four stages: elephants, giraffes, penguins, an aviary, an aquarium and a petting farm. Bigger zoos bring more fun, more land value and more tourists. Needs a road and power.'};
Z.TZ={n:'Theme park zone',port:5,cost:60,un:3000,d:'Paint a theme park zone (at least 3x3). It opens with its first rides and grows in four stages: roller coasters, a big wheel, a drop tower, a log flume, bumper cars and a castle. Bigger parks bring more fun and many more tourists. Needs a road and power.'};
Z.EZ={n:'Power zone',port:8,cost:30,d:'Paint a power zone (at least 3x3). It starts up quickly and grows in stages: bigger zones make much more power. What gets built depends on how educated the city is: with little schooling it burns coal (cheap but smoky); a well educated city builds solar farms and wind turbines, and a highly educated one adds a clean nuclear plant on big zones.'};
Z.WZ={n:'Water zone',port:9,cost:30,d:'Paint a water zone (at least 3x3). It grows in stages into a waterworks with pumps, water towers, reservoirs and filter beds. The bigger the zone, the more water it supplies.'};
Z.GZ={n:'Waste',port:11,cost:43,d:'Paint a Waste zone at least 3x3 beside a road. It treats wastewater and handles solid waste. Larger zones and better education increase capacity.'};
Z.CZ={n:'Casino zone',port:6,cost:50,un:800,d:'Paint a casino zone (at least 3x3). It opens as a card club and grows into a casino, a casino resort and finally a casino strip as the town grows. The bigger the zone, the bigger the main casino: a 3x3 zone gets a small casino, 4x4 a resort, 6x6 or more a giant one, and the rest fills with hotel towers, pools, a show theatre, a wedding chapel, a fountain lake, a nightclub, a buffet hall and a parking garage. Earns money every month but brings crime nearby: put police close by. Needs a road and power.'};
Z.SZ={n:'Stadium zone',port:7,cost:60,un:1500,d:'Paint a stadium zone (at least 3x3). It opens as a sports ground and grows into a stadium, a sports park and a mega stadium complex as the town grows. The bigger the zone, the bigger the main ground: a 3x3 zone gets a small ground, 4x4 a full stadium, 6x6 or more a giant bowl, and the rest fills with car parks, a parking garage, tailgate parties, vendor stalls, a team store and ticket office, a shuttle bus terminal, a fan zone with a big screen and an indoor arena. Game days bring fans and tourists; loud crowds nearby. Needs a road and power.'};
Z.SP={n:'Seaport zone',port:2,cost:50,un:200,d:'Paint it along the shore so it touches the water. It starts as a fishing dock and grows into a cargo wharf, a container port and a mega port as industry grows (bigger zones allow bigger ports). Ships boost industry and exports. Noisy and a bit dirty.'};
const ZN={1:['House','Apartment building'],2:['Shop','Office building'],3:['Workshop','Factory']}; /* one building, as Look names it */
const ZG={1:['#6fcc58','#8fcf74'],2:['#d3d9e0','#bcc6d4'],3:['#cfc6b2','#c2b59a']},ZM={1:['#3fb85c','#14804a'],2:['#3d8bfd','#1f4fa8'],3:['#e8a91c','#9a6a08']};
// lot sizes neighbours can combine into, smallest first
const FPS=[[1,1],[1,2],[1,3],[1,4],[2,2],[2,3],[2,4],[2,5],[3,3],[3,4],[3,5],[3,6],[4,4],[4,5],[4,6],[5,5],[5,6],[6,6]],SZALL=FPS.slice(1).flatMap(([a,b])=>a===b?[[a,b]]:[[a,b],[b,a]]),
 LSZ=SZALL,LCAP=[1,2,2,3,3,4,4,6,6,8,9,12,16,20,25,30,36],HSZ=SZALL;
const MISC={pline:{n:'Power line',cost:15,d:'Carries power across empty land and water. Roads, zones and buildings already pass power along, so you only need lines to reach places with no road. Over water $40.'},
 inspect:{n:'Look',d:'Shortcut: L or Esc. Click a tile to see how it is doing. Drag to move the map. Touchpad: swipe with two fingers to move, pinch to zoom. Keys: arrows or W A S D move, + and − zoom, 0 fits the whole map, Q and E turn it. Hold Ctrl with any tool to look and drag.'},
 bulldoze:{n:'Bulldozer',cost:10,d:'Shortcut: B. Drag a square to clear roads, trees and buildings and remove every kind of zone (homes, shops, industry, parks, seaports and airports). Land must be cleared before it can be zoned again.'},
 road:{n:'Road',cost:25,d:'Zones only grow within 5 tiles of a road. Too few roads cause traffic jams. Lay a second road right beside one and the two join into a wide road that carries twice the cars. Drag across water and it becomes a bridge automatically ($150 a tile over water). Drag to plan a route; it is built when you let go. Esc cancels.'},
 bridge:{n:'Bridge',cost:150,d:'A road that crosses rivers, lakes and bays: $150 a tile over water. Drag from shore to shore; any land along the way becomes ordinary road ($25 a tile).'},
 rail:{n:'Railway',cost:50,d:'Link two train stations. Trains take lots of cars off the roads: up to 85% of trips near each station, more on longer lines. Over water it becomes a rail bridge ($200). It can cross roads (a level crossing). Drag to plan, let go to build.'}};
const CATS=[['Build',['inspect','R','RH','C','CH','I','IH','road','bulldoze']],['Utilities',['pline','EZ','WZ','GZ']],['Civic',['police','firest','clinic','school','library','museum','UZ']],
 ['Fun',['PK','CZ','SZ','ZZ','TZ']],['Travel',['rail','station','AP','SP']]];
// civic buildings (safety, learning, fun) reach twice as far as their listed radius
for(const [n,ks] of CATS)if(['Civic','Fun'].includes(n))for(const k of ks)if(B[k]?.r)B[k].r*=2;
/* early ranks take a while; the gaps close up toward the top */
const RANKS=[[0,'Hamlet'],[500,'Village'],[1400,'Town'],[2600,'City'],[4500,'Big city'],[7500,'Metropolis'],[13000,'Megacity'],[25000,'Capital']],RANKCASH=[0,5000,10000,15000,25000,40000,60000,100000];
const POP=[0,8,16,26,36],POPH=[0,28,65,120,200],JC=[0,4,12,30,55],JI=[0,6,16,36,36],JCH=[0,10,26,55,90],JIH=[0,14,34,64,64];
// tiles that share one big building: anc = top-left tile, lw x lh = lot size (stored on the top-left tile)
const rectT=a=>{const ax=a%COLS,ay=(a/COLS)|0,r=[];for(let dy=0;dy<lh[a];dy++)for(let dx=0;dx<lw[a];dx++)r.push(T(ax+dx,ay+dy));return r};
const lotT=i=>rectT(anc[i]),lotA=i=>lw[anc[i]]*lh[anc[i]],lotMul=i=>1+.05*(lotA(i)-1);
const ULT=i=>den[i]&&zt[i]!==3&&tech[i]>=4,resEdu=i=>clamp(M.edu[i]*.75+M.lval[i]*.45-10,0,100),wealth=i=>M.lval[i]/100,HMIX=i=>{const a=anc[i],v=hh(a,733),ax=a%COLS,ay=(a/COLS)|0,sky=hh(((ax/6)|0)*977+((ay/6)|0)*131,734);return v<.35?.4:v<.6?.6:v<.82?.85:sky>.55?1.3:.85}, /* dense blocks mix low-rise, mid-rise and towers; towers only in some 6x6 districts so they stand apart */
LVH=i=>{if(!hv[i])hv[i]=Math.max(1,Math.min(255,M.lval[i]|0));return (1+Math.min(1.1,Math.max(0,hv[i]-55)/110))*HMIX(i)},
popOf=i=>aban[i]?0:(den[i]?POPH[lv[i]]*(ULT(i)?2.5:1):POP[lv[i]]*(fam[i]?1.25:1))*lotMul(i);
const jobsOf=i=>aban[i]?0:(zt[i]===2?(den[i]?JCH:JC):(den[i]?JIH:JI))[lv[i]]*lotMul(i)*(ULT(i)?2.5:1);
function breakLot(i){const a=anc[i];if(a<0||a>=N)return;for(const j of rectT(a))if(j>=0&&anc[j]===a){anc[j]=j;lw[j]=1;lh[j]=1}lw[a]=1;lh[a]=1;anc[a]=a;anc[i]=i;lw[i]=1;lh[i]=1}
function fixLots(){ // keeps lots tidy after undo, bulldozing or rezoning
 for(let a=0;a<N;a++){if(anc[a]!==a||lw[a]*lh[a]<2)continue;if(rectT(a).some(j=>j<0||anc[j]!==a||kind[j]!==3||zt[j]!==zt[a]||den[j]!==den[a]))breakLot(a)}
 for(let i=0;i<N;i++){const a=anc[i];if(a!==i&&(anc[a]!==a||lw[a]*lh[a]<2||!rectT(a).includes(i))){anc[i]=i;lw[i]=1;lh[i]=1}}}
function syncLot(a){if(lw[a]*lh[a]<2)return;for(const j of rectT(a))if(j!==a){lv[j]=lv[a];aban[j]=aban[a];tech[j]=tech[a];fam[j]=fam[a];her[j]=her[a];bt[j]=bt[a];hv[j]=hv[a]}}
const consTot=a=>Math.round(2+lw[a]*lh[a]*.5+(den[a]?2:0)+(lw[a]*lh[a]>=16?12:0)+(ULT(a)?18:0)); // megas take about 2 years to build
// Use the completion date of the current building, not the age of the zoning.
function lifeY(a){const r=hh(a+(bt[a]||0)*7,611),lux=lv[a]>=4||(lv[a]>=3&&M.lval[a]>75)||(typeof ULT==='function'&&ULT(a));return lux?30+70*r:10+10*r} /* ordinary buildings last 10 to 20 years, luxury ones 30 to 100; each new building rolls its own lifespan */
const DENSE_WAIT=5*12, STRONG_DEMAND=.6, DISTRICT_WAIT=15*12;
function buildingOld(a){return st.month-bt[a]>=12*lifeY(a)}
function canDensify(a,demand){
 if(charred[a]||cons[a]||her[a]||fire[a]||aban[a])return false;
 return !lv[a]||buildingOld(a)||(demand>STRONG_DEMAND&&st.month-bt[a]>=DENSE_WAIT)
}
function startCons(a){cons[a]=consTot(a);const v=Math.max(1,Math.min(255,M.lval[a]|0));for(const j of lotT(a)){bt[j]=st.month;hv[j]=v}if(!st.seen.cons){st.seen.cons=1;news('Cranes are up! New buildings take a few months to finish.')}}
// heavy zones may start a big project straight away on empty neighbouring tiles
const FPC=[{},{},{},{}],FPT=[0,0,0,0];const fpk=(w,h)=>Math.min(w,h)+'x'+Math.max(w,h);
function countFP(){for(let z=1;z<4;z++){FPC[z]={};FPT[z]=0}for(let a=0;a<N;a++)if(kind[a]===3&&anc[a]===a&&lv[a]){const z=zt[a],k=fpk(lw[a],lh[a]);FPC[z][k]=(FPC[z][k]||0)+1;FPT[z]++}}
/* weight that favours footprints this zone has few of, so sizes even out */
const fpW=(z,w,h)=>1/Math.pow(1+(FPC[z][fpk(w,h)]||0),1.5);
const BIGW=[[[1,1],.3],[[1,2],.1],[[2,1],.1],[[2,2],.14],[[2,3],.07],[[3,2],.07],[[3,3],.1],[[4,4],.12]];
function bigStart(i,dm=0){const z0=zt[i],C2=[[1,1],[1,2],[2,1],[1,3],[3,1],[2,2],[2,3],[3,2],[3,3]],wt=C2.map(([w,h])=>fpW(z0,w,h)*(1+dm*w*h*.15));let r=Math.random()*wt.reduce((p,q)=>p+q,0),sz=C2[0];for(let n=0;n<C2.length;n++){if((r-=wt[n])<0){sz=C2[n];break}}
 const [w,h]=sz;if(w*h===1)return -1;const z=zt[i],dn=den[i],ix=i%COLS,iy=(i/COLS)|0,pl=[];
 for(let y=iy-h+1;y<=iy;y++)for(let x=ix-w+1;x<=ix;x++)if(x>=0&&y>=0&&x+w<=COLS&&y+h<=ROWS)pl.push([x,y]);pl.sort(()=>Math.random()-.5);
 for(const [x,y] of pl){const L=[];let ok=true;
  for(let dy=0;dy<h&&ok;dy++)for(let dx=0;dx<w;dx++){const j=T(x+dx,y+dy);
   if(kind[j]!==3||zt[j]!==z||den[j]!==dn||lv[j]||fire[j]||charred[j]||aban[j]||anc[j]!==j||lw[j]*lh[j]!==1||!pow[j]||!wat[j]||M.rd[j]>5){ok=false;break}L.push(j)}
  if(!ok)continue;const A=T(x,y);for(const j of L){anc[j]=A;lw[j]=1;lh[j]=1;cons[j]=0}lw[A]=w;lh[A]=h;
  if(w*h>=9&&!st.seen.bigNew){st.seen.bigNew=1;news('Developers broke ground on a big new project on empty land!')}
  return A}
 return -1}
/* a negative radius makes the browser throw and the whole frame stops, which freezes the game; turned views can flip a radius, so always draw with its size */
{const CP=CanvasRenderingContext2D.prototype,el=CP.ellipse,ar=CP.arc;CP.ellipse=function(x,y,rx,ry,...r){return el.call(this,x,y,Math.abs(rx),Math.abs(ry),...r)};CP.arc=function(x,y,r,...q){return ar.call(this,x,y,Math.abs(r),...q)}}
const BRK=new Set();
function tryMerge(a,dm=0){if(!canDensify(a,dm))return false;const cw=lw[a],ch=lh[a],z=zt[a],dn=den[a];
 // 4x4 mega developments only grow slowly out of an established big lot (3x3 heavy, 2x2 light) that has stood 2 years
 const cap=!dn&&z===1&&cw*ch>=20?Math.max(30,LCAP[Math.min(LCAP.length-1,((hh(a,171)*LCAP.length)|0))]):dn?99:LCAP[Math.min(LCAP.length-1,((hh(a,171)*LCAP.length)|0)+((age[a]/240)|0)+(M.lval[a]>80?7:M.lval[a]>70?5:M.lval[a]>60?2:0))]; /* low density lots settle at a size of their own; very old ones slowly reach for more */
 if(!(z===1&&!dn&&age[a]>=36)&&FPT[z]>20&&(FPC[z][fpk(cw,ch)]||0)<FPT[z]/FPS.length*.9&&Math.random()<.85)return;
 const sz=(dn?HSZ:LSZ).filter(([w,h])=>w*h>cw*ch&&w*h<=cap&&w>=cw&&h>=ch&&(w*h<16||cw*ch>=(dn?9:4)&&age[a]>=24&&lv[a]>=3)&&(w*h<20||cw*ch>=12&&age[a]>=48&&lv[a]>=3)&&(w*h<36||cw*ch>=20&&age[a]>=96&&lv[a]>=3&&Math.random()<.15));if(!sz.length)return;
 const mA=Math.min(...sz.map(([w,h])=>w*h));if(age[a]<Math.min(10,2+mA*.5)*(1-dm*.6)||(mA>=16&&lv[a]<2))return; // bigger buildings take a little longer
 const pool=sz.filter(([w,h])=>age[a]>=Math.min(10,2+w*h*.4)*(1-dm*.6)&&(dn||Math.max(w,h)<=2*Math.min(w,h)||Math.random()<.2)),sc=new Map(pool.map(p=>[p,(Math.random()+.3)*fpW(z,p[0],p[1])/(1+(p[0]*p[1]-cw*ch)*.04*(1-Math.min(.8,age[a]/300+(M.lval[a]>70?.3:0))))])),order=pool.sort((p,q)=>sc.get(q)-sc.get(p)),ax=a%COLS,ay=(a/COLS)|0;
 for(const [w,h] of order){const pl=[];
 for(let y=ay-(h-ch);y<=ay;y++)for(let x=ax-(w-cw);x<=ax;x++)if(x>=0&&y>=0&&x+w<=COLS&&y+h<=ROWS)pl.push([x,y]);
 pl.sort(()=>Math.random()-.5);
 for(const [x,y] of pl){const A=T(x,y),L=[];let ok=true;
  for(let dy=0;dy<h&&ok;dy++)for(let dx=0;dx<w;dx++){const j=T(x+dx,y+dy);
   if(kind[j]!==3||zt[j]!==z||den[j]!==dn||fire[j]||!canDensify(anc[j],dm)){ok=false;break}
   const b=anc[j],bx=b%COLS,by=(b/COLS)|0;if(bx<x||by<y||bx+lw[b]>x+w||by+lh[b]>y+h){if((dn?lw[b]*lh[b]<=Math.max(1,w*h>=16?cw*ch-1:cw*ch/2):lw[b]*lh[b]<=(age[a]>=36?Math.max(1,Math.floor(cw*ch/2)):1))&&b!==a&&(!lv[b]||buildingOld(b)))BRK.add(b);else{ok=false;break}}L.push(j)}
  if(!ok){BRK.clear();continue}for(const b of BRK)breakLot(b);BRK.clear();const nl=Math.max(...L.map(j=>lv[j]));
  for(const j of L){anc[j]=A;lw[j]=1;lh[j]=1;lv[j]=nl;tech[j]=tech[a];fam[j]=fam[a];aban[j]=0}lw[A]=w;lh[A]=h;for(const j of L)cons[j]=0;if(z!==3){const tb=Math.max(tech[a],dm>.6?3:dm>.35?2:dm>.15?1:0);for(const j of L)tech[j]=tb}startCons(A);
  if(!st.seen.merge){st.seen.merge=1;news('Neighbours combined their lots. Bigger buildings are going up!')}
  if(w*h>=16&&!st.seen.mega){st.seen.mega=1;news(dn&&z!==3?'A huge 4x4 tower complex now dominates the skyline!':'A giant 4x4 development opens in town!')}
  return true}}return false}
const FXN={police:'Police',fire:'Fire safety',edu:'Education',health:'Health',fun:'Fun',lv:'Land value',pol:'Pollution',crim:'Crime',ugly:'Eyesore (lowers land value)'};

/* ---------- state ---------- */
let rdv,rbn,hv,bt,her,xr,pz,cons,anc,lw,lh,pline,aban,den,age,ter,tree,kind,zt,lv,tech,bid,fire,charred,fam,prot,litter,graf,pow,wat,blds,S0,elev,FLAT,CORN,MAXE=0,VG=[1,0,0,1,0,0];
let st={};
const M={work:0,shop:0,police:0,fire:0,edu:0,health:0,fun:0,lv:0,pol:0,lval:0,crime:0,rd:0,wnear:0,hap:0,ugly:0,nat:0,lit:0,ab:0,traf:0,cong:0,crim:0};
for(const k in M)M[k]=new Float32Array(N);
function fresh(){
 ter=new Uint8Array(N);elev=new Uint8Array(N);tree=new Uint8Array(N);kind=new Uint8Array(N);zt=new Uint8Array(N);lv=new Uint8Array(N);
 tech=new Uint8Array(N);bid=new Int16Array(N).fill(-1);fire=new Uint8Array(N);charred=new Uint8Array(N);fam=new Uint8Array(N);pline=new Uint8Array(N);aban=new Uint8Array(N);den=new Uint8Array(N);age=new Uint16Array(N);anc=Int32Array.from({length:N},(_,i)=>i) /* square numbers go past 32,767 on big maps */;lw=new Uint8Array(N).fill(1);lh=new Uint8Array(N).fill(1);prot=new Uint8Array(N);litter=new Uint8Array(N);graf=new Uint8Array(N);cons=new Uint8Array(N);pz=new Uint8Array(N);xr=new Uint8Array(N);bt=new Int32Array(N);her=new Uint8Array(N);rbn=new Uint8Array(N);rdv=new Uint8Array(N);hv=new Uint8Array(N);blds=[];
 st={money:50000,month:0,tax:9,taxF:9,speed:0,peak:0,news:[],pop:0,happy:50,lastIn:0,lastOut:0,seen:{}};
 genTerrain();genElev();
 const nf=Math.round(9*N/1320);for(let f=0;f<nf;f++){const cx=Math.random()*COLS,cy=Math.random()*ROWS,r=2+Math.random()*3.5;
  for(let y=Math.max(0,cy-r|0);y<=Math.min(ROWS-1,cy+r);y++)for(let x2=Math.max(0,cx-r|0);x2<=Math.min(COLS-1,cx+r);x2++){const i=y*COLS+x2;if(!ter[i]&&Math.hypot(x2-cx,y-cy)<r&&Math.random()<.75)tree[i]=1}}
 st.origTree=[...tree];
 news('Welcome to Tinytown! Start with a road, some homes and a power zone.');
}
const T=(x,y)=>x<0||y<0||x>=COLS||y>=ROWS?-1:y*COLS+x;
// water: a sea coast on one side, a winding river (sometimes with a branch), lakes and ponds; every map is different
let RV=null; /* while a valley is made: 1 on river squares */
function genTerrain(){HF=hillField();RV=new Uint8Array(N);let RIV=0;const hAt=(x,y)=>HF[clamp(Math.floor(y),0,ROWS-1)*COLS+clamp(Math.floor(x),0,COLS-1)];const R=Math.random,W=(x,y)=>{const i=T(x,y);if(i>=0){if(RIV&&!ter[i])RV[i]=1;ter[i]=1}},disc=(cx,cy,r)=>{for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++)if(Math.hypot(x+.5-cx,y+.5-cy)<=r)W(x,y)};
 for(let tries=0;tries<20;tries++){ter.fill(0);RV.fill(0);
  const side=R()<.8?(R()*4|0):-1,L=side%2?ROWS:COLS,ph=R()*9,ph2=R()*9,dep=[];
  let drift=0;for(let k=0;k<L;k++){drift=drift*.9+(R()-.5)*1.1;dep.push(side<0?0:Math.max(5,10+3.5*Math.sin(k*.11+ph)+1.8*Math.sin(k*.33+ph2)+drift*1.6))}
  if(side>=0)for(let k=0;k<L;k++)for(let j=0;j<dep[k];j++){if(side===0)W(k,j);else if(side===1)W(COLS-1-j,k);else if(side===2)W(k,ROWS-1-j);else W(j,k)}
  // bays and inlets along the coast
  if(side>=0)for(let b=0;b<3+(R()*3|0);b++){const k=4+R()*(L-8),r=2+R()*3,d=dep[k|0]+r*.6;const [cx,cy]=side===0?[k,d]:side===1?[COLS-d,k]:side===2?[k,ROWS-d]:[d,k];disc(cx,cy,r)}
  // river: one main channel from a far edge to the coast (or across the map), wider as it goes downstream.
  // Near the sea it may split into a small delta. No tributaries.
  {const out=(x,y)=>x<-2||y<-2||x>COLS+1||y>ROWS+1;
   const from=side<0?(R()*4|0):(side+2)%4,st0=k=>{const u=.2+k*.6/7;return from===0?hAt(COLS*u,0):from===1?hAt(COLS-1,ROWS*u):from===2?hAt(COLS*u,ROWS-1):hAt(0,ROWS*u)};let t0=.2+R()*.6,lo=9;for(let k=0;k<8;k++){const v=st0(k)+R()*.15;if(v<lo){lo=v;t0=.2+k*.6/7}}let x,y;
   if(from===0){x=COLS*t0;y=-1}else if(from===1){x=COLS;y=ROWS*t0}else if(from===2){x=COLS*t0;y=ROWS}else{x=-1;y=ROWS*t0}
   const tx=side===0||(side<0&&from===2)?COLS*(.2+R()*.6):side===2||(side<0&&from===0)?COLS*(.2+R()*.6):from===1?-2:COLS+1,
    ty=side===0?-2:side===2?ROWS+1:side<0&&from===0?ROWS+1:side<0&&from===2?-2:ROWS*(.2+R()*.6),
    TX=side===1?COLS+1:side===3?-2:tx,TY=side===1||side===3?ROWS*(.2+R()*.6):ty;
   const pts=[];let a=Math.atan2(TY-y,TX-x),wob=0;
   for(let k=0;k<1400&&!out(x,y);k++){const want=Math.atan2(TY-y,TX-x);wob+=(R()-.5)*.35;wob*=.94;a+=((want-a+Math.PI*3)%(Math.PI*2)-Math.PI)*.06+wob*.12;
    {const gx=(hAt(x+1.5,y)-hAt(x-1.5,y))/3,gy=(hAt(x,y+1.5)-hAt(x,y-1.5))/3,gm=Math.hypot(gx,gy);if(gm>.005){const da=Math.atan2(-gy,-gx);a+=((da-a+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(.14,gm*1.8)}} /* water runs around hills, not over them */
    {const e0=Math.min(x,y,COLS-x,ROWS-y);if(e0<10&&e0>0&&Math.hypot(TX-x,TY-y)>16){const ia=Math.atan2(ROWS/2-y,COLS/2-x);a+=((ia-a+Math.PI*3)%(Math.PI*2)-Math.PI)*.045*(10-e0)/10}} /* and keeps off the map edges */
    {const nx=x+Math.cos(a)*.35,ny=y+Math.sin(a)*.35;const ed=(p,q)=>Math.min(p,q,COLS-p,ROWS-q);if(k>12&&ed(nx,ny)<1.5&&ed(nx,ny)<ed(x,y)&&Math.hypot(TX-nx,TY-ny)>10){a=want;continue} /* stays on the map until it reaches the coast */}
    x+=Math.cos(a)*.35;y+=Math.sin(a)*.35;pts.push([x,y,a])}
   const n=pts.length,w0=1.6+R()*.4,w1=3+R()*.5,wAt=f=>w0+(w1-w0)*f,sea0=pts.findIndex(([px,py])=>{const i=T(Math.floor(px),Math.floor(py));return i>=0&&ter[i]}),delta=side>=0&&sea0>60&&R()<.45?sea0-30-(R()*25|0):-1; /* a delta starts 10-20 squares before the sea */
   RIV=1;pts.forEach(([px,py],k)=>disc(px,py,delta>=0&&k>delta?wAt(k/n)*.72:wAt(k/n)));
   // delta: a second channel peels off near the mouth and reaches the sea on its own
   if(delta>=0){const [dx0,dy0,da]=pts[delta],sg=R()<.5?1:-1;let bx=dx0,by=dy0,ba=da+sg*.7,bw=wAt(delta/n)*.62;const dp=[];let ok=false;
    for(let k=0;k<200&&!out(bx,by);k++){const w2=Math.atan2(TY-by,TX-bx),gx=(hAt(bx+1.5,by)-hAt(bx-1.5,by))/3,gy=(hAt(bx,by+1.5)-hAt(bx,by-1.5))/3;
     ba+=((w2+sg*.35-ba+Math.PI*3)%(Math.PI*2)-Math.PI)*.05+(R()-.5)*.06;if(Math.hypot(gx,gy)>.005)ba+=((Math.atan2(-gy,-gx)-ba+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(.14,Math.hypot(gx,gy)*1.8);
     bx+=Math.cos(ba)*.35;by+=Math.sin(ba)*.35;dp.push([bx,by]);const i=T(Math.floor(bx),Math.floor(by));if(k>10&&i>=0&&ter[i]&&!pts.some(([qx,qy])=>Math.hypot(qx-bx,qy-by)<4)){ok=true;break}}
    if(ok)dp.forEach(([px,py])=>disc(px,py,bw))}RIV=0}
  // lakes: a wandering trail of round blobs of different sizes that leans downhill, so every lake has its own long, lobed shape; plus small ponds
  const lowSpot=()=>{let b=null,bv=9;for(let k=0;k<10;k++){const px=4+R()*(COLS-8),py=4+R()*(ROWS-8),v=hAt(px,py);if(v<bv){bv=v;b=[px,py]}}return b};
  /* the wetter the valley (Water slider), the better the odds of more and bigger lakes; each lake still rolls its own dice */
  const wf=clamp(((GENW??.22)-.1)/.3,0,1);let lakes=R()<.25*(1-wf)?0:1;for(let e=0;e<4;e++)if(R()<.12+wf*.5)lakes++;
  const dry=(px,py,r)=>{for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){const i=T(Math.floor(px)+a,Math.floor(py)+b);if(i>=0&&ter[i])return false}return true},lakeSpot=()=>{let b=null,bv=9;for(let k=0;k<40;k++){const px=5+R()*(COLS-10),py=5+R()*(ROWS-10);if(!dry(px,py,7))continue;const v=hAt(px,py);if(v<bv){bv=v;b=[px,py]}}return b||lowSpot()};
  for(let l=0;l<lakes;l++){let [x,y]=lakeSpot(),a=R()*6.283;const steps=3+(R()*(7+wf*9)|0),big=(1.1+R()*1.5)*(1+wf*R()*.9);
   for(let s=0;s<steps;s++){disc(x,y,big*(.45+R()*.8));if(R()<.3)disc(x+(R()-.5)*3,y+(R()-.5)*3,.8+R()*1.2); /* a side bay now and then */
    let ba=a,bh=9;for(const t of [-.9,-.3,.3,.9]){const c=a+t+(R()-.5)*.5,h=hAt(x+Math.cos(c)*2,y+Math.sin(c)*2)+R()*.08;if(h<bh){bh=h;ba=c}}a=ba;
    const d=1.1+R()*1.4;x=clamp(x+Math.cos(a)*d,2,COLS-3);y=clamp(y+Math.sin(a)*d,2,ROWS-3)}}
  for(let p=0;p<2+(R()*4|0);p++){const [px,py]=lowSpot();disc(px,py,.7+R()*.6)}
  fixWater(ter,null,COLS,ROWS);let n=0;for(let i=0;i<N;i++)n+=ter[i];if(GENW!=null||n<N*.4&&n>N*.08)break}if(GENW!=null)waterTo(GENW);roughShore();RV=null}
/* bring the water to a chosen share of the map: too much, and the squares nearest the shore dry up first (streams and ponds go before the sea);
   too little, and the sea, lakes and river spread into the lowest ground next to them */
/* sea and lake shores get a ragged edge of coves and points; river banks (and 2 squares around them) are left smooth */
function roughShore(){const R=Math.random,wv=[0,1,2,3].map(()=>{const a=R()*6.283,f=.35+R()*.5;return [Math.cos(a)*f,Math.sin(a)*f,R()*6.283]}),nz=new Float32Array(N),nearR=new Uint8Array(N);
 for(let i=0;i<N;i++){const x=i%COLS,y=(i/COLS)|0;let v=0;for(const [fx,fy,ph] of wv)v+=Math.sin(x*fx+y*fy+ph);nz[i]=v/2;if(RV[i])for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const j=T(x+a,y+b);if(j>=0)nearR[j]=1}}
 for(let pass=0;pass<2;pass++){const nt=ter.slice();for(let i=0;i<N;i++){if(nearR[i])continue;const x=i%COLS,y=(i/COLS)|0;let c=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const j=T(x+a,y+b);c+=j<0?ter[i]:ter[j]}
  if(c>0&&c<9)nt[i]=c+nz[i]*1.7+(R()-.5)*.9>4.5?1:0}ter.set(nt)}fixWater(ter,null,COLS,ROWS)}
function waterTo(p){const R=Math.random,tN=Math.round(N*p),D2=Math.SQRT2;
 /* smooth random patterns over the map, values about -4..4 */
 const wave=()=>{const wv=[0,1,2,3].map(()=>{const a=R()*6.283,f=.18+R()*.35;return [Math.cos(a)*f,Math.sin(a)*f,R()*6.283]}),z=new Float32Array(N);
  for(let i=0;i<N;i++){const x=i%COLS,y=(i/COLS)|0;let v=0;for(const [fx,fy,ph] of wv)v+=Math.sin(x*fx+y*fy+ph);z[i]=v}return z},NZ=wave(),NL=wave(),NB=wave(),u=v=>clamp((v+4)/8,0,1);
 /* distance to the nearest square of a kind, counting diagonal steps as 1.41, in two sweeps over the map: round shores, not diamonds */
 const dist=src=>{const d=new Float32Array(N).fill(1e9);for(let i=0;i<N;i++)if(src(i))d[i]=0;const at=(x,y)=>x<0||y<0||x>=COLS||y>=ROWS?1e9:d[y*COLS+x];
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const i=y*COLS+x;d[i]=Math.min(d[i],at(x-1,y)+1,at(x,y-1)+1,at(x-1,y-1)+D2,at(x+1,y-1)+D2)}
  for(let y=ROWS-1;y>=0;y--)for(let x=COLS-1;x>=0;x--){const i=y*COLS+x;d[i]=Math.min(d[i],at(x+1,y)+1,at(x,y+1)+1,at(x+1,y+1)+D2,at(x-1,y+1)+D2)}return d};
 /* lakes (water off the map edge and away from the river) stay lakes when the water rises: a lake grows a little, by a random amount from place
    to place, and the sea and the river stop short of it, so a band of land 3 to 8 squares wide (also changing from place to place) stays around it */
 let lakeD=null,seaD=null;{let n=0;for(let i=0;i<N;i++)n+=ter[i];if(n<tN){const lk=new Uint8Array(N),seen=new Uint8Array(N);
  for(let i=0;i<N;i++)if(ter[i]&&!seen[i]){const q=[i],part=[];let open=false;seen[i]=1;while(q.length){const j=q.pop(),x=j%COLS,y=(j/COLS)|0;part.push(j);if(RV[j]||x<2||y<2||x>=COLS-2||y>=ROWS-2)open=true;
    for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const k=T(x+a,y+b);if(k>=0&&ter[k]&&!seen[k]){seen[k]=1;q.push(k)}}}if(!open)for(const j of part)lk[j]=1}
  lakeD=dist(i=>lk[i]);seaD=dist(i=>ter[i]&&!lk[i])}}
 const lakeOK=(i,pass)=>{if(!lakeD||lakeD[i]>=1e9||pass>1)return true; /* the last round may use the land kept around lakes, if the valley still needs water */
  const reach=1+u(NL[i])*6,band=3.5+u(NB[i])*4.5,x=i%COLS,y=(i/COLS)|0;return lakeD[i]<seaD[i]?lakeD[i]<=reach&&x>=3&&y>=3&&x<COLS-3&&y<ROWS-3:lakeD[i]>=reach+band};
 for(let pass=0;pass<3;pass++){let n=0;for(let i=0;i<N;i++)n+=ter[i];if(Math.abs(n-tN)<N*.005)break;
 /* rising water floods the lowest ground: past 5 squares from the shore only the height of the land (and a smooth random pattern of dips) counts,
    so the land left over is hills and rises, not even strips between two shores. The distance to river water is kept apart, so a river widens evenly along both banks */
 const grow=n<tN,d=grow?dist(i=>ter[i]&&!RV[i]):dist(i=>!ter[i]),dR=grow?dist(i=>RV[i]):null;
 const L=[];for(let i=0;i<N;i++)if(grow?!ter[i]:ter[i])L.push([grow?Math.min(Math.min(d[i],5)+HF[i]*4+NZ[i]*1.6+R()*1.2,dR[i]*1.15+HF[i]*1.5+R()*.12):RV[i]?d[i]+R()*.1:d[i]+NZ[i]*.8+R()*.9,i]);L.sort((a,b)=>a[0]-b[0]);
 for(let k=0,m=0;m<Math.abs(n-tN)&&k<L.length;k++){const i=L[k][1];if(grow&&!lakeOK(i,pass))continue;ter[i]=grow?1:0;m++;if(grow&&dR[i]<d[i])RV[i]=1}
 /* no thin walls: land 1 or 2 squares wide with water on both sides goes under */
 if(grow)for(let rep=0;rep<2;rep++){const thin=[];for(let i=0;i<N;i++){if(ter[i])continue;const x=i%COLS,y=(i/COLS)|0;
  for(const [a,b] of [[1,0],[0,1],[1,1],[1,-1]]){let r=1,ok=true;for(const s of [1,-1]){let k=1;for(;k<=2;k++){const j=T(x+a*s*k,y+b*s*k);if(j<0){ok=false;break}if(ter[j])break;r++}if(k>2)ok=false}if(ok&&r<=2){thin.push(i);break}}}
  for(const i of thin)ter[i]=1}fixWater(ter,null,COLS,ROWS)}}


// ---- hills: terraces of flat ground joined by slopes, plus a few rocky peaks ----
// a square is flat when its four corners sit at its own level; corners take the lowest of the squares around them,
// so the square on the high side of a level change becomes the slope. Only flat squares take zones and buildings.
const EHK=.45; // height of one level, in tiles
function hillsPrep(){CORN=new Uint8Array((COLS+1)*(ROWS+1));FLAT=new Uint8Array(N);MAXE=0;
 for(let y=0;y<=ROWS;y++)for(let x=0;x<=COLS;x++){let m=99;for(const [a,b] of [[x-1,y-1],[x,y-1],[x-1,y],[x,y]]){const i=T(a,b);if(i>=0)m=Math.min(m,elev[i])}CORN[y*(COLS+1)+x]=m===99?0:m}
 for(let i=0;i<N;i++){const x=i%COLS,y=(i/COLS)|0,e=elev[i],C1=COLS+1;MAXE=Math.max(MAXE,e);
  FLAT[i]=e<4&&CORN[y*C1+x]===e&&CORN[y*C1+x+1]===e&&CORN[(y+1)*C1+x]===e&&CORN[(y+1)*C1+x+1]===e?1:0}}
let HF=null,GENW=null,GENH=null; /* for a new map: share of the map that is water and share of the land that is hilly (null: the valley decides) */
function hillField(){const R=Math.random,f=new Float32Array(N);
 const add=(cx,cy,r,amp)=>{for(let y=Math.max(0,cy-r*2|0);y<Math.min(ROWS,cy+r*2);y++)for(let x=Math.max(0,cx-r*2|0);x<Math.min(COLS,cx+r*2);x++){const d=Math.hypot(x+.5-cx,y+.5-cy)/r;f[y*COLS+x]+=amp*Math.exp(-d*d)}};
 // each hill is a cluster of stretched, turned bumps, and a layer of rolling noise breaks up the outlines
 const addE=(cx,cy,rx,ry,th,amp)=>{const co=Math.cos(th),si=Math.sin(th),rr=Math.max(rx,ry)*2;for(let y=Math.max(0,cy-rr|0);y<Math.min(ROWS,cy+rr);y++)for(let x=Math.max(0,cx-rr|0);x<Math.min(COLS,cx+rr);x++){const dx=x+.5-cx,dy=y+.5-cy,u=(dx*co+dy*si)/rx,v=(-dx*si+dy*co)/ry,i=y*COLS+x;f[i]=Math.max(f[i],amp*Math.exp(-(u*u+v*v)))}}; /* bumps merge rather than pile up */
 const nh=1+Math.round(N/1400);for(let k=0;k<nh;k++){const cx=-6+R()*(COLS+12),cy=-6+R()*(ROWS+12),amp=1.3+R()*1.3,th0=R()*Math.PI,nb=3+(R()*3|0);
  for(let j=0;j<nb;j++){const d=R()*12,t2=R()*Math.PI*2,th=th0+(R()-.5)*1.4,rl=8+R()*9;addE(cx+Math.cos(t2)*d,cy+Math.sin(t2)*d,rl,rl*(.35+R()*.45),th,amp*(.7+R()*.35))}}
 const vnoise=sc=>{const gw=Math.ceil(COLS/sc)+2,gh=Math.ceil(ROWS/sc)+2,gv=Array.from({length:gw*gh},()=>R()),sm=t=>t*t*(3-2*t);return (x,y)=>{const fx=x/sc,fy=y/sc,ix=fx|0,iy=fy|0,tx=sm(fx-ix),ty=sm(fy-iy),g=(a,b)=>gv[(iy+b)*gw+ix+a];return (g(0,0)*(1-tx)+g(1,0)*tx)*(1-ty)+(g(0,1)*(1-tx)+g(1,1)*tx)*ty}};
 {const n1=vnoise(14),n2=vnoise(7);for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const i=y*COLS+x,v=(n1(x,y)-.5)*1.1+(n2(x,y)-.5)*.5;f[i]=Math.max(0,f[i]+v*Math.min(.8,f[i]*1.1+.15))}}
 // blur the field: smooth terrace edges mean fewer slope squares
 for(let p=0;p<3;p++){const g=Float32Array.from(f);for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){let t=0,n=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const k=T(x+a,y+b);if(k>=0){t+=g[k];n++}}f[y*COLS+x]=t/n}}
 const np=1+(R()*3|0);for(let k=0;k<np;k++){const side=R()*4|0,u=R(),m=-2+R()*10;const [cx,cy]=side===0?[8+u*(COLS-16),m]:side===1?[COLS-m,8+u*(ROWS-16)]:side===2?[8+u*(COLS-16),ROWS-m]:[m,8+u*(ROWS-16)];add(cx,cy,2.8+R()*1.4,4.9+R()*.9)}
 return f}
function genElev(){const R=Math.random,f=HF&&HF.length===N?HF:hillField();elev.fill(0);
 // distance to water keeps valleys low
 const dw=new Int16Array(N).fill(999),q=[];for(let i=0;i<N;i++)if(ter[i]){dw[i]=0;q.push(i)}
 for(let h=0;h<q.length;h++){const j=q[h],x=j%COLS,y=(j/COLS)|0;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=T(x+a,y+b);if(k>=0&&dw[k]>dw[j]+1){dw[k]=dw[j]+1;q.push(k)}}}
 /* a chosen hill amount scales the hills until about that share of the land is raised */
 let hs=1;if(GENH!=null){const land=[];for(let i=0;i<N;i++)if(!ter[i])land.push(i);const want=GENH*land.length,cnt=s=>{let c=0;for(const i of land)if(Math.min(Math.floor(f[i]*s),dw[i]-2)>=1)c++;return c};
  if(want<1)hs=0;else{let lo=0,hi=6;for(let k=0;k<20;k++){const m=(lo+hi)/2;if(cnt(m)<want)lo=m;else hi=m}hs=hi}}
 for(let i=0;i<N;i++){elev[i]=ter[i]?0:Math.max(0,Math.min(5,Math.floor(f[i]*hs),dw[i]-2))}
 for(let ch=1,g=0;ch&&g<12;g++){ch=0;for(let i=0;i<N;i++){const x=i%COLS,y=(i/COLS)|0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const k=T(x+a,y+b);if(k>=0&&elev[i]>elev[k]+1){elev[i]=elev[k]+1;ch=1}}}}
 hillsPrep();for(let i=0;i<N;i++){if(ter[i])continue;if(elev[i]>=4)tree[i]=0;else if(!FLAT[i]&&R()<.4)tree[i]=1}}
const LVC=['#b9c46b','#b1c066','#a8b963','#9fb064','#a9a48f','#c9c7bb'];
const hz=i=>elev&&i>=0?elev[i]*S*EHK:0;
function tileG(i){if(i<0||!elev||!FLAT||!elev[i]&&FLAT[i])return VG;const V=VG;
 if(FLAT[i])return [V[0],V[1],V[2],V[3],V[4],V[5]-elev[i]*S*EHK*ZK];
 const x=i%COLS,y=(i/COLS)|0,C1=COLS+1,E=S*EHK,h00=CORN[y*C1+x]*E,h10=CORN[y*C1+x+1]*E,h01=CORN[(y+1)*C1+x]*E,h11=CORN[(y+1)*C1+x+1]*E;
 const gx=((h10-h00)+(h11-h01))/(2*S),gy=((h01-h00)+(h11-h10))/(2*S),zm=(h00+h10+h01+h11)/4,cx=(x+.5)*S,cy=(y+.5)*S;
 return [V[0],V[1]-ZK*gx,V[2],V[3]-ZK*gy,V[4],V[5]-ZK*(zm-gx*cx-gy*cy)]}
const atT=(c,i)=>{setG(tileG(i));setM(c,GM)};
function edgeWall(c,i){const x=i%COLS,y=(i/COLS)|0,C1=COLS+1,E=S*EHK;setG(VG);setM(c,SCR);
 for(const [on,x1,y1,x2,y2,nx,ny] of [[y===0,x,y,x+1,y,0,-1],[x===COLS-1,x+1,y,x+1,y+1,1,0],[y===ROWS-1,x+1,y+1,x,y+1,0,1],[x===0,x,y+1,x,y,-1,0]]){
  if(!on||VG[1]*nx+VG[3]*ny<=.001)continue;const h1=CORN[y1*C1+x1]*E,h2=CORN[y2*C1+x2]*E;if(!h1&&!h2)continue;
  poly(c,[P(x1*S,y1*S,0),P(x2*S,y2*S,0),P(x2*S,y2*S,h2),P(x1*S,y1*S,h1)],shade('#a07a52',nx+ny>0?-.06:.04))}}
function slopeGround(c,i){const x=i%COLS,y=(i/COLS)|0,C1=COLS+1,E=S*EHK,px=x*S,py=y*S,a=CORN[y*C1+x],b=CORN[y*C1+x+1],d=CORN[(y+1)*C1+x],e=CORN[(y+1)*C1+x+1];
 setG(VG);setM(c,SCR);const top=Math.max(a,b,d,e),col=tc_(top>=4?LVC[Math.min(5,top)]:'#a39d5c'),dzx=(b+e-a-d)/2,dzy=(d+e-a-b)/2;
 const A=P(px,py,a*E),B2=P(px+S,py,b*E),D2=P(px,py+S,d*E),E2=P(px+S,py+S,e*E);
 const sh=clamp(.2*dzx-.22*dzy-.06,-.38,.2),f=shade(col,sh);c.lineJoin='round';c.strokeStyle=f;c.lineWidth=.8;poly(c,[A,B2,E2,D2],f);c.beginPath();c.moveTo(...A);c.lineTo(...B2);c.lineTo(...E2);c.lineTo(...D2);c.closePath();c.stroke();
 // downhill hatch marks: the usual map sign for a slope, so steep (unbuildable) ground stands out
 const gl=Math.hypot(dzx,dzy);if(S<6||!gl)return;const ux=-dzx/gl,uy=-dzy/gl,zt=(u,v)=>(a*(1-u)*(1-v)+b*u*(1-v)+d*(1-u)*v+e*u*v)*E;
 c.strokeStyle=shade(f,-.22);c.lineWidth=Math.max(1,S*.045);c.lineCap='round';c.beginPath();
 for(const o of [-.28,0,.28]){const u0=.5-ux*.2-uy*o,v0=.5-uy*.2+ux*o,u1=u0+ux*.34,v1=v0+uy*.34;if(Math.min(u0,v0,u1,v1)<.04||Math.max(u0,v0,u1,v1)>.96)continue;
  c.moveTo(...P(px+u0*S,py+v0*S,zt(u0,v0)));c.lineTo(...P(px+u1*S,py+v1*S,zt(u1,v1)))}c.stroke();c.lineCap='butt'}