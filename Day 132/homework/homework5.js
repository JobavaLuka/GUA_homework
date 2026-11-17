const checkExam = (score, maxScore) => {
    const percentage = (score / maxScore) * 100

    if (percentage >= 90) {
        return "Excellent"
    } else if (percentage >= 75 && percentage <= 89) {
        return "Very Good"
    } else if (percentage >= 60 && percentage <= 74) {
        return "Passed"
    } else {
        return "Failed"
    }
}

console.log(checkExam(45, 50))
console.log(checkExam(32, 50))