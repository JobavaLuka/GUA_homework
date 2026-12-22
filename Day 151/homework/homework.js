// I დავალება: შექმენით ობიექტი phone, რომელსაც ექნება შემდეგი Properties:
// - brand — ტელეფონის ბრენდი.
// - model — ტელეფონის მოდელი.
// - battery — ელემენტის პროცენტი.
// - volume — ხმის დონე.
// შექმენით მეთოდები:
// 1. showInfo() — გამოიტანოს ტელეფონის ბრენდი და მოდელი.
// 2. charge(amount) — ელემენტს დაუმატოს მიღებული პროცენტი.
// 3. useBattery(amount) — ელემენტს გამოაკლოს მიღებული პროცენტი.
// 4. changeVolume(amount) — შეცვალოს ხმის დონე მიღებული მნიშვნელობით.
// ბოლოს გამოიძახეთ ყველა მეთოდი და გამოიტანეთ განახლებული მონაცემები.

let phone = {
    brand : "Samsung",
    model : "Galaxy A52",
    battery : 46,
    volume : 67,
    showInfo : function() {
        console.log(phone.brand, phone.model)
    },
    charge : function(amount) {
        phone.battery = phone.battery + amount
    },
    useBattery : function(amount) {
        phone.battery = phone.battery - amount
    },
    changeVolume : function(amount) {
        phone.volume = amount
    }
}

phone.showInfo()
phone.charge(15)
phone.useBattery(25)
phone.changeVolume(75)
console.log(phone.battery, phone.volume)
console.log(phone)



// II დავალება: შექმენით ობიექტი account, რომელსაც ექნება:
// - owner — მფლობელის სახელი.
// - balance — ანგარიშზე არსებული თანხა.
// - bankName — ბანკის სახელი.
// შექმენით მეთოდები:
// 1. showBalance() — გამოიტანოს ანგარიშზე არსებული თანხა.
// 2. deposit(amount) — ანგარიშზე დაამატოს თანხა.
// 3. withdraw(amount) — ანგარიშიდან გამოაკლოს თანხა.
// 4. showOwner() — გამოიტანოს ანგარიშის მფლობელის სახელი.
// გამოიძახეთ მეთოდები რამდენჯერმე სხვადასხვა პარამეტრებით.





// III დავალება: შექმენით ობიექტი character, რომელსაც ექნება:
// - name
// - health
// - level
// - experience
// შექმენით მეთოდები:
// 1. introduce() — გამოიტანოს პერსონაჟის სახელი და დონე.
// 2. takeDamage(amount) — ჯანმრთელობას გამოაკლოს მიღებული მნიშვნელობა.
// 3. heal(amount) — ჯანმრთელობას დაუმატოს მიღებული მნიშვნელობა.
// 4. gainExperience(amount) — გამოცდილებას დაუმატოს მიღებული მნიშვნელობა.
// 5. showStats() — გამოიტანოს პერსონაჟის ყველა მონაცემი.





// IV დავალება: შექმენით ობიექტი product, რომელსაც ექნება:
// - name
// - price
// - quantity
// - category
// შექმენით მეთოდები:
// 1. showProduct() — გამოიტანოს პროდუქტის სრული ინფორმაცია.
// 2. increasePrice(amount) — გაზარდოს პროდუქტის ფასი.
// 3. decreasePrice(amount) — შეამციროს პროდუქტის ფასი.
// 4. addStock(amount) — გაზარდოს პროდუქტის რაოდენობა.
// 5. sell(amount) — გაყიდოს მითითებული რაოდენობა და შეამციროს მარაგი.





// V დავალება: შექმენით ობიექტი car, რომელსაც ექნება:
// - brand
// - model
// - color
// - fuel
// - kilometers
// შექმენით მეთოდები:
// 1. showInfo() — გამოიტანოს ავტომობილის ინფორმაცია.
// 2. drive(distance) — ავტომობილის გარბენს დაუმატოს გავლილი მანძილი.
// 3. refuel(amount) — საწვავის რაოდენობას დაუმატოს მიღებული მნიშვნელობა.
// 4. showFuel() — გამოიტანოს საწვავის რაოდენობა.
// 5. paint(newColor) — შეცვალოს ავტომობილის ფერი.





// VI დავალება: let student = {
//   name: "Goga",
//   age: 16,
//   address: {
//     city: "Tbilisi",
//     street: "Rustaveli",
//     number: 15
//   },
//   grades: {
//     math: 95,
//     english: 88,
//     history: 76
//   }
// }


// დავალებები:
// 1. გამოიტანეთ მოსწავლის ქალაქი.
// 2. გამოიტანეთ მათემატიკის ქულა.
// 3. შეცვალეთ მოსწავლის ქალაქი.
// 4. შეცვალეთ ინგლისურის ქულა.
// 5. დაამატეთ grades ობიექტში ახალი საგანი physics.
// 6. წაშალეთ address ობიექტიდან street.
// 7. დაამატეთ address ობიექტში ახალი Property country.





// VII დავალება: let computer = {
//   brand: "Asus",
//   model: "ROG",
//   specifications: {
//     processor: "Intel i7",
//     ram: 16,
//     storage: 512
//   },
//   accessories: {
//     keyboard: "RGB",
//     mouse: "Logitech",
//     headphones: "Sony"
//   }
// }


// დავალებები:
// 1. გამოიტანეთ კომპიუტერის პროცესორი.
// 2. გამოიტანეთ მაუსის სახელი.
// 3. შეცვალეთ პროცესორი.
// 4. შეცვალეთ RAM-ის მოცულობა.
// 5. დაამატეთ specifications ობიექტში gpu.
// 6. წაშალეთ accessories ობიექტიდან headphones.
// 7. დაამატეთ ახალი აქსესუარი monitor.





// VIII დავალება: let store = {
//   name: "Tech Store",
//   location: {
//     city: "Batumi",
//     country: "Georgia"
//   },
//   product: {
//     name: "Laptop",
//     price: 1500,
//     details: {
//       color: "Black",
//       weight: 2,
//       warranty: 2
//     }
//   }
// }


// დავალებები:
// 1. გამოიტანეთ მაღაზიის ქალაქი.
// 2. გამოიტანეთ პროდუქტის ფასი.
// 3. გამოიტანეთ პროდუქტის ფერი.
// 4. შეცვალეთ პროდუქტის სახელი.
// 5. შეცვალეთ პროდუქტის გარანტიის ვადა.
// 6. დაამატეთ details ობიექტში ახალი Property brand.
// 7. წაშალეთ location ობიექტიდან country.
// 8. დაამატეთ მაღაზიის მისამართის ობიექტში ახალი Property street.




// IX დავალება: let car = {
//   brand: "BMW",
//   model: "M5",
//   engine: {
//     type: "V8",
//     horsepower: 600,
//     volume: 4.4
//   },
//   owner: {
//     name: "Nika",
//     age: 25,
//     address: {
//       city: "Tbilisi",
//       street: "Chavchavadze"
//     }
//   }
// }


// დავალებები:
// 1. გამოიტანეთ ძრავის ტიპი.
// 2. გამოიტანეთ მფლობელის სახელი.
// 3. გამოიტანეთ მფლობელის ქალაქი.
// 4. შეცვალეთ ძრავის ცხენის ძალა.
// 5. შეცვალეთ მფლობელის ასაკი.
// 6. დაამატეთ engine ობიექტში ახალი Property fuelType.
// 7. წაშალეთ მფლობელის მისამართიდან street.
// 8. დაამატეთ მფლობელის მისამართში country.





// X დავალება: let game = {
//   title: "Adventure Game",
//   player: {
//     name: "Alex",
//     stats: {
//       health: 100,
//       level: 5,
//       experience: 250
//     },
//     inventory: {
//       weapon: "Sword",
//       armor: "Shield",
//       coins: 500
//     }
//   },
//   settings: {
//     sound: true,
//     difficulty: "Hard"
//   }
// }


// დავალებები:
// 1. გამოიტანეთ მოთამაშის სახელი.
// 2. გამოიტანეთ მოთამაშის ჯანმრთელობა.
// 3. გამოიტანეთ მოთამაშის იარაღი.
// 4. გამოიტანეთ თამაშის სირთულე.
// 5. შეცვალეთ მოთამაშის სახელი.
// 6. შეცვალეთ მოთამაშის გამოცდილება.
// 7. შეცვალეთ მოთამაშის იარაღი.
// 8. დაამატეთ inventory ობიექტში potion.
// 9. წაშალეთ settings ობიექტიდან sound.
// 10. დაამატეთ stats ობიექტში ახალი Property energy.
// 11. დაამატეთ settings ობიექტში ახალი Property language.
// 12. შეცვალეთ მოთამაშის მონეტების რაოდენობა.

