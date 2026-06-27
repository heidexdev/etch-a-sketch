const container = document.querySelector(".container");
const btn = document.querySelector(".btn");

function defaultGrid() {
  for (let i = 0; i < 16 * 16; i++) {
    const divBox = document.createElement("div");
    divBox.classList.add("box");
    divBox.setAttribute(
      "style",
      `flex-basis:${setWidth(16)}px;height:${setWidth(16)}px`,
    );
    container.appendChild(divBox);
  }
}
function setWidth(num) {
  return parseInt(960 / num);
}
defaultGrid();

const boxes = document.querySelectorAll(".box");

boxes.forEach((box) => {
  box.addEventListener("mouseenter", (e) => {
    const randomColor = `rgb(${random(255)} ${random(255)} ${random(255)})`;
    e.target.style.background = randomColor;
  });
});

function random(number) {
  return Math.floor(Math.random() * (number + 1));
}
