const words = ["ravi", "arvici", "raghaca", "metira", "ara", "ki"]
const newWords = words.filter(word => word.length > 5)
console.log(newWords)



const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const filteredNums = numbers.filter(num => num % 3 === 0 && num % 5 === 0)
console.log(filteredNums)



const random = ["goga", 42, 35, 0, "random", "ele", "arvici", 67]
const onlyNumbers = random.filter(item => typeof item === "number")
console.log(onlyNumbers)