let points = [15, 40, 65, 20, 90, 35, 100]
let Above50 = 0

for (let i = 0; i < points.length; i++) {
    if (points[i] < 50) {
        points[i] += 10
    } else if (points[i] >= 50 && points[i] <= 80) {
        points[i] += 5
    } else {
        points[i] -= 10
    }

    if (points[i] > 50) {
        Above50 += 1
    }
}

console.log(points)
console.log("Above 50: ", Above50)