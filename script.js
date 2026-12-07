// Game State
let money = 0;
let clickValue = 1;
let unlockedFoods = new Set();

// Target Date: December 19, 2026 at 12:00 PM EST (UTC-5)
const WINTER_EVENT_TARGET = new Date('2026-12-19T12:00:00-05:00').getTime();

// Food Database with Rarities and Click Power Bonuses
const foods = [
    { id: 'apple', name: 'Crisp Apple', emoji: '🍎', rarity: 'Common', bonus: 1 },
    { id: 'bread', name: 'Fresh Bread', emoji: '🍞', rarity: 'Common', bonus: 1 },
    { id: 'banana', name: 'Ripe Banana', emoji: '🍌', rarity: 'Common', bonus: 1 },
    { id: 'cheese', name: 'Cheddar Wedge', emoji: '🧀', rarity: 'Common', bonus: 2 },
    
    { id: 'burger', name: 'Double Burger', emoji: '🍔', rarity: 'Rare', bonus: 4 },
    { id: 'pizza', name: 'Pepperoni Pizza', emoji: '🍕', rarity: 'Rare', bonus: 5 },
    { id: 'taco', name: 'Spicy Taco', emoji: '🌮', rarity: 'Rare', bonus: 5 },
    
    { id: 'sushi', name: 'Dragon Roll', emoji: '🍣', rarity: 'Epic', bonus: 12 },
    { id: 'ramen', name: 'Tonkotsu Ramen', emoji: '🍜', rarity: 'Epic', bonus: 15 },
    { id: 'steak', name: 'Wagyu Steak', emoji: '🥩', rarity: 'Epic', bonus: 18 },
    
    { id: 'cake', name: 'Golden Cake', emoji: '🎂', rarity: 'Legendary', bonus: 40 },
    { id: 'ambrosia', name: 'Royal Feast', emoji: '👑', rarity: 'Legendary', bonus: 75 }
];

// Loot Box Rarity Probabilities
const boxOdds = {
    basic:  { Common: 70, Rare: 25, Epic: 4,  Legendary: 1 },
    silver: { Common: 35, Rare: 45, Epic: 15, Legendary: 5 },
    golden: { Common: 5,  Rare: 35, Epic: 40, Legendary: 20 }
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
const countdownEl = document.getElementById('winter-countdown');
const resetBtn = document.getElementById('reset-btn');

// Initialize Game
function init() {
    loadGame();
    totalCountEl.textContent = foods.length;
    recalculateClickPower();
    renderInventory();
    updateUI();
    
    // Start Winter Countdown
    updateWinterCountdown();
    setInterval(updateWinterCountdown, 1000);
}

// v0.0.1 Winter Event Countdown Timer
function updateWinterCountdown() {
    const now = Date.now();
    const distance = WINTER_EVENT_TARGET - now;

    if (distance <= 0) {
        countdownEl.textContent = "🎉 THE WINTER EVENT IS LIVE! 🎉";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const pad = (num) => String(num).padStart(2, '0');
    countdownEl.textContent = `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s (Dec 19, 12 PM EST)`;
}

// Click the Coin + Floating Text Effect
coinBtn.addEventListener('click', (e) => {
    money += clickValue;
    spawnFloatingText(e);
    saveGame();
    updateUI();
});

function spawnFloatingText(e) {
    const floater = document.createElement('span');
    floater.className = 'floating-text';
    floater.textContent = `+$${clickValue}`;

    const rect = coinWrapper.getBoundingClientRect();
    const offsetX = (Math.random() - 0.5) * 30; // Slight random horizontal spread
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

    const possibleFoods = foods.filter(f => f.rarity === chosenRarity);
    const wonFood = possibleFoods[Math.floor(Math.random() * possibleFoods.length)];

    const isNew = !unlockedFoods.has(wonFood.id);
    if (isNew) {
        unlockedFoods.add(wonFood.id);
        recalculateClickPower();
        renderInventory();
    }

    showResult(wonFood, isNew);
}

// Recalculate Total Click Value
function recalculateClickPower() {
    let total = 1;
    unlockedFoods.forEach(id => {
        const food = foods.find(f => f.id === id);
        if (food) total += food.bonus;
    });
    clickValue = total;
}

// Display Unboxing Result
function showResult(food, isNew) {
    unboxResultEl.className = `unbox-result rarity-${food.rarity}`;
    void unboxResultEl.offsetWidth; 

    if (isNew) {
        unboxResultEl.innerHTML = `🎉 NEW UNLOCK! You got ${food.emoji} <strong>${food.name}</strong> (${food.rarity})! (+$${food.bonus}/click)`;
    } else {
        const refund = Math.max(1, Math.floor(food.bonus / 2));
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

        card.innerHTML = `
            <div class="food-emoji">${isUnlocked ? food.emoji : '❓'}</div>
            <div class="food-name">${isUnlocked ? food.name : 'Locked'}</div>
            <div class="food-rarity">${food.rarity}</div>
            <div class="food-bonus">${isUnlocked ? `+$${food.bonus}/click` : '???'}</div>
        `;
        foodGridEl.appendChild(card);
    });
}

// Update Numbers & Button States
function updateUI() {
    moneyEl.textContent = money.toLocaleString();
    clickValueEl.textContent = clickValue.toLocaleString();
    coinBtn.textContent = `+$${clickValue}`;

    buyBtns.forEach(btn => {
        const cost = parseInt(btn.dataset.cost, 10);
        btn.disabled = money < cost;
    });
}

// v0.0.1 Save / Load / Reset System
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