/*
 * intro.js — click / tap / Enter / Space on the intro screen opens home.html
 * with a short fade. Skips the animation if the visitor prefers reduced motion.
 */
(function () {
  var stage = document.getElementById('intro-stage');
  var go = false;
  if (!stage) return;

  function enter() {
    if (go) return;
    go = true;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { window.location.href = 'home.html'; return; }
    stage.classList.add('intro-leave');
    setTimeout(function () { window.location.href = 'home.html'; }, 650);
  }

  stage.addEventListener('click', enter);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); enter(); }
  });
  // Back button from home.html restores a cached page: reset the fade.
  window.addEventListener('pageshow', function () {
    go = false; stage.classList.remove('intro-leave');
  });
})();
