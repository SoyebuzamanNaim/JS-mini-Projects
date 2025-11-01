const btn = document.getElementById("shakeBtn");
// Add click event listener to trigger shake animation
btn.addEventListener("click", () => {
  btn.classList.add("shake");
});

// Remove the shake class after animation finishes
// This keeps the DOM clean and allows the animation to be triggered again
btn.addEventListener("animationend", () => {
  btn.classList.remove("shake");
});


// shake by function
function shake() {
  const btn = document.getElementById("shakeBtn2");
  btn.classList.add("shake");
  setTimeout(() => {
    btn.classList.remove("shake");
  }, 500);
}