const itemElement = document.querySelectorAll("span");
let currentItem = 0;

let interval = setInterval(() => {
  itemElement.item(currentItem).style.animation = "wave 2s linear infinite";
  currentItem++;
  if (currentItem == itemElement.length) clearInterval(interval);
}, 100);
// =================================================
const text = document.querySelector("h2");
const btn = document.querySelector("button");
console.dir(btn);
btn.addEventListener("click", function () {
  if (text.classList.value === "") {
    text.classList.add("cs");
  } else {
    text.classList.remove("cs");
  }
});
