let cities = ["Tbilisi", "Batumi", "Kutaisi", "Rustavi"]

let city1 = cities.slice()
city1.splice(1, 1)
console.log(city1)

let city2 = cities.slice()
city2[2] = "Gori"
console.log(city2)

let city3 = cities.slice()
city3.splice(2, 0, "Zugdidi")
console.log(city3)

console.log(cities)