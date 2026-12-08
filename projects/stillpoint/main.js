
var patterns = {
  calm: [5, 0, 5, 0],
  box: [4, 4, 4, 4],
  slow: [4, 7, 8, 0],
  reset: [4, 0, 6, 0]
};
var words = ["Breathe in", "Hold", "Breathe out", "Hold"];
var sizes = [1, 1, 0.55, 0.55];   

var running = false;
var step = 0;
var endTime = 0;
var timer, ticker, fader;
var music = new Audio();
music.loop = true;

//room colour
function setHue(deg) {
  document.body.style.setProperty("--hue", deg + "deg");
  localStorage.hue = deg;
}
logo.onclick = function () {
  setHue((Number(localStorage.hue || 0) + 120) % 300);
};
setHue(Number(localStorage.hue || 0));


function showStart() {
  sub.textContent = pattern.selectedOptions[0].text + ", " + minutes.value + " minutes";
  left.textContent = "";
  localStorage.pattern = pattern.value;
  localStorage.mins = minutes.value;
}
pattern.onchange = showStart;
minutes.onchange = showStart;


function playMusic() {
  clearInterval(fader);
  music.volume = 1;
  if (song.value) music.play();
  else music.pause();
}
song.onchange = function () {
  if (song.value) music.src = song.value;
  playMusic();
};
function fadeMusic() {
  fader = setInterval(function () {
    music.volume = Math.max(0, music.volume - 0.05);
    if (music.volume == 0) {
      clearInterval(fader);
      music.pause();
    }
  }, 100);
}


function nextStep() {
  if (!running) return;
  if (step == 0 && Date.now() >= endTime) {
    endSession(true);  
    return;
  }
  var secs = patterns[pattern.value][step];
  if (secs > 0) {
    word.textContent = words[step];
    orb.style.transitionDuration = secs + "s";
    orb.style.transform = "scale(" + sizes[step] + ")";
  }
  timer = setTimeout(function () {
    step = (step + 1) % 4;
    nextStep();
  }, secs * 1000);
}


function tick() {
  var secs = Math.max(0, endTime - Date.now()) / 1000;
  var s = Math.ceil(secs);
  left.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") + " left";
  document.title = left.textContent;
  ring.style.strokeDashoffset = 967.6 * (1 - secs / (minutes.value * 60));  
}

function begin() {
  running = true;
  step = 0;
  endTime = Date.now() + minutes.value * 60000;
  pattern.disabled = true;
  minutes.disabled = true;
  playMusic();
  go.textContent = "End";
  word.textContent = "Settle in";
  sub.textContent = "Sit comfortably";
  timer = setTimeout(nextStep, 1200);
  ticker = setInterval(tick, 250);
}

//timer thing
function endSession(done) {
  running = false;
  clearTimeout(timer);
  clearInterval(ticker);
  fadeMusic();
  document.title = "Stillpoint";
  pattern.disabled = false;
  minutes.disabled = false;
  go.textContent = "Begin";
  ring.style.strokeDashoffset = 0;
  orb.style.transform = "scale(0.55)";
  word.textContent = done ? "Well done" : "Just breathe";
  showStart();
  if (!done) return;

  sub.textContent = "Notice how your body feels now.";
}

go.onclick = orb.onclick = function () {
  if (running) endSession(false);
  else begin();
};
document.onkeydown = function (e) {
  if (e.key == "Escape" && running) endSession(false);
};


var tabs = document.querySelectorAll(".tabs button");
function showTab(n) {
  if (running) endSession(false);
  breathe.hidden = n != 0;
  checkin.hidden = n != 1;
  tabs[0].classList.toggle("on", n == 0);
  tabs[1].classList.toggle("on", n == 1);
}


function checkIn(pick) {
  pattern.value = pick;
  showStart();
  advice.textContent = "I set your pattern to " + pattern.selectedOptions[0].text + ". Tap Breathe to start.";
}

//time
function showClock() {
  var options = { month: "short", day: "2-digit", hour: "numeric", minute: "2-digit" };
  clock.textContent = new Date().toLocaleString([], options).toUpperCase();
}
showClock();
setInterval(showClock, 30000);
showStart();
