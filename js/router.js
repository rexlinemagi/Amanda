// Router + Section Tracker
// Every openPage() call is tracked. Once all four main sections
// have been visited, the secret page unlocks in the hub.

const SECTIONS_TO_UNLOCK = ['flowers', 'memories', 'letters', 'validation'];
const _visitedSections = new Set();

function openPage(pageId) {
  logInteraction('opened_' + pageId);

  const pages = document.querySelectorAll('.page');
  pages.forEach(p => p.classList.add('hidden'));

  const target = document.getElementById(pageId);
  if (target) {
    target.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    console.warn('Router: no page found with id', pageId);
  }

  // Track visits toward the secret unlock
  if (SECTIONS_TO_UNLOCK.includes(pageId)) {
    _visitedSections.add(pageId);
    _checkSecretUnlock();
  }
}

function _checkSecretUnlock() {
  const allVisited = SECTIONS_TO_UNLOCK.every(s => _visitedSections.has(s));
  if (!allVisited) return;
  if (window._secretUnlocked) return;
  window._secretUnlocked = true;

  // Wait a beat so the current page transition settles first
  setTimeout(() => {
    showToast('✨ You found something secret... go back to the hub 👀', 5000);
    _revealSecretButton();
  }, 800);
}

function _revealSecretButton() {
  const hubButtons = document.querySelector('.hub-buttons');
  if (!hubButtons) return;
  if (document.getElementById('secretBtn')) return;

  const btn = document.createElement('button');
  btn.id = 'secretBtn';
  btn.className = 'btn-secret';
  btn.innerHTML = '&#127775; ??? &#127775;';
  btn.onclick = () => openPage('secret');

  btn.style.opacity = '0';
  btn.style.transform = 'scale(0.5) rotate(-10deg)';
  hubButtons.appendChild(btn);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      btn.style.transition = 'opacity 0.6s cubic-bezier(0.34,1.56,0.64,1), transform 0.6s cubic-bezier(0.34,1.56,0.64,1)';
      btn.style.opacity = '1';
      btn.style.transform = 'scale(1) rotate(0deg)';
    });
  });
}
