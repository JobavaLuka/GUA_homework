let list = [ [1, 2] , ["goga" , "nika"] , [true , false] , ["gio" , 10] , [true, 10.5] ]
list.shift()
list.pop()

let newList = list.flat()
newList.unshift("idk")
newList.push("idk2")

let result = Array.isArray(newList)



let list1 = ["hehehe", 55, "raime"]
let list2 = ["GOA", "GOgA", 67]
let plusList = list1.concat(list2)