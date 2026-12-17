/* ---------- speed, save, new ---------- */
function setSpeed(v) {
  v = v === 2 ? 1 : v === 4 ? 3 : v;
  /* only Pause, 1x and 10x */ st.speed = v;
  document
    .querySelectorAll('.speed button[data-sp]')
    .forEach((b) => b.setAttribute('aria-pressed', +b.dataset.sp === v));
}
document.querySelector('.speed').onclick = (e) => {
  const b = e.target.closest('button');
  if (b) {
    setSpeed(+b.dataset.sp);
    logCityEvent('speed', b.textContent);
  }
};
