// === ORIGINAL CODE (kept intact) ===
const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");

function jump() {
  if (dino.classList != "jump") {
    dino.classList.add("jump");
    setTimeout(function () {
      dino.classList.remove("jump");
    }, 400); // slightly longer, smoother jump
  }
}

let isAlive = setInterval(function () {
  let dinoTop = parseInt(window.getComputedStyle(dino).getPropertyValue("top"));
  let cactusLeft = parseInt(window.getComputedStyle(cactus).getPropertyValue("left"));

  // Adjusted precise hitbox detection
  if (cactusLeft < 60 && cactusLeft > 0 && dinoTop > 135) {
    alert("Game Over!");
  }
}, 10);

document.addEventListener("keydown", function (event) {
  jump();
});


// === ADD-ONS (no core logic changed) ===

// 🧮 Score counter
let score = 0;
let scoreDisplay = document.getElementById("score");
let scoreInterval = setInterval(() => {
  score++;
  scoreDisplay.innerText = "Score: " + score;
}, 200);

// 🌙 Day/Night toggle
setInterval(() => {
  document.body.classList.toggle("night");
}, 6000);

// 🎵 Sounds
const jumpSound = document.getElementById("jumpSound");
const gameOverSound = document.getElementById("gameOverSound");

document.addEventListener("keydown", (event) => {
  if (event.code === "Space" || event.key === "ArrowUp") {
    if (jumpSound) {
      jumpSound.currentTime = 0;
      jumpSound.play();
    }
  }
});

// 🦖 Duck
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") dino.classList.add("duck");
});
document.addEventListener("keyup", (e) => {
  if (e.key === "ArrowDown") dino.classList.remove("duck");
});

// 🌵 Random cactus size (precise range)
setInterval(() => {
  let randomHeight = Math.floor(Math.random() * 15) + 40; // 40–55px
  cactus.style.height = randomHeight + "px";
}, 1200);

// ⚡ Speed increase (precisely scaled)
let speed = 1.2;
setInterval(() => {
  if (speed > 0.6) speed -= 0.05;
  cactus.style.animation = `block ${speed}s infinite linear`;
}, 5000);

// 🔁 Restart button
const restartBtn = document.getElementById("restart");
restartBtn.addEventListener("click", () => location.reload());

// 🎮 Replace alert with restart & sound
const oldAlert = window.alert;
window.alert = function (msg) {
  if (msg === "Game Over!") {
    if (gameOverSound) gameOverSound.play();
    restartBtn.style.display = "block";
    clearInterval(scoreInterval);
  }
  oldAlert(msg);
};
