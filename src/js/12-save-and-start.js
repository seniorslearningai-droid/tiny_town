/* ---------- speed, save, new ---------- */
function setSpeed(v){v=v===2?1:v===4?3:v; /* only Pause, 1x and 10x */st.speed=v;document.querySelectorAll('.speed button[data-sp]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.sp===v))}
document.querySelector('.speed').onclick=e=>{const b=e.target.closest('button');if(b)setSpeed(+b.dataset.sp)};
const KEY='tinytown-v1' /* older versions kept the current city here */,IDX='tt-index',CUR='tt-current',CK=n=>'tt-city:'+n;
function snap(){const L={ter,tree,kind,zt,lv,tech,bid,fam,aban,pline,den,age,lw,lh,cons,pz,xr,bt,her,rbn,rdv,hv,charred,el:elev},d={v:2,sz:1,cols:COLS,rows:ROWS,st,blds};for(const k in L)d[k]=pk(L[k]);d.anc=pk(Array.from(anc,(x,i)=>x-i));return JSON.stringify(d)}
/* ---- saved cities: each city is kept under its own name, with a small list of names for the Save and load window ---- */
const cleanName=n=>String(n||'').replace(/[^A-Za-z0-9 '_-]+/g,'').replace(/\s+/g,' ').trim().slice(0,40);
const idx=()=>{try{return JSON.parse(localStorage.getItem(IDX))||[]}catch(e){return []}};
function setIdx(L){try{localStorage.setItem(IDX,JSON.stringify(L));return true}catch(e){return false}}
const hasCity=n=>idx().some(c=>c.name.toLowerCase()===String(n).toLowerCase());
let FULLWARN=0;
function writeCity(name,data,meta){try{localStorage.setItem(CK(name),data)}catch(e){if(Date.now()-FULLWARN>60000){FULLWARN=Date.now();toast('Browser storage is full, so the city could not be saved. Delete an old city in Cities, or download this one as a file.')}return false}
 const L=idx().filter(c=>c.name!==name);L.unshift({name,at:Date.now(),...meta});setIdx(L);return true}
const num0=v=>typeof v==='number'&&isFinite(v)?v:0;
function cityMeta(d){return {pop:Math.max(0,Math.round(num0(d.st?.pop))),month:Math.max(0,Math.round(num0(d.st?.month))),cols:num0(d.cols)||44,rows:num0(d.rows)||30}}
function delCity(n){localStorage.removeItem(CK(n));setIdx(idx().filter(c=>c.name!==n))}
/* cities saved by older versions sit in one big list; move each into its own place once */
function migrate(){try{const old=JSON.parse(localStorage.getItem('tinytown-cities'));if(!Array.isArray(old))return;const L=idx();
 let skip=0;for(const c of old){if(!isObj(c))continue;const nm=cleanName(c.name)||'Old city';if(L.some(x=>x.name===nm))continue;let d;try{d=parseSave(c.data);checkCity(d)}catch(e){skip++;continue}try{localStorage.setItem(CK(nm),c.data)}catch(e){skip++;continue}L.push({name:nm,at:num0(c.at)||Date.now(),...cityMeta(d)})}
 L.sort((a,b)=>b.at-a.at);if(setIdx(L)&&!skip)localStorage.removeItem('tinytown-cities')}catch(e){}}
/* the city being played saves itself under its name every 10 seconds, when the tab is hidden, and before another city opens */
function save(){if(NOSAVE||!st.name)return false;const ok=writeCity(st.name,snap(),{pop:st.pop,month:st.month,cols:COLS,rows:ROWS});$('#cityName').textContent=st.name+(ok?'':' ⚠ not saved');$('#cityName').classList.toggle('unsaved',!ok);if(ok){LASTSAVE=Date.now();try{localStorage.setItem(CUR,st.name);localStorage.removeItem(KEY)}catch(e){}}return ok}
let LASTSAVE=0;
/* step 2 of reading a save: the city's numbers and buildings. Only fields the game knows are kept, each checked for its type and range */
const BIN=['homes','sales','offices','cprop','industry','tourism','exports','power','business'],BOUT=['services','staff','utilRun','roads','heritage','loans'],BADKEY=new Set(['__proto__','constructor','prototype']);
function checkCity(d){const s=d.st,n=d.cols*d.rows,o={},bad=w=>{throw SE('This city is damaged ('+w+').')},isN=(v,lo,hi)=>typeof v==='number'&&isFinite(v)&&v>=lo&&v<=hi;
 if(!isN(s.money,-1e15,1e15))bad('money');if(!Number.isInteger(s.month)||s.month<0||s.month>1e7)bad('date');o.money=s.money;o.month=s.month;
 for(const [k,lo,hi] of [['tax',0,100],['taxF',0,100],['peak',0,1e9],['pop',0,1e9],['happy',-1000,1000],['debtM',0,1e7],['dodge',0,10]])if(s[k]!=null){if(!isN(s[k],lo,hi))bad(k);o[k]=s[k]}
 for(const k of Object.keys(s))if(/^last[A-Za-z0-9]{1,20}$/.test(k)&&s[k]!=null){if(!isN(s[k],-1e15,1e15))bad(k);o[k]=s[k]}
 if(s.name!=null){if(typeof s.name!=='string')bad('name');o.name=cleanName(s.name)}
 if(typeof s.why==='string'&&/^[A-Za-z ]{1,40}$/.test(s.why))o.why=s.why;
 o.seen={};if(s.seen!=null){const ks=Object.keys(s.seen);if(ks.length>1000)bad('progress');for(const k of ks)if(/^[A-Za-z0-9_]{1,40}$/.test(k)&&!BADKEY.has(k)&&s.seen[k])o.seen[k]=1}
 o.news=[];if(Array.isArray(s.news))for(const e of s.news.slice(0,6))if(Array.isArray(e)&&Number.isInteger(e[0])&&e[0]>=0&&typeof e[1]==='string')o.news.push([e[0],e[1].slice(0,300)]);
 o.origTree=Array.from(s.origTree);
 if(s.loans!=null){if(!Array.isArray(s.loans)||s.loans.length>10)bad('loans');o.loans=s.loans.map(l=>{if(!isObj(l)||!Number.isInteger(l.left)||l.left<1||l.left>120||!isN(l.pay,0,1e6))bad('loans');return {left:l.left,pay:l.pay}})}
 if(isObj(s.budget)&&isObj(s.budget.inc)&&isObj(s.budget.cost)){const pick=(src,keys)=>{const r={};for(const k of keys)if(src[k]!=null){if(!isN(src[k],-1e15,1e15))bad('budget');r[k]=src[k]}return r};o.budget={inc:pick(s.budget.inc,BIN),cost:pick(s.budget.cost,BOUT)}}
 if(isObj(s.hiD)){o.hiD={1:0,2:0};for(const z of [1,2])if(s.hiD[z]!=null){if(!isN(s.hiD[z],0,1e6))bad('demand');o.hiD[z]=s.hiD[z]}}
 const bl=d.blds.map(b=>{if(b===null)return null;const t=b.t;if(typeof t!=='string'||!Object.hasOwn(B,t))bad('a building');const r={t};
  for(const [k,lo,hi] of [['x',0,d.cols-1],['y',0,d.rows-1],['s',1,Math.max(8,B[t].s)]])if(Number.isInteger(b[k])&&b[k]>=lo&&b[k]<=hi)r[k]=b[k];else bad('a building');
  if(b.born!=null){if(!isN(b.born,-1e7,1e7))bad('a building');r.born=b.born}if(b.stage!=null){if(!Number.isInteger(b.stage)||b.stage<0||b.stage>20)bad('a building');r.stage=b.stage}
  if(b.pk!=null){if(b.pk!==0&&b.pk!==1)bad('a building');r.pk=b.pk}for(const k of ['pow','pier'])if(b[k]!=null){if(typeof b[k]!=='boolean')bad('a building');r[k]=b[k]}return r});
 for(let i=0;i<n;i++){const v=d.bid[i];if(v>=bl.length)bad('a building');if(v>=0&&!bl[v])d.bid[i]=-1}
 return {st:o,blds:bl}}
let LOADERR='';
const errText=e=>e instanceof SaveError?e.message:'This city could not be read. It may be damaged.';
function loadData(text){try{const d=parseSave(text);if(d.cols!==COLS||d.rows!==ROWS)throw SE('The map size of this city does not match.');const c=checkCity(d);
 fresh();st=Object.assign(st,c.st);if(c.st.taxF==null)st.taxF=st.tax;
 ter.set(d.ter);elev.fill(0);if(d.el)elev.set(d.el);hillsPrep();tree.set(d.tree);kind.set(d.kind);zt.set(d.zt);lv.set(d.lv);tech.set(d.tech);bid.set(d.bid);fam.set(d.fam);if(d.den)den.set(d.den);if(d.aban)aban.set(d.aban);if(d.pline)pline.set(d.pline);else for(let i=0;i<N;i++)if(kind[i]===1)pline[i]=1; // older saves: lines along every road
if(d.age)age.set(d.age);if(d.anc){anc.set(d.anc);lw.set(d.lw);lh.set(d.lh)}if(d.cons)cons.set(d.cons);if(d.pz){
 // Old sewage (10) and garbage (11) tiles now form a single Waste district.
 pz.set(d.pz);for(let i=0;i<N;i++)if(pz[i]===10)pz[i]=11;
}if(d.xr)xr.set(d.xr);if(d.her)her.set(d.her);if(d.rbn)rbn.set(d.rbn);if(d.rdv)rdv.set(d.rdv);if(d.hv)hv.set(d.hv);if(d.charred)charred.set(d.charred);if(d.bt)bt.set(d.bt);else for(let i=0;i<N;i++)bt[i]=st.month-Math.floor(hh(anc[i],610)*Math.min(age[i],900)); /* older saves: spread out when things were built */
blds=c.blds;for(const b of blds)if(b&&b.t==='restaurant'){b.t='park';b.stage=b.stage||1} /* restaurants are part of commercial zones now */
for(let i=0;i<N;i++)if(kind[i]===1)den[i]=0; /* avenues and highways are gone: they are plain roads now (an old highway is two roads side by side, so it stays a wide road) */
fixBlds();
LOADERR='';return true}catch(e){LOADERR=errText(e);return false}}
/* check a saved city before switching to it, so a damaged one never replaces the city being played */
function cityOk(name){try{const d=parseSave(localStorage.getItem(CK(name))||'');checkCity(d);return true}catch(e){toast(`Could not open "${name}". ${errText(e)}`);return false}}
setInterval(save,10000);addEventListener('visibilitychange',()=>{if(document.hidden)save()});addEventListener('pagehide',save);
/* switch to another saved city: the page reloads and opens it */
function openCity(name){NOSAVE=1;try{localStorage.setItem(CUR,name)}catch(e){}location.reload()}
function showCityName(){const n=st.name||'';$('#cityName').textContent=n;$('#cityName').hidden=!n;document.title=n?n+' · Tinytown':'Tinytown'}
/* every city needs a name before play starts; it is the name the city saves under */
let NAMEFN=null;
function askName(title,text,start,fn,o={}){if(!o.gen)$('#nOpen').hidden=true;$('#nT').textContent=title;$('#nP').textContent=text;$('#nName').value=start||'';$('#nErr').textContent='';NAMEFN=fn;
 $('#nGen').hidden=!o.gen;$('#nNo').hidden=!o.cancel;$('#nGo').textContent=o.gen?'Start building':'OK';$('#nameDlg').hidden=false;setTimeout(()=>{$('#nName').focus();$('#nName').select()},30)}
$('#nNo').onclick=()=>{$('#nameDlg').hidden=true;NAMEFN=null;clearTimeout(PREVT);if(PREVNAME){const t=localStorage.getItem(CK(PREVNAME));let d=null;try{d=JSON.parse(t)}catch(e){}if(d&&d.cols===COLS&&d.rows===ROWS&&loadData(t)){st.name=PREVNAME;init();showCityName()}else openCity(PREVNAME);PREVNAME=null}};
/* new valleys: the player picks how much of the map is water and how much of the land is hilly, or lets it be random */
const genSync=()=>{const r=$('#nR').checked;$('#nWv').textContent=r?'?':$('#nW').value+'%';$('#nHv').textContent=r?'?':$('#nH').value+'%';$('#nW').disabled=$('#nH').disabled=r};
/* the new valley is made as soon as the window opens and remade when the sliders move, so the player sees the map before building;
   Start building keeps exactly that valley. Cancel goes back to the city being played. */
let PREVNAME=null,PREVT=0;
function drawPreview(){const cv=$('#nMap');cv.width=COLS;cv.height=ROWS;const c=cv.getContext('2d'),w=1,h=1; /* one pixel per square, scaled up sharply */
 for(let i=0;i<N;i++){c.fillStyle=ter[i]?'#3a9ad9':tree[i]?'#4f9a3f':['#b9c46b','#a2b25a','#8c9d4e','#7a8a49','#8d8676','#b5b2a6'][elev[i]]||'#b9c46b';c.fillRect((i%COLS)*w,((i/COLS)|0)*h,Math.ceil(w),Math.ceil(h))}}
function genPreview(){clearTimeout(PREVT);PREVT=0;const r=$('#nR').checked;GENW=r?null:+$('#nW').value/100;GENH=r?null:+$('#nH').value/100;fresh();GENW=GENH=null;init();showCityName();drawPreview()}
const curSize=()=>{let b=0,bd=1e9;MSIZES.forEach((_,k)=>{const d=Math.abs(mapDims(k)[0]-COLS);if(d<bd){bd=d;b=k}});return b};
const sizeSync=()=>{const k=+$('#nS').value,[w,h]=mapDims(k);$('#nSv').textContent=w+'×'+h};
function sizeGo(){sizeSync();const [w,h]=mapDims(+$('#nS').value);if(w===COLS&&h===ROWS)return;
 try{sessionStorage.setItem('tt-new',JSON.stringify({w,h,s:+$('#nS').value,wt:+$('#nW').value,hl:+$('#nH').value,r:$('#nR').checked,name:$('#nName').value,prev:PREVNAME,first:!PREVNAME}))}catch(e){}NOSAVE=1;location.reload()}
$('#nS').oninput=sizeSync;$('#nS').onchange=sizeGo;
const previewSoon=()=>{genSync();clearTimeout(PREVT);PREVT=setTimeout(genPreview,180)};
$('#nW').oninput=$('#nH').oninput=$('#nR').onchange=previewSoon;$('#nAgain').onclick=genPreview;
function newCityDlg(first,prev){genSync();$('#nS').value=curSize();sizeSync();PREVNAME=prev!==undefined?prev:st.name||null;genPreview();const L=idx();$('#nOpen').hidden=!L.length;$('#nOpenL').innerHTML='';
 for(const c of L){const b=document.createElement('button');b.textContent=c.name;const sm=document.createElement('small');sm.textContent=' '+Math.max(0,Math.round(num0(c.pop))).toLocaleString()+' people';b.appendChild(sm);b.onclick=()=>{if(!cityOk(c.name))return;$('#nameDlg').hidden=true;if(st.name&&c.name!==st.name)save();openCity(c.name)};$('#nOpenL').appendChild(b)}
askName(first?'Welcome, mayor!':'Start a new city',(first?'Name your city and choose its valley. ':'Name the new city and choose its valley. ')+'The city saves itself under this name as you play.','',n=>{
  if(PREVT)genPreview();PREVNAME=null;st.name=n;init();save();showCityName();toast(`Welcome to ${n}! Start with a road, some homes and a power zone.`)},{gen:true,cancel:!first})}
function nameOk(n,except){if(!n)return 'Type a name for your city.';if(n.toLowerCase()!==String(except||'').toLowerCase()&&hasCity(n))return `You already have a city called "${n}". Pick another name.`;return ''}
$('#nGo').onclick=()=>{const n=cleanName($('#nName').value),err=nameOk(n,NAMEFN?.except);if(err){$('#nErr').textContent=err;$('#nName').focus();return}$('#nameDlg').hidden=true;const f=NAMEFN;NAMEFN=null;f?.(n)};
$('#nName').onkeydown=e=>{if(e.key==='Enter')$('#nGo').click()};
function nameNewCity(){askName('Name your city','Every city needs a name. Your city saves itself under this name as you play, and you can find it again under Cities.','',n=>{st.name=n;save();showCityName();toast(`Welcome to ${n}, mayor!`)})}
// ---- the Save and load window ----
const cityLine=c=>{const p=Math.max(0,Math.round(num0(c.pop))),m=Math.max(0,Math.round(num0(c.month)));return `${p.toLocaleString('en-US')} people · ${MON[m%12]} ${1900+Math.floor(m/12)} · ${num0(c.cols)}×${num0(c.rows)}`};
let CL=[];
const fmtAt=t=>new Date(num0(t)).toLocaleString(undefined,{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'});
function openCities(){save();$('#cities').hidden=false;const ul=$('#cList');CL=idx();ul.innerHTML='';
 $('#cCur').textContent=st.name||'';$('#cLast').textContent=LASTSAVE?'Saves itself as you play. Last saved '+fmtAt(LASTSAVE)+'.':'Not saved yet: the browser storage may be full.';
 const others=CL.filter(c=>c.name!==st.name);if(!others.length)ul.innerHTML='<li class="empty">No other saved cities yet.</li>';
 CL.forEach((c,k)=>{if(c.name===st.name)return;const li=document.createElement('li');
  li.innerHTML='<div><b></b><small></small></div><button data-a="load">Open</button><button data-a="del" title="Delete" aria-label="Delete">✕</button>';li.querySelector('b').textContent=c.name;li.querySelector('small').textContent=cityLine(c)+' · saved '+fmtAt(c.at);li.dataset.k=k;ul.append(li)})}
$('#citiesBtn').onclick=openCities;$('#cityName').onclick=openCities;$('#cClose').onclick=()=>$('#cities').hidden=true;
$('#cNow').onclick=()=>{if(save()){toast(`Saved "${st.name}".`);openCities()}};
$('#cRen').onclick=()=>{const old=st.name;$('#cities').hidden=true;askName('Rename your city','Pick a new name. The city keeps saving itself under the new name.',old,n=>{if(n===old)return;st.name=n;if(save())delCity(old);else st.name=old;showCityName();if(st.name===n)toast(`Renamed to "${n}".`)});NAMEFN.except=old};
$('#cList').onclick=e=>{const b=e.target.closest('button'),li=e.target.closest('li');if(!b||!li)return;const c=CL[+li.dataset.k];if(!c)return;
 if(b.dataset.a==='load'){if(!cityOk(c.name))return;save();openCity(c.name)}
 else{$('#cities').hidden=true;ask(`Delete "${c.name}"?`,'This city will be removed from this browser for good. Download it as a file first if you might want it back.','Delete',()=>{delCity(c.name);toast(`Deleted "${c.name}".`);openCities()})}};
// in the Claude viewer files go through its downloads capability; elsewhere a plain download link
let DL;const dlReady=window.claude?.use?window.claude.use('downloads').then(d=>DL=d).catch(()=>DL=null):Promise.resolve(DL=null);
$('#cExport').onclick=async()=>{const name=(cleanName(st.name)||'tinytown')+'.json',data=snap();
 if(window.claude?.use){await dlReady;if(DL){try{await DL.save({filename:name,data});toast('City file saved.')}catch(e){toast(e?.code==='declined'?'Download cancelled.':'Could not save the file here.')}return}}
 const u=URL.createObjectURL(new Blob([data],{type:'application/json'})),a=document.createElement('a');
 a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);toast('City file downloaded.')};
$('#cImport').onclick=()=>$('#cFile').click();
/* opening a file adds it to the saved cities under its own name (with a number added if that name is taken) and switches to it */
$('#cFile').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(f.size>SAVEMAX){toast('That file is too big to be a Tinytown city.');return}const r=new FileReader();r.onload=()=>{const text=String(r.result);let d;
  try{checkCity(parseSave(text));d=JSON.parse(text)}catch(err){toast(errText(err));return}
  const base=cleanName(d.st.name)||cleanName(f.name.replace(/\.json$/i,''))||'My city';let n=base,k=2;while(hasCity(n))n=`${base} (${k++})`;
  d.st.name=n;save();if(!writeCity(n,JSON.stringify(d),cityMeta(d)))return;openCity(n)};r.readAsText(f)};
// full screen: the real thing where the browser allows it; the side panel tucks away for a bigger map either way
// full screen hides only the browser's own bars; the side panel with demand always stays
function toggleFS(){if(document.fullscreenElement){document.exitFullscreen?.().catch(()=>{});return}
 const r=document.documentElement.requestFullscreen?.();if(!r){toast('Full screen is not available here.');return}
 r.catch(()=>toast('Full screen is blocked here. Open the game in its own browser tab to use it.'))}
$('#fsBtn').onclick=toggleFS;
document.addEventListener('fullscreenchange',()=>{const on=!!document.fullscreenElement;$('#fsBtn').setAttribute('aria-pressed',on);$('#fsBtn').title=on?'Exit full screen (F)':'Full screen (F)'});
let onYes=null;
function ask(title,text,yes,fn){$('#mT').textContent=title;$('#mP').textContent=text;$('#mYes').textContent=yes;onYes=fn;$('#modal').hidden=false;$('#mNo').focus()}
$('#mNo').onclick=()=>$('#modal').hidden=true;
$('#mYes').onclick=()=>{$('#modal').hidden=true;onYes?.()};
/* New city opens the New city window straight away: the city being played is saved first, and Cancel (or Escape) goes back to it */
$('#newBtn').onclick=()=>{save();newCityDlg(false)};
$('#restartBtn').onclick=()=>ask('Restart this city?','Everything you built will be cleared and your money reset to the start. You keep the same map.','Restart',()=>{
 const t0=ter.slice(),tr0=(st.origTree||tree).slice?Uint8Array.from(st.origTree||tree):tree.slice();const e0=elev.slice(),nm=st.name;fresh();st.name=nm;ter.set(t0);tree.set(tr0);elev.set(e0);hillsPrep();st.origTree=[...tr0];st.news=[];news('Back to the drawing board. Same valley, fresh start!');init();save();toast('City restarted.')});
$('#undoBtn').onclick=()=>undo();
function init(){undos=[];pre=null;clearHint();$('#undoBtn').disabled=true;
 for(let i=0;i<N;i++){const x=i%COLS,y=(i/COLS)|0;let w=0;for(let dy=-5;dy<=5;dy++)for(let dx=-5;dx<=5;dx++){const j=T(x+dx,y+dy);if(j>=0&&ter[j])w=Math.max(w,[1,1,.75,.55,.35,.18][Math.max(Math.abs(dx),Math.abs(dy))])}M.wnear[i]=ter[i]?0:w}
 M.crime.fill(0);$('#tax').value=st.tax;$('#taxV').textContent=st.tax+'%';setSpeed(st.speed);closeInspect();buildTools();dirty();advise()}
migrate();
if(_NEW){try{sessionStorage.removeItem('tt-new')}catch(e){}fresh()}
else{const cur=localStorage.getItem(CUR),t=cur&&localStorage.getItem(CK(cur));let bad='';
 if(t&&loadData(t))st.name=cur;else{if(t)bad=`Could not open "${cur}". ${LOADERR} It is still in Cities.`;const k=localStorage.getItem(KEY);if(!(k&&loadData(k)))fresh()}
 if(bad){try{localStorage.removeItem(CUR)}catch(e){}setTimeout(()=>toast(bad),600)}}
st.speed=0; // always open paused
/* after a reload the city opens where you left it: same spot, zoom, turn and flat view (kept per city, only for the city last played) */
if(!_NEW)try{const v=JSON.parse(localStorage.getItem('tt-view')||'null');if(v&&v.name===st.name&&[v.cx,v.cy,v.z,v.ang].every(Number.isFinite))VIEWR=v}catch(e){}
function saveView(){if(!(W>0&&S>0&&S0>0)||!st.name)return;setG(viewM());const w=unP(W/2,H/2);try{localStorage.setItem('tt-view',JSON.stringify({name:st.name,cx:w[0]/S,cy:w[1]/S,z:S/S0,ang:ANGT,flat:FLATV}))}catch(e){}}
addEventListener('pagehide',saveView);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveView()});
init();requestAnimationFrame(frame);showCityName();
/* a city from an older version gets a name; a brand new game starts by naming the city and choosing its valley */
if(_NEW){$('#nW').value=_NEW.wt;$('#nH').value=_NEW.hl;$('#nR').checked=!!_NEW.r;newCityDlg(!!_NEW.first,_NEW.prev||null);$('#nName').value=_NEW.name||''}
else if(!st.name){if(st.month>0||kind.some(k=>k)){let n='My city',k=2;while(hasCity(n))n='My city '+k++;askName('Name your city','Cities now save themselves under their own name. Give this one a name to keep playing.',n,n2=>{st.name=n2;save();showCityName();toast(`Saved as "${n2}".`)})}else newCityDlg(true)}
}