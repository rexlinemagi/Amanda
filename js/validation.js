// ─── Validation Generator ──────────────────────────────

const compliments = [
  "You are illegally iconic 👑",
  "You are the main character AND the plot twist",
  "You're a gift from God and I will not elaborate 🎁",
  "You have the best giggly laugh and I will fight anyone who disagrees",
  "You're the kind of person that makes things better just by being there 🌸",
  "Living proof that good people exist mam you are 💛",
  "Your presence is a privilege and EVERYONE should know that 😤😤",
  "You give main character energy without even trying madom 💅",
  "You're that person who I think about randomly and smile cause you just sooo cuteeeeee",
  "The audacity you have to be this amazing is inspiring tbh",
];

let _lastValidation = -1;

function generateValidation() {
  logInteraction('validation_clicked');

  const display = document.getElementById('validationText');
  if (!display) return;

  // Pick a new one (not the same as last)
  let index;
  do {
    index = Math.floor(Math.random() * compliments.length);
  } while (index === _lastValidation && compliments.length > 1);
  _lastValidation = index;

  // Remove and re-add to retrigger animation
  display.classList.remove('visible');
  display.textContent = '';
  void display.offsetWidth;

  display.textContent = compliments[index];
  display.classList.remove('hidden-content');
  display.classList.add('visible');
}
