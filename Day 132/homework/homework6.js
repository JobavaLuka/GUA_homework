const withdraw = (balance, amount) => {
    if (amount <= 0) {
        return "Invalid amount"
    } else if (amount > balance) {
        return "Not enough money"
    } else {
        return balance - amount
    }
}

console.log(withdraw(1000, 300))
console.log(withdraw(1000, 1500))
console.log(withdraw(1000, 0))