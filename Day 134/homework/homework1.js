let random = Math.floor(Math.random() * 10) + 1
let promptNum = Number(prompt("შეიყვანე რიცხვი 1-დან 10-მდე: "))

if (promptNum === random) {
    console.log("🎉 გამოიცანი!")
} else {
    console.log("❌ ვერ გამოიცანი!")
}