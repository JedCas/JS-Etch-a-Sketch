const container = document.querySelector("#container");
const sizeBzn = document.querySelector("#size-btn");
const clearBtn = document.querySelector("#clear-btn");
const mdoeSelect = document.querySelector("#mode");

const MAX_SIZE = 100;
let currentSize = 16;

function createGrid(size){
    container.replaceChildren();
    const squareSize = 100/ size;
    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.style.width = `${squareSize}%`;
        square.style.height = `${squareSize}%`;
        square.dataset.shade = "0";
        square.addEventListener("mouseenter", paint);
        container.appendChild(square);
    }
    currentSize = size;
}

function randomCol