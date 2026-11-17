let getResult = function(name, score, bonus = 0) {
    let finalScore = score + bonus

    if (finalScore >= 90) {
        return `${name} - Excellent`
    } else if (finalScore < 90 && finalScore >= 70) {
        return `${name} - Good`
    } else if (finalScore < 70 && finalScore >= 50) {
        return `${name} - Passed`
    } else {
        return `${name} - Failed`
    }
}

console.log(getResult("ნიკა", 85, 10))
console.log(getResult("ლუკა", 75))
console.log(getResult("დავითი", 45, 10))
console.log(getResult("გეგი", 40))