const names = ["Goga", "Luka", "Daviti", "Gegi", "Giga", "Rati"]

names.forEach( (i, ii) => {
    if (i.startsWith("g") || i.startsWith("G")) {
        console.log(`Name: ${i}, Index: ${ii}`)
    }
})



const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

nums.forEach( (i) => {
    if (i % 2 === 0) {
        console.log(i)
    }
})



const random = ["Goga", 17, false, "is", 6767, "40", 0, "years", "old"]

random.forEach( (i) => {
    if (typeof i === "string") {
        console.log(i)
    }
})