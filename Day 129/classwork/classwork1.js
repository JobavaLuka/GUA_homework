let number = Number(prompt("შეიყვანე რიცხვი:"))

switch (true){
    case number > 0 && number % 2 === 0:
        console.log("positive even")
        break
    case number > 0 && number % 2 !== 0:
        console.log("positive odd")
        break
    case number < 0 && number % 2 === 0:
        console.log("negative even")
        break
    case number < 0 && number % 2 !== 0:
        console.log("negative odd")
        break
    default:
        console.log("0")
}