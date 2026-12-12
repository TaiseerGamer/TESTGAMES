document.addEventListener("DOMContentLoaded", () => {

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

    let money = Number(localStorage.getItem("money")) || 0;

    let inventory;
    try {
        inventory = JSON.parse(localStorage.getItem("inventory")) || [];
    } catch {
        inventory = [];
    }

    const moneyText = document.getElementById("money");
    const coinBtn = document.getElementById("coinBtn");
    const resultText = document.getElementById("resultText");
    const inventoryList = document.getElementById("inventoryList");
    const foodCount = document.getElementById("foodCount");
    const countdown = document.getElementById("countdown");

    if (!moneyText || !coinBtn || !countdown) {
        console.error("Required HTML elements not found.");
        return;
    }

    function saveGame() {
        localStorage.setItem("money", money);
        localStorage.setItem("inventory", JSON.stringify(inventory));
    }

    function updateMoney() {
        moneyText.textContent = money;
    }

    function drawInventory() {

        if (!inventoryList) return;

        inventoryList.innerHTML = "";

        inventory.forEach(food => {

            const li = document.createElement("li");

            li.textContent =
                `${food.name} - ${food.rarity}`;

            li.classList.add(
                food.rarity.toLowerCase()
            );

            inventoryList.appendChild(li);
        });

        if (foodCount) {
            foodCount.textContent = inventory.length;
        }
    }

    function addFood(food) {
        inventory.push(food);
        saveGame();
        drawInventory();
    }

    function randomFood(type) {

        let pool = [];

        if (type === "basic") {
            pool = [
                foods[0], foods[0],
                foods[1], foods[1],
                foods[2],
                foods[3],
                foods[4]
            ];
        }

        else if (type === "rare") {
            pool = [
                foods[2],
                foods[3],
                foods[4],
                foods[5],
                foods[6],
                foods[6],
                foods[8]
            ];
        }

        else {
            pool = [
                foods[4],
                foods[5],
                foods[6],
                foods[7],
                foods[7],
                foods[8],
                foods[8]
            ];
        }

        return pool[
            Math.floor(Math.random() * pool.length)
        ];
    }

    window.openBox = function(type) {

        let cost = 0;

        if (type === "basic") cost = 50;
        if (type === "rare") cost = 200;
        if (type === "epic") cost = 500;

        if (money < cost) {
            alert("Not enough money!");
            return;
        }

        money -= cost;

        const food = randomFood(type);

        if (resultText) {
            resultText.innerHTML =
                `${food.name}<br><b>${food.rarity}</b>`;
        }

        addFood(food);

        updateMoney();
        saveGame();
    };

    coinBtn.addEventListener("click", () => {
        money += 1;
        updateMoney();
        saveGame();
    });

    function updateCountdown() {

        const target =
            new Date("2026-12-19T12:00:00-05:00");

        const now = new Date();

        const diff = target - now;

        if (diff <= 0) {
            countdown.textContent =
                "❄️ Winter Event Started!";
            return;
        }

        const days =
            Math.floor(diff / 86400000);

        const hours =
            Math.floor((diff % 86400000) / 3600000);

        const minutes =
            Math.floor((diff % 3600000) / 60000);

        const seconds =
            Math.floor((diff % 60000) / 1000);

        countdown.textContent =
            `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }

    updateMoney();
    drawInventory();
    updateCountdown();

    setInterval(updateCountdown, 1000);

});