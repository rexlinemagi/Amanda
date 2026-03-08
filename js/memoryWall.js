// Memory Wall
// Desktop: hover flips cards (CSS handles it).
// Mobile: tap to flip. A "tap to flip" hint pulses on touch devices.

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.memory-card');
  const isTouchDevice = window.matchMedia('(hover: none)').matches;

  cards.forEach(card => {
    // Tap to flip on all devices (complements CSS hover on desktop)
    card.addEventListener('click', () => {
      logInteraction('memory_card_flipped');

      // On touch, toggle flipped class
      if (isTouchDevice) {
        // Close any other open card first
        cards.forEach(c => { if (c !== card) c.classList.remove('flipped'); });
        card.classList.toggle('flipped');
      }
    });
  });

  // On touch devices: add a visible "tap to flip" badge to each card front
  if (isTouchDevice) {
    cards.forEach(card => {
      const hint = document.createElement('div');
      hint.className = 'flip-hint';
      hint.textContent = 'tap to flip';
      card.querySelector('.memory-front').appendChild(hint);
    });
  }
});
