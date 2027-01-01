// Game State
let money = 0;
let baseClickValue = 1;
let effectiveClickValue = 1;
let clickUpgLevel = 0;
let autoUpgLevel = 0;
let totalClicks = 0;
let nextBonusTime = 0;
let currentFilter = 'all';
let unlockedCounts = {}; // v0.1.1: { foodId: count } instead of just Set

// Event Timestamp (EST = UTC-5)
const WINTER_EVENT_END = new Date('2027-01-02T12:00:00-05:00').getTime();
const BONUS_COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes

// Food Database
const foods = [
    // Permanent Core Foods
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
const totalClicksEl = document.getElementById('total-clicks');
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
const filterBtns = document.querySelectorAll('.filter-btn');
const resetBtn = document.getElementById('reset-btn');

const getClickUpgCost = () => Math.floor(50 * Math.pow(1.6, clickUpgLevel));
const getAutoUpgCost = () => Math.floor(75 * Math.pow(1.7, autoUpgLevel));

function init() {
    loadGame();
    totalCountEl.textContent = foods.length;
    recalculateClickPower();
    renderInventory();
    updateUI();
    gameTick();
    setInterval(gameTick, 1000);
}

function gameTick() {
    if (autoUpgLevel > 0) {
        money += autoUpgLevel;
        saveGame();
    }

    const isEventActive = Date.now() < WINTER_EVENT_END;
    const distance = WINTER_EVENT_END - Date.now();
    if (!isEventActive) {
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

// Perform Coin Click (Shared by mouse & keyboard)
function performCoinClick(clientX = null, clientY = null) {
    money += effectiveClickValue;
    totalClicks++;
    spawnFloatingText(clientX, clientY);
    saveGame();
    updateUI();
}

coinBtn.addEventListener('click', (e) => {
    performCoinClick(e.clientX, e.clientY);
});

// v0.1.1 Keyboard Support (Space / Enter)
document.addEventListener('keydown', (e) => {
    if ((e.code === 'Space' || e.code === 'Enter') && document.activeElement.tagName !== 'BUTTON') {
        e.preventDefault();
        coinBtn.classList.add('kb-active');
        performCoinClick();
        setTimeout(() => coinBtn.classList.remove('kb-active'), 80);
    }
});

function spawnFloatingText(clientX, clientY) {
    const floater = document.createElement('span');
    floater.className = 'floating-text';
    floater.textContent = `+$${effectiveClickValue}`;
    const rect = coinWrapper.getBoundingClientRect();
    
    // Fix v0.1.1: Center text cleanly when triggered via keyboard
    const x = clientX !== null ? (clientX - rect.left) : (rect.width / 2);
    const y = clientY !== null ? (clientY - rect.top - 10) : (rect.height / 3);

    floater.style.left = `${x + (Math.random() - 0.5) * 30}px`;
    floater.style.top = `${y}px`;
    coinWrapper.appendChild(floater);
    setTimeout(() => floater.remove(), 800);
}

// Filter Tabs
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderInventory();
    });
});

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
        if (btn.dataset.event === 'true' && Date.now() >= WINTER_EVENT_END) return;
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

    const isNew = !unlockedCounts[wonFood.id];
    unlockedCounts[wonFood.id] = (unlockedCounts[wonFood.id] || 0) + 1;

    recalculateClickPower();
    renderInventory();
    showResult(wonFood, isNew);
}

function recalculateClickPower() {
    let total = 1 + (clickUpgLevel * 2);
    Object.keys(unlockedCounts).forEach(id => {
        if (unlockedCounts[id] > 0) {
            const food = foods.find(f => f.id === id);
            if (food) total += food.bonus;
        }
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
        // v0.1.1 balance tweak: 80% refund instead of 75%
        const refund = Math.max(5, Math.floor(food.bonus * 0.8));
        money += refund;
        unboxResultEl.innerHTML = `Duplicate ${food.emoji} <strong>${food.name}</strong> (x${unlockedCounts[food.id]}). Refunded +$${refund}!`;
    }
}

function renderInventory() {
    foodGridEl.innerHTML = '';
    const totalUnlocked = Object.keys(unlockedCounts).filter(id => unlockedCounts[id] > 0).length;
    unlockedCountEl.textContent = totalUnlocked;

    const filteredFoods = currentFilter === 'all' ? foods : foods.filter(f => f.pool === currentFilter);

    filteredFoods.forEach(food => {
        const count = unlockedCounts[food.id] || 0;
        const isUnlocked = count > 0;
        const card = document.createElement('div');
        card.className = `food-card ${isUnlocked ? `rarity-${food.rarity}` : 'locked'}`;

        const icon = food.pool === 'winter' ? '❄️ ' : food.pool === 'part2' ? '🎄 ' : '';
        const badge = count > 1 ? `<span class="food-count-badge">x${count}</span>` : '';

        card.innerHTML = `
            ${badge}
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
    totalClicksEl.textContent = totalClicks.toLocaleString();
    coinBtn.textContent = `+$${effectiveClickValue}`;

    clickUpgLvlEl.textContent = clickUpgLevel;
    autoUpgLvlEl.textContent = autoUpgLevel;

    const clickCost = getClickUpgCost();
    buyClickUpgBtn.textContent = `Upgrade ($${clickCost.toLocaleString()})`;
    buyClickUpgBtn.disabled = money < clickCost;

    const autoCost = getAutoUpgCost();
    buyAutoUpgBtn.textContent = `Upgrade ($${autoCost.toLocaleString()})`;
    buyAutoUpgBtn.disabled = money < autoCost;

    const isEventActive = Date.now() < WINTER_EVENT_END;
    buyBtns.forEach(btn => {
        const cost = parseInt(btn.dataset.cost, 10);
        const eventExpired = btn.dataset.event === 'true' && !isEventActive;
        btn.disabled = eventExpired || money < cost;
        if (eventExpired) btn.textContent = 'Event Ended';
    });
}

// Save / Load / Reset (Backward compatible with v0.0.1 -> v0.1.0 saves)
function saveGame() {
    const saveData = {
        money,
        clickUpgLevel,
        autoUpgLevel,
        totalClicks,
        nextBonusTime,
        unlockedCounts,
        unlockedFoods: Object.keys(unlockedCounts)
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
            totalClicks = data.totalClicks || 0;
            nextBonusTime = data.nextBonusTime || 0;

            if (data.unlockedCounts) {
                unlockedCounts = data.unlockedCounts;
            } else if (Array.isArray(data.unlockedFoods)) {
                data.unlockedFoods.forEach(id => { unlockedCounts[id] = 1; });
            }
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
        totalClicks = 0;
        nextBonusTime = 0;
        unlockedCounts = {};
        recalculateClickPower();
        renderInventory();
        updateUI();
        unboxResultEl.className = 'unbox-result hidden';
    }
});

init();