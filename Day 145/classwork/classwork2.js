const names = ["Goga", "Luka", "Daviti", "Teimurazi", "Valeri"]

const newNames = names.map( (saxeli) => {
    if (saxeli.length > 5) {
        return `${saxeli} გრძელი სახელია`
    } else {
        return `${saxeli} mokle saxelia`
    }
})

console.log(newNames)



const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

const newNums = numbers.map( (num) => {
    if (num % 2 === 0) {
        return num * 100
    } else {
        return num * 200
    }
})

console.log(newNums)