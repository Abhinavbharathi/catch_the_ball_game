// script.js

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const startBtn = document.getElementById("startBtn");
const scoreEl = document.getElementById("score");
const leaderboardBody = document.getElementById("leaderboardBody");

let ball, bat, score, gameRunning, ballSpeed;

function initGame() {
  ball = { x: 160, y: 0, dy: 3, radius: 10 };
  bat = { x: 130, y: 440, width: 60, height: 10 };
  score = 0;
  ballSpeed = 3;
  gameRunning = true;
  scoreEl.textContent = "Score: 0";
  update();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#1565c0";
  ctx.fillRect(bat.x, bat.y, bat.width, bat.height);

  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  ctx.fillStyle = "red";
  ctx.fill();

  ctx.strokeStyle = "#4e342e";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 450);
  ctx.lineTo(320, 450);
  ctx.stroke();
}

function update() {
  if (!gameRunning) return;
  ball.y += ball.dy;

  if (
    ball.y + ball.radius >= bat.y &&
    ball.x >= bat.x &&
    ball.x <= bat.x + bat.width
  ) {
    score += getRun();
    scoreEl.textContent = "Score: " + score;
    ball.y = 0;
    ball.x = Math.random() * (canvas.width - 20) + 10;
    ballSpeed += 0.3;
    ball.dy = ballSpeed;
  }

  if (ball.y > canvas.height) {
    gameRunning = false;
    handleGameOver();
  }

  draw();
  requestAnimationFrame(update);
}

function getRun() {
  const runs = [1, 2, 4, 6];
  return runs[Math.floor(Math.random() * runs.length)];
}

// 🏏 Bat Control (mouse + touch)
document.addEventListener("mousemove", (e) => {
  let rect = canvas.getBoundingClientRect();
  bat.x = e.clientX - rect.left - bat.width / 2;
});

document.addEventListener("touchmove", (e) => {
  let rect = canvas.getBoundingClientRect();
  let touch = e.touches[0];
  bat.x = touch.clientX - rect.left - bat.width / 2;
});

// 🏁 Game Over + Leaderboard Handling
function handleGameOver() {
  const playerName = prompt("🏏 Game Over! Enter your name:") || "Player";
  saveScore(playerName, score);
  renderLeaderboard();
  alert(`Well played, ${playerName}! Your score: ${score}`);
}

// 💾 Save score to localStorage
function saveScore(name, score) {
  let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  leaderboard.push({ name, score });
  leaderboard.sort((a, b) => b.score - a.score);
  leaderboard = leaderboard.slice(0, 5); // keep top 5
  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
}

// 📋 Render leaderboard table
function renderLeaderboard() {
  const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  leaderboardBody.innerHTML = "";
  leaderboard.forEach((entry, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${entry.name}</td>
      <td>${entry.score}</td>
    `;
    leaderboardBody.appendChild(row);
  });
}

// 🕹️ Start Game
startBtn.addEventListener("click", initGame);

// Load leaderboard on startup
renderLeaderboard();
