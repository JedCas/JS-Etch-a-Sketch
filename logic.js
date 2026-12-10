let container = document.getElementsByClassName("container")
function createGrid(size){
    container.innerHTML = "";
    for (let i = 0; i < size; i++) {
        let square = document.createElement("div");
        square.className = "square";
        square.flex = "1 0 calc(100% / size)"
        document.body.container.append(square);
    }
}