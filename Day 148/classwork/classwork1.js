let products = [
    "Laptop",
    "Phone",
    "Tablet",
    "Headphones",
    "Keyboard",
    "Mouse",
    "Monitor",
    "Camera"
]

let findOver6 = products.find((product) => product.length > 6)
let startsWithH = products.some((product) => product[0] === "H")
let overfive = products.every((product) => product.length >= 5)

console.log(findOver6)
console.log(startsWithH)
console.log(overfive)



let scores = [
    45, 82, 67, 95, 38,
    100, 73, 55, 88, 29,
    91, 64, 77
]

scores.forEach((score) => {
    console.log(score)
})

let plusFive = scores.map((score) => score + 5)
let over70 = scores.filter((score) => score > 70)
let under50 = scores.findIndex((score) => score < 50)
let above90 = scores.find((score) => score > 90)
let hundred = scores.some((score) => score === 100)
let over20 = scores.every((score) => score > 20)

console.log(plusFive)
console.log(over70)
console.log(under50)
console.log(above90)
console.log(hundred)
console.log(over20)