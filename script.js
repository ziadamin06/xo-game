const cells = document.querySelectorAll(".cell");
const statusText = document.querySelector("p");

let currentPlayer = "X";

function handleClick(event) {
    const cell = event.target;

    if (cell.textContent !== "") {
        return;
    }

    cell.textContent = currentPlayer;

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s turn`;
}

cells.forEach(cell => {
    cell.addEventListener("click", handleClick);
});