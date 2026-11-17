let text = "HTML,CSS,JavaScript,React,Node.js,Python"

let List = text.split(",")

List.unshift("Git")

List.push("TypeScript")

let react = List.indexOf("React")

let css = List.indexOf("CSS")
List.splice(css, 2)

let Four = List.slice(0, 4)

let stri = Four.join(" - ")

let finaly = stri.split(" - ")

console.log(List)
console.log(react)
console.log(stri)
console.log(finaly)