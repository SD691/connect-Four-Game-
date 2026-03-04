// generate the array of empty grid.
// show that grid on ui
// manipulate that grid to view like the array.
// add the color
// add the win and loose.

// so the things i learned here is.
// hwo to add elements dynamically?
// create cell - document.createElement("div,h2,h3,p etc")
// add class tp this div - cell.classList.add("cell")
// add custom attribute to thsi div - cell.dataset.index = index;
// append this div to the paret div - board.appendChild(cell);
// to access the element  = document.getElementById("id name");

// other way, to add the css to the element rather than rendering -
// const disc = document.querySelector(`.disc[data-index='${res}']`);

// if (disc) {
//   disc.classList.add(current === "R" ? "red" : "yellow");
// }
const row = 6,
  col = 7;
let array = Array(row * col).fill(null);
let board = document.getElementById("board");
let current = "R";

function renderBoard() {
  board = document.getElementById("board");
  board.innerHTML = "";

  array.forEach((value, index) => {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = index;

    const child = document.createElement("div");
    child.classList.add("disc");
    if (value == "R") {
      child.classList.add("red");
    }
    if (value == "Y") {
      child.classList.add("Yellow");
    }
    child.dataset.index = index;
    cell.appendChild(child);
    board.appendChild(cell);
  });
}
renderBoard();

// click and add color to that column.
board.addEventListener("click", function (e) {
  const cell = e.target.closest(".cell");
  if (!cell) return; // clicked outside.
  const idx = Number(cell.dataset.index);

  const res = findIndex(idx);
  console.log("index clicked ", res);
  console.log(array[res]);
  if (res == -1) return;
  if (array[res] !== null) return;

  array[res] = current;
  renderBoard();
  current = current == "R" ? "Y" : "R";
});

function findIndex(index) {
  let v = index % 7;
  for (let i = row - 1; i > -1; i--) {
    v = index + 7 * i;
    if (array[v] == null) return v;
  }
  return -1;
}
// for(int )
