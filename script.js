"use strict";

const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");

const resetBtn = document.getElementById("resetBtn");
const changeNamesBtn = document.getElementById("changeNamesBtn");

const playerSetup = document.getElementById("player-setup");
const startBtn = document.getElementById("startBtn");

const inputX = document.getElementById("playerX");
const inputO = document.getElementById("playerO");

let playerXName = "Jugador X";
let playerOName = "Jugador O";

let board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;


// ========== RENDERIZAR TABLERO ==========
function renderBoard() {
    boardElement.innerHTML = "";

    board.forEach((value, index) => {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.textContent = value;

        // 🎨 COLORES DE X Y O
        if (value === "X") cell.style.color = "blue";
        if (value === "O") cell.style.color = "red";

        cell.addEventListener("click", () => play(index));
        boardElement.appendChild(cell);
    });
}


// ========== JUGAR ==========
function play(index) {
    if (gameOver) return;
    if (board[index] !== "") return;

    board[index] = currentPlayer;
    renderBoard();

    if (checkWinner()) {
        statusElement.textContent =
            currentPlayer === "X"
                ? `¡${playerXName} gana!`
                : `¡${playerOName} gana!`;

        gameOver = true;
        return;
    }

    if (board.every(c => c !== "")) {
        statusElement.textContent = "¡Empate!";
        gameOver = true;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusElement.textContent =
        currentPlayer === "X"
            ? `Turno de ${playerXName}`
            : `Turno de ${playerOName}`;
}


// ========== COMPROBAR GANADOR ==========
function checkWinner() {
    const wins = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6],
    ];

    return wins.some(([a,b,c]) =>
        board[a] !== "" && board[a] === board[b] && board[a] === board[c]
    );
}


// ========== REINICIAR JUEGO ==========
function resetGame() {
    board = Array(9).fill("");
    currentPlayer = "X";
    gameOver = false;
    statusElement.textContent = `Turno de ${playerXName}`;
    renderBoard();
}


// ========== INICIAR JUEGO ==========
startBtn.addEventListener("click", () => {
    playerXName = inputX.value.trim() || "Jugador X";
    playerOName = inputO.value.trim() || "Jugador O";

    playerSetup.style.display = "none";

    boardElement.style.display = "grid";
    resetBtn.style.display = "inline-block";
    changeNamesBtn.style.display = "inline-block";

    resetGame();
});


// ========== BOTÓN REINICIAR ==========
resetBtn.addEventListener("click", resetGame);


// ========== BOTÓN CAMBIAR NOMBRES ==========
changeNamesBtn.addEventListener("click", () => {
    playerSetup.style.display = "block";

    inputX.value = playerXName;
    inputO.value = playerOName;

    boardElement.style.display = "none";
    resetBtn.style.display = "none";
    changeNamesBtn.style.display = "none";

    statusElement.textContent = "";
});
