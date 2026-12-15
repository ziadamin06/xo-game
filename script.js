const cells = document.querySelectorAll(".cell");
const statusText = document.querySelector("p");

let currentPlayer = "X";
let gameOver = false;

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

        return;
    }

    if ([...cells].every(cell => cell.textContent !== "")) {
        statusText.textContent = "It's a draw!";
        gameOver = true;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s turn`;
}

cells.forEach(cell => {
    cell.addEventListener("click", handleClick);
});