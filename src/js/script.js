function timeCatch(ms) {
  const mills = Math.floor(ms % 1000);
  const sec = Math.floor((ms / 1000) % 60);
  const mins = Math.floor((ms / 1000 / 60) % 60);
  const hours = Math.floor((ms / 1000 / 60 / 60) % 24);
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(
    2,
    "0"
  )}:${String(sec).padStart(2, "0")}.${String(mills).padStart(3, "0")}`;
}
let TIME = 0;
const TIME_STEP = 50;

const timerDisplay = document.querySelector(".secondtimer__times");
const timerActions = document.querySelector(".secondtimer__actions");

timerDisplay.textContent = timeCatch(TIME);

let intervalId;
let countTime = TIME;
const updateTimer = () => {
  countTime += TIME_STEP;
  timerDisplay.textContent = timeCatch(countTime);
};

const handleTimerControl = (e) => {
  const target = e.target;
  if (target.tagName !== "BUTTON") return;
  const action = target.dataset.action;
  if (action === "start") {
    if (intervalId) return;
    intervalId = setInterval(updateTimer, TIME_STEP);
  }
  if (action === "reset") {
    clearInterval(intervalId);
    timerDisplay.textContent = timeCatch(0);
    countTime = 0;
    intervalId = null;
  }
  if (action === "pause") {
    clearInterval(intervalId);
    intervalId = null;
  }
};
timerActions.addEventListener("click", handleTimerControl);
