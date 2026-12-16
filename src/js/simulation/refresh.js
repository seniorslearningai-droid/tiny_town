/* during a month step the heavy recount (power, rail, maps, zones, panels) runs once at the end instead of after every change; lots still merge straight away */
let dirtyT = 0,
  INTICK = 0,
  DIRTYQ = 0;
function dirty() {
  WV++;
  INDC.clear();
  fixLots();
  if (INTICK) {
    DIRTYQ = 1;
    return;
  }
  if (typeof UV === 'number') UV++;
  roadAxes();
  utilities();
  railNet();
  maps();
  scanDistricts();
  utilities();
  ui();
}
/* utilities again once the zones are found, so power and water zones count straight away (on load too) */
