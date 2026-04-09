//Count Vowels
// Write a function that counts total vowels in an array of strings using a for loop.

// Function to count vowels
function countVowels(arr) {
    let count = 0;
    let vowels = "aeiouAEIOU";

    for (let i = 0; i < arr.length; i++) {
        let word = arr[i];

        for (let j = 0; j < word.length; j++) {
            if (vowels.includes(word[j])) {
                count++;
            }
        }
    }

    return count;
}
let words = ["hello", "world", "javascript"];
let result = countVowels(words);

console.log("Total vowels:", result);