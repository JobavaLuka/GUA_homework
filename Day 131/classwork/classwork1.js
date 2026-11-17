const greet = () => {
    return "გამარჯობა და კეთილი იყოს შენი მობრძანება"
}

console.log(greet())



const username = name => {
    return `მე მქვია ${name}`
}

console.log(username("ლუკა"))
console.log(username("გოგა"))
console.log(username("გეგი"))
console.log(username("დავითი"))



const information = (password, email) => {
    return (password === "123" && email === "gegimagaria@gmail.com") ? 
        "login success" : 
        "error"
}

console.log(information("123", "gegimagaria@gmail.com"))
console.log(information("7777", "gegiararismagari@gmail.com"))
console.log(information("333", "lukamagaria@gmail.com"))