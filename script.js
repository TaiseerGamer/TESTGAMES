// Coin Clicker - Food Boxes | v0.0.3 | script.js
// Winter Event + Christmas Part 2 + Upgrades + Snowflake currency
// Disclaimer: This event is for new features and gameplay content only, not for celebrating.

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
  { id: 'golden-pizza', name: 'Golden Pizza', emoji: '✨🍕', rarity: 'Legendary', flavor: 'Made with real gold flakes.' },
  { id: 'diamond-cake', name: 'Diamond Cake', emoji: '💎🎂', rarity: 'Legendary', flavor: 'Sparkles with every bite.' },
  { id: 'truffle-pasta', name: 'Truffle Pasta', emoji: '🍝', rarity: 'Legendary', flavor: 'Chef-only secret recipe.' },
  { id: 'dragon-feast', name: 'Dragon Fruit Feast', emoji: '🐉', rarity: 'Legendary', flavor: 'Legend says dragons love it.' },
  { id: 'cosmic-burger', name: 'Cosmic Burger', emoji: '👽🍔', rarity: 'Mythic', flavor: 'From another galaxy.' },
  { id: 'galaxy-donut', name: 'Galaxy Donut', emoji: '🌌🍩', rarity: 'Mythic', flavor: 'Tastes like stardust.' },
  { id: 'phoenix-steak', name: 'Phoenix Steak', emoji: '🔥🥩', rarity: 'Mythic', flavor: 'Reborn in fire. Ultra rare.' },
  { id: 'hot-chocolate', name: 'Hot Chocolate', emoji: '☕🍫', rarity: 'Rare', flavor: 'Warm winter hug in a mug.', winter: true },
  { id: 'snowman-cookie', name: 'Snowman Cookie', emoji: '⛄🍪', rarity: 'Epic', flavor: 'Too cute to eat, almost.', winter: true },
  // v0.0.3 new foods
  { id: 'candy-cane', name: 'Candy Cane', emoji: '🍬', rarity: 'Common', flavor: 'Sweet minty stripes.', winter: true },
  { id: 'gingerbread', name: 'Gingerbread Man', emoji: '🍪', rarity: 'Rare', flavor: 'Spicy, sweet, and running fast.', winter: true },
  { id: 'snow-cake', name: 'Snow Cake', emoji: '❄️🎂', rarity: 'Epic', flavor: 'Soft like fresh snow.', winter: true },
  { id: 'golden-snowflake-food', name: 'Golden Snowflake', emoji: '✨❄️', rarity: 'Legendary', flavor: 'One perfect golden flake.', winter: true },
  { id: 'christmas-cupcake', name: 'Christmas Cupcake', emoji: '🧁🎄', rarity: 'Epic', flavor: 'Part 2 special cupcake.', christmas: true, winter: true },
  { id: 'christmas-tree-cake', name: 'Christmas Tree Cake', emoji: '🎄🎂', rarity: 'Legendary', flavor: 'Tall, green, and legendary.', christmas: true, winter: true },
];

const BOXES = {
  snack: { name: 'Snack Box', price: 25, odds: { Common: 70, Rare: 22, Epic: 7, Legendary: 1, Mythic: 0 } },
  feast: { name: 'Feast Box', price: 100, odds: { Common: 45, Rare: 32, Epic: 16, Legendary: 6, Mythic: 1 } },
  royal: { name: 'Royal Box', price: 300, odds: { Common: 15, Rare: 30, Epic: 30, Legendary: 18, Mythic: 7 } },
  winter: { name: 'Winter Box', price: 150, odds: { Common: 25, Rare: 35, Epic: 25, Legendary: 12, Mythic: 3 } },
  christmas: { name: 'Christmas Box', price: 250, odds: { Common: 10, Rare: 25, Epic: 35, Legendary: 22, Mythic: 8 } }
};
const DUPLICATE_BONUS = { Common: 5, Rare: 15, Epic: 40, Legendary: 120, Mythic: 400 };
const RARITY_RANK = { Common: 1, Rare: 2, Epic: 3, Legendary: 4, Mythic: 5 };

// Event dates in EST (UTC-5)
const WINTER_START = new Date('2026-12-19T12:00:00-05:00');
const CHRISTMAS_START = new Date('2026-12-26T12:00:00-05:00');
const WINTER_END = new Date('2027-01-02T12:00:00-05:00');

let previewMode = 'real';
function getNow() {
  if (previewMode === 'before') return new Date('2026-12-18T12:00:00-05:00');
  if (previewMode === 'winter') return new Date('2026-12-20T12:00:00-05:00');
  if (previewMode === 'christmas') return new Date('2026-12-27T12:00:00-05:00');
  if (previewMode === 'ended') return new Date('2027-01-03T12:00:00-05:00');
  return new Date();
}
function isWinterLive() { const n = getNow(); return n >= WINTER_START && n < WINTER_END; }
function isChristmasLive() { const n = getNow(); return n >= CHRISTMAS_START && n < WINTER_END; }
function isEventEnded() { return getNow() >= WINTER_END; }

let state = {
  money: 0, snowflakes: 0, clicks: 0, boxesOpened: 0, totalEarned: 0,
  owned: [], ownedCounts: {}, bestRarity: null, lastPull: null, lastBox: 'snack', soundOn: true,
  fingerLevel: 0, autoLevel: 0, glovesLevel: 0, cocoaLevel: 0, scarfLevel: 0
};

const SAVE_KEY = 'coin-clicker-food-boxes-v0.0.3';

const $ = id => document.getElementById(id);
const moneyDisplay = $('moneyDisplay'), snowDisplay = $('snowDisplay'), clicksDisplay = $('clicksDisplay'), boxesDisplay = $('boxesDisplay'), bestDisplay = $('bestDisplay');
const perClickDisplay = $('perClickDisplay'), autoDisplay = $('autoDisplay'), totalEarnedDisplay = $('totalEarnedDisplay'), lastPullDisplay = $('lastPullDisplay'), saveStatus = $('saveStatus');
const coinBtn = $('coinBtn'), floatLayer = $('floatLayer'), comboText = $('comboText'), shopMessage = $('shopMessage');
const collectionGrid = $('collectionGrid'), collectionCount = $('collectionCount'), progressBar = $('progressBar');
const modal = $('modal'), modalCard = $('modalCard'), modalBoxName = $('modalBoxName'), revealEmoji = $('revealEmoji'), revealRarity = $('revealRarity');
const revealWinter = $('revealWinter'), revealChristmas = $('revealChristmas'), revealName = $('revealName'), revealFlavor = $('revealFlavor'), revealBonus = $('revealBonus'), confettiEl = $('confetti');
const snowflakeBtn = $('snowflakeBtn'), hintPerClick = $('hintPerClick'), winterTip = $('winterTip');
const winterBanner = $('winterBanner'), christmasBanner = $('christmasBanner');
const winterTitle = $('winterTitle'), winterSub = $('winterSub'), winterBadge = $('winterBadge'), winterCdLabel = $('winterCdLabel');
const christmasTitle = $('christmasTitle'), christmasSub = $('christmasSub'), christmasBadge = $('christmasBadge'), christmasCdLabel = $('christmasCdLabel');
const eventStatusPill = $('eventStatusPill');

let currentFilter = 'all';
let clickStreak = 0;
let streakTimer = null;
let snowflakeIsGolden = false;

function getPerClick() {
  return 1 + state.fingerLevel + state.glovesLevel + (isWinterLive() ? 1 : 0) + (isChristmasLive() ? 1 : 0);
}
function getAutoPerSec() {
  return state.autoLevel * 1 + state.cocoaLevel * 3;
}
function fingerCost() { return Math.floor(100 * Math.pow(1.8, state.fingerLevel)); }
function autoCost() { return Math.floor(200 * Math.pow(1.9, state.autoLevel)); }
function glovesCost() { return 5 + state.glovesLevel * 7; }
function cocoaCost() { return 8 + state.cocoaLevel * 10; }
function scarfCost() { return [12, 24, 40][state.scarfLevel] || null; }

function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    const now = new Date();
    saveStatus.textContent = 'Saved ✓ ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch(e) {}
}
function load() {
  try {
    let raw = localStorage.getItem(SAVE_KEY);
    if (!raw) raw = localStorage.getItem('coin-clicker-food-boxes-v0.0.2') || localStorage.getItem('coin-clicker-food-boxes-v0.0.1') || localStorage.getItem('coin-clicker-food-boxes-v0.0.0');
    if (raw) {
      const parsed = JSON.parse(raw);
      state = { ...state, ...parsed };
      if (!state.ownedCounts) state.ownedCounts = {};
      if (state.snowflakes === undefined) state.snowflakes = 0;
      if (state.fingerLevel === undefined) state.fingerLevel = 0;
      if (state.autoLevel === undefined) state.autoLevel = 0;
      if (state.glovesLevel === undefined) state.glovesLevel = 0;
      if (state.cocoaLevel === undefined) state.cocoaLevel = 0;
      if (state.scarfLevel === undefined) state.scarfLevel = 0;
      state.owned = [...new Set(state.owned || [])];
      if (Object.keys(state.ownedCounts).length === 0 && state.owned.length) {
        state.owned.forEach(id => { state.ownedCounts[id] = 1; });
      }
    }
  } catch(e) {}
}

function getAdjustedOdds(boxKey) {
  const base = { ...BOXES[boxKey].odds };
  const lvl = state.scarfLevel || 0;
  if (lvl > 0) {
    const cut = Math.min(base.Common - 5, 4 * lvl);
    if (cut > 0) {
      base.Common -= cut;
      base.Epic += Math.floor(cut / 2);
      base.Legendary += cut - Math.floor(cut / 2);
    }
  }
  return base;
}
function pickRarity(boxKey) {
  const odds = getAdjustedOdds(boxKey);
  const roll = Math.random() * 100;
  let acc = 0;
  for (const rarity of ['Common','Rare','Epic','Legendary','Mythic']) {
    acc += odds[rarity] || 0;
    if (roll < acc) return rarity;
  }
  return 'Common';
}
function pickFood(boxKey, rarity) {
  // Event food chance
  let eventChance = 0.10;
  if (boxKey === 'winter') eventChance = 0.40;
  if (boxKey === 'christmas') eventChance = 0.50;
  if (isChristmasLive() && boxKey === 'christmas') {
    if (Math.random() < eventChance) {
      const pool = FOODS.filter(f => (f.christmas || f.winter) && f.rarity === rarity);
      if (pool.length) return pool[Math.floor(Math.random() * pool.length)];
    }
  } else if (isWinterLive() || boxKey === 'winter') {
    if (Math.random() < eventChance) {
      const pool = FOODS.filter(f => f.winter && !f.christmas && f.rarity === rarity);
      if (pool.length) return pool[Math.floor(Math.random() * pool.length)];
    }
  }
  const pool = FOODS.filter(f => f.rarity === rarity && !f.winter && !f.christmas);
  if (pool.length) return pool[Math.floor(Math.random() * pool.length)];
  const anyPool = FOODS.filter(f => f.rarity === rarity);
  return anyPool[Math.floor(Math.random() * anyPool.length)];
}

function playSound(freq) {
  if (!state.soundOn) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator(); const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.frequency.value = freq || 880; osc.type = 'sine';
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    osc.start(); osc.stop(ctx.currentTime + 0.13);
  } catch(e) {}
}

function isBoxUnlocked(boxKey) {
  if (boxKey === 'winter') return isWinterLive();
  if (boxKey === 'christmas') return isChristmasLive();
  return true;
}
function boxLockText(boxKey) {
  if (boxKey === 'winter') {
    if (isEventEnded()) return 'Winter Event ended 2 Jan 2027, 12:00 PM EST';
    if (!isWinterLive()) return 'Unlocks 19 Dec 2026, 12:00 PM EST';
    return 'Winter LIVE. Ends 2 Jan 2027, 12:00 PM EST';
  }
  if (boxKey === 'christmas') {
    if (isEventEnded()) return 'Christmas Event ended 2 Jan 2027, 12:00 PM EST';
    if (!isChristmasLive()) return 'Unlocks 26 Dec 2026, 12:00 PM EST';
    return 'Christmas Part 2 LIVE. Ends 2 Jan 2027, 12:00 PM EST';
  }
  return '';
}

function updateUI() {
  const perClick = getPerClick();
  moneyDisplay.textContent = '$' + state.money;
  snowDisplay.textContent = state.snowflakes;
  clicksDisplay.textContent = state.clicks;
  boxesDisplay.textContent = state.boxesOpened;
  bestDisplay.textContent = state.bestRarity || '-';
  perClickDisplay.textContent = 'Per click: +$' + perClick;
  hintPerClick.textContent = '+$' + perClick;
  autoDisplay.textContent = 'Auto: +$' + getAutoPerSec() + '/sec';
  totalEarnedDisplay.textContent = 'Earned: $' + state.totalEarned;
  lastPullDisplay.textContent = 'Last pull: ' + (state.lastPull || '-');
  $('snowShopCount').textContent = state.snowflakes + ' ❄️';

  document.querySelectorAll('.buy-btn[data-box]').forEach(btn => {
    const key = btn.dataset.box;
    const price = BOXES[key].price;
    const unlocked = isBoxUnlocked(key);
    btn.disabled = !unlocked || state.money < price;
    btn.textContent = !unlocked ? '🔒 Locked - $' + price : 'Open for $' + price;
  });
  $('winterLockNote').textContent = boxLockText('winter');
  $('christmasLockNote').textContent = boxLockText('christmas');
  $('winterBoxCard').classList.toggle('locked-card', !isBoxUnlocked('winter'));
  $('christmasBoxCard').classList.toggle('locked-card', !isBoxUnlocked('christmas'));

  if (isEventEnded()) eventStatusPill.textContent = 'Event ended 2 Jan 2027';
  else if (isChristmasLive()) eventStatusPill.textContent = '🎄 Christmas Part 2 LIVE';
  else if (isWinterLive()) eventStatusPill.textContent = '❄️ Winter LIVE - Part 2 on 26 Dec';
  else eventStatusPill.textContent = 'Winter starts 19 Dec 2026';

  // Upgrades
  $('fingerInfo').textContent = 'Level ' + state.fingerLevel + ' - +$1 per click each level';
  $('fingerBtn').textContent = 'Buy $' + fingerCost();
  $('fingerBtn').disabled = state.money < fingerCost();
  $('autoInfo').textContent = 'Level ' + state.autoLevel + ' - +$1/sec each level';
  $('autoBtn').textContent = 'Buy $' + autoCost();
  $('autoBtn').disabled = state.money < autoCost();
  $('glovesInfo').textContent = 'Level ' + state.glovesLevel + ' - +$1 per click each level';
  $('glovesBtn').textContent = 'Buy ' + glovesCost() + ' ❄️';
  $('glovesBtn').disabled = state.snowflakes < glovesCost();
  $('cocoaInfo').textContent = 'Level ' + state.cocoaLevel + ' - +$3/sec each level';
  $('cocoaBtn').textContent = 'Buy ' + cocoaCost() + ' ❄️';
  $('cocoaBtn').disabled = state.snowflakes < cocoaCost();
  const sc = scarfCost();
  $('scarfInfo').textContent = 'Level ' + state.scarfLevel + '/3 - Less Common, more Epic and Legendary';
  $('scarfBtn').textContent = sc === null ? 'MAX' : 'Buy ' + sc + ' ❄️';
  $('scarfBtn').disabled = sc === null || state.snowflakes < sc;

  if (isChristmasLive()) winterTip.textContent = '🎄 Christmas Part 2 LIVE. Coin bonus active. Golden Snowflake can appear for +$150.';
  else if (isWinterLive()) winterTip.textContent = '❄️ Winter LIVE. Lucky Snowflake gives +$50 and +2 snowflakes.';
  else if (isEventEnded()) winterTip.textContent = 'Event ended. Lucky Snowflake gives +$25 and +1 snowflake.';
  else winterTip.textContent = '❄️ Lucky Snowflake appears every ~25s. Click it for bonus money and snowflakes.';

  renderCollection();
}

function renderCollection() {
  const ownedSet = new Set(state.owned);
  let filtered = FOODS;
  if (currentFilter === 'Winter') filtered = FOODS.filter(f => f.winter);
  else if (currentFilter === 'Christmas') filtered = FOODS.filter(f => f.christmas);
  else if (currentFilter !== 'all') filtered = FOODS.filter(f => f.rarity === currentFilter);

  collectionGrid.innerHTML = '';
  filtered.forEach(food => {
    const owned = ownedSet.has(food.id);
    const count = state.ownedCounts[food.id] || 0;
    const card = document.createElement('div');
    card.className = 'food-card ' + (owned ? food.rarity : 'locked') + (food.winter && owned ? ' winter-owned' : '') + (food.christmas && owned ? ' christmas-owned' : '');
    const icon = food.christmas ? '🎄' : (food.winter ? '❄️' : '');
    if (owned) {
      card.innerHTML = (count > 1 ? '<span class="count-badge">x' + count + '</span>' : '') + (icon ? '<span class="winter-mini">' + icon + '</span>' : '') + '<span class="food-emoji">' + food.emoji + '</span><h4>' + food.name + '</h4><span class="mini-rarity ' + food.rarity + '">' + food.rarity.toUpperCase() + '</span>';
    } else {
      card.innerHTML = (icon ? '<span class="winter-mini">' + icon + '</span>' : '') + '<span class="food-emoji">🔒</span><h4>???</h4><span class="mini-rarity ' + food.rarity + '">' + food.rarity.toUpperCase() + '</span>';
    }
    card.title = owned ? food.flavor : 'Locked. Open boxes to unlock.';
    collectionGrid.appendChild(card);
  });
  collectionCount.textContent = ownedSet.size + ' / ' + FOODS.length + ' foods unlocked';
  progressBar.style.width = Math.round((ownedSet.size / FOODS.length) * 100) + '%';
}

function showFloat(text, cls) {
  const el = document.createElement('div');
  el.className = 'float-text' + (cls ? ' ' + cls : '');
  el.textContent = text;
  el.style.left = (42 + Math.random() * 18) + '%';
  floatLayer.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

function handleCoinClick() {
  const perClick = getPerClick();
  state.money += perClick;
  state.totalEarned += perClick;
  state.clicks += 1;
  clickStreak += 1;
  coinBtn.classList.remove('bounce'); void coinBtn.offsetWidth; coinBtn.classList.add('bounce');
  showFloat('+$' + perClick);
  playSound(880);
  if (state.clicks % 50 === 0) {
    state.snowflakes += 1;
    showFloat('+1 ❄️', 'blue');
    comboText.textContent = '❄️ 50 clicks bonus. +1 Snowflake.';
  } else if (clickStreak >= 25) comboText.textContent = '🔥 ON FIRE. ' + clickStreak + ' clicks in a row.';
  else if (clickStreak >= 10) comboText.textContent = '⚡ Nice streak. ' + clickStreak + ' clicks.';
  else comboText.textContent = 'Keep clicking.';
  clearTimeout(streakTimer);
  streakTimer = setTimeout(() => { clickStreak = 0; comboText.textContent = 'Keep clicking.'; }, 3000);
  updateUI(); save();
}

function openBox(boxKey) {
  const box = BOXES[boxKey];
  state.lastBox = boxKey;
  if (!isBoxUnlocked(boxKey)) {
    shopMessage.textContent = box.name + ' is locked. ' + boxLockText(boxKey) + '.';
    const card = document.querySelector('[data-box="' + boxKey + '"]').closest('.box-card');
    card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
    return;
  }
  if (state.money < box.price) {
    const card = document.querySelector('[data-box="' + boxKey + '"]').closest('.box-card');
    card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
    shopMessage.textContent = 'Not enough money. You need $' + box.price + ' for ' + box.name + '.';
    return;
  }
  shopMessage.textContent = '';
  state.money -= box.price;
  state.boxesOpened += 1;

  let snowReward = 0;
  if (boxKey === 'winter') snowReward = 1;
  if (boxKey === 'christmas') snowReward = 2;
  if ((boxKey === 'snack' || boxKey === 'feast' || boxKey === 'royal') && isWinterLive() && Math.random() < 0.15) snowReward = 1;
  if (snowReward > 0) state.snowflakes += snowReward;

  const rarity = pickRarity(boxKey);
  const food = pickFood(boxKey, rarity);
  const isDuplicate = state.owned.includes(food.id);
  let bonus = 0;
  if (isDuplicate) {
    bonus = DUPLICATE_BONUS[rarity] || 5;
    state.money += bonus; state.totalEarned += bonus;
    state.ownedCounts[food.id] = (state.ownedCounts[food.id] || 1) + 1;
  } else {
    state.owned.push(food.id);
    state.ownedCounts[food.id] = 1;
  }
  state.lastPull = food.name + ' (' + rarity + ')';
  if (!state.bestRarity || RARITY_RANK[rarity] > RARITY_RANK[state.bestRarity]) state.bestRarity = rarity;
  updateUI(); save();
  showReveal(box, food, isDuplicate, bonus, snowReward);
}

function showReveal(box, food, isDuplicate, bonus, snowReward) {
  modalBoxName.textContent = 'You opened a ' + box.name + '.';
  revealEmoji.textContent = food.emoji;
  revealRarity.textContent = food.rarity.toUpperCase();
  revealRarity.className = 'rarity-badge ' + food.rarity.toLowerCase();
  revealName.textContent = food.name;
  revealFlavor.textContent = food.flavor;
  revealWinter.classList.toggle('hidden', !food.winter);
  revealChristmas.classList.toggle('hidden', !food.christmas);
  modalCard.classList.remove('legendary-glow', 'mythic-glow');
  if (food.rarity === 'Legendary') modalCard.classList.add('legendary-glow');
  if (food.rarity === 'Mythic') modalCard.classList.add('mythic-glow');
  let bonusText = '';
  if (isDuplicate) bonusText += 'Duplicate. +$' + bonus + ' bonus cash back. ';
  if (snowReward > 0) bonusText += '+' + snowReward + ' ❄️ Snowflake' + (snowReward > 1 ? 's' : '') + '.';
  if (bonusText) { revealBonus.classList.remove('hidden'); revealBonus.textContent = bonusText; }
  else { revealBonus.classList.add('hidden'); revealBonus.textContent = ''; }
  if (['Epic','Legendary','Mythic'].includes(food.rarity)) {
    confettiEl.classList.remove('hidden');
    confettiEl.textContent = food.rarity === 'Mythic' ? '🌌 ✨ 👑 ✨ 🌌 MYTHIC.' : '✨ 🎉 ✨ 🎉 ✨';
  } else confettiEl.classList.add('hidden');
  $('openAnotherBtn').textContent = 'Open Another ' + box.name + ' ($' + box.price + ')';
  modal.classList.remove('hidden');
}
function closeModal() { modal.classList.add('hidden'); }

function setCountdown(prefix, diff) {
  if (diff < 0) diff = 0;
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff / 3600000) % 24;
  const mins = Math.floor(diff / 60000) % 60;
  const secs = Math.floor(diff / 1000) % 60;
  $(prefix + 'Days').textContent = String(days).padStart(2, '0');
  $(prefix + 'Hours').textContent = String(hours).padStart(2, '0');
  $(prefix + 'Mins').textContent = String(mins).padStart(2, '0');
  $(prefix + 'Secs').textContent = String(secs).padStart(2, '0');
}

function updateCountdowns() {
  const now = getNow();
  // Winter
  winterBanner.classList.remove('live', 'ended');
  if (now < WINTER_START) {
    winterTitle.textContent = 'WINTER EVENT IN';
    winterSub.textContent = 'Starts 19 Dec 2026 - 12:00 PM EST - Ends 2 Jan 2027 - 12:00 PM EST';
    winterBadge.textContent = '❄️ SOON';
    winterCdLabel.textContent = 'Starts in';
    setCountdown('cdW', WINTER_START - now);
  } else if (now < WINTER_END) {
    winterBanner.classList.add('live');
    winterTitle.textContent = '❄️ WINTER EVENT IS LIVE.';
    winterSub.textContent = 'Ends 2 Jan 2027 - 12:00 PM EST - Coin bonus active';
    winterBadge.textContent = '❄️ LIVE NOW';
    winterCdLabel.textContent = 'Ends in';
    setCountdown('cdW', WINTER_END - now);
  } else {
    winterBanner.classList.add('ended');
    winterTitle.textContent = 'WINTER EVENT ENDED';
    winterSub.textContent = 'Ended 2 Jan 2027 - 12:00 PM EST';
    winterBadge.textContent = 'ENDED';
    winterCdLabel.textContent = 'Ended';
    setCountdown('cdW', 0);
  }
  // Christmas Part 2
  christmasBanner.classList.remove('live', 'ended');
  if (now < CHRISTMAS_START) {
    christmasTitle.textContent = 'CHRISTMAS EVENT - PART 2 IN';
    christmasSub.textContent = 'Starts 26 Dec 2026 - 12:00 PM EST - Part 2 of Winter Event';
    christmasBadge.textContent = '🎄 PART 2';
    christmasCdLabel.textContent = 'Starts in';
    setCountdown('cdC', CHRISTMAS_START - now);
  } else if (now < WINTER_END) {
    christmasBanner.classList.add('live');
    christmasTitle.textContent = '🎄 CHRISTMAS EVENT - PART 2 IS LIVE.';
    christmasSub.textContent = 'Ends 2 Jan 2027 - 12:00 PM EST with Winter Event';
    christmasBadge.textContent = '🎄 LIVE NOW';
    christmasCdLabel.textContent = 'Ends in';
    setCountdown('cdC', WINTER_END - now);
  } else {
    christmasBanner.classList.add('ended');
    christmasTitle.textContent = 'CHRISTMAS EVENT ENDED';
    christmasSub.textContent = 'Ended 2 Jan 2027 - 12:00 PM EST';
    christmasBadge.textContent = 'ENDED';
    christmasCdLabel.textContent = 'Ended';
    setCountdown('cdC', 0);
  }
}

function createSnowfall() {
  const container = $('snowfall');
  for (let i = 0; i < 32; i++) {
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

function scheduleSnowflake() {
  const delay = 18000 + Math.random() * 18000;
  setTimeout(() => {
    snowflakeIsGolden = isChristmasLive() && Math.random() < 0.25;
    snowflakeBtn.textContent = snowflakeIsGolden ? '🌟' : '❄️';
    snowflakeBtn.classList.toggle('golden', snowflakeIsGolden);
    snowflakeBtn.classList.remove('hidden');
    setTimeout(() => {
      if (!snowflakeBtn.classList.contains('hidden')) {
        snowflakeBtn.classList.add('hidden');
        scheduleSnowflake();
      }
    }, 6000);
  }, delay);
}
snowflakeBtn.addEventListener('click', () => {
  let moneyBonus = 25; let snowBonus = 1;
  if (isWinterLive()) { moneyBonus = 50; snowBonus = 2; }
  if (isChristmasLive()) { moneyBonus = 75; snowBonus = 3; }
  if (snowflakeIsGolden) { moneyBonus = 150; snowBonus = 5; }
  state.money += moneyBonus; state.totalEarned += moneyBonus; state.snowflakes += snowBonus;
  showFloat((snowflakeIsGolden ? '🌟 +$' : '❄️ +$') + moneyBonus, snowflakeIsGolden ? 'green' : 'blue');
  playSound(snowflakeIsGolden ? 1320 : 1040);
  snowflakeBtn.classList.add('hidden');
  comboText.textContent = (snowflakeIsGolden ? '🌟 Golden Snowflake. ' : '❄️ Lucky Snowflake. ') + '+$' + moneyBonus + ' and +' + snowBonus + ' snowflakes.';
  updateUI(); save(); scheduleSnowflake();
});

// Events
coinBtn.addEventListener('click', handleCoinClick);
document.querySelectorAll('.buy-btn[data-box]').forEach(btn => btn.addEventListener('click', () => openBox(btn.dataset.box)));
$('howBtn').addEventListener('click', () => { shopMessage.textContent = 'Winter Box unlocks when Winter is live. Christmas Box unlocks 26 Dec 2026, 12:00 PM EST.'; });
document.querySelectorAll('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active'); currentFilter = btn.dataset.filter; renderCollection();
}));
document.querySelectorAll('.preview-btn').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.preview-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active'); previewMode = btn.dataset.preview;
  updateCountdowns(); updateUI();
  shopMessage.textContent = previewMode === 'real' ? 'Preview off. Using real time.' : 'Preview mode: ' + btn.textContent + '. This is only for testing.';
}));
$('closeModal').addEventListener('click', closeModal);
$('keepBtn').addEventListener('click', closeModal);
$('modalBackdrop').addEventListener('click', closeModal);
$('openAnotherBtn').addEventListener('click', () => { closeModal(); setTimeout(() => openBox(state.lastBox), 120); });
$('soundBtn').addEventListener('click', () => {
  state.soundOn = !state.soundOn;
  $('soundBtn').textContent = state.soundOn ? '🔊 Sound: On' : '🔇 Sound: Off';
  save();
});
$('resetBtn').addEventListener('click', () => {
  if (confirm('Reset everything? Money, snowflakes, upgrades, and collection will be cleared.')) {
    const sound = state.soundOn;
    state = { money: 0, snowflakes: 0, clicks: 0, boxesOpened: 0, totalEarned: 0, owned: [], ownedCounts: {}, bestRarity: null, lastPull: null, lastBox: 'snack', soundOn: sound, fingerLevel: 0, autoLevel: 0, glovesLevel: 0, cocoaLevel: 0, scarfLevel: 0 };
    save(); updateUI(); shopMessage.textContent = 'Game reset. Fresh start.';
  }
});

// Upgrade buttons
$('fingerBtn').addEventListener('click', () => { const c = fingerCost(); if (state.money >= c) { state.money -= c; state.fingerLevel += 1; playSound(660); updateUI(); save(); } });
$('autoBtn').addEventListener('click', () => { const c = autoCost(); if (state.money >= c) { state.money -= c; state.autoLevel += 1; playSound(660); updateUI(); save(); } });
$('glovesBtn').addEventListener('click', () => { const c = glovesCost(); if (state.snowflakes >= c) { state.snowflakes -= c; state.glovesLevel += 1; playSound(990); updateUI(); save(); } });
$('cocoaBtn').addEventListener('click', () => { const c = cocoaCost(); if (state.snowflakes >= c) { state.snowflakes -= c; state.cocoaLevel += 1; playSound(990); updateUI(); save(); } });
$('scarfBtn').addEventListener('click', () => { const c = scarfCost(); if (c !== null && state.snowflakes >= c) { state.snowflakes -= c; state.scarfLevel += 1; playSound(990); updateUI(); save(); } });

document.addEventListener('keydown', e => {
  if (e.code === 'Space' && modal.classList.contains('hidden')) { e.preventDefault(); handleCoinClick(); }
  if (e.code === 'Escape') closeModal();
});

// Auto income every second
setInterval(() => {
  const auto = getAutoPerSec();
  if (auto > 0) {
    state.money += auto; state.totalEarned += auto;
    moneyDisplay.textContent = '$' + state.money;
    totalEarnedDisplay.textContent = 'Earned: $' + state.totalEarned;
    // Refresh button states without full collection render every second is okay for this size
    updateUI();
  }
}, 1000);

// Init
load();
if (!state.soundOn) $('soundBtn').textContent = '🔇 Sound: Off';
updateCountdowns();
updateUI();
setInterval(() => { updateCountdowns(); }, 1000);
// Refresh per-click and locks when event phase changes
setInterval(() => { updateUI(); }, 5000);
createSnowfall();
scheduleSnowflake();

// ===== v0.0.3 small patch features =====
(function(){
  const toast=document.getElementById('toast'); let toastTimer;
  function showToast(msg){ if(!toast) return; toast.textContent=msg; toast.classList.remove('hidden'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>toast.classList.add('hidden'),3400); }
  window.showGameToast=showToast;
  // Snow toggle
  const snowBtn=document.getElementById('snowToggleBtn');
  function applySnow(){ const off=localStorage.getItem('coin-clicker-snow-off')==='1'; document.body.classList.toggle('no-snow',off); if(snowBtn) snowBtn.textContent=off?'❄️ Snow: Off':'❄️ Snow: On'; }
  if(snowBtn) snowBtn.addEventListener('click',()=>{ const off=localStorage.getItem('coin-clicker-snow-off')==='1'; localStorage.setItem('coin-clicker-snow-off',off?'0':'1'); applySnow(); });
  applySnow();
  // Export / Import save
  const exp=document.getElementById('exportBtn'), imp=document.getElementById('importBtn');
  if(exp) exp.addEventListener('click',async()=>{ save(); const code=btoa(unescape(encodeURIComponent(localStorage.getItem(SAVE_KEY)||'{}'))); try{await navigator.clipboard.writeText(code); showToast('📋 Save code copied. Keep it safe.');}catch(e){ prompt('Copy your save code:',code);} });
  if(imp) imp.addEventListener('click',()=>{ const code=prompt('Paste your save code:'); if(!code) return; try{ const data=decodeURIComponent(escape(atob(code.trim()))); JSON.parse(data); localStorage.setItem(SAVE_KEY,data); showToast('✅ Save imported. Reloading...'); setTimeout(()=>location.reload(),700);}catch(e){ showToast('⚠️ That save code did not work.'); } });
  // Collection search
  const search=document.getElementById('collectionSearch');
  function applySearch(){ if(!search) return; const q=search.value.trim().toLowerCase(); document.querySelectorAll('.food-card').forEach(card=>{ card.style.display=(!q||card.textContent.toLowerCase().includes(q))?'':'none'; }); }
  if(search){ search.addEventListener('input',applySearch); new MutationObserver(applySearch).observe(document.getElementById('collectionGrid'),{childList:true}); }
  // Keyboard shortcuts 1-5 and M
  const order=['snack','feast','royal','winter','christmas'];
  document.addEventListener('keydown',e=>{ if(e.target && (e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA')) return; if(['1','2','3','4','5'].includes(e.key) && modal.classList.contains('hidden')) openBox(order[Number(e.key)-1]); if(e.key.toLowerCase()==='m') document.getElementById('soundBtn').click(); });
  // Goal tracker, afford glow, achievements
  const goals=[
    {test:()=>state.boxesOpened>=1,text:'Open your first box',prog:()=>state.boxesOpened+' / 1 boxes'},
    {test:()=>state.owned.length>=5,text:'Unlock 5 foods',prog:()=>state.owned.length+' / 5 foods'},
    {test:()=>state.clicks>=250,text:'Reach 250 clicks',prog:()=>state.clicks+' / 250 clicks'},
    {test:()=>state.owned.length>=15,text:'Unlock 15 foods',prog:()=>state.owned.length+' / 15 foods'},
    {test:()=>state.boxesOpened>=25,text:'Open 25 boxes',prog:()=>state.boxesOpened+' / 25 boxes'},
    {test:()=>state.owned.length>=32,text:'Unlock all 32 foods',prog:()=>state.owned.length+' / 32 foods'}
  ];
  const achKey='coin-clicker-achievements-v0.0.3'; let seen=[]; try{seen=JSON.parse(localStorage.getItem(achKey)||'[]')}catch(e){}
  const achievements=[
    ['clicks100',()=>state.clicks>=100,'🏆 Achievement: 100 clicks'],
    ['clicks1000',()=>state.clicks>=1000,'🏆 Achievement: 1,000 clicks'],
    ['boxes10',()=>state.boxesOpened>=10,'🏆 Achievement: 10 boxes opened'],
    ['boxes50',()=>state.boxesOpened>=50,'🏆 Achievement: 50 boxes opened'],
    ['foods10',()=>state.owned.length>=10,'🏆 Achievement: 10 foods unlocked'],
    ['foods32',()=>state.owned.length>=32,'👑 Achievement: Full collection, all 32 foods']
  ];
  function tick(){
    document.querySelectorAll('.buy-btn[data-box]').forEach(b=>b.classList.toggle('can-afford',!b.disabled));
    const g=goals.find(x=>!x.test()); const gt=document.getElementById('goalText'), gp=document.getElementById('goalProgress');
    if(gt) gt.textContent=g?g.text:'All goals complete. You are a Food Box master.';
    if(gp) gp.textContent=g?'('+g.prog()+')':'👑';
    achievements.forEach(([id,test,msg])=>{ if(test()&&!seen.includes(id)){ seen.push(id); localStorage.setItem(achKey,JSON.stringify(seen)); showToast(msg); } });
  }
  setInterval(tick,800); tick();
})();