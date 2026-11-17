let power1 = Math.floor(Math.random() * 21) + 10
let power2 = Math.floor(Math.random() * 21) + 10

if (power1 === 20) {
    power1 = power1 + 5
}

if (power2 === 20) {
    power2 = power2 + 5
}

console.log("Player 1: " + power1)
console.log("Player 2: " + power2)

if (power1 > power2) {
    console.log("Player 1 მოიგო!")
} else if (power2 > power1) {
    console.log("Player 2 მოიგო!")
} else if (power1 === power2) {
    console.log("ფრეა!")
}