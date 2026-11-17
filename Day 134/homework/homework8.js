let num1 = Math.floor(Math.random() * 9) + 1
let num2 = Math.floor(Math.random() * 9) + 1
let num3 = Math.floor(Math.random() * 9) + 1

console.log("კომპიუტერის რიცხვები: " + num1 + " " + num2 + " " + num3)

let userNum1 = Number(prompt("შეიყვანე პირველი რიცხვი: "))
let userNum2 = Number(prompt("შეიყვანე მეორე რიცხვი: "))
let userNum3 = Number(prompt("შეიყვანე მესამე რიცხვი: "))

let matches = 0

if (userNum1 === num1 || userNum1 === num2 || userNum1 === num3) {
    matches = matches + 1
}
if (userNum2 === num1 || userNum2 === num2 || userNum2 === num3) {
    matches = matches + 1
}
if (userNum3 === num1 || userNum3 === num2 || userNum3 === num3) {
    matches = matches + 1
}

if (matches === 3) {
    console.log("JACKPOT!")
} else if (matches === 2) {
    console.log("დიდი მოგება!")
} else if (matches === 1) {
    console.log("პატარა მოგება!")
} else if (matches === 0) {
    console.log("წააგე!")
}