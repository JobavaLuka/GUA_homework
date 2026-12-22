// I დავალება: let numbers = [12, 45, 8, 23, 67, 90, 34, 15, 52, 100]


// 1. filter-ით შექმენი ახალი მასივი, რომელშიც მხოლოდ 30-ზე მეტი რიცხვები იქნება.
// 2. map-ით ყველა რიცხვი გაამრავლე 3-ზე.
// 3. forEach-ით დაბეჭდე ყველა რიცხვი და მიუწერე "Even" ან "Odd".
// 4. findIndex-ით იპოვე რიცხვის 67 ინდექსი.

let numbers1 = [12, 45, 8, 23, 67, 90, 34, 15, 52, 100]

let greaterThan30 = numbers1.filter(function(num) {
    return num > 30
})
console.log(greaterThan30)

let multipliedBy3 = numbers1.map(function(num) {
    return num * 3
})
console.log(multipliedBy3)

numbers1.forEach(function(num) {
    if (num % 2 === 0) {
        console.log(num, "Even")
    } else {
        console.log(num, "Odd")
    }
})

let indexOf67 = numbers1.findIndex(function(num) {
    return num === 67
})
console.log(indexOf67)



// II დავალება: let prices = [120, 450, 80, 900, 250, 1500, 60, 700]


// 1. filter-ით მიიღე მხოლოდ ის ფასები, რომლებიც 200-ზე მეტია.
// 2. map-ით თითოეულ ფასს დაუმატე 50.
// 3. forEach-ით დაბეჭდე ყველა ფასი და მიუწერე "Expensive", თუ ფასი 500-ზე მეტია, სხვა შემთხვევაში "Cheap".
// 4. findIndex-ით იპოვე 900-ის ინდექსი.

let prices = [120, 450, 80, 900, 250, 1500, 60, 700]

let greaterThan200 = prices.filter(function(price) {
    return price > 200
})
console.log(greaterThan200)

let increasedPrices = prices.map(function(price) {
    return price + 50
})
console.log(increasedPrices)

prices.forEach(function(price) {
    if (price > 500) {
        console.log(price, "Expensive")
    } else {
        console.log(price, "Cheap")
    }
})

let indexOf900 = prices.findIndex(function(price) {
    return price === 900
})
console.log(indexOf900)



// III დავალება: let scores = [45, 90, 67, 32, 100, 78, 55, 88, 20]


// 1. filter-ით შექმენი ახალი მასივი, რომელშიც იქნება მხოლოდ 60-ზე მეტი ქულები.
// 2. map-ით ყველა ქულას დაუმატე 10.
// 3. forEach-ით დაბეჭდე თითოეული ქულა და მიუწერე "Passed" ან "Failed" (50 არის გამსვლელი ქულა).
// 4. findIndex-ით იპოვე პირველი ქულის ინდექსი, რომელიც 100-ის ტოლია.

let scores = [45, 90, 67, 32, 100, 78, 55, 88, 20]

let passedScores = scores.filter(function(score) {
    return score > 60
})
console.log(passedScores)

let bonusScores = scores.map(function(score) {
    return score + 10
})
console.log(bonusScores)

scores.forEach(function(score) {
    if (score >= 50) {
        console.log(score, "Passed")
    } else {
        console.log(score, "Failed")
    }
})

let indexOf100 = scores.findIndex(function(score) {
    return score === 100
})
console.log(indexOf100)



// IV დავალება: let numbers = [3, 7, 12, 18, 21, 25, 30, 35, 40, 50]


// 1. filter-ით მიიღე მხოლოდ ის რიცხვები, რომლებიც 5-ზე უნაშთოდ იყოფა.
// 2. map-ით მიღებული რიცხვები აიყვანე კვადრატში.
// 3. forEach-ით დაბეჭდე ყველა საწყისი რიცხვის სამმაგი მნიშვნელობა.
// 4. findIndex-ით იპოვე პირველი რიცხვის ინდექსი, რომელიც 20-ზე მეტია.

let numbers4 = [3, 7, 12, 18, 21, 25, 30, 35, 40, 50]

let divisibleBy5 = numbers4.filter(function(num) {
    return num % 5 === 0
})
console.log(divisibleBy5)

let squared = divisibleBy5.map(function(num) {
    return num * num
})
console.log(squared)

numbers4.forEach(function(num) {
    console.log(num * 3)
})

let firstGreaterThan20 = numbers4.findIndex(function(num) {
    return num > 20
})
console.log(firstGreaterThan20)



// // V დავალება: let names = [
//   "Giorgi",
//   "Ana",
//   "Nika",
//   "Alexander",
//   "Mariam",
//   "Luka",
//   "Gabrieli"
// ]


// 1. filter-ით მიიღე მხოლოდ ის სახელები, რომელთა სიგრძეც 5-ზე მეტია.
// 2. map-ით ყველა სახელი გადაიყვანე დიდ ასოებში.
// 3. forEach-ით დაბეჭდე თითოეული სახელი და მისი სიმბოლოების რაოდენობა.
// 4. findIndex-ით იპოვე "Mariam"-ის ინდექსი.

let names5 = [
    "Giorgi",
    "Ana",
    "Nika",
    "Alexander",
    "Mariam",
    "Luka",
    "Gabrieli"
]

let longNames5 = names5.filter(function(name) {
    return name.length > 5
})
console.log(longNames5)

let upperNames5 = names5.map(function(name) {
    return name.toUpperCase()
})
console.log(upperNames5)

names5.forEach(function(name) {
    console.log(name, name.length)
})

let indexOfMariam = names5.findIndex(function(name) {
    return name === "Mariam"
})
console.log(indexOfMariam)



// VI დავალება: let numbers = [14, 25, 36, 47, 58, 69, 72, 83, 94, 105]


// 1. filter-ით დატოვე მხოლოდ ლუწი რიცხვები.
// 2. map-ით თითოეული რიცხვი გაამრავლე 2-ზე.
// 3. filter-ით მიღებული ახალი მასივიდან დატოვე მხოლოდ ის რიცხვები, რომლებიც 100-ზე მეტია.
// 4. forEach-ით დაბეჭდე საბოლოო მასივის ყველა ელემენტი.
// 5. findIndex-ით იპოვე საწყის მასივში პირველი რიცხვის ინდექსი, რომელიც 70-ზე მეტია.

let numbers6 = [14, 25, 36, 47, 58, 69, 72, 83, 94, 105]

let evenNumbers = numbers6.filter(function(num) {
    return num % 2 === 0
})
console.log(evenNumbers)

let doubled = evenNumbers.map(function(num) {
    return num * 2
})
console.log(doubled)

let greaterThan100Task6 = doubled.filter(function(num) {
    return num > 100
})
console.log(greaterThan100Task6)

greaterThan100Task6.forEach(function(num) {
    console.log(num)
})

let firstGreaterThan70 = numbers6.findIndex(function(num) {
    return num > 70
})
console.log(firstGreaterThan70)



// VII დავალება: let numbers = [15, 28, 33, 42, 56, 67, 72, 85, 94, 105, 120, 135]


// 1. filter-ით მიიღე მხოლოდ ის რიცხვები, რომლებიც 3-ზე ან 5-ზე იყოფა.
// 2. მიღებული მასივის გამოყენებით map-ით თითოეული რიცხვი გაამრავლე 4-ზე.
// 3. მიღებული მასივიდან კიდევ ერთხელ filter-ით დატოვე მხოლოდ 100-ზე მეტი რიცხვები.
// 4. forEach-ით დაბეჭდე საბოლოო მასივის ყველა ელემენტი.
// 5. findIndex-ით იპოვე საწყის მასივში პირველი რიცხვის ინდექსი, რომელიც 100-ზე მეტია.

let numbers7 = [15, 28, 33, 42, 56, 67, 72, 85, 94, 105, 120, 135]

let divisibleBy3Or5 = numbers7.filter(function(num) {
    return num % 3 === 0 || num % 5 === 0
})
console.log(divisibleBy3Or5)

let multipliedBy4 = divisibleBy3Or5.map(function(num) {
    return num * 4
})
console.log(multipliedBy4)

let greaterThan100Task7 = multipliedBy4.filter(function(num) {
    return num > 100
})
console.log(greaterThan100Task7)

greaterThan100Task7.forEach(function(num) {
    console.log(num)
})

let firstGreaterThan100Task7 = numbers7.findIndex(function(num) {
    return num > 100
})
console.log(firstGreaterThan100Task7)



// VIII დავალება: let names = [
//   "Giorgi", "Ana", "Alexander", "Nika",
//   "Mariam", "Luka", "Gabrieli", "Dato",
//   "Sandro", "Elene"
// ]


// 1. filter-ით დატოვე მხოლოდ ის სახელები, რომელთა სიგრძეც 5-ზე მეტია.
// 2. map-ით ყველა სახელი გადაიყვანე დიდ ასოებში.
// 3. მიღებული მასივიდან filter-ით დატოვე მხოლოდ ის სახელები, რომლებიც ასო "A"-ზე იწყება.
// 4. forEach-ით დაბეჭდე თითოეული სახელი და მისი სიგრძე.
// 5. findIndex-ით საწყის მასივში იპოვე პირველი სახელი, რომლის სიგრძეც 4-ზე ნაკლებია.

let names8 = [
    "Giorgi", "Ana", "Alexander", "Nika",
    "Mariam", "Luka", "Gabrieli", "Dato",
    "Sandro", "Elene"
]

let longNames8 = names8.filter(function(name) {
    return name.length > 5
})
console.log(longNames8)

let upperNames8 = longNames8.map(function(name) {
    return name.toUpperCase()
})
console.log(upperNames8)

let startsWithA = upperNames8.filter(function(name) {
    return name[0] === "A"
})
console.log(startsWithA)

startsWithA.forEach(function(name) {
    console.log(name, name.length)
})

let shortNameIndex = names8.findIndex(function(name) {
    return name.length < 4
})
console.log(shortNameIndex)



// IX დავალება: let firstGroup = [12, 45, 67, 80, 23]
// let secondGroup = [90, 34, 56, 100, 15]


// 1. ორივე მასივი გააერთიანე concat() მეთოდით.
// 2. filter-ით დატოვე მხოლოდ 40-ზე მეტი რიცხვები.
// 3. map-ით ყველა რიცხვი გაამრავლე 3-ზე.
// 4. მიღებული მასივიდან filter-ით დატოვე მხოლოდ ის რიცხვები, რომლებიც 150-ზე ნაკლებია.
// 5. forEach-ით დაბეჭდე საბოლოო მასივის ყველა ელემენტი.
// 6. findIndex-ით იპოვე გაერთიანებულ საწყის მასივში პირველი რიცხვის ინდექსი, რომელიც 50-ზე მეტია.

let firstGroup = [12, 45, 67, 80, 23]
let secondGroup = [90, 34, 56, 100, 15]

let combined = firstGroup.concat(secondGroup)
console.log(combined)

let greaterThan40 = combined.filter(function(num) {
    return num > 40
})
console.log(greaterThan40)

let multipliedBy3Task9 = greaterThan40.map(function(num) {
    return num * 3
})
console.log(multipliedBy3Task9)

let lessThan150 = multipliedBy3Task9.filter(function(num) {
    return num < 150
})
console.log(lessThan150)

lessThan150.forEach(function(num) {
    console.log(num)
})

let firstGreaterThan50 = combined.findIndex(function(num) {
    return num > 50
})
console.log(firstGreaterThan50)



// X დავალება: let numbers = [17, 24, 35, 42, 51, 68, 73, 84, 95, 102, 115, 126, 139, 150]


// შეასრულე შემდეგი მოქმედებები ზუსტად მოცემული თანმიმდევრობით:
// 1. filter-ით დატოვე მხოლოდ ის რიცხვები, რომლებიც 2-ზე ან 3-ზე იყოფა.
// 2. map-ით თითოეული რიცხვი აიყვანე კვადრატში.
// 3. filter-ით დატოვე მხოლოდ ის რიცხვები, რომლებიც 1000-ზე მეტია.
// 4. map-ით თითოეულ რიცხვს გამოაკელი 500.
// 5. filter-ით დატოვე მხოლოდ ლუწი რიცხვები.
// 6. forEach-ით დაბეჭდე ყველა საბოლოო რიცხვი.
// 7.findIndex-ით საწყის მასივში იპოვე პირველი რიცხვის ინდექსი, რომელიც 100-ზე მეტია.

let numbers10 = [17, 24, 35, 42, 51, 68, 73, 84, 95, 102, 115, 126, 139, 150]

let step1 = numbers10.filter(function(num) {
    return num % 2 === 0 || num % 3 === 0
})
console.log(step1)

let step2 = step1.map(function(num) {
    return num * num
})
console.log(step2)

let step3 = step2.filter(function(num) {
    return num > 1000
})
console.log(step3)

let step4 = step3.map(function(num) {
    return num - 500
})
console.log(step4)

let step5 = step4.filter(function(num) {
    return num % 2 === 0
})
console.log(step5)

step5.forEach(function(num) {
    console.log(num)
})

let firstGreaterThan100Task10 = numbers10.findIndex(function(num) {
    return num > 100
})
console.log(firstGreaterThan100Task10)



// XI დავალება: et numbers = [12, 25, 8, 40, 15, 30]
// reduce()-ის გამოყენებით გამოთვალე მასივში არსებული ყველა რიცხვის ჯამი.

let numbers11 = [12, 25, 8, 40, 15, 30]

let sum = numbers11.reduce(function(total, num) {
    return total + num
}, 0)

console.log(sum)



// XII დავალება: let numbers = [12, 7, 25, 40, 33, 18, 9, 50]

// reduce()-ის გამოყენებით გამოთვალე მხოლოდ ლუწი რიცხვების ჯამი.

let numbers12 = [12, 7, 25, 40, 33, 18, 9, 50]

let evenSum = numbers12.reduce(function(total, num) {
    if (num % 2 === 0) {
        return total + num
    } else {
        return total
    }
}, 0)

console.log(evenSum)



// XIII დავალება: let names = ["Giorgi", "Ana", "Nika", "Mariam", "Luka"]

// reduce()-ის გამოყენებით გამოთვალე ყველა სახელის სიმბოლოების რაოდენობის ჯამი.

let names = ["Giorgi", "Ana", "Nika", "Mariam", "Luka"]

let totalLetters = names.reduce(function(total, name) {
    return total + name.length
}, 0)

console.log(totalLetters)



// XIV დავალება: let numbers = [15, -8, 23, -12, 40, -5, 30, -20]


// reduce()-ით გამოთვალე:
// - დადებითი რიცხვების ჯამი.
// - უარყოფითი რიცხვების ჯამი.

let numbers = [15, -8, 23, -12, 40, -5, 30, -20]

let positiveSum = numbers.reduce(function(total, num) {
    if (num > 0) {
        return total + num
    } else {
        return total
    }
}, 0)
console.log(positiveSum)

let negativeSum = numbers.reduce(function(total, num) {
    if (num < 0) {
        return total + num
    } else {
        return total
    }
}, 0)
console.log(negativeSum)



// XV დავალება: let numbers = [12, 45, 8, 67, 90, 23, 56, 100, 34, 75]


// reduce()-ის გამოყენებით გამოთვალე:
// 1. ყველა რიცხვის ჯამი.
// 2. მხოლოდ ლუწი რიცხვების ჯამი.
// 3. მხოლოდ კენტი რიცხვების ჯამი.
// 4. 50-ზე მეტი რიცხვების ჯამი.
// 5. ყველა რიცხვის საშუალო არითმეტიკული.

let numbers15 = [12, 45, 8, 67, 90, 23, 56, 100, 34, 75]

let totalSum = numbers15.reduce(function(total, num) {
    return total + num
}, 0)
console.log(totalSum)

let evenSum15 = numbers15.reduce(function(total, num) {
    if (num % 2 === 0) {
        return total + num
    } else {
        return total
    }
}, 0)
console.log(evenSum15)

let oddSum = numbers15.reduce(function(total, num) {
    if (num % 2 !== 0) {
        return total + num
    } else {
        return total
    }
}, 0)
console.log(oddSum)

let greaterThan50Sum = numbers15.reduce(function(total, num) {
    if (num > 50) {
        return total + num
    } else {
        return total
    }
}, 0)
console.log(greaterThan50Sum)

let average = totalSum / numbers15.length
console.log(average)