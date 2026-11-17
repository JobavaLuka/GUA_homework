const checkPassword = password => password.length < 8 ? "Too short" : "Valid password"

console.log(checkPassword("hello"))
console.log(checkPassword("javascript"))