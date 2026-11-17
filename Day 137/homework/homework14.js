let students13 = ["Nika", "Ana", "Gio", "Mariam", "Luka"]
let newStudents13 = ["Saba", "Data"]

let allStudents = students13.concat(newStudents13)
allStudents.unshift("Goga")
allStudents.splice(2, 1, "Elene")
let lastThree = allStudents.slice(-3)
allStudents.pop()
console.log(allStudents)
console.log(lastThree)