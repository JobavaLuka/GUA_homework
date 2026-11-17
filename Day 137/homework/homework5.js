let games = ["Minecraft", "GTA", "FIFA", "Roblox", "Fortnite"]

games.splice(1, 1)
console.log(games)

games[1] = "eFootball"
console.log(games)

games.splice(1, 0, "Terraria")
console.log(games)