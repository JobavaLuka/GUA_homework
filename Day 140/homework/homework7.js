let numbers = [12, -5, 8, -20, 0, 15, -3, 7]
let positiveAmount = 0
let negativeAmount = 0
let sum = 0
let positiveNums = []

for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i]

    if (numbers[i] > 0) {
        positiveAmount += 1
        positiveNums.push(numbers[i])
    } else if (numbers[i] < 0) {
        negativeAmount += 1
    }
}

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] < 0) {
        numbers[i] = 0
    }
}