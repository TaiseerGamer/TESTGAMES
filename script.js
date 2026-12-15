// Game State
let money = 0;
let baseClickValue = 1;
let effectiveClickValue = 1;
let unlockedFoods = new Set();

// Event Timestamps (EST = UTC-5)
const WINTER_EVENT_END = new Date('2027-01-02T12:00:00-05:00').getTime();
const PART2_CHRISTMAS_START = new Date('2026-12-26T12:00:00-05:00').getTime();

// Food Database (Standard + v0.0.2 Winter Event Foods)
const foods = [
    // Standard Foods
    { id: 'apple', name: 'Crisp Apple', emoji: '🍎', rarity: 'Common', bonus: 1, event: false },
    { id: 'bread', name: 'Fresh Bread', emoji: '🍞', rarity: 'Common', bonus: 1, event: false },
    { id: 'banana', name: 'Ripe Banana', emoji: '🍌', rarity: 'Common', bonus: 1, event: false },
    { id: 'cheese', name: 'Cheddar Wedge', emoji: '🧀', rarity: 'Common', bonus: 2, event: false },
    
    { id: 'burger', name: 'Double Burger', emoji: '🍔', rarity: 'Rare', bonus: 4, event: false },
    { id: 'pizza', name: 'Pepperoni Pizza', emoji: '🍕', rarity: 'Rare', bonus: 5, event: false },
    { id: 'taco', name: 'Spicy Taco', emoji: '🌮', rarity: 'Rare', bonus: 5, event: false },
    
    { id: 'sushi', name: 'Dragon Roll', emoji: '🍣', rarity: 'Epic', bonus: 12, event: false },
    { id: 'ramen', name: 'Tonkotsu Ramen', emoji: '🍜', rarity: 'Epic', bonus: 15, event: false },
    { id: 'steak', name: 'Wagyu Steak', emoji: '🥩', rarity: 'Epic', bonus: 18, event: false },
    
    { id: 'cake', name: 'Golden Cake', emoji: '🎂', rarity: 'Legendary', bonus: 40, event: false },
    { id: 'ambrosia', name: 'Royal Feast', emoji: '👑', rarity: 'Legendary', bonus: 75, event: false },

    // v0.0.2 Winter Event Exclusives
    { id: 'cocoa', name: 'Hot Cocoa', emoji: '☕', rarity: 'Common', bonus: 4, event: true },
    { id: 'gingerbread', name: 'Frost Cookie', emoji: '🍪', rarity: 'Rare', bonus: 10, event: true },
    { id: 'fondue', name: 'Alpine Fondue', emoji: '🫕', rarity: 'Epic', bonus: 28, event: true },
    { id: 'glacier_sundae', name: 'Glacier Sundae', emoji: '🍨', rarity: 'Mythic', bonus: 120, event: true }
];

// Loot Box Rarity Probabilities
const boxOdds = {
    basic:  { Common: 70, Rare: 25, Epic: 4,  Legendary: 1 },
    silver: { Common: 35, Rare: 45, Epic: 15, Legendary: 5 },
    golden: { Common: 5,  Rare: 35, Epic: 40, Legendary: 20 },
    winter: { Common: 45, Rare: 35, Epic: 15, Mythic: 5 }
};

// DOM Elements
const moneyEl = document.getElementById('money');
const clickValueEl = document.getElementById('click-value');
const coinBtn = document.getElementById('coin-btn');
const coinWrapper = document.getElementById('coin-wrapper');
const buyBtns = document.querySelectorAll('.buy-btn');
const unboxResultEl = document.getElementById('unbox-result');
const foodGridEl = document.getElementById('food-grid');
const unlockedCountEl = document.getElementById('unlocked-count');
const totalCountEl = document.getElementById('total-count');
const winterEndEl = document.getElementById('winter-end-countdown');
const part2El = document.getElementById('part2-countdown');
const resetBtn = document.getElementById('reset-btn');

// Initialize Game
function init() {
    loadGame();
    totalCountEl.textContent = foods.length;
    recalculateClickPower();
    renderInventory();
    updateUI();
    
    updateEventCountdowns();
    setInterval(updateEventCountdowns, 1000);
}

// Helper to Format Time Remaining
function formatTimeRemaining(targetTime, endedText) {
    const distance = targetTime - Date.now();
    if (distance <= 0) return endedText;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const pad = (num) => String(num).padStart(2, '0');
    return `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
}

// Update Both Countdowns
function updateEventCountdowns() {
    const endStr = formatTimeRemaining(WINTER_EVENT_END, "❄️ WINTER EVENT HAS ENDED");
    winterEndEl.textContent = endStr.includes("ENDED") ? endStr : `${endStr} (Jan 2, 2027 12 PM EST)`;

    const part2Str = formatTimeRemaining(PART2_CHRISTMAS_START, "🎄 PART 2 IS LIVE!");
    part2El.textContent = part2Str.includes("LIVE") ? part2Str : `${part2Str} (Dec 26, 2026 12 PM EST)`;
}

// Click the Coin + Floating Text Effect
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
    const offsetX = (Math.random() - 0.5) * 30;
    const x = e.clientX - rect.left + offsetX;
    const y = e.clientY - rect.top - 10;

    floater.style.left = `${x}px`;
    floater.style.top = `${y}px`;

    coinWrapper.appendChild(floater);
    setTimeout(() => floater.remove(), 800);
}

// Buy a Box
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

// Roll Rarity and Select Food
function openBox(boxType) {
    const odds = boxOdds[boxType];
    const roll = Math.random() * 100;
    let cumulative = 0;
    let chosenRarity = 'Common';

    for (const [rarity, chance] of Object.entries(odds)) {
        cumulative += chance;
        if (roll < cumulative) {
            chosenRarity = rarity;
            break;
        }
    }

    // Filter pool: Winter box pulls ONLY winter foods; standard boxes pull standard foods
    const isWinterBox = boxType === 'winter';
    const possibleFoods = foods.filter(f => f.rarity === chosenRarity && f.event === isWinterBox);
    const wonFood = possibleFoods[Math.floor(Math.random() * possibleFoods.length)];

    const isNew = !unlockedFoods.has(wonFood.id);
    if (isNew) {
        unlockedFoods.add(wonFood.id);
        recalculateClickPower();
        renderInventory();
    }

    showResult(wonFood, isNew);
}

// Recalculate Total Click Value (Includes 1.5x Winter Event Multiplier)
function recalculateClickPower() {
    let total = 1;
    unlockedFoods.forEach(id => {
        const food = foods.find(f => f.id === id);
        if (food) total += food.bonus;
    });
    baseClickValue = total;
    
    const isEventActive = Date.now() < WINTER_EVENT_END;
    effectiveClickValue = isEventActive ? Math.ceil(baseClickValue * 1.5) : baseClickValue;
}

// Display Unboxing Result
function showResult(food, isNew) {
    unboxResultEl.className = `unbox-result rarity-${food.rarity}`;
    void unboxResultEl.offsetWidth; 

    if (isNew) {
        unboxResultEl.innerHTML = `❄️ NEW UNLOCK! You got ${food.emoji} <strong>${food.name}</strong> (${food.rarity})! (+$${food.bonus} base/click)`;
    } else {
        const refund = Math.max(5, Math.floor(food.bonus * 0.75));
        money += refund;
        unboxResultEl.innerHTML = `Duplicate ${food.emoji} <strong>${food.name}</strong> (${food.rarity}). Converted to +$${refund}!`;
    }
}

// Render Food Collection Grid
function renderInventory() {
    foodGridEl.innerHTML = '';
    unlockedCountEl.textContent = unlockedFoods.size;

    foods.forEach(food => {
        const isUnlocked = unlockedFoods.has(food.id);
        const card = document.createElement('div');
        card.className = `food-card ${isUnlocked ? `rarity-${food.rarity}` : 'locked'}`;

        const labelPrefix = food.event ? '❄️ ' : '';
        card.innerHTML = `
            <div class="food-emoji">${isUnlocked ? food.emoji : '❓'}</div>
            <div class="food-name">${isUnlocked ? labelPrefix + food.name : 'Locked'}</div>
            <div class="food-rarity">${food.rarity}</div>
            <div class="food-bonus">${isUnlocked ? `+$${food.bonus}/click` : '???'}</div>
        `;
        foodGridEl.appendChild(card);
    });
}

// Update Numbers & Button States
function updateUI() {
    moneyEl.textContent = money.toLocaleString();
    clickValueEl.textContent = effectiveClickValue.toLocaleString();
    coinBtn.textContent = `+$${effectiveClickValue}`;

    buyBtns.forEach(btn => {
        const cost = parseInt(btn.dataset.cost, 10);
        btn.disabled = money < cost;
    });
}

// Save / Load / Reset System (Backward-compatible with v0.0.1 save)
function saveGame() {
    const saveData = {
        money,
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
            unlockedFoods = new Set(data.unlockedFoods || []);
        } catch (e) {
            console.error('Failed to load save data:', e);
        }
    }
}

resetBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to reset all your money and unlocked foods?')) {
        localStorage.removeItem('coinFoodCollector_v001');
        money = 0;
        unlockedFoods.clear();
        recalculateClickPower();
        renderInventory();
        updateUI();
        unboxResultEl.className = 'unbox-result hidden';
    }
});

init();