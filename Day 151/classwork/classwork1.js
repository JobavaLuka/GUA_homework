let store = {
    name: "Tech Store",
    city: "Tbilisi",
    owner: "Goga",
    isOpen: true,
    productsCount: 6,
    iPhone: 2500,
    Samsung: 1800,
    Headphones: 300,
    Laptop: 4000,
    Mouse: 100,
    Keyboard: 250
};


for(let i in store){
    console.log(i , ":" , store[i])
}


for(let i in store) {
    if (typeof store[i] === "number"){
        console.log(i , ":" , store[i])
    }
}


for(let i in store) {
    if (typeof store[i] === "string"){
        console.log(i , ":" , store[i])
    }
}


let sum = 0
for(let i in store) {
    if (typeof store[i] === "number"){
        sum += store[i]
    }
}
console.log(sum)


let count = 0
for(let i in store) {
    if (typeof store[i] === "number"){
        count++
    }
}
console.log(count)