const RARITIES = {
  common:    { name: 'Common',    color: '#a9b4c7', sell: 2 },
  uncommon:  { name: 'Uncommon',  color: '#55d68b', sell: 6 },
  rare:      { name: 'Rare',      color: '#56a8ff', sell: 20 },
  epic:      { name: 'Epic',      color: '#c17bff', sell: 75 },
  legendary: { name: 'Legendary', color: '#ffbf3f', sell: 300 }
};
const RARITY_ORDER = ['common', 'uncommon', 'rare', 'epic', 'legendary'];

const FOODS = [
  // Common
  { id: 'apple', name: 'Apple', emoji: '🍎', rarity: 'common' },
  { id: 'bread', name: 'Bread', emoji: '🍞', rarity: 'common' },
  { id: 'banana', name: 'Banana', emoji: '🍌', rarity: 'common' },
  { id: 'carrot', name: 'Carrot', emoji: '🥕', rarity: 'common' },
  { id: 'egg', name: 'Egg', emoji: '🥚', rarity: 'common' },
  { id: 'potato', name: 'Potato', emoji: '🥔', rarity: 'common' },
  { id: 'corn', name: 'Corn', emoji: '🌽', rarity: 'common' },
  { id: 'peanuts', name: 'Peanuts', emoji: '🥜', rarity: 'common' },
  { id: 'grapes', name: 'Grapes', emoji: '🍇', rarity: 'common' },
  { id: 'pretzel', name: 'Pretzel', emoji: '🥨', rarity: 'common' },
  { id: 'rice', name: 'Rice Bowl', emoji: '🍚', rarity: 'common' },
  { id: 'watermelon', name: 'Watermelon', emoji: '🍉', rarity: 'common' },
  // Uncommon
  { id: 'cheese', name: 'Cheese', emoji: '🧀', rarity: 'uncommon' },
  { id: 'tomato', name: 'Tomato', emoji: '🍅', rarity: 'uncommon' },
  { id: 'donut', name: 'Donut', emoji: '🍩', rarity: 'uncommon' },
  { id: 'taco', name: 'Taco', emoji: '🌮', rarity: 'uncommon' },
  { id: 'pancakes', name: 'Pancakes', emoji: '🥞', rarity: 'uncommon' },
  { id: 'hotdog', name: 'Hot Dog', emoji: '🌭', rarity: 'uncommon' },
  { id: 'popcorn', name: 'Popcorn', emoji: '🍿', rarity: 'uncommon' },
  { id: 'fries', name: 'Fries', emoji: '🍟', rarity: 'uncommon' },
  { id: 'burrito', name: 'Burrito', emoji: '🌯', rarity: 'uncommon' },
  { id: 'sandwich', name: 'Sandwich', emoji: '🥪', rarity: 'uncommon' },
  { id: 'icecream', name: 'Ice Cream', emoji: '🍦', rarity: 'uncommon' },
  { id: 'avocado', name: 'Avocado', emoji: '🥑', rarity: 'uncommon' },
  // Rare
  { id: 'pizza', name: 'Pizza', emoji: '🍕', rarity: 'rare' },
  { id: 'burger', name: 'Burger', emoji: '🍔', rarity: 'rare' },
  { id: 'ramen', name: 'Ramen', emoji: '🍜', rarity: 'rare' },
  { id: 'cake', name: 'Cake', emoji: '🍰', rarity: 'rare' },
  { id: 'pasta', name: 'Spaghetti', emoji: '🍝', rarity: 'rare' },
  { id: 'curry', name: 'Curry', emoji: '🍛', rarity: 'rare' },
  { id: 'dumplings', name: 'Dumplings', emoji: '🥟', rarity: 'rare' },
  { id: 'paella', name: 'Paella', emoji: '🥘', rarity: 'rare' },
  { id: 'skewers', name: 'Skewers', emoji: '🍢', rarity: 'rare' },
  { id: 'shrimp', name: 'Fried Shrimp', emoji: '🍤', rarity: 'rare' },
  { id: 'mango', name: 'Mango', emoji: '🥭', rarity: 'rare' },
  { id: 'bagel', name: 'Bagel', emoji: '🥯', rarity: 'rare' },
  // Epic
  { id: 'steak', name: 'Steak', emoji: '🥩', rarity: 'epic' },
  { id: 'lobster', name: 'Lobster', emoji: '🦞', rarity: 'epic' },
  { id: 'boba', name: 'Bubble Tea', emoji: '🧋', rarity: 'epic' },
  { id: 'sushi', name: 'Sushi', emoji: '🍣', rarity: 'epic' },
  { id: 'duck', name: 'Roast Duck', emoji: '🦆', rarity: 'epic' },
  { id: 'oysters', name: 'Oysters', emoji: '🦪', rarity: 'epic' },
  { id: 'crab', name: 'King Crab', emoji: '🦀', rarity: 'epic' },
  { id: 'truffle', name: 'Black Truffle', emoji: '🍄', rarity: 'epic' },
  { id: 'mooncake', name: 'Moon Cake', emoji: '🥮', rarity: 'epic' },
  { id: 'fugu', name: 'Fugu', emoji: '🐡', rarity: 'epic' },
  { id: 'dango', name: 'Dango', emoji: '🍡', rarity: 'epic' },
  { id: 'honey', name: 'Royal Honey', emoji: '🍯', rarity: 'epic' },
  // Legendary
  { id: 'bento', name: 'Golden Bento', emoji: '🍱', rarity: 'legendary' },
  { id: 'choco', name: 'Cosmic Chocolate', emoji: '🍫', rarity: 'legendary' },
  { id: 'cherry', name: 'Mythic Cherry', emoji: '🍒', rarity: 'legendary' },
  { id: 'croissant', name: 'Eternal Croissant', emoji: '🥐', rarity: 'legendary' },
  { id: 'starsoup', name: 'Starlight Soup', emoji: '🥣', rarity: 'legendary' },
  { id: 'dragonnoodles', name: 'Dragon Noodles', emoji: '🐲', rarity: 'legendary' },
  { id: 'crystalmelon', name: 'Crystal Melon', emoji: '🍈', rarity: 'legendary' },
  { id: 'parfait', name: 'Rainbow Parfait', emoji: '🍨', rarity: 'legendary' },
  { id: 'peach', name: 'Celestial Peach', emoji: '🍑', rarity: 'legendary' },
  { id: 'infinitypot', name: 'Infinity Pot', emoji: '🍲', rarity: 'legendary' },
  { id: 'goldpear', name: 'Golden Pear', emoji: '🍐', rarity: 'legendary' },
  { id: 'kiwi', name: 'Emerald Kiwi', emoji: '🥝', rarity: 'legendary' },
  // Winter event
  { id: 'snowcone', name: 'Snow Cone', emoji: '🍧', rarity: 'common', event: 'winter' },
  { id: 'cocoa', name: 'Hot Cocoa', emoji: '☕', rarity: 'uncommon', event: 'winter' },
  { id: 'ginger', name: 'Gingerbread', emoji: '🍪', rarity: 'rare', event: 'winter' },
  { id: 'fondue', name: 'Frost Fondue', emoji: '🫕', rarity: 'epic', event: 'winter' },
  { id: 'auroracake', name: 'Aurora Ice Cake', emoji: '🎂', rarity: 'legendary', event: 'winter' },
  // Part 2 event
  { id: 'candycane', name: 'Candy Cane', emoji: '🍬', rarity: 'common', event: 'part2' },
  { id: 'cranpie', name: 'Cranberry Pie', emoji: '🥧', rarity: 'uncommon', event: 'part2' },
  { id: 'roast', name: 'Festive Roast', emoji: '🍗', rarity: 'rare', event: 'part2' },
  { id: 'starcookie', name: 'Star Cookie', emoji: '⭐', rarity: 'epic', event: 'part2' },
  { id: 'goldtart', name: 'Golden Fruit Tart', emoji: '🏆', rarity: 'legendary', event: 'part2' }
];

const BOXES = [
  { id: 'cardboard', name: 'Cardboard Box', emoji: '📦', cost: 10, tagline: 'A humble box with a lucky surprise.',
    odds: { common: 70, uncommon: 22, rare: 6, epic: 1.8, legendary: 0.2 } },
  { id: 'lunchbox', name: 'Lunchbox', emoji: '🍱', cost: 60, tagline: 'Better snacks hide under the lid.',
    odds: { common: 40, uncommon: 33, rare: 19, epic: 6.5, legendary: 1.5 } },
  { id: 'golden', name: 'Golden Crate', emoji: '👑', cost: 250, tagline: 'Top-shelf treats and legendary luck.',
    odds: { common: 15, uncommon: 30, rare: 32, epic: 18, legendary: 5 } },
  { id: 'vault', name: 'Diamond Vault', emoji: '💎', cost: 1200, tagline: 'New! The best odds in the game.',
    odds: { common: 4, uncommon: 18, rare: 35, epic: 31, legendary: 12 } },
  { id: 'winter', name: 'Winter Crate', emoji: '🧊', cost: 150, event: 'winter', tagline: 'Event-only snacks. Closes Jan 2.',
    odds: { common: 35, uncommon: 30, rare: 22, epic: 10, legendary: 3 } },
  { id: 'festive', name: 'Festive Crate', emoji: '🎁', cost: 400, event: 'part2', tagline: 'Part 2 snacks with strong odds.',
    odds: { common: 15, uncommon: 28, rare: 32, epic: 18, legendary: 7 } }
];

const UPGRADES = [
  { id: 'tap', name: 'Stronger Tap', emoji: '👆', max: 30, base: 25, growth: 1.5,
    effect: (l) => `+$${l} per press (now $${1 + l})` },
  { id: 'chef', name: 'Auto Chef', emoji: '🧑‍🍳', max: 30, base: 100, growth: 1.38,
    effect: (l) => `Earns $${l * 2} every second` },
  { id: 'luck', name: 'Lucky Charm', emoji: '🍀', max: 10, base: 500, growth: 1.9,
    effect: (l) => `Rare drops ${l * 10}% more likely per tier` },
  { id: 'coupon', name: 'Box Coupon', emoji: '🏷️', max: 10, base: 300, growth: 1.8,
    effect: (l) => `Boxes cost ${l * 3}% less` }
];

const ACHIEVEMENTS = [
  { id: 'tap1', icon: '🪙', name: 'First Tap', desc: 'Press the coin once', reward: 5, test: (s) => s.clicks >= 1 },
  { id: 'tap500', icon: '👆', name: 'Tap Master', desc: 'Press the coin 500 times', reward: 100, test: (s) => s.clicks >= 500 },
  { id: 'tap5000', icon: '⚡', name: 'Tap Legend', desc: 'Press the coin 5,000 times', reward: 1000, test: (s) => s.clicks >= 5000 },
  { id: 'box1', icon: '📦', name: 'Unboxing', desc: 'Open your first box', reward: 20, test: (s) => s.boxesOpened >= 1 },
  { id: 'box25', icon: '🎁', name: 'Box Fan', desc: 'Open 25 boxes', reward: 200, test: (s) => s.boxesOpened >= 25 },
  { id: 'box200', icon: '🏗️', name: 'Box Hoarder', desc: 'Open 200 boxes', reward: 2000, test: (s) => s.boxesOpened >= 200 },
  { id: 'found10', icon: '🍽️', name: 'Taste Tester', desc: 'Discover 10 foods', reward: 100, test: () => totalFound() >= 10 },
  { id: 'found25', icon: '📖', name: 'Food Critic', desc: 'Discover 25 foods', reward: 500, test: () => totalFound() >= 25 },
  { id: 'found50', icon: '🏅', name: 'Master Collector', desc: 'Discover 50 foods', reward: 2500, test: () => totalFound() >= 50 },
  { id: 'rare', icon: '🔷', name: 'Rare Find', desc: 'Find a Rare food', reward: 150, test: (s) => bestIndex(s) >= 2 },
  { id: 'epic', icon: '🔮', name: 'Epic Find', desc: 'Find an Epic food', reward: 500, test: (s) => bestIndex(s) >= 3 },
  { id: 'legend', icon: '🌟', name: 'Legendary Find', desc: 'Find a Legendary food', reward: 2000, test: (s) => bestIndex(s) >= 4 },
  { id: 'upg5', icon: '🔧', name: 'Tinkerer', desc: 'Buy 5 upgrade levels', reward: 200, test: (s) => upgradeLevels(s) >= 5 },
  { id: 'upg25', icon: '🛠️', name: 'Head Chef', desc: 'Buy 25 upgrade levels', reward: 2000, test: (s) => upgradeLevels(s) >= 25 },
  { id: 'earn10k', icon: '💰', name: 'Money Maker', desc: 'Earn $10,000 total', reward: 1000, test: (s) => s.totalEarned >= 10000 },
  { id: 'chef10', icon: '⏱️', name: 'Kitchen Running', desc: 'Earn $10 or more per second', reward: 500, test: (s) => (s.up.chef || 0) * 2 >= 10 }
];

const STORAGE_KEY = 'snack-tycoon-save-v0';
const OFFLINE_CAP_SECONDS = 7200;

const WINTER_START = Date.UTC(2026, 11, 19, 17, 0, 0);
const PART2_START = Date.UTC(2026, 11, 26, 17, 0, 0);
const EVENT_END = Date.UTC(2027, 0, 2, 17, 0, 0);

const timeOverride = new URLSearchParams(location.search).get('now');
const clockOffset = timeOverride && !isNaN(Date.parse(timeOverride)) ? Date.parse(timeOverride) - Date.now() : 0;
const now = () => Date.now() + clockOffset;

const $ = (id) => document.getElementById(id);
const els = {
  money: $('money'), coin: $('coin'), totalClicks: $('totalClicks'), totalBoxes: $('totalBoxes'),
  foundCount: $('foundCount'), boxes: $('boxes'), collection: $('collection'), toast: $('toast'),
  overlay: $('opening'), openCard: $('openCard'), openingStage: $('openingStage'), resultStage: $('resultStage'),
  openingBox: $('openingBox'), openTitle: $('openTitle'), resultRarity: $('resultRarity'),
  resultEmoji: $('resultEmoji'), resultName: $('resultName'), resultText: $('resultText'),
  resultClose: $('resultClose'), resultSell: $('resultSell'), resetButton: $('resetButton')
};

function freshState() {
  return { money: 0, clicks: 0, boxesOpened: 0, best: null, found: {}, totalEarned: 0,
           up: { tap: 0, chef: 0, luck: 0, coupon: 0 }, ach: {}, savedAt: Date.now() };
}

function loadState() {
  const base = freshState();
  try {
    const s = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!s || typeof s !== 'object') return base;
    const up = s.up && typeof s.up === 'object' ? s.up : {};
    return {
      money: Math.max(0, Number(s.money) || 0),
      clicks: Math.max(0, Number(s.clicks) || 0),
      boxesOpened: Math.max(0, Number(s.boxesOpened) || 0),
      best: RARITY_ORDER.includes(s.best) ? s.best : null,
      found: s.found && typeof s.found === 'object' ? s.found : {},
      totalEarned: Math.max(0, Number(s.totalEarned) || 0),
      up: { tap: Math.max(0, Number(up.tap) || 0), chef: Math.max(0, Number(up.chef) || 0),
            luck: Math.max(0, Number(up.luck) || 0), coupon: Math.max(0, Number(up.coupon) || 0) },
      ach: s.ach && typeof s.ach === 'object' ? s.ach : {},
      savedAt: Number(s.savedAt) || Date.now()
    };
  } catch { return base; }
}

let state = loadState();
let isOpening = false;
let toastTimer = null;
let saveTimer = null;
let filter = 'all';
let pendingSell = null;

function saveState() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { state.savedAt = Date.now(); localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }, 80);
}

function fmt(n) {
  n = Math.floor(n);
  if (n < 1e6) return n.toLocaleString('en-US');
  const units = [['Qa', 1e15], ['T', 1e12], ['B', 1e9], ['M', 1e6]];
  for (const [u, v] of units) if (n >= v) return (n / v).toFixed(2).replace(/\.?0+$/, '') + u;
  return String(n);
}
const formatMoney = (v) => '$' + fmt(v);

function bestIndex(s) { return s.best ? RARITY_ORDER.indexOf(s.best) : -1; }
function upgradeLevels(s) { return Object.values(s.up).reduce((a, b) => a + b, 0); }
function totalFound() { return FOODS.filter((f) => state.found[f.id] > 0).length; }

function eventLive(kind) {
  const t = now();
  if (kind === 'winter') return t >= WINTER_START && t < EVENT_END;
  if (kind === 'part2') return t >= PART2_START && t < EVENT_END;
  return true;
}

const perSec = () => state.up.chef * 2;
const clickValue = () => (1 + state.up.tap) * (eventLive('part2') ? 2 : 1);
const boxPrice = (box) => Math.max(1, Math.round(box.cost * (1 - 0.03 * state.up.coupon)));
const upgradeCost = (u) => Math.round(u.base * Math.pow(u.growth, state.up[u.id]));

function adjustedOdds(box) {
  const luck = state.up.luck;
  const w = {};
  let total = 0;
  RARITY_ORDER.forEach((r, i) => { w[r] = box.odds[r] * (1 + 0.1 * luck * i); total += w[r]; });
  RARITY_ORDER.forEach((r) => { w[r] = (w[r] / total) * 100; });
  return w;
}

function rollRarity(odds) {
  const roll = Math.random() * 100;
  let acc = 0;
  for (const r of RARITY_ORDER) { acc += odds[r]; if (roll < acc) return r; }
  return 'common';
}

function earn(amount) {
  state.money += amount;
  state.totalEarned += amount;
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2600);
}

function renderStats() {
  els.money.textContent = formatMoney(state.money);
  els.totalClicks.textContent = fmt(state.clicks);
  els.totalBoxes.textContent = fmt(state.boxesOpened);
  els.foundCount.textContent = totalFound();
  $('totalFoods').textContent = FOODS.length;
  $('clickValue').textContent = fmt(clickValue());
  $('perSec').textContent = fmt(perSec());
  const bestEl = $('bestFind');
  bestEl.textContent = state.best ? RARITIES[state.best].name : '—';
  bestEl.style.color = state.best ? RARITIES[state.best].color : '';

  document.querySelectorAll('.box-card').forEach((card) => {
    const box = BOXES.find((b) => b.id === card.dataset.boxId);
    card.classList.toggle('affordable', state.money >= boxPrice(box));
  });
  document.querySelectorAll('.upgrade-row').forEach((row) => {
    const u = UPGRADES.find((x) => x.id === row.dataset.up);
    const maxed = state.up[u.id] >= u.max;
    const can = !maxed && state.money >= upgradeCost(u);
    row.classList.toggle('can-buy', can);
    const btn = row.querySelector('.upgrade-buy');
    btn.disabled = !can;
  });
}

function renderBoxes() {
  els.boxes.innerHTML = BOXES.map((box) => {
    const odds = adjustedOdds(box);
    const bar = RARITY_ORDER.map((r) =>
      `<span style="width:${odds[r]}%;background:${RARITIES[r].color}" title="${RARITIES[r].name}: ${odds[r].toFixed(1)}%"></span>`).join('');
    const price = boxPrice(box);
    const priceHtml = price !== box.cost ? `<s>${formatMoney(box.cost)}</s>${formatMoney(price)}` : formatMoney(price);
    return `
      <div class="box-card${box.event ? ' event-box ' + box.event : ''}" data-box-id="${box.id}">
        <div class="box-emoji" aria-hidden="true">${box.emoji}</div>
        <h3 class="box-name">${box.name}</h3>
        ${box.event ? '<span class="event-tag">Event</span>' : ''}
        <p class="box-tagline">${box.tagline}</p>
        <div class="odds-bar" aria-label="Rarity odds">${bar}</div>
        <p class="box-price">${priceHtml}</p>
        <button class="buy-button" type="button" data-buy="${box.id}">Open box</button>
      </div>`;
  }).join('');
  els.boxes.querySelectorAll('[data-buy]').forEach((b) => b.addEventListener('click', () => openBox(b.dataset.buy)));
  updateEvent();
}

function renderUpgrades() {
  $('upgrades').innerHTML = UPGRADES.map((u) => {
    const lvl = state.up[u.id];
    const maxed = lvl >= u.max;
    return `
      <div class="upgrade-row" data-up="${u.id}">
        <div class="upgrade-icon" aria-hidden="true">${u.emoji}</div>
        <div class="upgrade-info">
          <h3>${u.name} <span class="lvl">Lv ${lvl}/${u.max}</span></h3>
          <p>${lvl > 0 ? u.effect(lvl) : u.effect(1).replace(/\d+/, (m) => m)}${lvl === 0 ? ' at Lv 1' : ''}</p>
        </div>
        <button class="upgrade-buy" type="button" data-upgrade="${u.id}">${maxed ? 'MAX' : formatMoney(upgradeCost(u))}</button>
      </div>`;
  }).join('');
  $('upgrades').querySelectorAll('[data-upgrade]').forEach((b) => b.addEventListener('click', () => buyUpgrade(b.dataset.upgrade)));
}

function buyUpgrade(id) {
  const u = UPGRADES.find((x) => x.id === id);
  if (!u || state.up[id] >= u.max) return;
  const cost = upgradeCost(u);
  if (state.money < cost) { showToast(`You need ${formatMoney(cost - state.money)} more.`); return; }
  state.money -= cost;
  state.up[id] += 1;
  renderUpgrades();
  if (id === 'luck' || id === 'coupon') renderBoxes();
  renderStats();
  checkAchievements();
  saveState();
}

function renderAchievements() {
  const done = ACHIEVEMENTS.filter((a) => state.ach[a.id]).length;
  $('achCount').textContent = `${done}/${ACHIEVEMENTS.length}`;
  $('achievements').innerHTML = ACHIEVEMENTS.map((a) => `
    <div class="ach-item${state.ach[a.id] ? ' done' : ''}">
      <span class="ico" aria-hidden="true">${a.icon}</span>
      <div><h3>${a.name}</h3><p>${a.desc}</p></div>
      <span class="reward">${state.ach[a.id] ? '✓ Claimed' : '+' + formatMoney(a.reward)}</span>
    </div>`).join('');
}

function checkAchievements() {
  const unlocked = [];
  ACHIEVEMENTS.forEach((a) => {
    if (!state.ach[a.id] && a.test(state)) {
      state.ach[a.id] = true;
      state.money += a.reward;
      unlocked.push(a);
    }
  });
  if (unlocked.length) {
    renderAchievements();
    renderStats();
    showToast('🏆 ' + unlocked.map((a) => `${a.name} +${formatMoney(a.reward)}`).join(' · '));
    saveState();
  }
}

function renderFilters() {
  const entries = [['all', 'All', FOODS.length, totalFound()]];
  RARITY_ORDER.forEach((r) => {
    const list = FOODS.filter((f) => f.rarity === r && !f.event);
    entries.push([r, RARITIES[r].name, list.length, list.filter((f) => state.found[f.id] > 0).length]);
  });
  const ev = FOODS.filter((f) => f.event);
  entries.push(['event', 'Event', ev.length, ev.filter((f) => state.found[f.id] > 0).length]);
  $('filters').innerHTML = entries.map(([id, label, total, got]) =>
    `<button type="button" class="filter-btn${filter === id ? ' active' : ''}" data-filter="${id}">${label} ${got}/${total}</button>`).join('');
  $('filters').querySelectorAll('[data-filter]').forEach((b) => b.addEventListener('click', () => {
    filter = b.dataset.filter;
    renderFilters();
    renderCollection();
  }));
}

function renderCollection() {
  const list = FOODS.filter((f) => {
    if (filter === 'all') return true;
    if (filter === 'event') return !!f.event;
    return f.rarity === filter && !f.event;
  }).sort((a, b) => (RARITY_ORDER.indexOf(a.rarity) - RARITY_ORDER.indexOf(b.rarity)) || ((a.event ? 1 : 0) - (b.event ? 1 : 0)));

  els.collection.innerHTML = list.map((food) => {
    const count = state.found[food.id] || 0;
    const unlocked = count > 0;
    const r = RARITIES[food.rarity];
    return `
      <div class="food-card ${unlocked ? 'unlocked' : 'locked'}" data-rarity="${food.rarity}" style="--rarity-color:${r.color}"
           title="${unlocked ? food.name : 'Undiscovered snack'}">
        ${unlocked ? `<span class="food-count">×${count}</span>` : ''}
        <div class="food-emoji" aria-hidden="true">${unlocked ? food.emoji : '❓'}</div>
        <p class="food-name">${unlocked ? food.name : '???'}</p>
        <span class="food-rarity">${r.name}</span>
        ${food.event ? '<span class="food-event">Event</span>' : ''}
      </div>`;
  }).join('');
}

function renderAll() {
  renderStats();
  renderFilters();
  renderCollection();
}

function spawnFloat(x, y, text) {
  const pop = document.createElement('span');
  pop.className = 'float-money';
  pop.textContent = text;
  pop.style.left = `${x}px`;
  pop.style.top = `${y}px`;
  pop.style.transform = 'translate(-50%, -50%)';
  document.body.appendChild(pop);
  pop.addEventListener('animationend', () => pop.remove());
}

function pressCoin(event) {
  if (isOpening) return;
  const gain = clickValue();
  earn(gain);
  state.clicks += 1;
  renderStats();
  checkAchievements();
  saveState();
  els.coin.classList.remove('pressed');
  void els.coin.offsetWidth;
  els.coin.classList.add('pressed');
  const rect = els.coin.getBoundingClientRect();
  const x = event && event.clientX ? event.clientX : rect.left + rect.width / 2;
  const y = event && event.clientY ? event.clientY : rect.top + rect.height / 2;
  spawnFloat(x, y, '+$' + fmt(gain));
}

function openBox(boxId) {
  if (isOpening) return;
  const box = BOXES.find((b) => b.id === boxId);
  if (!box) return;
  if (box.event && !eventLive(box.event)) { showToast(`${box.name} is not available right now.`); return; }
  const price = boxPrice(box);
  if (state.money < price) { showToast(`You need ${formatMoney(price - state.money)} more for the ${box.name}.`); return; }

  isOpening = true;
  state.money -= price;
  renderStats();
  saveState();

  els.openingStage.classList.remove('hidden');
  els.resultStage.classList.add('hidden');
  els.openingBox.textContent = box.emoji;
  els.openTitle.textContent = `Opening ${box.name}...`;
  els.overlay.classList.remove('hidden');
  els.openCard.classList.remove('reveal');

  window.setTimeout(() => {
    const rarity = rollRarity(adjustedOdds(box));
    const pool = FOODS.filter((f) => f.rarity === rarity && (box.event ? f.event === box.event : !f.event));
    const food = pool[Math.floor(Math.random() * pool.length)];
    const isNew = !state.found[food.id];
    const info = RARITIES[rarity];

    state.found[food.id] = (state.found[food.id] || 0) + 1;
    state.boxesOpened += 1;
    if (!state.best || RARITY_ORDER.indexOf(rarity) > RARITY_ORDER.indexOf(state.best)) state.best = rarity;
    saveState();

    els.openingStage.classList.add('hidden');
    els.resultStage.classList.remove('hidden');
    els.resultRarity.textContent = info.name;
    els.resultRarity.style.setProperty('--result-color', info.color);
    els.openCard.style.setProperty('--result-color', info.color);
    els.resultEmoji.style.setProperty('--result-color', info.color);
    els.resultEmoji.textContent = food.emoji;
    els.resultName.textContent = food.name;
    els.resultText.textContent = isNew
      ? 'New snack discovered! It is now on your shelf.'
      : `Duplicate found — you now have ×${state.found[food.id]}.`;
    els.resultClose.textContent = isNew ? 'Add to collection' : 'Keep it';
    pendingSell = isNew ? null : food;
    els.resultSell.classList.toggle('hidden', isNew);
    if (!isNew) els.resultSell.textContent = `Sell duplicate +${formatMoney(info.sell)}`;
    els.openCard.classList.add('reveal');

    renderAll();
    checkAchievements();
  }, 1200);
}

function sellPending() {
  if (!pendingSell || (state.found[pendingSell.id] || 0) < 2) return;
  const value = RARITIES[pendingSell.rarity].sell;
  state.found[pendingSell.id] -= 1;
  state.money += value;
  els.resultText.textContent = `Sold for ${formatMoney(value)}. You have ×${state.found[pendingSell.id]} left.`;
  els.resultSell.classList.add('hidden');
  pendingSell = null;
  renderAll();
  saveState();
}

function sellDuplicates() {
  let total = 0, count = 0;
  FOODS.forEach((f) => {
    const n = state.found[f.id] || 0;
    if (n > 1) { total += (n - 1) * RARITIES[f.rarity].sell; count += n - 1; }
  });
  if (!count) { showToast('No duplicates to sell yet.'); return; }
  if (!window.confirm(`Sell ${count} duplicate snack${count > 1 ? 's' : ''} for ${formatMoney(total)}? You will keep one of each.`)) return;
  FOODS.forEach((f) => { if ((state.found[f.id] || 0) > 1) state.found[f.id] = 1; });
  state.money += total;
  renderAll();
  showToast(`Sold ${count} duplicates for ${formatMoney(total)}.`);
  saveState();
}

function closeResult() {
  if (els.resultStage.classList.contains('hidden')) return;
  els.overlay.classList.add('hidden');
  isOpening = false;
  pendingSell = null;
  renderStats();
}

function resetGame() {
  if (!window.confirm('Reset all progress? Your money, upgrades and collection will be wiped.')) return;
  state = freshState();
  try { localStorage.removeItem(STORAGE_KEY); } catch {}
  isOpening = false;
  els.overlay.classList.add('hidden');
  renderBoxes(); renderUpgrades(); renderAchievements(); renderAll();
  showToast('Save reset. A fresh snack journey begins!');
}

const pad = (n) => String(n).padStart(2, '0');
function splitTime(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}
function shortTime(ms) { const t = splitTime(ms); return `${t.d}d ${pad(t.h)}h ${pad(t.m)}m ${pad(t.s)}s`; }

function updateEvent() {
  const t = now();
  const banner = $('winterBanner');
  let target = null;
  banner.classList.remove('live', 'ended');
  $('winterClock').style.display = '';
  $('winterDate').style.display = '';

  if (t < WINTER_START) {
    target = WINTER_START;
    $('winterLabel').textContent = 'Winter Event starts in';
    $('winterDate').textContent = 'Dec 19, 2026 · 12:00 PM EST';
  } else if (t < EVENT_END) {
    target = EVENT_END;
    banner.classList.add('live');
    $('winterLabel').textContent = t >= PART2_START ? 'Winter Event Part 2 is live! Ends in' : 'Winter Event is live! Ends in';
    $('winterDate').textContent = 'Jan 2, 2027 · 12:00 PM EST';
  } else {
    banner.classList.add('ended');
    $('winterLabel').textContent = 'Winter Event has ended. Thanks for playing!';
    $('winterClock').style.display = 'none';
    $('winterDate').style.display = 'none';
  }

  if (target) {
    const p = splitTime(target - t);
    $('cdDays').textContent = pad(p.d); $('cdHours').textContent = pad(p.h);
    $('cdMins').textContent = pad(p.m); $('cdSecs').textContent = pad(p.s);
  }

  const p1 = $('part1Time'), p2 = $('part2Time'), status = $('eventStatus');
  if (t < WINTER_START) {
    p1.textContent = 'Starts in ' + shortTime(WINTER_START - t);
    p2.textContent = 'Starts in ' + shortTime(PART2_START - t);
    status.textContent = 'Upcoming'; status.className = 'event-status';
  } else if (t < EVENT_END) {
    p1.textContent = 'Live · ends in ' + shortTime(EVENT_END - t);
    p2.textContent = t < PART2_START ? 'Starts in ' + shortTime(PART2_START - t) : 'Live · ends in ' + shortTime(EVENT_END - t);
    status.textContent = 'Live'; status.className = 'event-status live';
  } else {
    p1.textContent = 'Ended'; p2.textContent = 'Ended';
    status.textContent = 'Ended'; status.className = 'event-status ended';
  }

  $('part1Card').classList.toggle('active', eventLive('winter'));
  $('part2Card').classList.toggle('active', eventLive('part2'));

  document.querySelectorAll('.box-card').forEach((card) => {
    const box = BOXES.find((b) => b.id === card.dataset.boxId);
    if (!box || !box.event) return;
    const open = eventLive(box.event);
    card.classList.toggle('closed', !open);
    const btn = card.querySelector('.buy-button');
    if (open) btn.textContent = 'Open box';
    else if (t >= EVENT_END) btn.textContent = 'Event ended';
    else btn.textContent = 'Opens in ' + shortTime((box.event === 'winter' ? WINTER_START : PART2_START) - t);
  });
  $('clickValue').textContent = fmt(clickValue());
}

let lastTick = performance.now();
let tickCount = 0;
function gameTick() {
  const t = performance.now();
  const dt = Math.min((t - lastTick) / 1000, 5);
  lastTick = t;
  const rate = perSec();
  if (rate > 0 && !document.hidden) {
    earn(rate * dt);
    renderStats();
    tickCount += 1;
    if (tickCount % 4 === 0) { checkAchievements(); saveState(); }
  }
}

function applyOffline() {
  const rate = perSec();
  if (rate <= 0) return;
  const away = Math.min((Date.now() - state.savedAt) / 1000, OFFLINE_CAP_SECONDS);
  if (away > 60) {
    const gain = Math.floor(away * rate);
    earn(gain);
    showToast(`Welcome back! Your chefs earned ${formatMoney(gain)} while you were away.`);
  }
}

els.coin.addEventListener('click', pressCoin);
els.resultClose.addEventListener('click', closeResult);
els.resultSell.addEventListener('click', sellPending);
els.resetButton.addEventListener('click', resetGame);
$('sellDupes').addEventListener('click', sellDuplicates);
els.overlay.addEventListener('click', (e) => { if (e.target === els.overlay) closeResult(); });

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeResult();
  if (isOpening || event.repeat) return;
  const tag = (event.target.tagName || '').toLowerCase();
  if (event.code === 'Space' && tag !== 'button') {
    event.preventDefault();
    pressCoin();
  } else if (/^[1-6]$/.test(event.key) && BOXES[Number(event.key) - 1]) {
    openBox(BOXES[Number(event.key) - 1].id);
  }
});

renderBoxes();
renderUpgrades();
renderAchievements();
renderAll();
applyOffline();
checkAchievements();
renderStats();
updateEvent();
setInterval(updateEvent, 1000);
setInterval(gameTick, 250);
window.addEventListener('beforeunload', () => { try { state.savedAt = Date.now(); localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} });
