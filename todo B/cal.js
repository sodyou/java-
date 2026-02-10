// 1. Select elements
let display = document.getElementById("display");
let numButtons = document.querySelectorAll(".num");
let opButtons = document.querySelectorAll(".op");
let clearBtn = document.getElementById("clear");
let equalsBtn = document.getElementById("equals");

let currentInput = "";
let operator = "";
let previousInput = "";

// 2. Number buttons
numButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentInput += btn.textContent;
    display.value = currentInput;
  });
});

// 3. Operator buttons
opButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (currentInput === "") return; // Prevent empty
    if (previousInput !== "") calculate();
    operator = btn.textContent;
    previousInput = currentInput;
    currentInput = "";
  });
});

// 4. Equals button
equalsBtn.addEventListener("click", () => {
  if (currentInput === "" || previousInput === "") return;
  calculate();
  operator = "";
});

// 5. Clear button
clearBtn.addEventListener("click", () => {
  currentInput = "";
  previousInput = "";
  operator = "";
  display.value = "";
});

// 6. Calculation logic
function calculate() {
  let result;
  let a = Number(previousInput);
  let b = Number(currentInput);

  if (operator === "+") result = a + b;
  else if (operator === "-") result = a - b;
  else if (operator === "*") result = a * b;
  else if (operator === "/") result = b !== 0 ? a / b : "Error";

  display.value = result;
  previousInput = result.toString();
  currentInput = "";
}
