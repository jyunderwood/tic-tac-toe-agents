const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const resetButton = document.getElementById('reset');

let board = Array(9).fill(null);
let gameActive = true;
const humanPlayer = 'X';
const botPlayer = 'O';

// Winning combinations
const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // rows
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // columns
    [0, 4, 8],
    [2, 4, 6]  // diagonals
];

// Initialize game
function init() {
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('disabled');
        cell.addEventListener('click', handleCellClick);
    });
    board = Array(9).fill(null);
    gameActive = true;
    statusDisplay.textContent = "Your turn (X)";
}

// Handle human move
function handleCellClick(e) {
    const index = parseInt(e.target.getAttribute('data-index'));

    if (!gameActive || board[index]) {
        return;
    }

    makeMove(index, humanPlayer);
    if (checkGameOver()) return;

    // Bot's turn after a short delay
    setTimeout(() => {
        botMove();
        checkGameOver();
    }, 300);
}

// Make a move on the board and UI
function makeMove(index, player) {
    board[index] = player;
    const cell = cells[index];
    cell.textContent = player;
    cell.classList.add('disabled');
}

// Bot selects a random empty cell
function botMove() {
    const emptyIndices = board
        .map((val, idx) => (val === null ? idx : null))
        .filter(idx => idx !== null);

    if (emptyIndices.length === 0) return;

    const randomIdx = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    makeMove(randomIdx, botPlayer);
}

// Check for win, draw, or continue
function checkGameOver() {
    // Check win
    for (const combo of winningCombos) {
        const [a, b, c] = combo;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            gameActive = false;
            statusDisplay.textContent = `${board[a]} wins!`;
            highlightWinningCells(combo);
            return true;
        }
    }

    // Check draw
    if (board.every(cell => cell !== null)) {
        gameActive = false;
        statusDisplay.textContent = "It's a draw!";
        return true;
    }

    // Continue game
    statusDisplay.textContent = board.filter(v => v === humanPlayer).length > board.filter(v => v === botPlayer).length
        ? "Your turn (X)"
        : "Bot's turn (O)";
    return false;
}

// Highlight winning line
function highlightWinningCells(combo) {
    combo.forEach(idx => {
        cells[idx].classList.add('disabled');
        cells[idx].style.backgroundColor = '#90ee90';
    });
}

// Reset button handler
resetButton.addEventListener('click', init);

// Start the game on load
init();
