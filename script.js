// Display input
const display = document.getElementById("display");

// Mode button
const modeBtn = document.getElementById("modeBtn");

// Scientific panel
const sciPanel = document.querySelector(".scientific");

// Mode state
let scientificMode = false;


/* Add value */
function appendValue(value) {
  display.value += value;
}


/* Clear display */
function clearDisplay() {
  display.value = "";
}


/* Delete last character */
function deleteLast() {
  display.value = display.value.slice(0, -1);
}


/* Calculate result */
function calculate() {

  try {
    // Safer than eval
    let result = Function("return " + display.value)();

    display.value = result;

  } catch (error) {

    display.value = "Error";

  }

}


/* Toggle scientific mode */
modeBtn.addEventListener("click", function () {

  scientificMode = !scientificMode;

  if (scientificMode) {
    sciPanel.classList.remove("hidden");
    modeBtn.style.background = "#4ade80";
  } 
  else {
    sciPanel.classList.add("hidden");
    modeBtn.style.background = "#22d3ee";
  }

});


/* Keyboard support */
document.addEventListener("keydown", function (event) {

  let key = event.key;

  // Numbers and operators
  if (!isNaN(key) || "+-*/.".includes(key)) {
    appendValue(key);
  }

  // Enter = Calculate
  if (key === "Enter") {
    calculate();
  }

  // Backspace = Delete
  if (key === "Backspace") {
    deleteLast();
  }

  // Escape = Clear
  if (key === "Escape") {
    clearDisplay();
  }

});
