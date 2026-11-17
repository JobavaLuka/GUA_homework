let start = -20
let end = 30

let dadebiti = 0
let uaryofiti = 0
let even = 0
let all = 0

for (let i = start; i <= end; i++) {
    all += i

    if (i > 0) {
        dadebiti += 1
    } else if (i < 0) {
        uaryofiti += 1
    }

    if (i % 2 === 0) {
        even += 1
    }
}

console.log(dadebiti)
console.log(uaryofiti)
console.log(even)
console.log(all)