
const container = document.querySelector("#container");
function createGrid(n){
container.innerHTML = "";
for (let i = 1; i <=n*n; i++) {
    const square = document.createElement("div");
    let darkness = 0;
    square.classList.add("square");
     square.style.width = `${600 / n}px`;
     square.style.height = `${600 / n}px`;
     container.appendChild(square);
     square.addEventListener("mouseover", function() {
     darkness += 10;
     square.style.filter = `brightness(${100 - darkness}%)`;
     let red = Math.floor(Math.random() * 256);
     let green = Math.floor(Math.random() * 256);
     let blue = Math.floor(Math.random() * 256);
     square.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;

});
}
}
const resizeButton = document.querySelector("#resize");
    resizeButton.addEventListener("click", function() {
    let n = parseInt(prompt("Please enter the grid size between 1 and 100:"));
    if (isNaN(n) || n < 1 || n > 100) {
    alert("Please enter a number between 1 and 100");
    return;
}
createGrid(n);

});
createGrid(16);


