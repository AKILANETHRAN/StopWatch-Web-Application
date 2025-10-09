let hours = 0, minutes = 0, seconds = 0, milliseconds = 0;
let timer;
let running = false;

const timeDisplay = document.getElementById("time");
const lapsList = document.getElementById("laps");
const startStopBtn = document.getElementById("startStop");

function updateTime() {
  milliseconds += 10;  // update every 10ms
  if (milliseconds >= 1000) {
    milliseconds = 0;
    seconds++;
  }
  if (seconds >= 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes >= 60) {
    minutes = 0;
    hours++;
  }

  let h = hours.toString().padStart(2, '0');
  let m = minutes.toString().padStart(2, '0');
  let s = seconds.toString().padStart(2, '0');
  let ms = Math.floor(milliseconds / 10).toString().padStart(2, '0'); // show 2-digit ms

  timeDisplay.textContent = `${h}:${m}:${s}:${ms}`; // display hours:minutes:seconds:ms
}

startStopBtn.addEventListener("click", () => {
  if (!running) {
    timer = setInterval(updateTime, 10); // update every 10ms
    startStopBtn.textContent = "Pause";
    running = true;
  } else {
    clearInterval(timer);
    startStopBtn.textContent = "Start";
    running = false;
  }
});

document.getElementById("reset").addEventListener("click", () => {
  clearInterval(timer);
  hours = minutes = seconds = milliseconds = 0;
  timeDisplay.textContent = "00:00:00:00";
  startStopBtn.textContent = "Start";
  running = false;
  lapsList.innerHTML = '';
});

document.getElementById("lap").addEventListener("click", () => {
  const lapTime = timeDisplay.textContent;
  const li = document.createElement("li");
  li.textContent = lapTime;
  lapsList.appendChild(li);
});
