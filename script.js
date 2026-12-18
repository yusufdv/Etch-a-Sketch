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

const message = document.querySelector("#message");
const container = document.querySelector(".container");
const squareCount = document.querySelector("#squareCount");
const colorChoice = document.querySelector("#coloringChoice");
const triggerChoice = document.querySelector("#triggerChoice");
const overLaping = document.getElementById("overLaping");

//createing the canvas
function createCanvas(squareNumberPerSide) {
  container.innerHTML = "";
  let html = "";
  let squareSize = 960 / squareNumberPerSide;
  for (let i = 0; i < squareNumberPerSide * squareNumberPerSide; i++) {
    html += `<div class="square" style="width:${squareSize}px; height:${squareSize}px;"></div>`;
  }
  container.innerHTML = html;
}

function draw(event) {
  if (event.target.classList.contains("square")) {
    //try to make a better logic here next time
    let nextShade;
    let alpha;
    let shade;
    shade = Number(event.target.dataset.shade);
    switch (colorChoice.value) {
      case "GrayScale":
        if (
          event.target.style.backgroundColor !== "" &&
          !event.target.dataset.shade &&
          !overLaping.checked
        ) {
          break;
        }
        nextShade = Math.min((shade || 0) + 1, 10);
        alpha = nextShade / 10;
        event.target.dataset.shade = nextShade;
        event.target.style.backgroundColor = `rgba(0, 0, 0, ${alpha})`;
        break;

      case "RGB":
        if (event.target.style.backgroundColor === "" || !overLaping.checked) {
          const r = Math.floor(Math.random() * 256);
          const g = Math.floor(Math.random() * 256);
          const b = Math.floor(Math.random() * 256);
          event.target.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
        }
        break;

      case "eraser":
        event.target.style.backgroundColor = "";
        delete event.target.dataset.shade;
        break;

      default:
        if (event.target.style.backgroundColor === "" || !overLaping.checked) {
          event.target.style.backgroundColor = "black";
        }
        break;
    }
  }
}

//changeing the square color on hoovering
container.addEventListener("mouseover", (event) => {
  if (triggerChoice.value == "mouseover") {
    draw(event);
  } else {
    if (event.buttons === 1) {
      draw(event);
    }
  }
  container.addEventListener("mousedown", (event) => {
    draw(event);
  });
});

//square number input handler with messages
squareCount.addEventListener("change", (event) => {
  const valueInput = parseInt(squareCount.value, 10);
  if (!isNaN(valueInput) && valueInput > 0 && valueInput < 101) {
    createCanvas(valueInput);
    message.innerHTML = `<p class="message">Created ${valueInput} container</p>`;
  } else {
    message.innerHTML = `<p class="message">Wrong input retry please!!</p>`;
  }
});

//using buttun and prompt, for the square numbers
/*squareCount.addEventListener("click", (event) => {
  const value = prompt("how many squares per side(1-40):");
  const returnedValue = parseInt(value, 10);
  if (!isNaN(returnedValue) && (returnedValue > 1 || returnedValue < 40)) {
    createCanvas(returnedValue);
  } else {
    console.log("you inserted a wrong value!!");
  }
});*/

createCanvas(20);
