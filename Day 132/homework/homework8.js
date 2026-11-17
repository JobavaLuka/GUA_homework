const getOrderPrice = (price, quantity, delivery) => {
  const total = price * quantity

    if (delivery === "express") {
        return total + 15
    } else {
        return total + 5
    }
}

console.log(getOrderPrice(100, 3, "standard"))
console.log(getOrderPrice(100, 3, "express"))