// Game State
let money = 0;
let baseClickValue = 1;
let effectiveClickValue = 1;
let clickUpgLevel = 0;
let autoUpgLevel = 0;
let nextBonusTime = 0;
let unlockedFoods = new Set();

// Event Timestamp (EST = UTC-5)
const WINTER_EVENT_END = new Date('2027-01-02T12:00:00-05:00').getTime();
const BONUS_COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes

// Food Database (Separated: 'core', 'winter', 'part2')
const foods = [
    // Permanent Core Foods (v0.0.0 + v0.1.0 additions)
    { id: 'apple', name: 'Crisp Apple', emoji: '🍎', rarity: 'Common', bonus: 1, pool: 'core' },
    { id: 'bread', name: 'Fresh Bread', emoji: '🍞', rarity: 'Common', bonus: 1, pool: 'core' },
    { id: 'banana', name: 'Ripe Banana', emoji: '🍌', rarity: 'Common', bonus: 1, pool: 'core' },
    { id: 'cheese', name: 'Cheddar Wedge', emoji: '🧀', rarity: 'Common', bonus: 2, pool: 'core' },
    { id: 'croissant', name: 'Butter Croissant', emoji: '🥐', rarity: 'Common', bonus: 2, pool: 'core' },
    
    { id: 'burger', name: 'Double Burger', emoji: '🍔', rarity: 'Rare', bonus: 4, pool: 'core' },
    { id: 'pizza', name: 'Pepperoni Pizza', emoji: '🍕', rarity: 'Rare', bonus: 5, pool: 'core' },
    { id: 'taco', name: 'Spicy Taco', emoji: '🌮', rarity: 'Rare', bonus: 5, pool: 'core' },
    { id: 'ramen_bowl', name: 'Miso Ramen', emoji: '🍲', rarity: 'Rare', bonus: 6, pool: 'core' },
    
    { id: 'sushi', name: 'Dragon Roll', emoji: '🍣', rarity: 'Epic', bonus: 12, pool: 'core' },
    { id: 'ramen', name: 'Tonkotsu Ramen', emoji: '🍜', rarity: 'Epic', bonus: 15, pool: 'core' },
    { id: 'steak', name: 'Wagyu Steak', emoji: '🥩', rarity: 'Epic', bonus: 18, pool: 'core' },
    { id: 'pasta', name: 'Truffle Pasta', emoji: '🍝', rarity: 'Epic', bonus: 20, pool: 'core' },
    
    { id: 'cake', name: 'Golden Cake', emoji: '🎂', rarity: 'Legendary', bonus: 40, pool: 'core' },
    { id: 'ribeye', name: 'Prime Ribeye', emoji: '🍖', rarity: 'Legendary', bonus: 50, pool: 'core' },
    { id: 'ambrosia', name: 'Royal Feast', emoji: '👑', rarity: 'Legendary', bonus: 75, pool: 'core' },
    { id: 'galaxy_cake', name: 'Galaxy Cake', emoji: '🌌', rarity: 'Mythic', bonus: 110, pool: 'core' },

    // Event Part 1 Exclusives (Winter)
    { id: 'cocoa', name: 'Hot Cocoa', emoji: '☕', rarity: 'Common', bonus: 4, pool: 'winter' },
    { id: 'gingerbread', name: 'Frost Cookie', emoji: '🍪', rarity: 'Rare', bonus: 10, pool: 'winter' },
    { id: 'fondue', name: 'Alpine Fondue', emoji: '🫕', rarity: 'Epic', bonus: 28, pool: 'winter' },
    { id: 'glacier_sundae', name: 'Glacier Sundae', emoji: '🍨', rarity: 'Mythic', bonus: 120, pool: 'winter' },

    // Event Part 2 Exclusives
    { id: 'peppermint', name: 'Peppermint Bark', emoji: '🍬', rarity: 'Rare', bonus: 12, pool: 'part2' },
    { id: 'spiced_loaf', name: 'Spiced Loaf', emoji: '🍞', rarity: 'Epic', bonus: 32, pool: 'part2' },
    { id: 'snowglobe_tart', name: 'Snowglobe Tart', emoji: '🥧', rarity: 'Legendary', bonus: 65, pool: 'part2' },
    { id: 'aurora_feast', name: 'Aurora Feast', emoji: '🎄', rarity: 'Mythic', bonus: 150, pool: 'part2' }
];

// Box Rarity Odds
const boxOdds = {
    basic:  { Common: 70, Rare: 25, Epic: 4,  Legendary: 1 },
    silver: { Common: 35, Rare: 45, Epic: 15, Legendary: 5 },
    golden: { Common: 5,  Rare: 30, Epic: 40, Legendary: 20, Mythic: 5 },
    winter: { Common: 45, Rare: 35, Epic: 15, Mythic: 5 },
    part2:  { Rare: 40, Epic: 35, Legendary: 18, Mythic: 7 }
};

// DOM Elements
const moneyEl = document.getElementById('money');
const clickValueEl = document.getElementById('click-value');
const cpsValueEl = document.getElementById('cps-value');
const boostLabelEl = document.getElementById('boost-label');
const coinBtn = document.getElementById('coin-btn');
const coinWrapper = document.getElementById('coin-wrapper');
const bonusBtn = document.getElementById('bonus-btn');
const bonusTimerEl = document.getElementById('bonus-timer');
const clickUpgLvlEl = document.getElementById('click-upg-lvl');
const autoUpgLvlEl = document.getElementById('auto-upg-lvl');
const buyClickUpgBtn = document.getElementById('buy-click-upg');
const buyAutoUpgBtn = document.getElementById('buy-auto-upg');
const buyBtns = document.querySelectorAll('.buy-btn[data-box]');
const unboxResultEl = document.getElementById('unbox-result');
const foodGridEl = document.getElementById('food-grid');
const unlockedCountEl = document.getElementById('unlocked-count');
const totalCountEl = document.getElementById('total-count');
const winterEndEl = document.getElementById('winter-end-countdown');
const resetBtn = document.getElementById('reset-btn');

// Upgrade Cost Formulas
const getClickUpgCost = () => Math.floor(50 * Math.pow(1.6, clickUpgLevel));
const getAutoUpgCost = () => Math.floor(75 * Math.pow(1.7, autoUpgLevel));

function init() {
    loadGame();
    totalCountEl.textContent = foods.length;
    recalculateClickPower();
    renderInventory();
    updateUI();

    setInterval(gameTick, 1000);
}

// 1-Second Loop: Auto-Clicker + Timers
function gameTick() {
    // Passive Income
    if (autoUpgLevel > 0) {
        money += autoUpgLevel;
        saveGame();
    }

    // Event Countdown
    const distance = WINTER_EVENT_END - Date.now();
    if (distance <= 0) {
        winterEndEl.textContent = "❄️ EVENT HAS ENDED";
        boostLabelEl.textContent = "";
    } else {
        const d = Math.floor(distance / 86400000);
        const h = Math.floor((distance % 86400000) / 3600000);
        const m = Math.floor((distance % 3600000) / 60000);
        const s = Math.floor((distance % 60000) / 1000);
        const pad = n => String(n).padStart(2, '0');
        winterEndEl.textContent = `${d}d ${pad(h)}h ${pad(m)}m ${pad(s)}s (Jan 2, 2027 12 PM EST)`;
        boostLabelEl.textContent = "(❄️ 2x Event)";
    }

    // Free Bonus Cooldown
    const remainingBonus = nextBonusTime - Date.now();
    if (remainingBonus <= 0) {
        bonusBtn.disabled = false;
        bonusTimerEl.textContent = "Ready!";
    } else {
        bonusBtn.disabled = true;
        const m = Math.floor(remainingBonus / 60000);
        const s = Math.floor((remainingBonus % 60000) / 1000);
        bonusTimerEl.textContent = `Next in ${m}:${String(s).padStart(2, '0')}`;
    }

    recalculateClickPower();
    updateUI();
}

// Coin Click
coinBtn.addEventListener('click', (e) => {
    money += effectiveClickValue;
    spawnFloatingText(e);
    saveGame();
    updateUI();
});

function spawnFloatingText(e) {
    const floater = document.createElement('span');
    floater.className = 'floating-text';
    floater.textContent = `+$${effectiveClickValue}`;
    const rect = coinWrapper.getBoundingClientRect();
    floater.style.left = `${e.clientX - rect.left + (Math.random() - 0.5) * 30}px`;
    floater.style.top = `${e.clientY - rect.top - 10}px`;
    coinWrapper.appendChild(floater);
    setTimeout(() => floater.remove(), 800);
}

// Free Bonus Button
bonusBtn.addEventListener('click', () => {
    if (Date.now() >= nextBonusTime) {
        money += 100;
        nextBonusTime = Date.now() + BONUS_COOLDOWN_MS;
        saveGame();
        updateUI();
    }
});

// Permanent Upgrade Buttons
buyClickUpgBtn.addEventListener('click', () => {
    const cost = getClickUpgCost();
    if (money >= cost) {
        money -= cost;
        clickUpgLevel++;
        recalculateClickPower();
        saveGame();
        updateUI();
    }
});

buyAutoUpgBtn.addEventListener('click', () => {
    const cost = getAutoUpgCost();
    if (money >= cost) {
        money -= cost;
        autoUpgLevel++;
        saveGame();
        updateUI();
    }
});

// Loot Box Purchases
buyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const boxType = btn.dataset.box;
        const cost = parseInt(btn.dataset.cost, 10);
        if (money >= cost) {
            money -= cost;
            openBox(boxType);
            saveGame();
            updateUI();
        }
    });
});

function openBox(boxType) {
    const odds = boxOdds[boxType];
    const roll = Math.random() * 100;
    let cumulative = 0;
    let chosenRarity = Object.keys(odds)[0];

    for (const [rarity, chance] of Object.entries(odds)) {
        cumulative += chance;
        if (roll < cumulative) {
            chosenRarity = rarity;
            break;
        }
    }

    const poolName = (boxType === 'winter' || boxType === 'part2') ? boxType : 'core';
    const possibleFoods = foods.filter(f => f.pool === poolName && f.rarity === chosenRarity);
    const wonFood = possibleFoods[Math.floor(Math.random() * possibleFoods.length)];

    const isNew = !unlockedFoods.has(wonFood.id);
    if (isNew) {
        unlockedFoods.add(wonFood.id);
        recalculateClickPower();
        renderInventory();
    }
    showResult(wonFood, isNew);
}

function recalculateClickPower() {
    let total = 1 + (clickUpgLevel * 2);
    unlockedFoods.forEach(id => {
        const food = foods.find(f => f.id === id);
        if (food) total += food.bonus;
    });
    baseClickValue = total;
    effectiveClickValue = Date.now() < WINTER_EVENT_END ? baseClickValue * 2 : baseClickValue;
}

function showResult(food, isNew) {
    unboxResultEl.className = `unbox-result rarity-${food.rarity}`;
    void unboxResultEl.offsetWidth;
    if (isNew) {
        unboxResultEl.innerHTML = `🎉 NEW UNLOCK! You got ${food.emoji} <strong>${food.name}</strong> (${food.rarity})! (+$${food.bonus} base/click)`;
    } else {
        const refund = Math.max(5, Math.floor(food.bonus * 0.75));
        money += refund;
        unboxResultEl.innerHTML = `Duplicate ${food.emoji} <strong>${food.name}</strong> (${food.rarity}). Refunded +$${refund}!`;
    }
}

function renderInventory() {
    foodGridEl.innerHTML = '';
    unlockedCountEl.textContent = unlockedFoods.size;

    foods.forEach(food => {
        const isUnlocked = unlockedFoods.has(food.id);
        const card = document.createElement('div');
        card.className = `food-card ${isUnlocked ? `rarity-${food.rarity}` : 'locked'}`;

        const icon = food.pool === 'winter' ? '❄️ ' : food.pool === 'part2' ? '🎄 ' : '';
        card.innerHTML = `
            <div class="food-emoji">${isUnlocked ? food.emoji : '❓'}</div>
            <div class="food-name">${isUnlocked ? icon + food.name : 'Locked'}</div>
            <div class="food-rarity">${food.rarity}</div>
            <div class="food-bonus">${isUnlocked ? `+$${food.bonus}/click` : '???'}</div>
        `;
        foodGridEl.appendChild(card);
    });
}

function updateUI() {
    moneyEl.textContent = money.toLocaleString();
    clickValueEl.textContent = effectiveClickValue.toLocaleString();
    cpsValueEl.textContent = autoUpgLevel.toLocaleString();
    coinBtn.textContent = `+$${effectiveClickValue}`;

    clickUpgLvlEl.textContent = clickUpgLevel;
    autoUpgLvlEl.textContent = autoUpgLevel;

    const clickCost = getClickUpgCost();
    buyClickUpgBtn.textContent = `Upgrade ($${clickCost.toLocaleString()})`;
    buyClickUpgBtn.disabled = money < clickCost;

    const autoCost = getAutoUpgCost();
    buyAutoUpgBtn.textContent = `Upgrade ($${autoCost.toLocaleString()})`;
    buyAutoUpgBtn.disabled = money < autoCost;

    buyBtns.forEach(btn => {
        const cost = parseInt(btn.dataset.cost, 10);
        btn.disabled = money < cost;
    });
}

// Save / Load / Reset (Backward compatible with v0.0.1 / v0.0.2 saves)
function saveGame() {
    const saveData = {
        money,
        clickUpgLevel,
        autoUpgLevel,
        nextBonusTime,
        unlockedFoods: Array.from(unlockedFoods)
    };
    localStorage.setItem('coinFoodCollector_v001', JSON.stringify(saveData));
}

function loadGame() {
    const saved = localStorage.getItem('coinFoodCollector_v001');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            money = data.money || 0;
            clickUpgLevel = data.clickUpgLevel || 0;
            autoUpgLevel = data.autoUpgLevel || 0;
            nextBonusTime = data.nextBonusTime || 0;
            unlockedFoods = new Set(data.unlockedFoods || []);
        } catch (e) {
            console.error('Failed to load save data:', e);
        }
    }
}

resetBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to reset all your progress?')) {
        localStorage.removeItem('coinFoodCollector_v001');
        money = 0;
        clickUpgLevel = 0;
        autoUpgLevel = 0;
        nextBonusTime = 0;
        unlockedFoods.clear();
        recalculateClickPower();
        renderInventory();
        updateUI();
        unboxResultEl.className = 'unbox-result hidden';
    }
});

init();