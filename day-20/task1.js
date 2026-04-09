//sum of number in an array
//write a function that takes an array of numbers and calculate the sum using a for loop


function sumArray(numbers) {
    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {
        sum = sum + numbers[i];
    }
    return sum;
}
let arr = [10, 20, 30, 40];
let result = sumArray(arr);
console.log("Sum of array is:", result);