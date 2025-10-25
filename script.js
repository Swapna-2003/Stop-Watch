let startTime = 0;
let elapsedTime = 0;
let timerInterval;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

function updateDisplay() {
  const time = Date.now() - startTime + elapsedTime;
  const minutes = Math.floor(time / 60000);
  const seconds = Math.floor((time % 60000) / 1000);
  const milliseconds = time % 1000;

  display.textContent =
    `${String(minutes).padStart(2, '0')} : ` +
    `${String(seconds).padStart(2, '0')} : ` +
    `${String(milliseconds).padStart(3, '0')}`;
}

function startTimer() {
  startTime = Date.now();
  timerInterval = setInterval(updateDisplay, 10);
  startBtn.disabled = true;
}

function stopTimer() {
  clearInterval(timerInterval);
  elapsedTime += Date.now() - startTime;
  startBtn.disabled = false;
}

function resetTimer() {
  clearInterval(timerInterval);
  startTime = 0;
  elapsedTime = 0;
  display.textContent = "00 : 00 : 000";
  startBtn.disabled = false;
}

startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
