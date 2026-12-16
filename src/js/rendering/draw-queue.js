// ---------- building variety library ----------
let DEFQ=null,PQ=[],DEFD=new Set();
const DS=()=>{const L=[];return {add:(px,py,fn)=>L.push([GM[1]*px+GM[3]*py,L.length,fn]),run:()=>{if(DEFQ){const tn=TINT;for(const p of L)DEFQ.push({d:p[0],k:DEFQ.length,fn:p[2],tint:tn,gm:GM,ageFactor:AGEF,salt:HSALT});return}L.sort((u,v)=>u[0]-v[0]||u[1]-v[1]);for(const p of L)p[2]()}}};
function runQ(c,q){BOXES=[];BBM=null;TINT=q.tint;CURM=null;if(q.gm)setG(q.gm);setM(c,GM);
 const prevAge=AGEF,prevSalt=HSALT;
 try{AGEF=q.ageFactor??prevAge;HSALT=q.salt??prevSalt;q.fn()}finally{AGEF=prevAge;HSALT=prevSalt}
 BOXES=[];BBM=null;TINT=null;setM(c,GM)}
