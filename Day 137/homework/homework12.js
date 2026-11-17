let numbers = [10, 20, 30, 40, 50]

numbers.splice(2, 1)
console.log(numbers)

let original = [10, 20, 30, 40, 50]
let newTops = original.toSpliced(2, 1)
console.log(newTops)
console.log(original)