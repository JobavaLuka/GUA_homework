const calculateSalary = (salary, bonus) => {
    if (bonus > 500) {
        return salary + (salary * 0.10)
    }
    return salary
}

console.log(calculateSalary(2000, 600))
console.log(calculateSalary(2000, 300))