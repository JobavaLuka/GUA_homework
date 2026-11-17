let car1 = Math.floor(Math.random() * 51) + 50
let car2 = Math.floor(Math.random() * 51) + 50

console.log("Car 1 speed: " + car1)
if (car1 > 90) {
    console.log("🔥 Super fast!")
}

console.log("Car 2 speed: " + car2)
if (car2 > 90) {
    console.log("🔥 Super fast!")
}

if (car1 > car2) {
    console.log("Car 1 მოიგო!")
} else if (car2 > car1) {
    console.log("Car 2 მოიგო!")
} else if (car1 === car2) {
    console.log("ფრე")
}