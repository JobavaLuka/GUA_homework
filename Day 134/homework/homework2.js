let dice = Math.floor(Math.random() * 6) + 1
console.log("You rolled a: " + dice)

if (dice === 6) {
    console.log("🎉 You got the highest number!")
} else if (dice === 1) {
    console.log("😢 You got the lowest number!")
} else {
    console.log("ჩვეულებრივი შედეგი.")
}