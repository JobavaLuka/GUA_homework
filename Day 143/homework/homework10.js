let n = Number(prompt("შეიყვანეთ რიცხვი n:"))
let i = 1
let sum = 0
while (i <= n) {
    sum += i
    i++
}

let average = sum / n

console.log("ჯამი:", sum)
console.log("საშუალო:", average)