// ─── Cake ──────────────────────────────────────────────

let _cakeCut = false;

function cutTheCake() {
  if (_cakeCut) return;
  _cakeCut = true;

  logInteraction('cake_cut');

  // Show the cut line
  const cutLine = document.getElementById('cutLine');
  if (cutLine) {
    cutLine.style.opacity = '1';
    cutLine.style.stroke  = 'rgba(255,255,255,0.9)';
  }

  // Animate the SVG cake
  const svg = document.getElementById('cakeSVG');
  if (svg) {
    svg.style.animation = 'flowerDance 0.4s ease infinite alternate';
    svg.style.filter    = 'drop-shadow(0 16px 40px rgba(255,107,157,0.7))';
  }

  // Confetti!
  launchConfetti(90);
  showToast('🎂 Cake cut! Now for your gift...');

  setTimeout(() => {
    openGift();
  }, 1400);
}
