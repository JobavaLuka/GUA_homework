let students = ["Nika", "Ana", "Giorgi", "Luka", "Mariam", "Dato"]
let newStudents = []
let MoreThen5 = 0

for (let i = 0; i < students.length; i++) {
    if (students[i].length > 4) {
        newStudents.push(students[i])
    }

    if (students[i][0] === "M") {
        console.log("Special student: " + students[i])
    }

    if (students[i].length >= 5) {
        MoreThen5 += 1
    }
}

console.log("Selected students: ", newStudents)
console.log("5 or more characters: ", MoreThen5)