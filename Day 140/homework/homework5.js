let scores = [45, 90, 67, 32, 100, 75, 50]
let count70 = 0
let maxScore = scores[0]

for (let i = 0; i < scores.length; i++) {
    console.log(scores[i])

    if (scores[i] > 60) {
        console.log("Above 60: ", scores[i])
    }

    if (scores[i] >= 70) {
        count70 += 1
    }

    if (scores[i] > maxScore) {
        maxScore = scores[i]
    }

    if (scores[i] < 50) {
        scores[i] = 50
    }
}

console.log("Count 70 or above: ", count70)
console.log("Highest score: ", maxScore)