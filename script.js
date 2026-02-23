let circleTurn = true;
const mainGrid = document.querySelector(".tictactoe-grid");
const cells = document.getElementsByClassName("grid-cell");
const message = document.getElementById("message");

const haveWon = () => {
  // horizontal checks
  for (let i = 0; i < 3; i++) {
    if (
      cells[i * 3].innerText === cells[i * 3 + 1].innerText &&
      cells[i * 3 + 1].innerText === cells[i * 3 + 2].innerText &&
      cells[i * 3].innerText !== ""
    )
      return [i * 3, i * 3 + 1, i * 3 + 2];
  }

  // vertical checks
  for (let i = 0; i < 3; i++) {
    if (
      cells[i].innerText === cells[i + 3].innerText &&
      cells[i + 3].innerText === cells[i + 6].innerText &&
      cells[i].innerText !== ""
    )
      return [i, i + 3, i + 6];
  }

  // positive diagonal
  if (
    cells[0].innerText === cells[4].innerText &&
    cells[4].innerText === cells[8].innerText &&
    cells[0].innerText !== ""
  ) {
    return [0, 4, 8];
  }

  // negative diagonal
  if (
    cells[2].innerText === cells[4].innerText &&
    cells[4].innerText === cells[6].innerText &&
    cells[2].innerText !== ""
  ) {
    return [2, 4, 6];
  }

  return null;
};

let count = 0;

function handleClick(e) {
  if (e.target.classList.contains("grid-cell") && e.target.innerHTML === "") {
    e.target.innerHTML = circleTurn ? "◯" : "╳";
    circleTurn = !circleTurn;
  }

  count ++;
  let winner = haveWon();
  if (!winner) {
    if (count === 9) {
      message.innerText = "Nobody won!";
    }
    return;
  }
  Array.from(cells).filter((_, idx) => winner.includes(idx)).forEach(cell  => (cell.classList.add('green-cell')));
  message.innerText = `${cells[winner[0]].innerText} wins!`;
  mainGrid.removeEventListener('click', handleClick);
}

mainGrid.addEventListener("click", handleClick);

const reset = document.getElementById("reset");
reset.addEventListener("click", (_) => location.reload());
