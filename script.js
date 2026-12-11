const tape = document.querySelector("#tape");
const playButton = document.querySelector("#play");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const status = document.querySelector("#status");
const trackButtons = [...document.querySelectorAll("[data-track]")];
const tracks = [...document.querySelectorAll(".track")];
const lines = tracks.map((track) => [...track.querySelectorAll(".letter > p")]);
const trackNames = tracks.map((track) => track.querySelector("h2").textContent);
let trackIndex = 0;
let lineIndex = 0;
let started = false;
let playing = false;
let finished = false;
let timer;

function setPlaying(value) {
  playing = value;
  tape.classList.toggle("spin", value);
  playButton.textContent = value ? "Ⅱ থামাও" : "▶ চালাও";
}

function showTrack(index) {
  clearTimeout(timer);
  trackIndex = index;
  lineIndex = 0;
  finished = false;
  tracks.forEach((track, i) => {
    track.hidden = i !== index;
    trackButtons[i].setAttribute("aria-current", String(i === index));
  });
  lines[index].forEach((line, i) => { line.hidden = i !== 0; });
  status.textContent = trackNames[index];
  if (playing) timer = setTimeout(advance, 3000);
}

function advance() {
  lineIndex += 1;
  const line = lines[trackIndex][lineIndex];
  if (line) {
    line.hidden = false;
    timer = setTimeout(advance, 3600);
  } else if (trackIndex + 1 < tracks.length) {
    showTrack(trackIndex + 1);
  } else {
    finished = true;
    setPlaying(false);
    playButton.textContent = "▶ আবার বাজাও";
    status.textContent = "চিঠি শেষ";
  }
}

playButton.addEventListener("click", () => {
  if (playing) {
    clearTimeout(timer);
    setPlaying(false);
    status.textContent = "পজ · " + trackNames[trackIndex];
    return;
  }

  setPlaying(true);
  if (!started || finished) {
    started = true;
    [previous, next, ...trackButtons].forEach((button) => { button.disabled = false; });
    showTrack(0);
    return;
  }

  status.textContent = trackNames[trackIndex];
  timer = setTimeout(advance, 1800);
});

previous.addEventListener("click", () => showTrack((trackIndex + tracks.length - 1) % tracks.length));
next.addEventListener("click", () => showTrack((trackIndex + 1) % tracks.length));
trackButtons.forEach((button, index) => button.addEventListener("click", () => showTrack(index)));
