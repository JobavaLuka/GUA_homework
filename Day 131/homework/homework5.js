let checkPrice = function(price) {
    if (price > 100) {
        return "Expensive"
    } else {
        return "Affordable"
    }
}

console.log(checkPrice(80))
console.log(checkPrice(120))