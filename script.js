const cells = document.querySelectorAll(".cell");
const statusText = document.querySelector("p");

const restartButton = document.getElementById("restart");
const resetScoreButton = document.getElementById("reset-score");

let currentPlayer = "X";
let gameOver = false;

let scoreX = 0;
let scoreO = 0;
let scoreDraw = 0;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function updateScoreboard() {
    document.getElementById("score-x").textContent = scoreX;
    document.getElementById("score-o").textContent = scoreO;
    document.getElementById("score-draw").textContent = scoreDraw;
}

function checkWin() {
    return winPatterns.find(pattern =>
        pattern.every(index =>
            cells[index].textContent === currentPlayer
        )
    );
}

function handleClick(event) {
    if (gameOver) {
        return;
    }

    const cell = event.target;

    if (cell.textContent !== "") {
        return;
    }

    cell.textContent = currentPlayer;

    const winningPattern = checkWin();

    if (winningPattern) {
        statusText.textContent = `Player ${currentPlayer} wins!`;
        gameOver = true;

        winningPattern.forEach(index => {
            cells[index].classList.add("winner");
        });

        if (currentPlayer === "X") {
            scoreX++;
        } else {
            scoreO++;
        }

        updateScoreboard();
        return;
    }

    if ([...cells].every(cell => cell.textContent !== "")) {
        statusText.textContent = "It's a draw!";
        gameOver = true;

        scoreDraw++;
        updateScoreboard();
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function restartGame() {
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("winner");
    });

    currentPlayer = "X";
    gameOver = false;

    statusText.textContent = "Player X's turn";
}

function resetScore() {
    scoreX = 0;
    scoreO = 0;
    scoreDraw = 0;

    updateScoreboard();
    restartGame();
}

cells.forEach(cell => {
    cell.addEventListener("click", handleClick);
});

restartButton.addEventListener("click", restartGame);
resetScoreButton.addEventListener("click", resetScore);