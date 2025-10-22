# JavaScript Calculator Project - Assessment Rubric

### **Must Have (Required for Passing):**

**Implementation Requirements**

- [ X ] Implement handleInput() function to route all button clicks (C, =, numbers, operators)
- [ X ] Create four arithmetic functions: add(), subtract(), multiply(), divide()
- [ X ] Implement handleNumber() to process number input (0-9) with state management
- [ X ] Implement handleOperator() to store operator (+, -, \*, /) and prepare for second number
- [ X ] Implement executeOperation() using if/else statements to call correct arithmetic function
- [ X ] Implement resetCalculator() to clear all state variables with "C" button
- [ X ] Use state variables: firstOperand, operator, shouldResetDisplay
- [ X ] Use the functions: setDisplay()
- [ X ] Handle one operation at a time
- [ X ] Keep functions to a maximum of 50 lines of code.

**Logs and Debugging:**

- [ X ] Use console.log for successful operations
- [ X ] Use at least one console.error
- [ X ] Use at least one console.warn

### Functional Requirements

- No JavaScript errors in browser console
- Calculator performs one operation at a time
- Can successfully add, multiply, subtract, and divide
- Clear button resets calculator state
- Display shows current number or result
- Addition works
- Subtraction works
- Multiplication works
- Division works

### **Could Have (Bonus Points):**

- Implement handleDecimal() for decimal point input
- CE button functionality (Clear Entry)
- Add floating point calculations
- Prevention of multiple decimal points
- Using equals will repeat the calculation again
  (10 - 1 = 9, hitting equals again returns 8, hitting equals again returns 7)
