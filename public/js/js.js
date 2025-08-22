const boardEl = document.getElementById("board");
const turnoEl = document.getElementById("turno");
const mensajeEl = document.getElementById("mensaje");
const menuEl = document.getElementById("menu");
const gameEl = document.getElementById("game");

let board, currentPlayer, gameMode, gameOver;

function startGame(mode) {
  gameMode = mode;
  menuEl.classList.add("hidden");
  gameEl.classList.remove("hidden");
  resetGame();
}

function resetGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameOver = false;
  renderBoard();
  turnoEl.textContent = `Turno de: ${currentPlayer}`;
  mensajeEl.textContent = "";
}

function renderBoard() {
  boardEl.innerHTML = "";
  board.forEach((cell, idx) => {
    const div = document.createElement("div");
    div.classList.add("cell");
    div.textContent = cell;
    div.onclick = () => makeMove(idx);
    boardEl.appendChild(div);
  });
}

function makeMove(index) {
  if (gameOver || board[index] !== "") return;
  board[index] = currentPlayer;
  renderBoard();

  if (checkWinner(board, currentPlayer)) {
    endGame(`Ganó ${currentPlayer} 🎉`, currentPlayer);
    return;
  } else if (board.every((c) => c !== "")) {
    endGame("Empate 🤝", null);
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  turnoEl.textContent = `Turno de: ${currentPlayer}`;

  if (gameMode === "npc" && currentPlayer === "O" && !gameOver) {
    const bestMove = findBestMove(board);
    setTimeout(() => makeMove(bestMove), 500);
  }
}

function endGame(msg, winner) {
  const mensajeEl = document.getElementById("mensaje");
  mensajeEl.textContent = msg;
  gameOver = true;

  if (winner) {
    launchConfetti();
    saveResult(winner, winner === "X" ? "O" : "X");
  }

  const replayBtn = document.createElement("button");
  const menuBtn = document.createElement("button");

  replayBtn.textContent = "Volver a jugar";
  menuBtn.textContent = "Regresar al menú";

  replayBtn.onclick = resetGame;
  menuBtn.onclick = function () {
    const menu = document.getElementById("menu");
    if (menu) {
      menuEl.classList.remove("hidden");
      gameEl.classList.add("hidden");
      menu.scrollIntoView({ behavior: "smooth" });
    }
  };

  mensajeEl.appendChild(document.createElement("br"));
  mensajeEl.appendChild(replayBtn);
  mensajeEl.appendChild(menuBtn);
}

function checkWinner(b, player) {
  const combos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // filas
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // columnas
    [0, 4, 8],
    [2, 4, 6], // diagonales
  ];

  for (let combo of combos) {
    if (combo.every((i) => b[i] === player)) {
      highlightWinner(combo); // resalta las 3 casillas
      return true;
    }
  }
  return false;
}

function highlightWinner(combo) {
  const cells = document.querySelectorAll(".cell");
  combo.forEach((i) => {
    cells[i].classList.add("win");
  });
}

function saveResult(winner, loser) {
  const history = JSON.parse(localStorage.getItem("gatoHistory")) || [];
  history.push({
    winner,
    loser,
    date: new Date().toISOString(),
  });
  localStorage.setItem("gatoHistory", JSON.stringify(history));
}

// --- IA Minimax ---
function findBestMove(b) {
  let bestScore = -Infinity;
  let move;
  for (let i = 0; i < 9; i++) {
    if (b[i] === "") {
      b[i] = "O";
      let score = minimax(b, 0, false);
      b[i] = "";
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }
  return move;
}

function minimax(b, depth, isMax) {
  if (checkWinner(b, "O")) return 10 - depth;
  if (checkWinner(b, "X")) return depth - 10;
  if (b.every((c) => c !== "")) return 0;

  if (isMax) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (b[i] === "") {
        b[i] = "O";
        best = Math.max(best, minimax(b, depth + 1, false));
        b[i] = "";
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (b[i] === "") {
        b[i] = "X";
        best = Math.min(best, minimax(b, depth + 1, true));
        b[i] = "";
      }
    }
    return best;
  }
}
