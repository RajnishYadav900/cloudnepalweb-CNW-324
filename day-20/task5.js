//Simple Calculator
// Write a function that takes two numbers and an operator (+, -, *, /)
//  and returns the result using switch case.

function calculator(num1, num2, operator) {
    let result=0;

    switch (operator) {
        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1 - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

        case "/":
            if (num2 === 0) {
                return "Error: Division by zero";
            }
            result = num1 / num2;
            break;

        default:
            return "Invalid operator";
    }

    return result;
}
console.log(calculator(10, 5, "+"));
console.log(calculator(10, 5, "-"));
console.log(calculator(10, 5, "*")); 
console.log(calculator(10, 5, "/")); 