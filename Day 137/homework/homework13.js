let teamA = ["Nika", "Ana", "Gio"]
let teamB = ["Mariam", "Luka", "Saba"]

let combinedTeams = teamA.concat(teamB)
combinedTeams.unshift("Goga")
combinedTeams.push("Data")
combinedTeams.pop()
let topFour = combinedTeams.slice(0, 4)
console.log(topFour)