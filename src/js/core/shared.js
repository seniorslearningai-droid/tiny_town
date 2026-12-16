const $ = (s) => document.querySelector(s);
const cv = $('#map'),
  ctx = cv.getContext('2d'),
  wrap = $('#wrap');
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmt = (n) => (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US');
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
/* HSALT is set while a lot is drawn: it holds how many times the lot was rebuilt, so a rebuilt lot rolls a fresh design instead of the same one */
let designSeedOffset = 0;
const hh = (i, k = 0) => {
  const s = Math.sin((i + designSeedOffset) * 127.1 + k * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
