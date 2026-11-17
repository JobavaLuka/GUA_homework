let num = Number(prompt("შეიყვანეთ დადებითი მთელი რიცხვი: "))
let i = 1
while (i <= num) {
    if (num % i === 0) {
        console.log(i)
    }
    i++
}