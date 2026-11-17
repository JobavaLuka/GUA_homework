let checkAge = function(age) {
    if (age >= 18) {
        return "You are an adult"
    } else {
        return "You are underage"
    }
}

console.log(checkAge(18))
console.log(checkAge(16))