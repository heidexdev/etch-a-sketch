const container = document.querySelector(".container");
const btn = document.querySelector(".btn");

function defaultGrid() {
  for (let i = 0; i < 16 * 16; i++) {
    const divBox = document.createElement("div");
    // divBox.textContent = "";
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
