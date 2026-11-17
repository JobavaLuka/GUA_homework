let player1 = Math.floor(Math.random() * 6) + 1
let player2 = Math.floor(Math.random() * 6) + 1

console.log("Player 1: " + player1)
console.log("Player 2: " + player2)

if (player1 > player2) {
    console.log("Player 1 მოიგო!")
} else if (player2 > player1) {
    console.log("Player 2 მოიგო!")
} else if (player1 === player2) {
    console.log("ფრეა!")
}