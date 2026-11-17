let start = 15
let end = 85

let total = 0
let samze = 0
let samzeDaXutze = 0

for (let i = start; i <= end; i++) {
    total += 1

    if (i % 3 === 0) {
        samze += 1
    }

    if (i % 3 === 0 && i % 5 === 0) {
        samzeDaXutze += 1
    }
}

console.log(total)
console.log(samze)
console.log(samzeDaXutze)