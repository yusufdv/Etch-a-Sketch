/*const container = document.getElementById("container");
const resizeBtn = document.getElementById("resize-btn");

// 1. Create the grid of squares
function createGrid(size) {
    // Clear any existing grid
    container.innerHTML = "";

    // Calculate each square's size (container is 960px)
    const squareSize = 960 / size;

    // Create size * size squares
    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        // 2. Add hover effect — color changes on mouseover
        square.addEventListener("mouseover", () => {
            square.style.backgroundColor = "black";
        });

        container.appendChild(square);
    }
}

// 3. Button click — prompt user for new grid size
resizeBtn.addEventListener("click", () => {
    let newSize = prompt("Enter number of squares per side (max 100):");
    newSize = parseInt(newSize);

    // Validate input
    if (isNaN(newSize) || newSize < 1 || newSize > 100) {
        alert("Please enter a number between 1 and 100.");
        return;
    }

    createGrid(newSize);
});

// 4. Initialize with a default 16x16 grid
createGrid(16);
*/

const container = document.querySelector(".container");
const buttonChange = document.querySelector("#resize-btn");

function createCanvas(squareNumberPerSide) {
  container.innerHTML = "";
  let squareSize = 960 / squareNumberPerSide;
  for (let i = 0; i < squareNumberPerSide * squareNumberPerSide; i++) {
    container.innerHTML += `<div class="square" style="width:${squareSize}px; height:${squareSize}px;"></div>`;
  }
}

container.addEventListener("mouseover", (event) => {
  if (event.target.classList.contains("square")) {
    event.target.style.backgroundColor = "black";
  }
});

buttonChange.addEventListener("click", (event) => {
  const value = prompt("how many squares per side(1-40):");
  const returnedValue = parseInt(value, 10);
  if (!isNaN(returnedValue) && (returnedValue > 1 || returnedValue < 40)) {
    createCanvas(returnedValue);
  } else {
    console.log("you inserted a wrong value!!");
  }
});

createCanvas(20);
