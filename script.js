const btn = document.getElementById('game-btn');
const timerBox = document.getElementById('timer-box');
const audio = document.getElementById('game-start');
let clicks = 0;
const totalTargets = 20;
let startTime = 0;
let timerInterval = null;
let isGameRunning = false;
let isWaiting = false;
btn.addEventListener('click', () => {
  if (isWaiting) return;
  if (!isGameRunning) {
    audio.currentTime = 0;
    audio.play().catch(err => console.log("Add your audio file to hear sound:", err));
    isWaiting = true;
    btn.disabled = true;
    btn.textContent = "Get Ready...";
    setTimeout(() => {
      isWaiting = false;
      isGameRunning = true;
      btn.disabled = false;
      clicks = 1;
      startTime = Date.now();
      timerBox.style.display = 'block';
      btn.classList.add('teleporting');
      btn.textContent = `Catch me! (${clicks}/${totalTargets})`;
      teleportButton();
      timerInterval = setInterval(() => {
        const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
        timerBox.textContent = `Time: ${elapsed}s`;
      }, 10);
    }, 3000);
    return;
  }
  clicks++;
  if (clicks <= totalTargets) {
    btn.textContent = `${clicks}/${totalTargets}`;
    teleportButton();
  } else {
    endGame();
  }
});
function teleportButton() {
  const maxX = window.innerWidth - btn.offsetWidth - 20;
  const maxY = window.innerHeight - btn.offsetHeight - 20;
  const randomX = Math.max(10, Math.floor(Math.random() * maxX));
  const randomY = Math.max(10, Math.floor(Math.random() * maxY));
  btn.style.left = `${randomX}px`;
  btn.style.top = `${randomY}px`;
}
function endGame() {
  clearInterval(timerInterval);
  const finalTime = ((Date.now() - startTime) / 1000).toFixed(2);
  timerBox.textContent = `Final Time: ${finalTime}s!`;
  btn.style.display = 'none';
  setTimeout(() => {
    timerBox.style.display = 'none';
    timerBox.textContent = 'Time: 0.00s';
    btn.classList.remove('teleporting');
    btn.style.left = '';
    btn.style.top = '';
    btn.style.display = 'inline-block';
    btn.textContent = 'Insert Coin';
    isGameRunning = false;
  }, 2000);
}