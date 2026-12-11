const container = document.querySelector("#container");
const sizeBtn = document.querySelector("#size-btn");
const clearBtn = document.querySelector("#clear-btn");
const modeSelect = document.querySelector("#mode");

const MAX_SIZE = 100;
let currentSize = 16;

function createGrid(size){
    container.replaceChildren();
    const squarePx = container.clientWidth / size;
    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");
        square.className = ("square");
        square.style.width = squarePx + "px";
        square.style.height = squarePx + "px";
        square.style.flex = "0 0" + squarePx + "px";
        square.dataset.shade = "0";
        square.addEventListener("mouseenter", paint);
        container.appendChild(square);
    }
    currentSize = size;
}

function randomColor(){
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b =  Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}
function paint(event){
    const square = event.currentTarget;
    const mode = modeSelect.value;
    if (mode === "rainbow"){
        square.style.backgroundColor = randomColor();
        square.style.opacity = "1";
        return;
    }
    if (mode === "shade"){
        let level = Number(square.dataset.shade);
        level = Math.min(level + 1, 10);
        square.dataset.shade = String(level);
        square.style.backgroundColor = "black";
        square.style.opacity = String(level / 10);
        return;
    }
    square.style.backgroundColor = "black";
    square.style.opacity = "1";
}

function askForSize(){
    const input = prompt("Squares per side? (1-100)", String(currentSize));
    if (input===null) return;
    const size = Number(input);
    if (!Number.isInteger(size) || size < 1 || size > MAX_SIZE){
        alert("Enter a whole number from 1 to 100.");
        return;
    }
    createGrid(size);
}

sizeBtn.addEventListener("click", askForSize);
clearBtn.addEventListener("click", () => createGrid(currentSize));

createGrid(16);