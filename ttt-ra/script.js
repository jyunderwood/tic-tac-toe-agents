
// Tic-Tac-Toe Game Script

const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const resetButton = document.getElementById('resetBtn');

let board = Array(9).fill(null);
let currentPlayer = 'X'; // Human is X, Bot is O
let gameActive = true;

// Winning combinations
const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // columns
    [0,4,8],[2,4,6]          // diagonals
];

// Initialize board UI
function initBoard() {
    boardElement.querySelectorAll('.cell').forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('X','O');
        cell.addEventListener('click', onCellClick);
    });
    statusElement.textContent = "Your turn";
    board = Array(9).fill(null);
    currentPlayer = 'X';
    gameActive = true;
}

// Handle human click
function onCellClick(e) {
    const index = Number(e.target.dataset.index);
    if (!gameActive || board[index] !== null) return;
    makeMove(index, 'X');
    if (checkGameOver()) return;
    // Bot's turn after short delay
    gameActive = false;
    statusElement.textContent = "Bot's turn";
    setTimeout(() => {
        botMove();
        checkGameOver();
        if (gameActive) {
            gameActive = true;
            statusElement.textContent = "Your turn";
        }
    }, 500);
}

// Place a mark on board and UI
function makeMove(idx, player) {
    board[idx] = player;
    const cell = boardElement.querySelector(`.cell[data-index="${idx}"]`);
    cell.textContent = player;
    cell.classList.add(player);
}

// Bot selects a random empty cell
function botMove() {
    const emptyIndices = board.map((v,i) => v===null ? i : null).filter(v=>v!==null);
    if (emptyIndices.length === 0) return;
    const randomIdx = emptyIndices[Math.floor(Math.random()*emptyIndices.length)];
    makeMove(randomIdx, 'O');
}

// Check win or draw
function checkGameOver() {
    const winner = getWinner();
    if (winner) {
        statusElement.textContent = winner === 'X' ? "You win!" : "Bot wins!";
        gameActive = false;
        return true;
    }
    if (board.every(cell => cell !== null)) {
        statusElement.textContent = "Draw!";
        gameActive = false;
        return true;
    }
    return false;
}

// Determine winner
function getWinner() {
    for (const pattern of winPatterns) {
        const [a,b,c] = pattern;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    return null;
}

// Reset button handler
resetButton.addEventListener('click', initBoard);

// Start the game
initBoard();
