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
    mouseEvent();
  }
}
function setWidth(num) {
  return parseInt(960 / num);
}
defaultGrid();

function mouseEvent() {
  let boxes = document.querySelectorAll(".box");
  boxes.forEach((box) => {
    box.addEventListener(
      "mouseenter",
      (e) => {
        const randomColor = `rgb(${random(255)} ${random(255)} ${random(255)})`;
        e.target.style.background = randomColor;
      },
      { once: true },
    );
  });
}

function random(number) {
  return Math.floor(Math.random() * (number + 1));
}

let userNum = 0;
function getUserNum() {
  userNum = parseInt(prompt("Enter the number of boxes per side :", "16"));
  if (userNum > 100) {
    getUserNum();
  }
  customGrid(userNum);
}
btn.addEventListener("click", getUserNum);

function customGrid(num) {
  container.innerHTML = "";

  for (let i = 0; i < num * num; i++) {
    const divBox = document.createElement("div");
    divBox.classList.add("box");
    divBox.setAttribute(
      "style",
      `flex-basis:${setWidth(num)}px;height:${setWidth(num)}px`,
    );
    container.appendChild(divBox);
  }
  mouseEvent();
}
