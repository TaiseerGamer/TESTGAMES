// Coin Clicker - Food Boxes | v0.0.0 | script.js
// Game state + foods + boxes + collection logic

const FOODS = [
  // Common
  { id: 'apple', name: 'Apple', emoji: '🍎', rarity: 'Common', flavor: 'Crunchy and fresh.' },
  { id: 'bread', name: 'Bread', emoji: '🍞', rarity: 'Common', flavor: 'Warm and soft.' },
  { id: 'carrot', name: 'Carrot', emoji: '🥕', rarity: 'Common', flavor: 'Super crunchy.' },
  { id: 'popcorn', name: 'Popcorn', emoji: '🍿', rarity: 'Common', flavor: 'Perfect movie snack.' },
  { id: 'banana', name: 'Banana', emoji: '🍌', rarity: 'Common', flavor: 'Sweet and yellow.' },
  { id: 'pretzel', name: 'Pretzel', emoji: '🥨', rarity: 'Common', flavor: 'Salty twist.' },
  // Rare
  { id: 'pizza', name: 'Pizza Slice', emoji: '🍕', rarity: 'Rare', flavor: 'Cheesy goodness.' },
  { id: 'burger', name: 'Burger', emoji: '🍔', rarity: 'Rare', flavor: 'Juicy classic.' },
  { id: 'sushi', name: 'Sushi', emoji: '🍣', rarity: 'Rare', flavor: 'Fresh from the sea.' },
  { id: 'donut', name: 'Donut', emoji: '🍩', rarity: 'Rare', flavor: 'Sweet ring of joy.' },
  { id: 'fries', name: 'Fries', emoji: '🍟', rarity: 'Rare', flavor: 'Crispy and golden.' },
  { id: 'hotdog', name: 'Hot Dog', emoji: '🌭', rarity: 'Rare', flavor: 'Street food star.' },
  // Epic
  { id: 'ramen', name: 'Ramen', emoji: '🍜', rarity: 'Epic', flavor: 'Steamy noodle bowl.' },
  { id: 'steak', name: 'Steak', emoji: '🥩', rarity: 'Epic', flavor: 'Cooked to perfection.' },
  { id: 'lobster', name: 'Lobster', emoji: '🦞', rarity: 'Epic', flavor: 'Fancy seafood.' },
  { id: 'sundae', name: 'Ice Cream Sundae', emoji: '🍨', rarity: 'Epic', flavor: 'Cold and dreamy.' },
  { id: 'tacos', name: 'Tacos', emoji: '🌮', rarity: 'Epic', flavor: 'Crunchy fiesta.' },
  // Legendary
  { id: 'golden-pizza', name: 'Golden Pizza', emoji: '✨🍕', rarity: 'Legendary', flavor: 'Made with real gold flakes!' },
  { id: 'diamond-cake', name: 'Diamond Cake', emoji: '💎🎂', rarity: 'Legendary', flavor: 'Sparkles with every bite.' },
  { id: 'truffle-pasta', name: 'Truffle Pasta', emoji: '🍝', rarity: 'Legendary', flavor: 'Chef-only secret recipe.' },
  { id: 'dragon-feast', name: 'Dragon Fruit Feast', emoji: '🐉', rarity: 'Legendary', flavor: 'Legend says dragons love it.' },
  // Mythic
  { id: 'cosmic-burger', name: 'Cosmic Burger', emoji: '👽🍔', rarity: 'Mythic', flavor: 'From another galaxy.' },
  { id: 'galaxy-donut', name: 'Galaxy Donut', emoji: '🌌🍩', rarity: 'Mythic', flavor: 'Tastes like stardust.' },
  { id: 'phoenix-steak', name: 'Phoenix Steak', emoji: '🔥🥩', rarity: 'Mythic', flavor: 'Reborn in fire. Ultra rare!' },
];

const BOXES = {
  snack: {
    name: 'Snack Box',
    price: 25,
    odds: { Common: 70, Rare: 22, Epic: 7, Legendary: 1, Mythic: 0 }
  },
  feast: {
    name: 'Feast Box',
    price: 100,
    odds: { Common: 45, Rare: 32, Epic: 16, Legendary: 6, Mythic: 1 }
  },
  royal: {
    name: 'Royal Box',
    price: 300,
    odds: { Common: 15, Rare: 30, Epic: 30, Legendary: 18, Mythic: 7 }
  }
};

const DUPLICATE_BONUS = { Common: 5, Rare: 15, Epic: 40, Legendary: 120, Mythic: 400 };
const RARITY_RANK = { Common: 1, Rare: 2, Epic: 3, Legendary: 4, Mythic: 5 };

let state = {
  money: 0,
  clicks: 0,
  boxesOpened: 0,
  owned: [], // array of food ids
  bestRarity: null,
  lastBox: 'snack'
};

const SAVE_KEY = 'coin-clicker-food-boxes-v0.0.0';

// Elements
const moneyDisplay = document.getElementById('moneyDisplay');
const clicksDisplay = document.getElementById('clicksDisplay');
const boxesDisplay = document.getElementById('boxesDisplay');
const bestDisplay = document.getElementById('bestDisplay');
const coinBtn = document.getElementById('coinBtn');
const floatLayer = document.getElementById('floatLayer');
const comboText = document.getElementById('comboText');
const shopMessage = document.getElementById('shopMessage');
const collectionGrid = document.getElementById('collectionGrid');
const collectionCount = document.getElementById('collectionCount');
const progressBar = document.getElementById('progressBar');
const modal = document.getElementById('modal');
const modalCard = document.getElementById('modalCard');
const modalBoxName = document.getElementById('modalBoxName');
const revealEmoji = document.getElementById('revealEmoji');
const revealRarity = document.getElementById('revealRarity');
const revealName = document.getElementById('revealName');
const revealFlavor = document.getElementById('revealFlavor');
const revealBonus = document.getElementById('revealBonus');
const confettiEl = document.getElementById('confetti');
const closeModalBtn = document.getElementById('closeModal');
const keepBtn = document.getElementById('keepBtn');
const openAnotherBtn = document.getElementById('openAnotherBtn');
const modalBackdrop = document.getElementById('modalBackdrop');
const resetBtn = document.getElementById('resetBtn');

let currentFilter = 'all';
let clickStreak = 0;
let streakTimer = null;

function save() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch(e) {}
}
function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = { ...state, ...parsed };
    }
  } catch(e) {}
}

function pickRarity(boxKey) {
  const odds = BOXES[boxKey].odds;
  const roll = Math.random() * 100;
  let acc = 0;
  for (const rarity of ['Common','Rare','Epic','Legendary','Mythic']) {
    acc += odds[rarity] || 0;
    if (roll < acc) return rarity;
  }
  return 'Common';
}

function pickFoodByRarity(rarity) {
  const pool = FOODS.filter(f => f.rarity === rarity);
  return pool[Math.floor(Math.random() * pool.length)];
}

function updateUI() {
  moneyDisplay.textContent = '$' + state.money;
  clicksDisplay.textContent = state.clicks;
  boxesDisplay.textContent = state.boxesOpened;
  bestDisplay.textContent = state.bestRarity ? state.bestRarity : '—';
  renderCollection();
}

function renderCollection() {
  const ownedSet = new Set(state.owned);
  const filtered = FOODS.filter(f => currentFilter === 'all' || f.rarity === currentFilter);
  collectionGrid.innerHTML = '';

  filtered.forEach(food => {
    const owned = ownedSet.has(food.id);
    const card = document.createElement('div');
    card.className = 'food-card ' + (owned ? food.rarity : 'locked');
    if (owned) {
      card.innerHTML = '<span class="food-emoji">' + food.emoji + '</span><h4>' + food.name + '</h4><span class="mini-rarity ' + food.rarity + '">' + food.rarity.toUpperCase() + '</span>';
    } else {
      card.innerHTML = '<span class="food-emoji">🔒</span><h4>???</h4><span class="mini-rarity ' + food.rarity + '">' + food.rarity.toUpperCase() + '</span>';
    }
    card.title = owned ? food.flavor : 'Locked - open boxes to unlock!';
    collectionGrid.appendChild(card);
  });

  const total = FOODS.length;
  const unlocked = ownedSet.size;
  collectionCount.textContent = unlocked + ' / ' + total + ' foods unlocked';
  progressBar.style.width = Math.round((unlocked / total) * 100) + '%';
}

function showFloat(text) {
  const el = document.createElement('div');
  el.className = 'float-text';
  el.textContent = text;
  // random x offset
  el.style.left = (45 + Math.random() * 15) + '%';
  floatLayer.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

function handleCoinClick() {
  state.money += 1;
  state.clicks += 1;
  clickStreak += 1;

  coinBtn.classList.remove('bounce');
  void coinBtn.offsetWidth;
  coinBtn.classList.add('bounce');

  showFloat('+$1');

  if (clickStreak >= 25) comboText.textContent = '🔥 ON FIRE! ' + clickStreak + ' clicks in a row!';
  else if (clickStreak >= 10) comboText.textContent = '⚡ Nice streak! ' + clickStreak + ' clicks!';
  else comboText.textContent = 'Keep clicking!';

  clearTimeout(streakTimer);
  streakTimer = setTimeout(() => { clickStreak = 0; comboText.textContent = 'Keep clicking!'; }, 3000);

  updateUI();
  save();
}

function openBox(boxKey) {
  const box = BOXES[boxKey];
  state.lastBox = boxKey;

  if (state.money < box.price) {
    const card = document.querySelector('[data-box="' + boxKey + '"]').closest('.box-card');
    card.classList.remove('shake');
    void card.offsetWidth;
    card.classList.add('shake');
    shopMessage.textContent = 'Not enough money! You need $' + box.price + ' for ' + box.name + '. Keep clicking the coin!';
    return;
  }

  shopMessage.textContent = '';
  state.money -= box.price;
  state.boxesOpened += 1;

  const rarity = pickRarity(boxKey);
  const food = pickFoodByRarity(rarity);
  const isDuplicate = state.owned.includes(food.id);

  let bonus = 0;
  if (isDuplicate) {
    bonus = DUPLICATE_BONUS[rarity] || 5;
    state.money += bonus;
  } else {
    state.owned.push(food.id);
  }

  if (!state.bestRarity || RARITY_RANK[rarity] > RARITY_RANK[state.bestRarity]) {
    state.bestRarity = rarity;
  }

  updateUI();
  save();
  showReveal(box, food, isDuplicate, bonus);
}

function showReveal(box, food, isDuplicate, bonus) {
  modalBoxName.textContent = 'You opened a ' + box.name + '!';
  revealEmoji.textContent = food.emoji;
  revealRarity.textContent = food.rarity.toUpperCase();
  revealRarity.className = 'rarity-badge ' + food.rarity.toLowerCase();
  revealName.textContent = food.name;
  revealFlavor.textContent = food.flavor;

  modalCard.classList.remove('legendary-glow', 'mythic-glow');
  if (food.rarity === 'Legendary') modalCard.classList.add('legendary-glow');
  if (food.rarity === 'Mythic') modalCard.classList.add('mythic-glow');

  if (isDuplicate) {
    revealBonus.classList.remove('hidden');
    revealBonus.textContent = 'Duplicate! +$' + bonus + ' bonus cash back!';
  } else {
    revealBonus.classList.add('hidden');
    revealBonus.textContent = '';
  }

  if (food.rarity === 'Epic' || food.rarity === 'Legendary' || food.rarity === 'Mythic') {
    confettiEl.classList.remove('hidden');
    confettiEl.textContent = food.rarity === 'Mythic' ? '🌌 ✨ 👑 ✨ 🌌 MYTHIC!!!' : '✨ 🎉 ✨ 🎉 ✨';
  } else {
    confettiEl.classList.add('hidden');
  }

  openAnotherBtn.textContent = 'Open Another ' + box.name + ' ($' + box.price + ')';
  modal.classList.remove('hidden');
}

function closeModal() {
  modal.classList.add('hidden');
}

// Events
coinBtn.addEventListener('click', handleCoinClick);

document.querySelectorAll('.buy-btn').forEach(btn => {
  btn.addEventListener('click', () => openBox(btn.dataset.box));
});

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderCollection();
  });
});

closeModalBtn.addEventListener('click', closeModal);
keepBtn.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
openAnotherBtn.addEventListener('click', () => {
  closeModal();
  setTimeout(() => openBox(state.lastBox), 120);
});

resetBtn.addEventListener('click', () => {
  if (confirm('Reset everything? Your money and collection will be cleared.')) {
    state = { money: 0, clicks: 0, boxesOpened: 0, owned: [], bestRarity: null, lastBox: 'snack' };
    save();
    updateUI();
    shopMessage.textContent = 'Game reset! Fresh start.';
  }
});

// Keyboard: Spacebar also clicks coin (nice for grinding)
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !modal.classList.contains('hidden') === false) {
    // if modal is open, don't trigger
  }
  if (e.code === 'Space' && modal.classList.contains('hidden')) {
    e.preventDefault();
    handleCoinClick();
  }
  if (e.code === 'Escape') closeModal();
});

// Init
load();
updateUI();