//Check Letter Type
// Write a function that takes a letter and prints whether it’s a vowel or consonant using an if-else statement.


function checkLetter(letter) {
    let ch = letter.toLowerCase();

    if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
        console.log(letter + " is a Vowel");
    } else if (ch >= 'a' && ch <= 'z') {
        console.log(letter + " is a Consonant");
    } else {
        console.log("Invalid input");
    }
}
checkLetter('A');
checkLetter('b');
checkLetter('1');