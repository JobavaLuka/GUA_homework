const calculatePrice = function(product, price, quantity = 1) {
    if (price <= 0) {
        console.log("Invalid price")
    } else if (quantity <= 0) {
        console.log("Invalid quantity")
    } else {
        let total = price * quantity

        if (total >= 100) {
        total = total * 0.9
        }

        console.log(`Product: ${product}`)
        console.log(`Total: ${total}`)
    }
}

calculatePrice("Phone", -500, 2)
calculatePrice("Mouse", 25, 0)
calculatePrice("TV", 1500, 3)
calculatePrice("Laptop", 150)