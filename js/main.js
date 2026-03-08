// Main

/* ── Portal enter ── */
function enterPortal() {
  logInteraction('entered_portal');

  const emojis = ['🌸', '💖', '✨', '🌷', '💫', '🎀'];
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.classList.add('flower');
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.position = 'fixed';
      el.style.left  = Math.random() * 100 + 'vw';
      el.style.top   = Math.random() * 100 + 'vh';
      el.style.fontSize = (18 + Math.random() * 20) + 'px';
      el.style.zIndex = 9998;
      el.style.pointerEvents = 'none';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1400);
    }, i * 35);
  }

  setTimeout(() => openPage('hub'), 700);
}

/* ── Ambient floating decor ── */
const decorEmojis = ['✨', '🌸', '💫', '🎀', '💕', '🌷', '⭐'];

function spawnDecor() {
  const el = document.createElement('div');
  el.classList.add('decor-float');
  el.textContent = decorEmojis[Math.floor(Math.random() * decorEmojis.length)];
  el.style.left = Math.random() * 98 + 'vw';
  el.style.top  = (60 + Math.random() * 35) + 'vh';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 4200);
}

setInterval(spawnDecor, 2200);

/* ── Cursor sparkle trail ── */
const TRAIL_EMOJIS = ['✨', '⭐', '💫', '🌟', '✦', '·'];
const TRAIL_COLORS = ['#ff6bab', '#c77dff', '#ffd700', '#7aecb8', '#ff9f43', '#b3e5ff'];
let _lastTrailTime = 0;

document.addEventListener('mousemove', (e) => {
  const now = Date.now();
  if (now - _lastTrailTime < 40) return;
  _lastTrailTime = now;

  const spark = document.createElement('div');
  spark.className = 'cursor-spark';

  const useEmoji = Math.random() > 0.45;
  if (useEmoji) {
    spark.textContent = TRAIL_EMOJIS[Math.floor(Math.random() * TRAIL_EMOJIS.length)];
  } else {
    spark.style.background = TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)];
    spark.classList.add('cursor-spark--dot');
  }

  const size = 10 + Math.random() * 14;
  const offsetX = (Math.random() - 0.5) * 16;
  const offsetY = (Math.random() - 0.5) * 16;

  spark.style.left     = (e.clientX + offsetX) + 'px';
  spark.style.top      = (e.clientY + offsetY) + 'px';
  spark.style.fontSize = size + 'px';
  spark.style.setProperty('--drift-x', (Math.random() - 0.5) * 40 + 'px');
  spark.style.setProperty('--drift-y', -(20 + Math.random() * 30) + 'px');

  document.body.appendChild(spark);
  setTimeout(() => spark.remove(), 700);
});

/* ── Confetti helper ── */
function launchConfetti(count = 80) {
  const colors = ['#ff6bab','#ffd700','#c77dff','#7aecb8','#ff9f43','#b3e5ff','#ff4d94'];
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.classList.add('confetti-piece');
      el.style.left            = Math.random() * 100 + 'vw';
      el.style.top             = '-10px';
      el.style.background      = colors[Math.floor(Math.random() * colors.length)];
      el.style.width           = (6 + Math.random() * 10) + 'px';
      el.style.height          = (6 + Math.random() * 10) + 'px';
      el.style.borderRadius    = Math.random() > 0.5 ? '50%' : '2px';
      el.style.animationDuration = (2 + Math.random() * 2.5) + 's';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 5000);
    }, i * 30);
  }
}

/* ── Secret code easter egg ── */
let _secretBuffer = '';
document.addEventListener('keydown', (e) => {
  _secretBuffer += e.key;
  if (_secretBuffer.length > 10) _secretBuffer = _secretBuffer.slice(-10);

  if (_secretBuffer.includes('Amanda')) {
    logInteraction('secret_code_found');
    showToast('You found the secret message 💌');
    _secretBuffer = '';
  }
});

/* ── Toast helper ── */
function showToast(msg, duration = 3000) {
  const t = document.createElement('div');
  t.textContent = msg;
  Object.assign(t.style, {
    position:       'fixed',
    bottom:         '28px',
    left:           '50%',
    transform:      'translateX(-50%)',
    background:     'rgba(255,255,255,0.92)',
    backdropFilter: 'blur(16px)',
    border:         '2px solid rgba(255,179,204,0.6)',
    borderRadius:   '999px',
    padding:        '12px 28px',
    fontFamily:     "'Baloo 2', cursive",
    fontWeight:     '700',
    fontSize:       '15px',
    color:          '#3d2255',
    boxShadow:      '0 8px 24px rgba(180,80,200,0.2)',
    zIndex:         '99999',
    animation:      'validationPop 0.4s cubic-bezier(0.34,1.7,0.64,1) both',
    whiteSpace:     'nowrap',
  });
  document.body.appendChild(t);
  setTimeout(() => {
    t.style.transition = 'opacity 0.5s';
    t.style.opacity = '0';
    setTimeout(() => t.remove(), 500);
  }, duration);
}