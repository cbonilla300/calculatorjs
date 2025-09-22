// ===================================================================
// DO NOT MODIFY THE CODE BELOW - Call or reference them in your code as needed
// ===================================================================

// Takes in a number and updates the readonly display input
function updateDisplay(value) {
  const display = document.getElementById("display");
  display.value = String(value);
}

// Gets the value from the readonly display input
// Returns a number
// Doesn't need to be used but can help you verify
// the current value on the display
function getDisplay() {
  const display = document.getElementById("display");
  //parseFloat changes the string into a number we can use
  return display.value;
}

//Set up display to show zero when starting
updateDisplay(0);

console.log("Initial value of display: ", getDisplay());

// ===================================================================
// DO NOT MODIFY THE CODE Above - Call or reference them in your code as needed
// ===================================================================

/**
 * Main input handler called from HTML buttons
 * This function receives ALL button clicks and routes them to the appropriate handler
 * @param {string} input - The input value from button clicks
 *
 * HINT: This function should:
 * 1. Check if input is a number (0-9) and handle number input
 * 2. Check if input is an operator (+, -, *, /) and handle operator input
 * 3. Check if input is a decimal point (.) and handle decimal input( )
 * 4. Check if input is equals (=) and execute the operation
 * 5. Check if input is clear (C) and reset the calculator
 * 6. Don't forget to call updateDisplay() at the end to refresh the screen!
 */
let firstOperand = null;
let waitingForSecond = false;
let operator = null;
let currentDisplay = "0";
function handleInput(input) {
  console.log(`Button clicked: ${input}`);
  // Your code here
  // Use if statements to check what type of input was received
  // Then call the appropriate helper function
  // you may need to use parseFloat

  // Handle if input is number
  if (!isNaN(input)) {
    
    console.log(`You entered ${input}`);
    handleNumber(input );
  }  
  else if(input === ".") {
      handleDecimal(input);
    }
  
  // Handle if input is operator
  else if (input === "+" ||
      input === "-" ||
      input === "*" ||
      input === "/" ) {
    handleOperator(input);
  }
  else if (input === "C") {
    resetCalculator();

  }
  else if (input === "=") {
    
  }
  updateDisplay(currentDisplay);
  // Don't forget to call updateDisplay() at the end!
}

// TODO: Create your arithmetic operation functions here
// You will need: add, subtract, multiply, and divide functions
// Each should take two parameters (first, second) and return the result
// Don't forget to add console.log statements for debugging!
// Remember: division should check for division by zero and return "Error"
const add = (first, second) => {
  return  first + second;
}

const subtract = (first, second) => {
  return first - second;
};

const multiply = (first, second) => {
  return first * second;
};

const divide = (first, second) => {
  if (first === 0 || second === 0) {
    console.log("can not divide by 0")
  }
  return first / second;
};

/**
 * Handles number input (0-9)
 * @param {string} number - The number that was clicked
 */
function handleNumber(number) {
  // Your code here
  // This function should update the display with updateDisplay
  // for example, if we have the number 9 already and are adding another 9
  // Consider: Are we starting fresh? Continuing a number?
  if (currentDisplay === '0') {
    currentDisplay = number;
    console.log(`Your current display is ${currentDisplay}`);
    
  } else {
    currentDisplay += number;
    console.log(`Your current display is ${currentDisplay}`);
    
  }
  
  updateDisplay(currentDisplay);
}

/**
 * Handles decimal point input
 */
function handleDecimal() {
  // Your code here
  // Make sure you don't add multiple decimal points to one number
  if(waitingForSecond) {
    currentDisplay = "0.";
    waitingForSecond = false;
    updateDisplay(currentDisplay);
  }
  if (!currentDisplay.includes(".")) {
    currentDisplay += ".";
    console.log(`You added a: . `);
    updateDisplay(currentDisplay);
  } else {
    console.log(`You cant add a second: .`)
  }
  
}

/**
 * Handles operator input (+, -, *, /)
 * @param {string} nextOperator - The operator that was clicked
 */
function handleOperator(nextOperator) {
  // Your code here
  // Store the operator
  // Store the first number
  // Prepare for the second number input
  if (waitingForSecond) {
    operator = nextOperator;
    console.log(`You changed your operator to: ${operator}`);
  } 
 
  else if(operator) {
    operator = nextOperator;
    let result;
  } else {
    console.log("Enter operator");

  }
 
}

/**
 * Executes the calculation when = is pressed
 */
function executeOperation() {
  // Your code here
  // Use if/else statements to call the right operation function
  // Handle the result and any errors
}

/**
 * Resets the calculator (C button)
 */
function resetCalculator() {
  // Your code here
  // Reset all state variables and display
   firstOperand = null;
   waitingForSecond = false;
   operator = null;
   currentDisplay = "0";
   updateDisplay(currentDisplay);
}
