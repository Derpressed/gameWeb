const snakeBody = document.getElementById("snakeBody");
const boundaryDiv = document.getElementById("inner-div");

const boundaryX = parseFloat(getComputedStyle(boundaryDiv).width);
const boundaryY = parseFloat(getComputedStyle(boundaryDiv).height);

const snakeWidth = parseFloat(getComputedStyle(snakeBody).width);
const snakeHeight = parseFloat(getComputedStyle(snakeBody).height);

let x = 0;
let y = 0;

let keys = {
  w: false,
  a: false,
  s: false,
  d: false
};

document.addEventListener("keydown", function (e) {
  const key = e.key.toLowerCase();
  if (key in keys) keys[key] = true;
});

document.addEventListener("keyup", function (e) {
  const key = e.key.toLowerCase();
  if (key in keys) keys[key] = false;
});

function gameLoop() {
  if (keys.w && y > 0) y -= 5;
  if (keys.s && y + snakeHeight < boundaryY) y += 5;
  if (keys.a && x > 0) x -= 5;
  if (keys.d && x + snakeWidth + 5 < boundaryX) x += 5;

  snakeBody.style.transform = `translate(${x}px, ${y}px)`;
}

setInterval(gameLoop, 16);