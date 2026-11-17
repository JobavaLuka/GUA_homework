let numbers1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

for (let i = 0; i < numbers1.length; i++) {
    if (numbers1[i] % 2 === 0) {
        console.log(numbers1[i])
    }
}



let numbers2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

for (let i = 0; i < numbers2.length; i++) {
    if (numbers2[i] % 2 !== 0) {
        console.log(numbers2[i])
    }
}



let names1 = ["გიგა", "ლუკა", "გეგი", "გოგა", "მალხაზი"]

for (let i = 0; i < names1.length; i++) {
    if (names1[i][0] === "გ") {
        console.log(names1[i])
    }
}



let names2 = ["დავითი", "გეგი", "ლუკა", "გიორგი", "გურამი"]

for (let i = 0; i < names2.length; i++) {
    if (names[i][0] === "გ" && names2[i].length > 5) {
        console.log(names2[i])
    }
}



let random = [16, "გეგი", 17, "ლუკა", 30, "გოგა"]

for (let i = 0; i < random.length; i++) {
    if (typeof random[i] === "string") {
        console.log(random[i])
    }
}