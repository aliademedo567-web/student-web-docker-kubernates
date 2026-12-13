const clickButton = document.getElementById("clickButton");
const countDisplay = document.getElementById("count");

// Get saved count
let clickCount = Number(localStorage.getItem("clickCount")) || 0;

// Display saved count
countDisplay.textContent = clickCount;

// Save count after every click
clickButton.addEventListener("click", () => {
clickCount++;
countDisplay.textContent = clickCount;

localStorage.setItem("clickCount", clickCount);
});