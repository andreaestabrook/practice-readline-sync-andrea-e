const input = require('readline-sync');

let userName = input.question("Hey! What's your name? ");
console.log(`Nice to meet you, ${userName}! Let's test your knowledge.\n`);

let favoriteLanguage = input.question("1. What data type is 'Hello World'? ");

let userNumber = input.question("2. Enter a number: ");

while (isNaN(Number(userNumber)) || userNumber.trim() === "") {
    console.log("Please enter a valid number (no letters).");
    userNumber = input.question("2. Enter a number: ");
}

let doubledNumber = Number(userNumber) * 2;

let booleanValue = input.question("3. What data type is true or false? ");
let additionResult = input.question("4. What is '5' + 1 in JavaScript? ");
let typeofQuestion = input.question("5. What does typeof 42 return? ");

console.log("\n--- Your Answers ---");
console.log(`Favorite Language Answer: ${favoriteLanguage}`);
console.log(`Number Entered: ${userNumber}`);
console.log(`Your number doubled is: ${doubledNumber}`);
console.log(`Boolean Type Answer: ${booleanValue}`);
console.log(`'5' + 1 Answer: ${additionResult}`);
console.log(`typeof 42 Answer: ${typeofQuestion}`);

console.log("\nThanks for playing!");