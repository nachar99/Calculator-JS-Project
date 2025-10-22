// ===================================================================
// DO NOT MODIFY THE CODE BELOW - Call or reference them in your code as needed
// ===================================================================

// Takes in a number and updates the readonly display input

function setDisplay(value) {
  const display = document.getElementById("display");
  display.value = String(parseFloat(value));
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
setDisplay(0);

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
 * 6. Don't forget to call setDisplay() at the end to refresh the screen!
 */
var operatorClicked = false;
var operatorClickedTwo = false;
var firstNumber;
var secondNumber;
var firstOperator;
var equalNumber;
var operationExecuted = false;
var twiceInRow = 0;

function handleInput(input) {
  console.log(`Button clicked: ${input}`);
  // Your code here
  // Use if statements to check what type of input was received

  //var inputConverted = parseInt(input);
  //console.log(inputConverted);

  if (
    input.charCodeAt(0) === 43 ||
    input.charCodeAt(0) === 45 ||
    input.charCodeAt(0) === 47 ||
    input.charCodeAt(0) === 61 ||
    input.charCodeAt(0) === 42
  ) {
    return handleOperator(input);
  } else if (input.charCodeAt(0) >= 48 && input.charCodeAt(0) <= 57) {
    return handleNumber(input);
  } else if (input === "C") {
    return resetCalculator();
  } else if (input === "CE") {
    return clearEntry();
  }

  setDisplay();
  // Then call the appropriate helper function
  // you may need to use parseFloat
  // use typeof to check data types

  // Don't forget to call setDisplay() at the end!
}

// TODO: Create your arithmetic operation functions here
// You will need: add, subtract, multiply, and divide functions
// Each should take two parameters (first, second) and return the result
// Don't forget to add console.log statements for debugging!
// Remember: division should check for division by zero and return "Error"

/**
 * Handles number input (0-9)
 * @param {string} number - The number that was clicked
 */
function handleNumber(number) {
  // Your code here
  // This function should update the display with setDisplay
  // for example, if we have the number 9 already and are adding another 9
  // Consider: Are we starting fresh? Continuing a number?
  var DisplayValue = getDisplay();
  twiceInRow = 0;
  operationExecuted = false;

  if (DisplayValue === "0" || operatorClicked) {
    setDisplay(number);
    operatorClicked = false;
  } else {
    var newDisplay = getDisplay() + number;
    setDisplay(newDisplay);
  }
}

/**
 * Handles decimal point input - This is an Optional Stretch
 */
// function handleDecimal() {
//   // Your code here
//   // Make sure you don't add multiple decimal points to one number
// }
/**
 * Handles operator input (+, -, *, /)
 * @param {string} nextOperator - The operator that was clicked
 */

function handleOperator(nextOperator) {
  // cases
  // 5 + 5 should equal 10
  // 5 + 5 - 2 should equal 8
  // 5 + 5 = * 3 should equal 30
  // 5 + 5 + + - 4 should equal 6
  // 5 + 6 + 7 - +
  twiceInRow += 1;
  console.log(twiceInRow);
  if (twiceInRow >= 2) {
    if (nextOperator.charAt(0) !== "=") {
      firstOperator = nextOperator;
      firstNumber = parseFloat(getDisplay());
      secondNumber = undefined;
      operatorClickedTwo = true;
    } else {
      //firstOperator = nextOperator;
      firstNumber = parseFloat(getDisplay());
      secondNumber = undefined;
    }
  } else if (
    !firstNumber &&
    nextOperator.charAt(0) !== "=" &&
    twiceInRow <= 2
  ) {
    firstOperator = nextOperator;
    firstNumber = parseFloat(getDisplay());

    operatorClicked = true;
    operatorClickedTwo = true;
  } else if (firstNumber && operatorClickedTwo && firstOperator) {
    secondNumber = parseFloat(getDisplay());
    executeOperation(firstNumber, secondNumber, firstOperator);
    firstOperator = nextOperator;
    operationExecuted = true;
    operatorClicked = true;
    if (firstOperator !== "=") {
      operatorClickedTwo = true;
    } else {
      operatorClickedTwo = false;
      firstOperator = undefined;
    }
  }
}

/**
 * Executes the calculation when = is pressed
 */
function executeOperation(numOne, numTwo, operator) {
  // Your code here
  // Use if/else statements to call the right operation function
  // Handle the result and any errors
  let operatorChar = operator.charAt(0);
  switch (operatorChar) {
    case "+":
      firstNumber = numOne + numTwo;
      equalNumber = firstNumber;
      setDisplay(firstNumber);
      console.log(firstNumber);
      break;
    case "-":
      firstNumber = numOne - numTwo;
      equalNumber = firstNumber;
      setDisplay(firstNumber);
      console.log(firstNumber);
      break;
    case "*":
      firstNumber = numOne * numTwo;
      equalNumber = firstNumber;
      setDisplay(firstNumber);
      console.log(firstNumber);
      break;
    case "/":
      firstNumber = numOne / numTwo;
      equalNumber = firstNumber;
      setDisplay(firstNumber);
      console.log(firstNumber);
      break;
  }
  equalNumber = firstNumber;
}

/**
 * Resets the calculator (C button)
 */
function resetCalculator() {
  // Your code here
  // Reset all state variables and display
  operatorClicked = false;
  operatorClickedTwo = false;
  firstNumber = undefined;
  secondNumber = undefined;
  firstOperator = undefined;
  secondOperator = undefined;
  operationDone = false;
  equalNumber = undefined;
  operationExecuted = false;
  twiceInRow = 0;
  setDisplay("0");
}

function clearEntry() {
  var entry = parseFloat(getDisplay());
  if (operationExecuted) {
    return;
  } else {
    if (entry == "0") {
      return setDisplay("0");
    } else {
      var entryOne = getDisplay().slice(0, -1);
      setDisplay(entryOne);
    }
  }
}
