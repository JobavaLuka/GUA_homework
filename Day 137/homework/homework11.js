let toys = ["Car", "Doll", "Ball", "Robot", "Puzzle"]

toys.splice(1, 1, "Teddy Bear")
toys.push("Lego")
let threeToys = toys.slice(0, 3)
console.log(toys)
console.log(threeToys)