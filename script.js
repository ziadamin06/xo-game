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