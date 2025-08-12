const holes = document.querySelectorAll(".hole");
const scoreDisplay = document.getElementById("score");
const startBtn = document.getElementById("startBtn");

let score = 0;
let lastHole;
let moleTimeout;
let gameRunning = false;

function randomTime(min, max) {
  return Math.round(Math.random() * (max - min) + min);
}

function randomHole() {
  const idx = Math.floor(Math.random() * holes.length);
  const hole = holes[idx];
  if (hole === lastHole) return randomHole();
  lastHole = hole;
  return hole;
}

function showMole() {
  if (!gameRunning) return; 

  const time = randomTime(600, 1200);
  const hole = randomHole();

  const mole = document.createElement("img");
  mole.src = "images/mole.png";
  mole.classList.add("mole");

  mole.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = "Score: " + score;
    mole.remove();
  });

  hole.appendChild(mole);

  moleTimeout = setTimeout(() => {
    mole.remove();
    showMole();
  }, time);
}

function startGame() {
  if (gameRunning) return;
  gameRunning = true;
  score = 0;
  scoreDisplay.textContent = "Score: 0";
  showMole();
}

startBtn.addEventListener("click", startGame);
