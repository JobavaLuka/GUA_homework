let products = ["Laptop", "Phone", "Tablet", "Monitor", "Keyboard"]


products.unshift("Mouse")

products.push("Headphones", "Speaker")

let removedProduct = products.shift()

let monitorIndex = products.indexOf("Monitor")

let tabletIndex = products.indexOf("Tablet")

products.splice(tabletIndex, 1, "Smartwatch")
let slicedArray = products.slice(2, 5)

let joinedString = products.join(" | ")

console.log("საბოლოო მასივი: ", products)
console.log("წაშლილი პროდუქტი: ", removedProduct)
console.log("Monitor-ის ინდექსი: ", monitorIndex)
console.log("მიღებული სტრიქონი: ", joinedString)