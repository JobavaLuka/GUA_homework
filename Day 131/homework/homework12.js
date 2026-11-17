const calculateDelivery = function (city, distance, isExpress = false) {
    let price

    if (distance <= 5) {
        price = 5
    } else if (distance >= 6 && distance <= 15) {
        price = 10
    } else if (distance >= 16 && distance <= 30) {
        price = 20
    } else {
        price = 30
    }

    if (isExpress) {
        price += 10
    }

    return `Delivery to ${city}: ${price} GEL`
}

console.log(calculateDelivery("Tbilisi", 20))
console.log(calculateDelivery("Rustavi", 4, true))
console.log(calculateDelivery("Zugdidi", 35))