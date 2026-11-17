let fruits = "apple,banana,orange,kiwi"


let fruitsSplit = fruits.split(",")

let Banana = fruitsSplit.indexOf("banana")
console.log("Banana-ს ინდექსი: ", Banana)

let kiwi = fruitsSplit.indexOf("kiwi")
console.log("Kiwi-ს ინდექსი: ", kiwi)

fruitsSplit[1] = "mango"

let fruits2 = fruitsSplit.join("$")
console.log("ახალი სტრინგი: ", fruits2)