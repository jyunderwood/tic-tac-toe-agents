/* -----------------------------------------------
   Tic‑Tac‑Toe vs Bot (Minimax AI)
   ----------------------------------------------- */

const HUMAN = 'X';
const BOT   = 'O';
let board = Array(9).fill(null);      // null = empty, otherwise 'X' or 'O'
let gameOver = false;

// UI references
const cells   = document.querySelectorAll('.cell');
const status  = document.getElementById('status');
const restart = document.getElementById('restart');

// -------------------------------------------------
// Helper: render board to UI
// -------------------------------------------------
function render() {
    board.forEach((val, i) => {
        cells[i].textContent = val ?? '';
        cells[i].classList.toggle('disabled', !!val || gameOver);
    });
    if (gameOver) return;
    status.textContent = turn === HUMAN ? "Your turn (X)" : "Bot's turn (O)";
}

// -------------------------------------------------
// Detect win / draw
// -------------------------------------------------
function checkWinner(b = board) {
    const lines = [
        [0,1,2],[3,4,5],[6,7,8], // rows
        [0,3,6],[1,4,7],[2,5,8], // cols
        [0,4,8],[2,4,6]          // diags
    ];
    for (const [a,b,c] of lines) {
        if (board[a] && board[a] === board[b] && board[a] === board[c])
            return board[a];               // 'X' or 'O'
    }
    return board.includes(null) ? null : 'draw';
}

// -------------------------------------------------
// Human move handler
// -------------------------------------------------
let turn = HUMAN;   // who should move next

function humanMove(idx) {
    if (board[idx] || gameOver) return;
    board[idx] = HUMAN;
    turn = BOT;
    afterMove();
}

// -------------------------------------------------
// After any move: check for end‑game, let bot play if needed
// -------------------------------------------------
function afterMove() {
    render();
    const result = checkWinner();
    if (result) {
        gameOver = true;
        if (result === 'draw')
            status.textContent = "It's a draw!";
        else
            status.textContent = (result === HUMAN ? "You win!" : "Bot wins!");
        return;
    }

    if (turn === BOT) {
        // slight delay so user sees their move first
        setTimeout(botMove, 300);
    }
}

// -------------------------------------------------
// Bot (Minimax) -----------------------------------
// -------------------------------------------------
function botMove() {
    const move = getBestMove(board);
    board[move] = BOT;
    turn = HUMAN;
    afterMove();
}

function getBestMove(b) {
    // If board empty, take a corner (index 0)
    if (b.every(cell => cell === null)) return 0;
    let bestScore = -Infinity;
    let bestIdx = -1;
    for (let i = 0; i < 9; i++) {
        if (b[i] !== null) continue;
        b[i] = BOT;
        const score = minimax(b, 0, false);
        b[i] = null;
        if (score > bestScore) {
            bestScore = score;
            bestIdx = i;
        }
    }
    return bestIdx;
}

function minimax(b, depth, isMaximizing) {
    const result = checkWinner(b);
    if (result) {
        const scores = { [BOT]: 10 - depth, [HUMAN]: depth - 10, draw: 0 };
        return scores[result];
    }
    if (isMaximizing) {
        let best = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (b[i] !== null) continue;
            b[i] = BOT;
            best = Math.max(best, minimax(b, depth + 1, false));
            b[i] = null;
        }
        return best;
    } else {
        let best = Infinity;
        for (let i = 0; i < 9; i++) {
            if (b[i] !== null) continue;
            b[i] = HUMAN;
            best = Math.min(best, minimax(b, depth + 1, true));
            b[i] = null;
        }
        return best;
    }
}

// -------------------------------------------------
// Event listeners
// -------------------------------------------------
cells.forEach(cell => {
    cell.addEventListener('click', () => {
        const idx = Number(cell.dataset.index);
        humanMove(idx);
    });
});
restart.addEventListener('click', () => {
    board = Array(9).fill(null);
    gameOver = false;
    turn = HUMAN;
    render();
    status.textContent = "Your turn (X)";
});

// -------------------------------------------------
// Initial render
// -------------------------------------------------
render();
