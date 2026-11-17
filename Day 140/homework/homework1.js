let numbers = [12, 25, 8, 40, 17, 30]

for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i])
}

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        console.log(numbers[i])
    }
}

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 !== 0) {
        console.log(numbers[i])
    }
}

for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i] * 2)
}