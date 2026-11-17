function checkProduct(name, price, budget) {
    if (budget >= price) {
        console.log(`You can buy ${name}.`)
    } else {
        console.log(`You cannot buy ${name}.`)
    }
}

checkProduct("Phone", 800, 1000)
checkProduct("Laptop", 2000, 1000)
checkProduct("PC", 2500, 1000)
checkProduct("TV", 3000, 1000)