// script.js

const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
let board = Array(9).fill(null);
let playerTurn = true; // true = X (human), false = O (bot)

function renderBoard() {
  boardElement.innerHTML = '';
  board.forEach((cell, idx) => {
    const cellDiv = document.createElement('div');
    cellDiv.classList.add('cell');
    cellDiv.dataset.index = idx;
    cellDiv.textContent = cell ? cell : '';
    if (!cell && playerTurn) {
      cellDiv.addEventListener('click', onCellClick);
    }
    boardElement.appendChild(cellDiv);
  });
}

function onCellClick(e) {
  const idx = e.target.dataset.index;
  if (board[idx] || !playerTurn) return;
  board[idx] = 'X';
  playerTurn = false;
  renderBoard();
  if (checkWin('X')) {
    statusElement.textContent = 'You win!';
    endGame();
    return;
  }
  if (board.every(Boolean)) {
    statusElement.textContent = "It's a draw!";
    endGame();
    return;
  }
  statusElement.textContent = "Bot's turn (O)";
  setTimeout(botMove, 500);
}

function botMove() {
  // simple random AI
  const emptyIndices = board.map((v,i)=>v===null?i:null).filter(v=>v!==null);
  if (emptyIndices.length === 0) return;
  const randIdx = emptyIndices[Math.floor(Math.random()*emptyIndices.length)];
  board[randIdx] = 'O';
  playerTurn = true;
  renderBoard();
  if (checkWin('O')) {
    statusElement.textContent = 'Bot wins!';
    endGame();
    return;
  }
  if (board.every(Boolean)) {
    statusElement.textContent = "It's a draw!";
    endGame();
    return;
  }
  statusElement.textContent = "Your turn (X)";
}

function checkWin(symbol) {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // cols
    [0,4,8],[2,4,6] // diagonals
  ];
  return lines.some(line => line.every(idx => board[idx] === symbol));
}

function endGame() {
  // remove click listeners
  const cells = document.querySelectorAll('.cell');
  cells.forEach(c => c.replaceWith(c.cloneNode(true)));
}

// initial render
renderBoard();
