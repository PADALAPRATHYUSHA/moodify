// Simple Moodify — Option A (beginner friendly)

/* ========== Configuration ========== 
 Place matching audio files in audio/ folder:
  - audio/happy.mp3
  - audio/calm.mp3
  - audio/motivated.mp3
  - audio/sad.mp3
  - audio/relaxed.mp3
 You can substitute .ogg or other formats and update the file names below.
====================================*/

const moodColors = {
    happy: "#ffe29f",
    sad: "#a0c1ff",
    calm: "#7effc1",
    motivated: "#ffb269",
    stressed: "#ff96b1"
};


const moods = {
  happy: {
    emoji: "😀",
    audio: "happy.mp3",
    quotes: [
      "Happiness is a direction, not a place.",
      "Do more of what makes you smile.",
      "Find joy in the little things today."
    ]
  },
  calm: {
    emoji: "😌",
    audio: "calm.mp3",
    quotes: [
      "Breathe. This moment is enough.",
      "Calmness is the cradle of power.",
      "In stillness you find clarity."
    ]
  },
  motivated: {
    emoji: "💪",
    audio: "motivated.mp3",
    quotes: [
      "Small steps every day lead to big results.",
      "Turn your can'ts into cans.",
      "You don't have to be great to start."
    ]
  },
  sad: {
    emoji: "😢",
    audio: "sad.mp3",
    quotes: [
      "Feelings are visitors; let them come and go.",
      "It's okay to take time to heal.",
      "Even storms pass — sunlight follows."
    ]
  },
  relaxed: {
    emoji: "🎧",
    audio: "relax.mp3",
    quotes: [
      "Slow down and savor the gentle moments.",
      "Relaxation is a form of self-respect.",
      "Let the music carry you softly."
    ]
  }
};

// DOM refs
const btns = document.querySelectorAll(".mood-btn");
const emojiEl = document.getElementById("emoji");
const quoteEl = document.getElementById("quote");
const player = document.getElementById("player");
const playPause = document.getElementById("playPause");
const volume = document.getElementById("volume");

// helper: choose daily quote index (same for everyone per day)
function dayIndex(length){
  const now = new Date();
  // compute day-of-year for some variety
  const start = new Date(now.getFullYear(),0,0);
  const diff = now - start;
  const oneDay = 1000*60*60*24;
  const day = Math.floor(diff / oneDay);
  return day % length;
}

// set mood function
function setMood(key){
  if(!moods[key]) return;
  // visual active on buttons
  btns.forEach(b => {
    b.classList.toggle("active", b.dataset.mood === key);
    b.setAttribute("aria-pressed", b.dataset.mood === key ? "true" : "false");
  });

  const m = moods[key];

  // emoji
  emojiEl.textContent = m.emoji;
  // small bounce animation
  emojiEl.classList.remove("bounce");
  void emojiEl.offsetWidth; // force reflow
  emojiEl.classList.add("bounce");

  // quote (daily)
  const qi = dayIndex(m.quotes.length);
  quoteEl.textContent = m.quotes[qi];

  // set audio source and play (user gesture required in many browsers — click mood counts)
  player.src = m.audio;
  player.load();
  const playPromise = player.play();
  if (playPromise !== undefined) {
    playPromise.catch(err => {
      // Autoplay blocked: update button label and wait for explicit play
      playPause.textContent = "Play ▶";
    }).then(() => {
      playPause.textContent = "Pause ⏸";
    });
  } else {
    playPause.textContent = "Pause ⏸";
  }

  // set body mood class (for background)
  document.body.classList.remove(
    "mood-happy","mood-calm","mood-motivated","mood-sad","mood-relaxed"
  );
  document.body.classList.add("mood-" + key);
}

// connect mood buttons
btns.forEach(b => {
  b.addEventListener("click", () => {
    setMood(b.dataset.mood);
  });

  // keyboard support (Enter/Space)
  b.addEventListener("keydown", (e) => {
    if(e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      b.click();
    }
  });
});

// play/pause control
playPause.addEventListener("click", () => {
  if(player.paused){
    player.play().then(()=> playPause.textContent = "Pause ⏸").catch(()=> playPause.textContent = "Play ▶");
  } else {
    player.pause();
    playPause.textContent = "Play ▶";
  }
});

// volume control
volume.addEventListener("input", (e) => {
  player.volume = e.target.value;
});

// remember last mood using localStorage (optional)
window.addEventListener("load", () => {
  const last = localStorage.getItem("moodify-last");
  if(last && moods[last]) setMood(last);
  volume.value = 0.7;
  player.volume = 0.7;
});

// save selected mood
btns.forEach(b => {
  b.addEventListener("click", () => {
    localStorage.setItem("moodify-last", b.dataset.mood);
  });
});
