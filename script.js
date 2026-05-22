const timerDisplay = document.getElementById("timer");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const stopAlarmBtn = document.getElementById("stopAlarmBtn");

const focusInput = document.getElementById("focusInput");
const breakInput = document.getElementById("breakInput");

const modeLabel = document.getElementById("modeLabel");
const statusPill = document.getElementById("statusPill");

const historyList = document.getElementById("historyList");
const sessionCount = document.getElementById("sessionCount");

const progressCircle = document.getElementById("progressCircle");

const alarmSound = document.getElementById("alarmSound");

const radius = 150;
const circumference = 2 * Math.PI * radius;

progressCircle.style.strokeDasharray = circumference;

let totalSeconds = focusInput.value * 60;
let remainingSeconds = totalSeconds;

let currentMode = "focus";

let timer = null;

let isRunning = false;

let waitingForUser = false;

let pulseAnimation = null;

const quotes = [

  "Discipline creates freedom.",

  "Deep work beats shallow distractions.",

  "Focus is your superpower.",

  "Small progress every day compounds.",

  "Consistency creates greatness."

];

function formatTime(seconds){

  const mins = Math.floor(seconds / 60);

  const secs = seconds % 60;

  return `${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
}

function updateDisplay(){

  timerDisplay.textContent = formatTime(remainingSeconds);

  const progress =
    circumference -
    (remainingSeconds / totalSeconds) * circumference;

  progressCircle.style.strokeDashoffset = progress;
}

function startPulse(){

  stopPulse();

  pulseAnimation = gsap.to(".timer-wrapper",{

    scale:1.03,

    duration:1.2,

    repeat:-1,

    yoyo:true,

    ease:"power1.inOut"
  });
}

function stopPulse(){

  if(pulseAnimation){

    pulseAnimation.kill();

    gsap.to(".timer-wrapper",{

      scale:1,

      duration:.3
    });
  }
}

function requestNotificationPermission(){

  if(Notification.permission !== "granted"){

    Notification.requestPermission();
  }
}

requestNotificationPermission();

function showNotification(message){

  if(Notification.permission === "granted"){

    new Notification(message);
  }
}

function randomQuote(){

  document.getElementById("quote").textContent =
    quotes[Math.floor(Math.random() * quotes.length)];
}

function celebrate(){

  confetti({

    particleCount:120,

    spread:90,

    origin:{ y:0.6 }
  });
}

function saveSession(){

  const today = new Date().toDateString();

  let sessions =
    JSON.parse(localStorage.getItem("neuroflowSessions"))
    || [];

  sessions = sessions.filter(
    s => s.date === today
  );

  sessions.push({

    duration: focusInput.value + ":00",

    time:
      new Date().toLocaleTimeString([],{
        hour:'numeric',
        minute:'2-digit'
      }),

    date: today
  });

  localStorage.setItem(
    "neuroflowSessions",
    JSON.stringify(sessions)
  );

  renderSessions();
}

function renderSessions(){

  const today = new Date().toDateString();

  let sessions =
    JSON.parse(localStorage.getItem("neuroflowSessions"))
    || [];

  sessions = sessions.filter(
    s => s.date === today
  );

  localStorage.setItem(
    "neuroflowSessions",
    JSON.stringify(sessions)
  );

  historyList.innerHTML = "";

  sessionCount.textContent = sessions.length;

  if(sessions.length === 0){

    historyList.innerHTML = `
      <div class="empty">
        No sessions completed yet.
      </div>
    `;

    return;
  }

  sessions.reverse().forEach(session=>{

    const item = document.createElement("div");

    item.className = "history-item";

    item.innerHTML = `

      <div>
        ✓ ${session.duration} Focus
      </div>

      <span>${session.time}</span>

    `;

    historyList.appendChild(item);

  });
}

function switchMode(mode){

  currentMode = mode;

  if(mode === "focus"){

    modeLabel.textContent = "FOCUS";

    statusPill.textContent = "FOCUS MODE";

    totalSeconds = focusInput.value * 60;

  }else{

    modeLabel.textContent = "BREAK";

    statusPill.textContent = "BREAK MODE";

    totalSeconds = breakInput.value * 60;
  }

  remainingSeconds = totalSeconds;

  updateDisplay();

  randomQuote();

  startTimer();
}

function ringAlarm(){

  waitingForUser = true;

  stopAlarmBtn.classList.remove("hidden");

  alarmSound.loop = true;

  alarmSound.currentTime = 0;

  alarmSound.play();

  celebrate();

  if(currentMode === "focus"){

    showNotification(
      "Focus session completed! Stop the alarm to begin break."
    );

  }else{

    showNotification(
      "Break completed! Stop the alarm to begin focus."
    );
  }
}

function completeCycle(){

  clearInterval(timer);

  isRunning = false;

  stopPulse();

  if(currentMode === "focus"){

    saveSession();
  }

  ringAlarm();
}

function startTimer(){

  if(isRunning || waitingForUser) return;

  isRunning = true;

  startPulse();

  timer = setInterval(()=>{

    remainingSeconds--;

    updateDisplay();

    if(remainingSeconds <= 0){

      completeCycle();
    }

  },1000);
}

function pauseTimer(){

  clearInterval(timer);

  isRunning = false;

  stopPulse();
}

function resetTimer(){

  clearInterval(timer);

  isRunning = false;

  waitingForUser = false;

  stopPulse();

  alarmSound.pause();

  alarmSound.currentTime = 0;

  stopAlarmBtn.classList.add("hidden");

  if(currentMode === "focus"){

    totalSeconds = focusInput.value * 60;

  }else{

    totalSeconds = breakInput.value * 60;
  }

  remainingSeconds = totalSeconds;

  updateDisplay();

  pauseBtn.textContent = "Pause";
}

/* START */

startBtn.addEventListener("click",()=>{

  startTimer();
});

/* PAUSE */

pauseBtn.addEventListener("click",()=>{

  if(waitingForUser) return;

  if(isRunning){

    pauseTimer();

    pauseBtn.textContent = "Resume";

  }else{

    startTimer();

    pauseBtn.textContent = "Pause";
  }
});

/* RESET */

resetBtn.addEventListener("click",resetTimer);

/* STOP ALARM */

stopAlarmBtn.addEventListener("click",()=>{

  alarmSound.pause();

  alarmSound.currentTime = 0;

  stopAlarmBtn.classList.add("hidden");

  waitingForUser = false;

  if(currentMode === "focus"){

    switchMode("break");

    showNotification("Break mode started!");

  }else{

    switchMode("focus");

    showNotification("Focus mode started!");
  }
});

focusInput.addEventListener("change",resetTimer);

breakInput.addEventListener("change",resetTimer);

/* KEYBOARD SHORTCUTS */

document.addEventListener("keydown",(e)=>{

  if(e.code === "Space"){

    e.preventDefault();

    if(waitingForUser) return;

    if(isRunning){

      pauseTimer();

    }else{

      startTimer();
    }
  }

  if(e.key.toLowerCase() === "r"){

    resetTimer();
  }
});

/* THEMES */

const themeButtons =
  document.querySelectorAll(".theme-btn");

themeButtons.forEach(btn=>{

  btn.addEventListener("click",()=>{

    document.body.className =
      btn.dataset.theme;

    themeButtons.forEach(
      b => b.classList.remove("active")
    );

    btn.classList.add("active");
  });
});

/* MUSIC */

const rainAudio =
  document.getElementById("rainAudio");

const cafeAudio =
  document.getElementById("cafeAudio");

const lofiAudio =
  document.getElementById("lofiAudio");

function stopAllMusic(){

  [rainAudio,cafeAudio,lofiAudio].forEach(audio=>{

    audio.pause();

    audio.currentTime = 0;
  });
}

document.querySelectorAll(".music-btn").forEach(btn=>{

  btn.addEventListener("click",()=>{

    if(btn.classList.contains("stop")){

      stopAllMusic();

      return;
    }

    stopAllMusic();

    const sound = btn.dataset.sound;

    if(sound === "rain"){

      rainAudio.play();

    }else if(sound === "cafe"){

      cafeAudio.play();

    }else if(sound === "lofi"){

      lofiAudio.play();
    }
  });
});

/* PWA */

if("serviceWorker" in navigator){

  navigator.serviceWorker.register("sw.js");
}

updateDisplay();

renderSessions();

randomQuote();