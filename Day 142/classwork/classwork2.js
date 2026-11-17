const names = ["goga", "luka", "gegi", "daviti", "giga", "nika"]

let i = 0
while (i < names.length) {
    if (names[i].length > 5) {
        console.log(names[i])
    }
    i++
}



const nums = [12, 7, 24, 33, 40, 5, 18]

const evenNums = []

let j = 0
while (j < nums.length) {
    if (nums[j] % 2 === 0) {
        evenNums.push(nums[j])
    }
    j++
}

console.log(evenNums)



const random = ["goga", "is", false, "42", 42, true, "years"]

let l = 0
while (l < random.length) {
    if (typeof random[i] === "string") {
        console.log(random[l])
    }
    l++
}