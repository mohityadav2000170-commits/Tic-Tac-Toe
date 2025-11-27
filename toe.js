// ...existing code...
const boxes = document.querySelectorAll(".box");
const resetbtn = document.querySelector(".btn");

let board = Array(9).fill('');
let current = 'O'; // start player
let active = true;

const winPattern = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function checkWin() {
  for (const [a,b,c] of winPattern) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  }
  return null;
}

boxes.forEach((box, idx) => {
  box.addEventListener('click', () => {
    if (!active || board[idx]) return;      // ignore if game over or filled
    board[idx] = current;
    box.textContent = current;
    const winner = checkWin();
    if (winner) {
      active = false;
      setTimeout(() => alert(`Congratulations! Player ${winner} wins!`), 50);
      return;
    }
    if (board.every(Boolean)) {
      active = false;
      setTimeout(() => alert("It's a draw!"), 50);
      return;
    }
    current = current === 'O' ? 'X' : 'O';  // switch turn
  });
});

resetbtn.addEventListener('click', () => {
  board.fill('');
  boxes.forEach(b => { b.textContent = ''; b.classList.remove('win','o','x'); });
  current = 'O';
  active = true;
});
