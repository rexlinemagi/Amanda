// ─── Flower Garden ─────────────────────────────────────

const FLOWER_EMOJIS = ['🌸', '🌷', '🌼', '🌻', '🌹', '💐', '🪷', '🌺'];
let flowerCount = 0;

function growFlower() {
  logInteraction('flower_grown');

  const field   = document.getElementById('flowerField');
  const counter = document.getElementById('flowerCounter');
  if (!field || !counter) return;

  const flower = document.createElement('div');
  flower.classList.add('flower');
  flower.textContent = FLOWER_EMOJIS[Math.floor(Math.random() * FLOWER_EMOJIS.length)];

  // Keep flowers inside the field (accounting for flower size ~30px)
  const maxX = field.offsetWidth  - 36;
  const maxY = field.offsetHeight - 36;
  flower.style.left = Math.max(4, Math.random() * maxX) + 'px';
  flower.style.top  = Math.max(4, Math.random() * maxY) + 'px';

  field.appendChild(flower);
  flowerCount++;
  counter.textContent = 'Flowers grown: ' + flowerCount;

  // Milestone messages
  const milestones = {
    5:  "Half a handful already! 🌸",
    10: "Look at you growing a whole garden!! 🌷🌸",
    20: "OKAY GARDENER ERA 🌻🌺",
    50: "Amanda's Garden National Park 🏞️",
  };

  if (milestones[flowerCount]) {
    showToast(milestones[flowerCount]);
  }
}
