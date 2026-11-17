let playerPower = Math.floor(Math.random() * 21) + 10
let monsterPower = Math.floor(Math.random() * 21) + 10

if (playerPower === 20) {
    playerPower = playerPower + 5
}

if (monsterPower === 15) {
    monsterPower = monsterPower + 10
}

console.log("Player power: " + playerPower)
console.log("Monster power: " + monsterPower)

if (playerPower > monsterPower) {
    console.log("მოთამაშე იგებს")
} else if (monsterPower > playerPower) {
    console.log("მონსტრი იგებს")
} else if (playerPower === monsterPower) {
    console.log("ფრეა!")
}