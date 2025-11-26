const grid = document.getElementById('sudoku-grid');
const status = document.getElementById('status');

// Create 9x9 grid
for (let i = 0; i < 81; i++) {
  const input = document.createElement('input');
  input.type = 'number';
  input.min = 1;
  input.max = 9;
  input.classList.add('cell');
  grid.appendChild(input);
}

function getGrid() {
  const cells = document.querySelectorAll('.cell');
  const board = [];
  for (let i = 0; i < 9; i++) {
    board.push([]);
    for (let j = 0; j < 9; j++) {
      const value = parseInt(cells[i * 9 + j].value);
      board[i].push(isNaN(value) ? 0 : value);
    }
  }
  return board;
}

function setGrid(board) {
  const cells = document.querySelectorAll('.cell');
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      cells[i * 9 + j].value = board[i][j] || '';
    }
  }
}

function isValid(board, row, col, num) {
  for (let x = 0; x < 9; x++) {
    if (board[row][x] === num || board[x][col] === num) return false;
  }
  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[startRow + i][startCol + j] === num) return false;
    }
  }
  return true;
}

function solve(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === 0) {
        for (let num = 1; num <= 9; num++) {
          if (isValid(board, row, col, num)) {
            board[row][col] = num;
            if (solve(board)) return true;
            board[row][col] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

function solveSudoku() {
  const board = getGrid();
  status.textContent = "🔍 Solving...";
  setTimeout(() => {
    if (solve(board)) {
      setGrid(board);
      status.textContent = "✅ Sudoku Solved!";
    } else {
      status.textContent = "❌ No solution found.";
    }
  }, 100);
}

function clearGrid() {
  document.querySelectorAll('.cell').forEach(cell => cell.value = '');
  status.textContent = '';
}