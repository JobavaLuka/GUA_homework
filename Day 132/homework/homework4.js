const getAgeCategory = age => age > 0 && age <= 12 ? "Child" : age >= 13 && age <= 17 ? "Teenager" : age >= 18 && age <= 59 ? "Adult" : "Senior"

console.log(getAgeCategory(15))
console.log(getAgeCategory(25))
console.log(getAgeCategory(70))