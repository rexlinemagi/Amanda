// Birthday Check
// March 9  = full birthday mode.
// March 10-16 = daily post-birthday surprise messages.

(function checkBirthday() {
  var today = new Date();
  var month = today.getMonth() + 1;
  var day   = today.getDate();

  if (month === 3 && day === 9) {
    setTimeout(startBirthdayMode, 120);
  } else if (month === 3 && day >= 10 && day <= 16) {
    setTimeout(function() { startPostBirthdayMode(day); }, 120);
  }
})();

// ── SHARED NAV HELPER ─────────────────────────────────────────────────────────

var _originalBodyHTML = null;

// Capture the original HTML as early as possible (before any birthday takeover)
document.addEventListener('DOMContentLoaded', function() {
  _originalBodyHTML = document.body.innerHTML;
});

function goToHub() {
  if (window._goofyMusic) {
    window._goofyMusic.pause();
    window._goofyMusic = null;
  }
  if (_originalBodyHTML) {
    document.body.innerHTML = _originalBodyHTML;
    // Now all the original sections are back — hide all, show hub
    document.querySelectorAll('.page').forEach(function(p) {
      p.classList.add('hidden');
    });
    var hub = document.getElementById('hub');
    if (hub) hub.classList.remove('hidden');
  } else {
    // Last resort fallback
    location.href = location.href;
  }
}

function goToCakeSection() {
  if (_originalBodyHTML) {
    document.body.innerHTML = _originalBodyHTML;
    document.querySelectorAll('.page').forEach(function(p) {
      p.classList.add('hidden');
    });
    var cake = document.getElementById('cake');
    if (cake) cake.classList.remove('hidden');
    launchConfetti(80);
  } else {
    _showCakeInline();
  }
}

// ── POST-BIRTHDAY SURPRISES (March 10-16) ────────────────────────────────────

var postBirthdayMessages = {
  10: {
    emoji: '&#127749;',
    heading: 'Day After Birthday Check-In',
    body: "Hope your ACTUAL birthday was everything. You deserved every good thing. Now go eat leftover cake for breakfast. That's not a suggestion.",
    sub: "Birthday cake calories don't count the day after (Source: trust me bro)."
  },
  11: {
    emoji: '&#128134;',
    heading: 'Two Days Later...',
    body: "Okay the birthday high is wearing off so I just wanted to remind you that you're still that girl. Nothing changed. You're still the funniest, most iconic person I know.",
    sub: "This message will self-destruct. (It won't. I just wanted to say that hehe)"
  },
  12: {
    emoji: '&#127800;',
    heading: 'A Little Midweek Delivery',
    body: "No reason, I just thought about you today and wanted to say hi. Hi. You're doing great. Even if it doesn't feel like it. Especially then.",
    sub: "Consider this a hug via website. TECHNOLOGIA"
  },
  13: {
    emoji: '&#127925;',
    heading: 'Thursday Reminder',
    body: "You have an excellent taste (questionable in some departments), and a genuinely great heart. Two out of three is outstanding and honestly the heart one covers the rest.",
    sub: "This is not a roast. Even if it was, it's a very gentle one ☝🏼"
  },
  14: {
    emoji: '&#10024;',
    heading: 'Friday Feels',
    body: "If this week has been a lot, that's okay. You're allowed to just exist without achieving things sometimes. Rest is valid. Doing nothing is valid. You are valid.",
    sub: "It's the weekend. Go be a menace. You've earned it."
  },
  15: {
    emoji: '&#9728;&#65039;',
    heading: 'Saturday Surprise',
    body: "I genuinely think you're one of the most interesting people I've ever met and I don't say that to everyone. Actually I say it to almost no one. You're just built different and I mean that.",
    sub: "Okay avlo dhaa, just a fact"
  },
  16: {
    emoji: '&#127769;',
    heading: 'Last Birthday Week Dispatch',
    body: "Birthday week is officially over but the appreciation is not. You've got a whole another year of me being your biggest fan ahead of you. Lucky you. Or unlucky, depending on your perspective. (It's lucky only shush)",
    sub: "See you in the normal part of the site. You know where to find me &#128155;"
  }
};

function startPostBirthdayMode(day) {
  logInteraction('post_birthday_day_' + day);
  var msg = postBirthdayMessages[day];
  if (!msg) return;

  document.body.innerHTML = `
<div class="birthdayScreen postBirthdayScreen">
      <div class="post-bday-badge">Day ${day - 8} of Birthday Week</div>
      <div class="post-bday-emoji">${msg.emoji}</div>
      <h1>${msg.heading}</h1>
      <p class="post-bday-body">${msg.body}</p>
      <p class="post-bday-sub"><em>${msg.sub}</em></p>
      <button onclick="goToHub()">Go to your site &#127968;</button>
    </div>
  `;
}

// ── BIRTHDAY MODE (March 9) ───────────────────────────────────────────────────

function startBirthdayMode() {
  logInteraction('birthday_mode_started');
  document.body.innerHTML = `
<div class="birthdayScreen">
      <h1>WAIT...</h1>
      <p>Is it someone's birthday today? &#128064;</p>
      <button onclick="startCelebration()">Yes it is &#127874;</button>
    </div>
  `;
}

function startCelebration() {
  logInteraction('celebration_started');
  document.body.innerHTML = `
<div class="birthdayScreen">
      <h1>HAPPY HAPPY HAPPYYYYYYYY BIRTHDAYYYYYYYYYYYYYY<br>YOU BEAUTIFUL BEAUTIFUL BEAUTIFUL HUMAN BEAN &#127874;</h1>
      <p>YOU ARE A RAY OF FREAKING SUNSHINEEEEEEEEEE &#9728;&#65039;</p>
      <button onclick="goToCakeSection()">Cut the Cake &#9986;&#65039;&#127874;</button>
    </div>
  `;
  launchConfetti(100);
}

function _showCakeInline() {
  document.body.innerHTML = `
<section id="cake" class="page">
      <div class="card">
        <h1 class="portal-title">HAPPY BIRTHDAY BABYGIRLLLL &#127874;</h1>
        <p class="sub">Cut the cake!!</p>
        <div class="cake-wrapper">
          <svg id="cakeSVG" viewBox="0 0 320 320" onclick="cutTheCake()">
            <ellipse cx="160" cy="285" rx="115" ry="14" fill="rgba(255,107,157,0.18)"/>
            <rect x="45" y="200" width="230" height="78" rx="14" fill="#FF6B9D"/>
            <rect x="45" y="200" width="230" height="16" rx="6" fill="rgba(255,255,255,0.25)"/>
            <ellipse cx="80"  cy="200" rx="13" ry="9" fill="#fff0f7"/>
            <ellipse cx="160" cy="200" rx="14" ry="10" fill="#fff0f7"/>
            <ellipse cx="240" cy="200" rx="13" ry="9" fill="#fff0f7"/>
            <rect x="75" y="142" width="170" height="62" rx="12" fill="#C77DFF"/>
            <rect x="75" y="142" width="170" height="14" rx="5" fill="rgba(255,255,255,0.22)"/>
            <ellipse cx="160" cy="142" rx="12" ry="9" fill="#f5e8ff"/>
            <rect x="105" y="96" width="110" height="50" rx="10" fill="#FFE66D"/>
            <rect x="105" y="96" width="110" height="12" rx="4" fill="rgba(255,255,255,0.3)"/>
            <ellipse cx="160" cy="94" rx="12" ry="8" fill="#fffacd"/>
            <rect x="120" y="72" width="10" height="26" rx="4" fill="#ff9f43"/>
            <ellipse cx="125" cy="64" rx="4" ry="8" fill="#ffe259" opacity="0.85"/>
            <rect x="155" y="66" width="10" height="32" rx="4" fill="#ff6bab"/>
            <ellipse cx="160" cy="57" rx="4" ry="9" fill="#ffe259" opacity="0.85"/>
            <rect x="190" y="70" width="10" height="28" rx="4" fill="#c77dff"/>
            <ellipse cx="195" cy="62" rx="4" ry="8" fill="#ffe259" opacity="0.85"/>
            <line id="cutLine" x1="160" y1="55" x2="160" y2="280"
                  stroke="white" stroke-width="3" stroke-dasharray="8 5" opacity="0"/>
          </svg>
        </div>
        <button class="btn-cut" onclick="cutTheCake()">Cut the Cake!</button>
      </div>
    </section>
  `;
  launchConfetti(80);
}

function cutCake() {
  logInteraction('cake_cut');
  document.body.innerHTML = `
<div class="birthdayScreen">
      <h1>&#127874; Cake has been cut!</h1>
      <p>Now time for your gift...</p>
      <button onclick="openGift()">Open Gift &#127873;</button>
    </div>
  `;
}

function openGift() {
  logInteraction('gift_opened');
  document.body.innerHTML = `
<div class="birthdayScreen">
      <h2>Opening gift...</h2>
      <p>This took a lot of effort &#128548;</p>
    </div>
  `;

  setTimeout(function() {
    document.body.innerHTML = `
    <div class="birthdayScreen giftScreen">
        <h1>Your gift is me &#128133;</h1>
        <div class="gift-photo-wrap">
          <img src="assets/images/you_goofy.png" alt="meeeeeee">
        </div>
        <p>Premium friendship subscription activated</p>
        <p><strong>No refunds.</strong></p>
        <div class="gift-actions">
          <button onclick="goToHub()">Go to your site &#127968;</button>
        </div>
      </div>
    `;

    launchConfetti(120);

    var music = new Audio('assets/audio/goofy.mp3');
    music.volume = 0.6;
    music.loop = true;
    music.play().catch(function() {});
    // Stop when she navigates away
    window._goofyMusic = music;
  }, 2200);
}