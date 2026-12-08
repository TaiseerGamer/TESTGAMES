// Coin Clicker - Food Boxes | v0.0.1 | script.js
// Patch Update: Winter Countdown + small features & improvements

const FOODS = [
  { id: 'apple', name: 'Apple', emoji: '🍎', rarity: 'Common', flavor: 'Crunchy and fresh.' },
  { id: 'bread', name: 'Bread', emoji: '🍞', rarity: 'Common', flavor: 'Warm and soft.' },
  { id: 'carrot', name: 'Carrot', emoji: '🥕', rarity: 'Common', flavor: 'Super crunchy.' },
  { id: 'popcorn', name: 'Popcorn', emoji: '🍿', rarity: 'Common', flavor: 'Perfect movie snack.' },
  { id: 'banana', name: 'Banana', emoji: '🍌', rarity: 'Common', flavor: 'Sweet and yellow.' },
  { id: 'pretzel', name: 'Pretzel', emoji: '🥨', rarity: 'Common', flavor: 'Salty twist.' },
  { id: 'pizza', name: 'Pizza Slice', emoji: '🍕', rarity: 'Rare', flavor: 'Cheesy goodness.' },
  { id: 'burger', name: 'Burger', emoji: '🍔', rarity: 'Rare', flavor: 'Juicy classic.' },
  { id: 'sushi', name: 'Sushi', emoji: '🍣', rarity: 'Rare', flavor: 'Fresh from the sea.' },
  { id: 'donut', name: 'Donut', emoji: '🍩', rarity: 'Rare', flavor: 'Sweet ring of joy.' },
  { id: 'fries', name: 'Fries', emoji: '🍟', rarity: 'Rare', flavor: 'Crispy and golden.' },
  { id: 'hotdog', name: 'Hot Dog', emoji: '🌭', rarity: 'Rare', flavor: 'Street food star.' },
  { id: 'ramen', name: 'Ramen', emoji: '🍜', rarity: 'Epic', flavor: 'Steamy noodle bowl.' },
  { id: 'steak', name: 'Steak', emoji: '🥩', rarity: 'Epic', flavor: 'Cooked to perfection.' },
  { id: 'lobster', name: 'Lobster', emoji: '🦞', rarity: 'Epic', flavor: 'Fancy seafood.' },
  { id: 'sundae', name: 'Ice Cream Sundae', emoji: '🍨', rarity: 'Epic', flavor: 'Cold and dreamy.' },
  { id: 'tacos', name: 'Tacos', emoji: '🌮', rarity: 'Epic', flavor: 'Crunchy fiesta.' },
  { id: 'golden-pizza', name: 'Golden Pizza', emoji: '✨🍕', rarity: 'Legendary', flavor: 'Made with real gold flakes!' },
  { id: 'diamond-cake', name: 'Diamond Cake', emoji: '💎🎂', rarity: 'Legendary', flavor: 'Sparkles with every bite.' },
  { id: 'truffle-pasta', name: 'Truffle Pasta', emoji: '🍝', rarity: 'Legendary', flavor: 'Chef-only secret recipe.' },
  { id: 'dragon-feast', name: 'Dragon Fruit Feast', emoji: '🐉', rarity: 'Legendary', flavor: 'Legend says dragons love it.' },
  { id: 'cosmic-burger', name: 'Cosmic Burger', emoji: '👽🍔', rarity: 'Mythic', flavor: 'From another galaxy.' },
  { id: 'galaxy-donut', name: 'Galaxy Donut', emoji: '🌌🍩', rarity: 'Mythic', flavor: 'Tastes like stardust.' },
  { id: 'phoenix-steak', name: 'Phoenix Steak', emoji: '🔥🥩', rarity: 'Mythic', flavor: 'Reborn in fire. Ultra rare!' },
  // v0.0.1 NEW - Winter Foods
  { id: 'hot-chocolate', name: 'Hot Chocolate', emoji: '☕🍫', rarity: 'Rare', flavor: 'Warm winter hug in a mug. ❄️', winter: true },
  { id: 'snowman-cookie', name: 'Snowman Cookie', emoji: '⛄🍪', rarity: 'Epic', flavor: 'Too cute to eat... almost. ❄️', winter: true },
];

const BOXES = {
  snack: { name: 'Snack Box', price: 25, odds: { Common: 70, Rare: 22, Epic: 7, Legendary: 1, Mythic: 0 } },
  feast: { name: 'Feast Box', price: 100, odds: { Common: 45, Rare: 32, Epic: 16, Legendary: 6, Mythic: 1 } },
  royal: { name: 'Royal Box', price: 300, odds: { Common: 15, Rare: 30, Epic: 30, Legendary: 18, Mythic: 7 } }
};
const DUPLICATE_BONUS = { Common: 5, Rare: 15, Epic: 40, Legendary: 120, Mythic: 400 };
const RARITY_RANK = { Common: 1, Rare: 2, Epic: 3, Legendary: 4, Mythic: 5 };

// v0.0.1 - Winter Event Target: 19 Dec 2026, 12:00 PM EST (EST = UTC-5)
const WINTER_TARGET = new Date('2026-12-19T12:00:00-05:00');

let state = {
  money: 0,
  clicks: 0,
  boxesOpened: 0,
  totalEarned: 0,
  owned: [],
  ownedCounts: {},
  bestRarity: null,
  lastPull: null,
  lastBox: 'snack',
  soundOn: true
};

const SAVE_KEY = 'coin-clicker-food-boxes-v0.0.1';
const OLD_SAVE_KEY = 'coin-clicker-food-boxes-v0.0.0';

const moneyDisplay = document.getElementById('moneyDisplay');
const clicksDisplay = document.getElementById('clicksDisplay');
const boxesDisplay = document.getElementById('boxesDisplay');
const bestDisplay = document.getElementById('bestDisplay');
const perClickDisplay = document.getElementById('perClickDisplay');
const totalEarnedDisplay = document.getElementById('totalEarnedDisplay');
const lastPullDisplay = document.getElementById('lastPullDisplay');
const saveStatus = document.getElementById('saveStatus');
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
const revealWinter = document.getElementById('revealWinter');
const revealName = document.getElementById('revealName');
const revealFlavor = document.getElementById('revealFlavor');
const revealBonus = document.getElementById('revealBonus');
const confettiEl = document.getElementById('confetti');
const closeModalBtn = document.getElementById('closeModal');
const keepBtn = document.getElementById('keepBtn');
const openAnotherBtn = document.getElementById('openAnotherBtn');
const modalBackdrop = document.getElementById('modalBackdrop');
const resetBtn = document.getElementById('resetBtn');
const soundBtn = document.getElementById('soundBtn');
const snowflakeBtn = document.getElementById('snowflakeBtn');
const hintPerClick = document.getElementById('hintPerClick');
const winterBanner = document.getElementById('winterBanner');
const winterTitle = document.getElementById('winterTitle');
const winterSub = document.getElementById('winterSub');
const winterBadge = document.getElementById('winterBadge');
const winterTip = document.getElementById('winterTip');
const cdDays = document.getElementById('cdDays');
const cdHours = document.getElementById('cdHours');
const cdMins = document.getElementById('cdMins');
const cdSecs = document.getElementById('cdSecs');

let currentFilter = 'all';
let clickStreak = 0;
let streakTimer = null;

function isWinterLive() {
  return new Date() >= WINTER_TARGET;
}
function getPerClick() {
  return isWinterLive() ? 2 : 1;
}
function getSnowflakeBonus() {
  return isWinterLive() ? 50 : 25;
}

function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    if (saveStatus) {
      const now = new Date();
      saveStatus.textContent = 'Saved ✓ ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
  } catch(e) {}
}
function load() {
  try {
    let raw = localStorage.getItem(SAVE_KEY);
    if (!raw) {
      // Migrate from v0.0.0 if exists
      const old = localStorage.getItem(OLD_SAVE_KEY);
      if (old) raw = old;
    }
    if (raw) {
      const parsed = JSON.parse(raw);
      state = { ...state, ...parsed };
      // Ensure new fields exist
      if (!state.ownedCounts) state.ownedCounts = {};
      if (!state.totalEarned) state.totalEarned = state.money + state.boxesOpened * 50;
      // Rebuild counts from owned if missing
      if (Object.keys(state.ownedCounts).length === 0 && state.owned.length) {
        state.owned.forEach(id => { state.ownedCounts[id] = (state.ownedCounts[id] || 0) + 1; });
      }
      // Deduplicate owned array
      state.owned = [...new Set(state.owned)];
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
  // v0.0.1: Small chance to get a Winter food instead when rarity matches
  if ((rarity === 'Rare' || rarity === 'Epic') && Math.random() < 0.12) {
    const winterPool = FOODS.filter(f => f.winter && f.rarity === rarity);
    if (winterPool.length) return winterPool[Math.floor(Math.random() * winterPool.length)];
  }
  const pool = FOODS.filter(f => f.rarity === rarity && !f.winter);
  return pool[Math.floor(Math.random() * pool.length)];
}

function playClickSound() {
  if (!state.soundOn) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.frequency.value = 880; osc.type = 'sine';
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    osc.start(); osc.stop(ctx.currentTime + 0.13);
  } catch(e) {}
}

function updateUI() {
  const perClick = getPerClick();
  moneyDisplay.textContent = '$' + state.money;
  clicksDisplay.textContent = state.clicks;
  boxesDisplay.textContent = state.boxesOpened;
  bestDisplay.textContent = state.bestRarity ? state.bestRarity : '—';
  perClickDisplay.textContent = 'Per click: +$' + perClick;
  hintPerClick.textContent = '+$' + perClick;
  totalEarnedDisplay.textContent = 'Earned: $' + state.totalEarned;
  lastPullDisplay.textContent = 'Last pull: ' + (state.lastPull || '—');
  // v0.0.1: Disable buy buttons you can't afford
  document.querySelectorAll('.buy-btn').forEach(btn => {
    const price = BOXES[btn.dataset.box].price;
    btn.disabled = state.money < price;
  });
  renderCollection();
}

function renderCollection() {
  const ownedSet = new Set(state.owned);
  let filtered = FOODS;
  if (currentFilter === 'Winter') filtered = FOODS.filter(f => f.winter);
  else if (currentFilter !== 'all') filtered = FOODS.filter(f => f.rarity === currentFilter);

  collectionGrid.innerHTML = '';
  filtered.forEach(food => {
    const owned = ownedSet.has(food.id);
    const count = state.ownedCounts[food.id] || 0;
    const card = document.createElement('div');
    card.className = 'food-card ' + (owned ? food.rarity : 'locked') + (food.winter && owned ? ' winter-owned' : '');
    if (owned) {
      card.innerHTML = (count > 1 ? '<span class="count-badge">x' + count + '</span>' : '') + (food.winter ? '<span class="winter-mini">❄️</span>' : '') + '<span class="food-emoji">' + food.emoji + '</span><h4>' + food.name + '</h4><span class="mini-rarity ' + food.rarity + '">' + food.rarity.toUpperCase() + '</span>';
    } else {
      card.innerHTML = (food.winter ? '<span class="winter-mini">❄️</span>' : '') + '<span class="food-emoji">🔒</span><h4>???</h4><span class="mini-rarity ' + food.rarity + '">' + food.rarity.toUpperCase() + '</span>';
    }
    card.title = owned ? food.flavor : 'Locked - open boxes to unlock!';
    collectionGrid.appendChild(card);
  });

  const total = FOODS.length;
  const unlocked = ownedSet.size;
  collectionCount.textContent = unlocked + ' / ' + total + ' foods unlocked';
  progressBar.style.width = Math.round((unlocked / total) * 100) + '%';
}

function showFloat(text, isBlue) {
  const el = document.createElement('div');
  el.className = 'float-text' + (isBlue ? ' blue' : '');
  el.textContent = text;
  el.style.left = (45 + Math.random() * 15) + '%';
  floatLayer.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

function handleCoinClick() {
  const perClick = getPerClick();
  state.money += perClick;
  state.totalEarned += perClick;
  state.clicks += 1;
  clickStreak += 1;

  coinBtn.classList.remove('bounce');
  void coinBtn.offsetWidth;
  coinBtn.classList.add('bounce');
  showFloat('+$' + perClick);
  playClickSound();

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
    state.totalEarned += bonus;
    state.ownedCounts[food.id] = (state.ownedCounts[food.id] || 1) + 1;
  } else {
    state.owned.push(food.id);
    state.ownedCounts[food.id] = 1;
  }

  state.lastPull = food.name + ' (' + rarity + ')';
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

  if (food.winter) revealWinter.classList.remove('hidden');
  else revealWinter.classList.add('hidden');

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

// --- v0.0.1: Winter Countdown ---
function updateCountdown() {
  const now = new Date();
  const diff = WINTER_TARGET - now;

  if (diff <= 0) {
    // LIVE!
    winterBanner.classList.add('live');
    winterTitle.textContent = '❄️ WINTER EVENT IS LIVE!';
    winterSub.textContent = 'Started 19 Dec 2026 • 12:00 PM EST • Clicks now +$2!';
    winterBadge.textContent = '❄️ LIVE NOW';
    winterTip.textContent = '❄️ Winter Event LIVE! Coin gives +$2 and Snowflake gives +$50!';
    cdDays.textContent = '00'; cdHours.textContent = '00'; cdMins.textContent = '00'; cdSecs.textContent = '00';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  cdDays.textContent = String(days).padStart(2, '0');
  cdHours.textContent = String(hours).padStart(2, '0');
  cdMins.textContent = String(mins).padStart(2, '0');
  cdSecs.textContent = String(secs).padStart(2, '0');
}

// --- v0.0.1: Snowfall ---
function createSnowfall() {
  const container = document.getElementById('snowfall');
  if (!container) return;
  for (let i = 0; i < 28; i++) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = Math.random() > 0.5 ? '❄' : '•';
    flake.style.left = (Math.random() * 100) + 'vw';
    flake.style.fontSize = (10 + Math.random() * 14) + 'px';
    flake.style.animationDuration = (7 + Math.random() * 8) + 's';
    flake.style.animationDelay = (-Math.random() * 10) + 's';
    flake.style.opacity = (0.4 + Math.random() * 0.5);
    container.appendChild(flake);
  }
}

// --- v0.0.1: Lucky Snowflake ---
function scheduleSnowflake() {
  const delay = 18000 + Math.random() * 18000; // 18-36s
  setTimeout(() => {
    snowflakeBtn.classList.remove('hidden');
    // Auto-hide after 6s if not clicked
    setTimeout(() => {
      if (!snowflakeBtn.classList.contains('hidden')) {
        snowflakeBtn.classList.add('hidden');
        scheduleSnowflake();
      }
    }, 6000);
  }, delay);
}

snowflakeBtn.addEventListener('click', () => {
  const bonus = getSnowflakeBonus();
  state.money += bonus;
  state.totalEarned += bonus;
  showFloat('❄️ +$' + bonus, true);
  playClickSound();
  snowflakeBtn.classList.add('hidden');
  comboText.textContent = '❄️ Lucky Snowflake! +$' + bonus + '!';
  updateUI();
  save();
  scheduleSnowflake();
});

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
soundBtn.addEventListener('click', () => {
  state.soundOn = !state.soundOn;
  soundBtn.textContent = state.soundOn ? '🔊 Sound: On' : '🔇 Sound: Off';
  save();
});
resetBtn.addEventListener('click', () => {
  if (confirm('Reset everything? Your money and collection will be cleared.')) {
    const sound = state.soundOn;
    state = { money: 0, clicks: 0, boxesOpened: 0, totalEarned: 0, owned: [], ownedCounts: {}, bestRarity: null, lastPull: null, lastBox: 'snack', soundOn: sound };
    save();
    updateUI();
    shopMessage.textContent = 'Game reset! Fresh start.';
  }
});
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && modal.classList.contains('hidden')) {
    e.preventDefault();
    handleCoinClick();
  }
  if (e.code === 'Escape') closeModal();
});

// Init
load();
if (!state.soundOn) soundBtn.textContent = '🔇 Sound: Off';
updateUI();
updateCountdown();
setInterval(updateCountdown, 1000);
createSnowfall();
scheduleSnowflake();