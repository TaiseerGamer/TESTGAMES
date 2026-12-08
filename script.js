let money = Number(localStorage.getItem("money")) || 0;
let inventory = JSON.parse(localStorage.getItem("inventory")) || [];

const moneyText = document.getElementById("money");
const resultText = document.getElementById("resultText");
const inventoryList = document.getElementById("inventoryList");
const foodCount = document.getElementById("foodCount");

const foods = [
    { name: "🍞 Bread", rarity: "Common" },
    { name: "🍎 Apple", rarity: "Common" },
    { name: "🍪 Cookie", rarity: "Uncommon" },
    { name: "🌮 Taco", rarity: "Uncommon" },
    { name: "🍔 Burger", rarity: "Rare" },
    { name: "🍕 Pizza", rarity: "Rare" },
    { name: "🍣 Sushi", rarity: "Epic" },
    { name: "🥩 Steak", rarity: "Epic" },
    { name: "👑 Golden Cake", rarity: "Legendary" }
];

updateMoney();
loadInventory();
startCountdown();

document.getElementById("coinBtn").addEventListener("click", () => {
    money++;
    updateMoney();
    saveGame();
});

function updateMoney() {
    moneyText.textContent = money;
}

function saveGame() {
    localStorage.setItem("money", money);
    localStorage.setItem("inventory", JSON.stringify(inventory));
}

function rarityClass(rarity) {
    return rarity.toLowerCase();
}

function addInventory(food) {

    inventory.push(food);

    const li = document.createElement("li");

    li.className = rarityClass(food.rarity);

    li.textContent = `${food.name} - ${food.rarity}`;

    inventoryList.appendChild(li);

    foodCount.textContent = inventory.length;

    saveGame();
}

function loadInventory() {

    inventory.forEach(food => {

        const li = document.createElement("li");

        li.className = rarityClass(food.rarity);

        li.textContent = `${food.name} - ${food.rarity}`;

        inventoryList.appendChild(li);
    });

    foodCount.textContent = inventory.length;
}

function randomFood(boxType) {

    let pool = [];

    if (boxType === "basic") {
        pool = [
            foods[0], foods[1],
            foods[0], foods[1],
            foods[2], foods[3],
            foods[4]
        ];
    }

    if (boxType === "rare") {
        pool = [
            foods[2], foods[3],
            foods[4], foods[5],
            foods[6],
            foods[8]
        ];
    }

    if (boxType === "epic") {
        pool = [
            foods[4], foods[5],
            foods[6], foods[7],
            foods[8], foods[8]
        ];
    }

    return pool[Math.floor(Math.random() * pool.length)];
}

function openBox(type) {

    let cost = 0;

    if (type === "basic") cost = 50;
    if (type === "rare") cost = 200;
    if (type === "epic") cost = 500;

    if (money < cost) {
        alert("Not enough money!");
        return;
    }

    money -= cost;

    updateMoney();

    const food = randomFood(type);

    resultText.innerHTML = `
        ${food.name}<br>
        <b>${food.rarity}</b>
    `;

    addInventory(food);

    saveGame();
}

function startCountdown() {

    const countdown = document.getElementById("countdown");

    function update() {

        const target = new Date(
            "December 19, 2026 12:00:00 GMT-0500"
        );

        const now = new Date();

        const distance = target - now;

        if (distance <= 0) {
            countdown.innerHTML =
                "❄️ WINTER EVENT HAS STARTED!";
            return;
        }

        const days =
            Math.floor(distance / (1000 * 60 * 60 * 24));

        const hours =
            Math.floor((distance % (1000 * 60 * 60 * 24))
            / (1000 * 60 * 60));

        const minutes =
            Math.floor((distance % (1000 * 60 * 60))
            / (1000 * 60));

        const seconds =
            Math.floor((distance % (1000 * 60))
            / 1000);

        countdown.textContent =
            `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }

    update();
    setInterval(update, 1000);
}