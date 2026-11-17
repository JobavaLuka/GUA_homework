let secretNumber = 17
let num = Number(prompt("გამოიცანით საიდუმლო რიცხვი: "))
while (num !== secretNumber) {
    if (num < secretNumber) {
        console.log("Too low!")
    } else {
        console.log("Too high!")
    }
    num = Number(prompt("სცადეთ თავიდან: "))
}

console.log("Correct!")