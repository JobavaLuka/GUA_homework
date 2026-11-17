function displayCar(brand = "Ferrari", year = 2000, color = "Red") {
    return `ავტომობილი: ${brand}, გამოშვების წელი: ${year}, ფერი: ${color}.`
}

console.log(displayCar("Porsche"))
console.log(displayCar("Mercedes", 2012))
console.log(displayCar("Lambo", 2020, "Black"))
console.log(displayCar())



function numbers(num1, num2) {
    return num1 > num2 ? 
        "first is bigger" : 
        num2 > num1 ? 
            "second is bigger" : 
            "equal"
}

console.log(numbers(67, 14))
console.log(numbers(11, 18))
console.log(numbers(86, 86))