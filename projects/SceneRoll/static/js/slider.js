// Before/after sliders (mechanism adapted from the GenRecon page, which adapted it from LinPrim). Left = GT, right = method.
// All videos of one row are kept in sync with the row's input video (identical camera paths).
function initSlider(box) {
  var before = box.querySelector('.bal-before'), inset = box.querySelector('.bal-before-inset'), handle = box.querySelector('.bal-handle');
  var drag = false;
  function set(p) { p = Math.max(0, Math.min(100, p)); before.style.width = p + '%'; inset.style.width = box.clientWidth + 'px'; handle.style.left = p + '%'; }
  function x(e) { return e.touches ? e.touches[0].clientX : e.clientX; }
  function move(e) { if (!drag) return; var r = box.getBoundingClientRect(); set((x(e) - r.left) / r.width * 100); }
  function down(e) { drag = true; move(e); e.preventDefault(); }
  box.addEventListener('mousedown', down); box.addEventListener('touchstart', down, { passive: false });
  document.addEventListener('mousemove', move); document.addEventListener('touchmove', move, { passive: false });
  document.addEventListener('mouseup', function () { drag = false; }); document.addEventListener('touchend', function () { drag = false; });
  var keep = parseFloat(box.dataset.start || '50'); new ResizeObserver(function () { set(parseFloat(before.style.width) || keep); }).observe(box); set(keep);
}
function syncRow(row) {
  var vids = Array.prototype.slice.call(row.querySelectorAll('video')); if (!vids.length) return;
  var master = vids[0];
  master.addEventListener('timeupdate', function () {
    vids.forEach(function (v) { if (v !== master && Math.abs(v.currentTime - master.currentTime) > 0.1) v.currentTime = master.currentTime; });
  });
}
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.bal-container').forEach(initSlider);
  document.querySelectorAll('.cmp-row').forEach(syncRow);
});
