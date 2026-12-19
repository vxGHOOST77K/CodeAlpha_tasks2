
const screen = document.getElementById("screen");
const previous = document.getElementById("previous");
const buttons = document.querySelectorAll(".buttons button");

let expression = "";
let justCalculated = false;

// Update calculator display
function updateDisplay() {
    screen.value = expression || "0";
}

// Add numbers and operators
function appendValue(value) {

    if (justCalculated) {
        if (/[0-9.]/.test(value)) {
            expression = "";
        }
        justCalculated = false;
    }

    const last = expression.slice(-1);

    // Prevent multiple decimal points in one number
    if (value === ".") {
        const currentNumber = expression.split(/[+\-*/%]/).pop();

        if (currentNumber.includes(".")) return;

        if (currentNumber === "") {
            expression += "0";
        }
    }

    // Replace the last operator if another is entered
    if (/[+\-*/%]/.test(value)) {
        if (!expression) return;

        if (/[+\-*/%]$/.test(expression)) {
            expression = expression.slice(0, -1);
        }
    }

    expression += value;
    updateDisplay();
}

// Clear everything
function clearScreen() {
    expression = "";
    previous.textContent = "";
    justCalculated = false;
    updateDisplay();
}

// Delete last character
function deleteLast() {
    expression = expression.slice(0, -1);
    justCalculated = false;
    updateDisplay();
}

// Change positive to negative
function toggleSign() {
    if (!expression) return;

    if (justCalculated) justCalculated = false;

    if (/^\d*\.?\d+$/.test(expression)) {
        expression = String(-Number(expression));
        updateDisplay();
    }
}

// Calculate result
function calculate() {

    if (!expression) return;

    try {
        // Only allow valid arithmetic characters
        if (!/^[0-9+\-*/%.()\s]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Math error");
        }

        previous.textContent = expression + " =";

        expression = String(
            Number(result.toPrecision(12))
        );

        justCalculated = true;
        updateDisplay();

    } catch (error) {
        screen.value = "Error";
        expression = "";
        justCalculated = false;
    }
}

// Button click events
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value !== undefined) {
            appendValue(value);
        }

        if (action === "clear") clearScreen();

        if (action === "delete") deleteLast();

        if (action === "calculate") calculate();

        if (action === "sign") toggleSign();

    });

});

// Keyboard support
document.addEventListener("keydown", event => {

    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        appendValue(key);
    }

    else if (/^[+\-*/%]$/.test(key)) {
        appendValue(key);
    }

    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    else if (key === "Backspace") {
        deleteLast();
    }

    else if (key === "Escape") {
        clearScreen();
    }

});
