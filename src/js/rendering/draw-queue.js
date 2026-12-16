// Lot-local queues can defer raised objects until the map reaches their depth.
let DEFQ=null,PQ=[],DEFD=new Set();
const DS=()=>{const L=[];return {add:(px,py,fn)=>L.push([projectedDepth(px,py),L.length,fn]),run:()=>{if(DEFQ){const tn=TINT;for(const p of L)DEFQ.push({d:p[0],k:DEFQ.length,fn:p[2],tint:tn,gm:GM,ageFactor:AGEF,salt:HSALT});return}L.sort((u,v)=>u[0]-v[0]||u[1]-v[1]);for(const p of L)p[2]()}}};
function runQ(c,q){BOXES=[];BBM=null;TINT=q.tint;CURM=null;if(q.gm)setG(q.gm);setM(c,GM);
 const prevAge=AGEF,prevSalt=HSALT;
 try{AGEF=q.ageFactor??prevAge;HSALT=q.salt??prevSalt;q.fn()}finally{AGEF=prevAge;HSALT=prevSalt}
 BOXES=[];BBM=null;TINT=null;setM(c,GM)}

function projectedDepth(x,y,view=GM){return view[1]*x+view[3]*y}
function queueObject(x,y,fn,tint=TINT,gm=GM){
 PQ.push({d:projectedDepth(x,y),k:PQ.length,fn,tint,gm})
}
function sortQueue(){PQ.sort((a,b)=>a.d-b.d||a.k-b.k)}
function flushQueue(c,through=Infinity){
 while(PQ.length && (through===Infinity||PQ[0].d<=through))runQ(c,PQ.shift())
}
function deferLot(c,a,x,y,t){
 const previous=DEFQ;
 try{DEFQ=PQ;spr(c,()=>drawBig(c,a,x,y,S,t))}
 finally{DEFQ=previous}
}
function resetDrawQueue(){PQ=[];DEFQ=null;DEFD=new Set()}
