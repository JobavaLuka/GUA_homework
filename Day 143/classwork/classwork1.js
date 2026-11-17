let secretNumber = 7
let guess
let attempts = 0

do {
    guess = Number(prompt("შეიყვანეთ რიცხვი: "))
    attempts++
    if (guess !== secretNumber) {
        console.log("Try again!")
    }
} while (guess !== secretNumber)

console.log("Correct! You guessed it!")
console.log("ცდების რაოდენობა: ", attempts)