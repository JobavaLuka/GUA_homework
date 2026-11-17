function getGrade(name, score) {

    let grade

    if (score >= 90 && score <= 100) {
        grade = "A"
    } else if (score >= 80 && score < 90) {
        grade = "B"
    } else if (score >= 70 && score < 80) {
        grade = "C"
    } else if (score >= 60 && score < 70) {
        grade = "D"
    } else if (score >= 0 && score < 60) {
        grade = "F"
    } else {
        console.log("არასწორი ქულა!");
        return
    }

    console.log(`${name} got grade ${grade}.`)
}

getGrade("Goga", 0)
getGrade("Gegi", -1)
getGrade("Luka", 100)
getGrade("Daviti", 70)