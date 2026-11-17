let names1 = ["goga" , "lasha" , "irakli" , "irma" , "ia" , "ana" , "lulu"]
names1.splice(1 ,4)
console.log(names1)



let names2 = ["goga" , "lasha" , 10 , false , "irakli" , "irma" , true ,  "ia" , "ana" , "lulu"]
names2.splice(2, 5, "Tbilisi"  , "gori")
console.log(names2)



let name3 = ["goga" , "lasha" , 10 , false , "irakli" , "irma" , true ,  "ia" , "ana" , "lulu"]
let name = name3.toSpliced(5, 4)
console.log(name)