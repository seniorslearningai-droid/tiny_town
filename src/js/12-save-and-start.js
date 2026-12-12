/* ---------- speed, save, new ---------- */
function setSpeed(v){st.speed=v;document.querySelectorAll('.speed button[data-sp]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.sp===v))}
document.querySelector('.speed').onclick=e=>{const b=e.target.closest('button');if(b)setSpeed(+b.dataset.sp)};
const KEY='tinytown-v1';
function snap(){return JSON.stringify({cols:COLS,rows:ROWS,st,ter:[...ter],tree:[...tree],kind:[...kind],zt:[...zt],lv:[...lv],tech:[...tech],bid:[...bid],fam:[...fam],aban:[...aban],pline:[...pline],den:[...den],age:[...age],anc:[...anc],lw:[...lw],lh:[...lh],cons:[...cons],pz:[...pz],xr:[...xr],bt:[...bt],her:[...her],rbn:[...rbn],rdv:[...rdv],hv:[...hv],el:[...elev],blds})}
function save(){if(NOSAVE)return;try{localStorage.setItem(KEY,snap())}catch(e){}}
function load(){try{const d=growSave(JSON.parse(localStorage.getItem(KEY)));if(!d)return false;fresh();st=Object.assign(st,d.st);if(d.st.taxF==null)st.taxF=st.tax;
 ter.set(d.ter);elev.fill(0);if(d.el)elev.set(d.el);hillsPrep();tree.set(d.tree);kind.set(d.kind);zt.set(d.zt);lv.set(d.lv);tech.set(d.tech);bid.set(d.bid);fam.set(d.fam);if(d.den)den.set(d.den);if(d.aban)aban.set(d.aban);if(d.pline)pline.set(d.pline);else for(let i=0;i<N;i++)if(kind[i]===1)pline[i]=1; // older saves: lines along every road
if(d.age)age.set(d.age);if(d.anc){anc.set(d.anc);lw.set(d.lw);lh.set(d.lh)}if(d.cons)cons.set(d.cons);if(d.pz)pz.set(d.pz);if(d.xr)xr.set(d.xr);if(d.her)her.set(d.her);if(d.rbn)rbn.set(d.rbn);if(d.rdv)rdv.set(d.rdv);if(d.hv)hv.set(d.hv);if(d.bt)bt.set(d.bt);else for(let i=0;i<N;i++)bt[i]=st.month-Math.floor(hh(anc[i],610)*Math.min(age[i],900)); /* older saves: spread out when things were built */
blds=d.blds;for(const b of blds)if(b&&b.t==='restaurant'){b.t='park';b.stage=b.stage||1} /* restaurants are part of commercial zones now */
fixBlds();
return true}catch(e){return false}}
setInterval(save,10000);addEventListener('visibilitychange',()=>{if(document.hidden)save()});
// ---- named saves (kept in this browser) and save files ----
const SLOTS='tinytown-cities';
const slots=()=>{try{return JSON.parse(localStorage.getItem(SLOTS))||[]}catch(e){return []}};
function setSlots(L){try{localStorage.setItem(SLOTS,JSON.stringify(L));return true}catch(e){toast('Not enough browser storage. Delete an old city or download a file instead.');return false}}
const cleanName=n=>String(n||'').replace(/[^A-Za-z0-9 _-]+/g,'').trim().slice(0,60);
async function listCities(){return slots().map(c=>{let d={};try{d=JSON.parse(c.data)}catch(e){}return {name:c.name,at:c.at,pop:d.st?.pop||0,month:d.st?.month||0,cols:d.cols||44,rows:d.rows||30}})}
async function getCity(n){return slots().find(c=>c.name===n)?.data}
async function putCity(n,data){ const L=slots(),k=L.findIndex(c=>c.name===n),e={name:n,at:Date.now(),data};if(k>=0)L[k]=e;else L.unshift(e);return setSlots(L)}
async function delCity(n){setSlots(slots().filter(c=>c.name!==n))}
const cityLine=c=>`${(c.pop||0).toLocaleString('en-US')} people · ${MON[(c.month||0)%12]} ${1900+Math.floor((c.month||0)/12)} · ${c.cols}×${c.rows}`;
let CL=[];
const fmtAt=t=>new Date(t).toLocaleString(undefined,{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'});
async function openCities(){$('#cities').hidden=false;const ul=$('#cList');CL=await listCities();ul.innerHTML='';
 if(!CL.length)ul.innerHTML='<li class="empty">No saved cities yet.</li>';
 {const last=CL.reduce((b,c)=>!b||c.at>b.at?c:b,null),own=CL.filter(c=>c.name!=='Autosave').reduce((b,c)=>!b||c.at>b.at?c:b,null);$('#cLast').textContent=last?'Last saved: '+fmtAt(last.at)+' ('+last.name+')'+(own&&own!==last?'. Your last own save: '+fmtAt(own.at)+' ('+own.name+')':'')+'.':'Not saved yet.'}
 CL.forEach((c,k)=>{const li=document.createElement('li');
  li.innerHTML=`<div><b></b><small>${cityLine(c)} · saved ${fmtAt(c.at)}</small></div><button data-a="load">Load</button><button data-a="del" title="Delete">✕</button>`;li.querySelector('b').textContent=c.name;li.dataset.k=k;ul.append(li)});
 if(!$('#cName').value)$('#cName').value='Tinytown '+(CL.length+1);$('#cName').focus()}
function loadCity(data){let d;try{d=JSON.parse(data)}catch(e){toast('That file is not a Tinytown city.');return}if(!d||!d.st||!d.kind){toast('That file is not a Tinytown city.');return}
 NOSAVE=1;try{localStorage.setItem(KEY,data)}catch(e){NOSAVE=0;toast('Not enough browser storage to load this city.');return}location.reload()}
/* every minute the city is also copied into the saved cities list as "Autosave", so it survives starting a new city or loading another */
function autoSlot(){if(NOSAVE||!st.pop&&!kind.some(k=>k))return;try{const L=slots().filter(c=>c.name!=='Autosave');L.unshift({name:'Autosave',at:Date.now(),data:snap()});localStorage.setItem(SLOTS,JSON.stringify(L))}catch(e){}}
setInterval(autoSlot,60000);
$('#citiesBtn').onclick=openCities;$('#cClose').onclick=()=>$('#cities').hidden=true;
$('#cSave').onclick=async()=>{const name=cleanName($('#cName').value)||'My city',had=CL.some(c=>c.name===name);
 if(await putCity(name,snap())){toast(had?`Updated "${name}".`:`Saved "${name}".`);$('#cName').value=name;openCities()}};
$('#cName').onkeydown=e=>{if(e.key==='Enter')$('#cSave').click()};
$('#cList').onclick=async e=>{const b=e.target.closest('button'),li=e.target.closest('li');if(!b||!li)return;const c=CL[+li.dataset.k];if(!c)return;
 if(b.dataset.a==='load'){const data=await getCity(c.name);if(!data){toast('Could not read that city.');return}save();loadCity(data)}
 else{await delCity(c.name);toast(`Deleted "${c.name}".`);openCities()}};
// in the Claude viewer files go through its downloads capability; elsewhere a plain download link
let DL;const dlReady=window.claude?.use?window.claude.use('downloads').then(d=>DL=d).catch(()=>DL=null):Promise.resolve(DL=null);
$('#cExport').onclick=async()=>{const name=((($('#cName').value||'').trim()||'tinytown').replace(/[^A-Za-z0-9_ -]+/g,'').slice(0,40)||'tinytown')+'.json',data=snap();
 if(window.claude?.use){await dlReady;if(DL){try{await DL.save({filename:name,data});toast('City file saved.')}catch(e){toast(e?.code==='declined'?'Download cancelled.':'Could not save the file here.')}return}}
 const u=URL.createObjectURL(new Blob([data],{type:'application/json'})),a=document.createElement('a');
 a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);toast('City file downloaded.')};
$('#cImport').onclick=()=>$('#cFile').click();
$('#cFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{save();loadCity(String(r.result))};r.readAsText(f);e.target.value=''};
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
$('#newBtn').onclick=()=>ask('Start a new city?','Your current town will be cleared (a copy is kept as "Autosave" in Save and load). A fresh valley with a new river awaits.','New city',()=>{autoSlot();if(COLS!==MAPW||ROWS!==MAPH){NOSAVE=1;localStorage.removeItem(KEY);location.reload();return}fresh();init();save();toast('A brand new valley. Good luck, mayor!')});
$('#restartBtn').onclick=()=>ask('Restart this city?','Everything you built will be cleared and your money reset to the start. You keep the same map.','Restart',()=>{
 const t0=ter.slice(),tr0=(st.origTree||tree).slice?Uint8Array.from(st.origTree||tree):tree.slice();const e0=elev.slice();fresh();ter.set(t0);tree.set(tr0);elev.set(e0);hillsPrep();st.origTree=[...tr0];st.news=[];news('Back to the drawing board. Same valley, fresh start!');init();save();toast('City restarted.')});
$('#undoBtn').onclick=()=>undo();
function init(){undos=[];pre=null;$('#undoBtn').disabled=true;
 for(let i=0;i<N;i++){const x=i%COLS,y=(i/COLS)|0;let w=0;for(let dy=-5;dy<=5;dy++)for(let dx=-5;dx<=5;dx++){const j=T(x+dx,y+dy);if(j>=0&&ter[j])w=Math.max(w,[1,1,.75,.55,.35,.18][Math.max(Math.abs(dx),Math.abs(dy))])}M.wnear[i]=ter[i]?0:w}
 M.crime.fill(0);$('#tax').value=st.tax;$('#taxV').textContent=st.tax+'%';setSpeed(st.speed);closeInspect();buildTools();dirty();advise()}
if(!load())fresh();
st.speed=0; // always open paused
init();requestAnimationFrame(frame);
}