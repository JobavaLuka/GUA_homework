let prices = [100, 250, 80, 400, 150, 50]
let cheap = 0

for (let i = 0; i < prices.length; i++) {
    if (prices[i] > 100) {
        console.log(prices[i])
    }

    if (prices[i] < 100) {
        cheap += 1
    }

    prices[i] += 20

    if (prices[i] > 200) {
        prices[i] -= 50
    }
}

console.log("Less than 100: ", cheap)