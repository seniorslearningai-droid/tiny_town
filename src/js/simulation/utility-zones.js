/* ---------- utility zones: power, water and waste grow in stages; bigger zones give more, and a more educated city builds cleaner ---------- */
let ETIER=0,EDUAVG=0;
// More generation from each power zone, with the same upkeep per developed tile.
const POWER_YIELD=1.15;
const UKEY={8:'pw',9:'wa',11:'waste'},URATE={pw:675*POWER_YIELD,wa:495,waste:363},UCOST={8:.03/POWER_YIELD,9:.004,11:.022};
function utilZones(sup){let es=0,en=0;for(let i=0;i<N;i++)if(kind[i]===3&&zt[i]===1&&lv[i]){es+=M.edu[i];en++}EDUAVG=en?es/en:0;ETIER=EDUAVG<35?0:EDUAVG<60?1:2;
 for(const C of PCOMP){if(C.type<8)continue;C.out=utilOut(C);sup[UKEY[C.type]]+=C.out}}
function utilOut(C){const st2=C.stage-(C.cons?1:0);if(st2<=0)return 0;const n=C.tiles.length,r=URATE[UKEY[C.type]]*(C.type===11&&ETIER?1.35:1);return n*r*st2/4*(1+Math.min(.5,n/200))}
function utilFx(C){const t=ETIER;return {r:6,fx:C.type===8?(t?{ugly:15}:{pol:55,ugly:40}):C.type===11?(t?{pol:8,ugly:25}:{pol:35,ugly:50}):{}}}
function utilMain(C){const n=C.tiles.length;return C.type===8?(ETIER===0?'coal':ETIER===2&&n>=36?'nuclear':'solar'):C.type===9?'pump':ETIER?'recycle':'dump'}
