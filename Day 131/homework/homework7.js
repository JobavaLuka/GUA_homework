const getGrade = function(score) {
    if (score >= 90) {
        return "A"
    } else if (score < 90 && score >= 80) {
        return "B"
    } else if (score < 80 && score >= 70) {
        return "C"
    } else if (score < 70 && score >= 60) {
        return "D"
    } else {
        return "F"
    }
}

console.log(getGrade(95))
console.log(getGrade(85))
console.log(getGrade(72))
console.log(getGrade(60))
console.log(getGrade(45))