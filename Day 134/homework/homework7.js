let player = Math.floor(Math.random() * 21) + 10
let monster = Math.floor(Math.random() * 21) + 10

if (player === 25) {
    player = player + 10
}

console.log("Player power: " + player)
console.log("Monster power: " + monster)

if (player > monster) {
    console.log("მოთამაშე იგებს")
} else if (monster > player) {
    console.log("მონსტრი იგებს")
} else if (player === monster) {
    console.log("ფრე")
}