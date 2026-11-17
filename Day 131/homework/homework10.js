let calculatePrice = function(price, quantity, discount = 0) {
    let total = price * quantity;

    if (discount === 10) {
        return total * 0.9
    } else if (discount === 20) {
        return total * 0.8
    } else {
        return total
    }
}

console.log(calculatePrice(100, 2))
console.log(calculatePrice(100, 2, 10))
console.log(calculatePrice(100, 2, 20))