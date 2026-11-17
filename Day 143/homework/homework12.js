let sum = 0
let num = Number(prompt("შეიყვანეთ რიცხვი: "))
while (num !== 0) {
    if (num > 0) {
        sum += num
    }
    num = Number(prompt("შეიყვანეთ რიცხვი: "))
}

console.log(sum)