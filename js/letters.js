// ─── Secret Letters ────────────────────────────────────

const letters = [
  "Deuteronomy 31:8 The Lord Himself goes before you and will be with you; He will never leave you nor forsake you. Do not be afraid; do not be discouraged.",
  
  "Don't come here for that, girl wut. 📞9840994195 ASAP YOU BETTER BE RUNNING TO GET YOUR PHONE RN",

  "If you can't sleep right now, put your phone down after reading this. Just lie there, breathe slow, and think about something soft and quiet. You're safe. Everything can wait until morning. 1 Peter 5:6–7: \"Casting all your anxieties on him, because he cares for you.\" 🌙",

  "I just wanted you to know, you matter to me... like, A LOT. Not in a 'being nice' way. In a 'you're genuinely one of my favourite people and I'm glad you exist' way. Avlo dhaan. I LOVEEEEE YOUUUUUU 💛"
];

let lastLetterIndex = -1;

function openLetter(index) {
  logInteraction('letter_opened_' + index);

  const display = document.getElementById('letterContent');
  if (!display) return;

  // Remove and re-add class to re-trigger animation
  display.classList.remove('visible');
  display.textContent = '';

  // Force reflow
  void display.offsetWidth;

  display.textContent = letters[index];
  display.classList.remove('hidden-content');
  display.classList.add('visible');

  lastLetterIndex = index;
}
