
// timer.js
const display = document.getElementById('display');
const minutesInput = document.getElementById('minutes');
const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');

let totalSeconds = 25*60;
let interval = null;
let paused = true;
let initial = totalSeconds;

function format(s){
  const hh = Math.floor(s/3600);
  const mm = Math.floor((s%3600)/60);
  const ss = s%60;
  if(hh>0) return `${pad(hh)}:${pad(mm)}:${pad(ss)}`;
  return `${pad(mm)}:${pad(ss)}`;
}
function pad(n){return n.toString().padStart(2,'0')}

function render(){
  display.textContent = format(totalSeconds);
}

startBtn?.addEventListener('click', () => {
  if (minutesInput.value) {
    initial = Math.max(1, parseInt(minutesInput.value)) * 60;
    totalSeconds = initial;
    minutesInput.value = '';
  }
  if (interval) clearInterval(interval);
  paused = false;
  interval = setInterval(() => {
    if (!paused) {
      if (totalSeconds > 0) {
        totalSeconds--;
        render();
      } else {
        clearInterval(interval);
        alert('⏰ Time up!');
      }
    }
  }, 1000);
});

pauseBtn?.addEventListener('click', () => {
  paused = !paused;
  pauseBtn.textContent = paused ? })
