// Each suspended cache redraw and property preview owns its drawing state.
function captureDrawState(){
 return {ox,oy,W,H,GM,GMA,BOXES,BBM,VG,LIT,PQ,DEFQ,DEFD,CURM,AGEF,TINT,HSALT,DPR}
}
function restoreDrawState(state){
 ({ox,oy,W,H,GM,GMA,BOXES,BBM,VG,LIT,PQ,DEFQ,DEFD,CURM,AGEF,TINT,HSALT,DPR}=state)
}
