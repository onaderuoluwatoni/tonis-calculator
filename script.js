const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
let current = "",
  previous = "",
  operator = null;

// Update display
function updateDisplay() {
  display.textContent = current || "0";
  if (display.textContent.length > 8) display.style.fontSize = "36px";
  else if (display.textContent.length > 5) display.style.fontSize = "48px";
  else display.style.fontSize = "60px";
}

// Button click handling
buttons.forEach((btn) => {
  btn.addEventListener("click", () => handleInput(btn));
});

function handleInput(btn) {
  const number = btn.dataset.number;
  const op = btn.dataset.operator;

  if (number !== undefined) {
    if (number === "." && current.includes(".")) return;
    current += number;
    updateDisplay();
  }

  if (op !== undefined) {
    if (current === "") return;
    if (previous !== "") calculate();
    operator = op;
    previous = current;
    current = "";
  }

  if (btn.id === "equals") {
    if (current === "" || previous === "") return;
    calculate();
    operator = null;
  }

  if (btn.id === "clear") {
    current = "";
    previous = "";
    operator = null;
    updateDisplay();
  }
  if (btn.id === "plus-minus") {
    current = (parseFloat(current) * -1).toString();
    updateDisplay();
  }
  if (btn.id === "percent") {
    current = (parseFloat(current) / 100).toString();
    updateDisplay();
  }
}

function calculate() {
  const prev = parseFloat(previous),
    curr = parseFloat(current);
  let result = 0;
  if (operator === "+") result = prev + curr;
  if (operator === "-") result = prev - curr;
  if (operator === "*") result = prev * curr;
  if (operator === "/") result = prev / curr;
  current = result.toString();
  previous = "";
  updateDisplay();
}

// Currency conversion
document.getElementById("convert").addEventListener("click", () => {
  const amount = parseFloat(document.getElementById("amount").value);
  const currency = document.getElementById("currency").value;
  let result = 0;
  switch (currency) {
    case "USD_EUR":
      result = (amount * 0.91).toFixed(2);
      break;
    case "EUR_USD":
      result = (amount * 1.1).toFixed(2);
      break;
    case "USD_GBP":
      result = (amount * 0.79).toFixed(2);
      break;
    case "GBP_USD":
      result = (amount * 1.27).toFixed(2);
      break;
  }
  document.getElementById("conversionResult").textContent = `Result: ${result}`;
});

// Scientific functions dropdown
document.getElementById("scientificSelect").addEventListener("change", (e) => {
  const func = e.target.value;
  let val = parseFloat(current);
  if (isNaN(val)) return;
  switch (func) {
    case "sin":
      current = Math.sin((val * Math.PI) / 180).toString();
      break;
    case "cos":
      current = Math.cos((val * Math.PI) / 180).toString();
      break;
    case "tan":
      current = Math.tan((val * Math.PI) / 180).toString();
      break;
    case "log":
      current = Math.log10(val).toString();
      break;
    case "ln":
      current = Math.log(val).toString();
      break;
    case "sqrt":
      current = Math.sqrt(val).toString();
      break;
    case "sqr":
      current = Math.pow(val, 2).toString();
      break;
    case "recip":
      current = (1 / val).toString();
      break;
  }
  updateDisplay();
  e.target.value = ""; // reset dropdown
});
