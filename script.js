const RARITIES = {
  common:    { name: 'Common',    color: '#a9b4c7' },
  uncommon:  { name: 'Uncommon',  color: '#55d68b' },
  rare:      { name: 'Rare',      color: '#56a8ff' },
  epic:      { name: 'Epic',      color: '#c17bff' },
  legendary: { name: 'Legendary', color: '#ffbf3f' }
};

const RARITY_ORDER = ['common', 'uncommon', 'rare', 'epic', 'legendary'];

const FOODS = [
  { id: 'apple',    name: 'Apple',            emoji: '🍎', rarity: 'common' },
  { id: 'bread',    name: 'Bread',            emoji: '🍞', rarity: 'common' },
  { id: 'banana',   name: 'Banana',           emoji: '🍌', rarity: 'common' },
  { id: 'carrot',   name: 'Carrot',           emoji: '🥕', rarity: 'common' },
  { id: 'cheese',   name: 'Cheese',           emoji: '🧀', rarity: 'uncommon' },
  { id: 'tomato',   name: 'Tomato',           emoji: '🍅', rarity: 'uncommon' },
  { id: 'donut',    name: 'Donut',            emoji: '🍩', rarity: 'uncommon' },
  { id: 'taco',     name: 'Taco',             emoji: '🌮', rarity: 'uncommon' },
  { id: 'pizza',    name: 'Pizza',            emoji: '🍕', rarity: 'rare' },
  { id: 'burger',   name: 'Burger',           emoji: '🍔', rarity: 'rare' },
  { id: 'ramen',    name: 'Ramen',            emoji: '🍜', rarity: 'rare' },
  { id: 'cake',     name: 'Cake',             emoji: '🍰', rarity: 'rare' },
  { id: 'steak',    name: 'Steak',            emoji: '🥩', rarity: 'epic' },
  { id: 'lobster',  name: 'Lobster',          emoji: '🦞', rarity: 'epic' },
  { id: 'boba',     name: 'Bubble Tea',       emoji: '🧋', rarity: 'epic' },
  { id: 'sushi',    name: 'Sushi',            emoji: '🍣', rarity: 'epic' },
  { id: 'bento',    name: 'Golden Bento',     emoji: '🍱', rarity: 'legendary' },
  { id: 'choco',    name: 'Cosmic Chocolate', emoji: '🍫', rarity: 'legendary' },
  { id: 'cherry',   name: 'Mythic Cherry',    emoji: '🍒', rarity: 'legendary' },
  { id: 'croissant',name: 'Eternal Croissant',emoji: '🥐', rarity: 'legendary' }
];

const BOXES = [
  {
    id: 'cardboard',
    name: 'Cardboard Box',
    emoji: '📦',
    cost: 10,
    tagline: 'A humble box with a lucky surprise.',
    odds: { common: 70, uncommon: 22, rare: 6, epic: 1.8, legendary: 0.2 }
  },
  {
    id: 'lunchbox',
    name: 'Lunchbox',
    emoji: '🍱',
    cost: 60,
    tagline: 'Better snacks hide under the lid.',
    odds: { common: 40, uncommon: 33, rare: 19, epic: 6.5, legendary: 1.5 }
  },
  {
    id: 'golden',
    name: 'Golden Crate',
    emoji: '🎁',
    cost: 250,
    tagline: 'Top-shelf treats and legendary luck.',
    odds: { common: 15, uncommon: 30, rare: 32, epic: 18, legendary: 5 }
  }
];

const STORAGE_KEY = 'snack-tycoon-save-v0';
const $ = (id) => document.getElementById(id);

const els = {
  money: $('money'),
  coin: $('coin'),
  totalClicks: $('totalClicks'),
  totalBoxes: $('totalBoxes'),
  foundCount: $('foundCount'),
  boxes: $('boxes'),
  collection: $('collection'),
  toast: $('toast'),
  overlay: $('opening'),
  openCard: $('openCard'),
  openingStage: $('openingStage'),
  resultStage: $('resultStage'),
  openingBox: $('openingBox'),
  openTitle: $('openTitle'),
  resultRarity: $('resultRarity'),
  resultEmoji: $('resultEmoji'),
  resultName: $('resultName'),
  resultText: $('resultText'),
  resultClose: $('resultClose'),
  resetButton: $('resetButton')
};

const defaultState = {
  money: 0,
  clicks: 0,
  boxesOpened: 0,
  best: null,
  found: {}
};

let state = loadState();
let isOpening = false;
let toastTimer = null;
let saveTimer = null;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== 'object') return { ...defaultState, found: {} };
    return {
      money: Math.max(0, Number(saved.money) || 0),
      clicks: Math.max(0, Number(saved.clicks) || 0),
      boxesOpened: Math.max(0, Number(saved.boxesOpened) || 0),
      best: RARITY_ORDER.includes(saved.best) ? saved.best : null,
      found: saved.found && typeof saved.found === 'object' ? saved.found : {}
    };
  } catch {
    return { ...defaultState, found: {} };
  }
}

function saveState() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage can be unavailable in private browsing; the game still works for this session.
    }
  }, 80);
}

function formatMoney(value) {
  return '$' + Math.floor(value).toLocaleString('en-US');
}

function totalFound() {
  return FOODS.filter((food) => state.found[food.id] > 0).length;
}

function renderStats() {
  els.money.textContent = formatMoney(state.money);
  els.totalClicks.textContent = state.clicks.toLocaleString('en-US');
  els.totalBoxes.textContent = state.boxesOpened.toLocaleString('en-US');
  els.foundCount.textContent = totalFound();
  const bestEl = $('bestFind');
  bestEl.textContent = state.best ? RARITIES[state.best].name : '—';
  bestEl.style.color = state.best ? RARITIES[state.best].color : '';

  document.querySelectorAll('.box-card').forEach((card) => {
    const box = BOXES.find((item) => item.id === card.dataset.boxId);
    card.classList.toggle('affordable', state.money >= box.cost);
  });
}

function renderBoxes() {
  els.boxes.innerHTML = BOXES.map((box) => {
    const oddsBar = RARITY_ORDER.map((rarity) => {
      const chance = box.odds[rarity];
      return `<span style="width:${chance}%;background:${RARITIES[rarity].color}" title="${RARITIES[rarity].name}: ${chance}%"></span>`;
    }).join('');

    return `
      <div class="box-card" data-box-id="${box.id}">
        <div class="box-emoji" aria-hidden="true">${box.emoji}</div>
        <h3 class="box-name">${box.name}</h3>
        <p class="box-tagline">${box.tagline}</p>
        <div class="odds-bar" aria-label="Rarity odds">${oddsBar}</div>
        <p class="box-price">${formatMoney(box.cost)}</p>
        <button class="buy-button" type="button" data-buy="${box.id}">Open box</button>
      </div>
    `;
  }).join('');

  els.boxes.querySelectorAll('[data-buy]').forEach((button) => {
    button.addEventListener('click', () => openBox(button.dataset.buy));
  });
}

function renderCollection() {
  const sorted = [...FOODS].sort((a, b) => {
    const rarityDiff = RARITY_ORDER.indexOf(a.rarity) - RARITY_ORDER.indexOf(b.rarity);
    return rarityDiff;
  });

  els.collection.innerHTML = sorted.map((food) => {
    const count = state.found[food.id] || 0;
    const unlocked = count > 0;
    const rarity = RARITIES[food.rarity];

    return `
      <div class="food-card ${unlocked ? 'unlocked' : 'locked'}" data-rarity="${food.rarity}"
           style="--rarity-color:${rarity.color}" title="${unlocked ? food.name : 'Undiscovered snack'}">
        ${unlocked ? `<span class="food-count">×${count}</span>` : ''}
        <div class="food-emoji" aria-hidden="true">${unlocked ? food.emoji : '❓'}</div>
        <p class="food-name">${unlocked ? food.name : '???'}</p>
        <span class="food-rarity">${rarity.name}</span>
      </div>
    `;
  }).join('');
}

function pressCoin(event) {
  if (isOpening) return;

  state.money += 1;
  state.clicks += 1;
  renderStats();
  saveState();

  els.coin.classList.remove('pressed');
  void els.coin.offsetWidth;
  els.coin.classList.add('pressed');

  const rect = els.coin.getBoundingClientRect();
  const x = event && event.clientX ? event.clientX : rect.left + rect.width / 2;
  const y = event && event.clientY ? event.clientY : rect.top + rect.height / 2;
  spawnFloat(x, y, '+$1');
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

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2100);
}

function rollRarity(odds) {
  const roll = Math.random() * 100;
  let cumulative = 0;

  for (const rarity of RARITY_ORDER) {
    cumulative += odds[rarity] || 0;
    if (roll < cumulative) return rarity;
  }

  return 'common';
}

function openBox(boxId) {
  if (isOpening) return;

  const box = BOXES.find((item) => item.id === boxId);
  if (!box) return;

  if (state.money < box.cost) {
    const missing = box.cost - state.money;
    showToast(`You need ${formatMoney(missing)} more for the ${box.name}.`);
    return;
  }

  isOpening = true;
  state.money -= box.cost;
  renderStats();
  saveState();

  els.openingStage.classList.remove('hidden');
  els.resultStage.classList.add('hidden');
  els.openingBox.textContent = box.emoji;
  els.openTitle.textContent = `Opening ${box.name}...`;
  els.overlay.classList.remove('hidden');
  els.openCard.classList.remove('reveal');

  window.setTimeout(() => {
    const rarity = rollRarity(box.odds);
    const pool = FOODS.filter((food) => food.rarity === rarity);
    const food = pool[Math.floor(Math.random() * pool.length)];
    const isNew = !state.found[food.id];
    const rarityInfo = RARITIES[rarity];

    state.found[food.id] = (state.found[food.id] || 0) + 1;
    state.boxesOpened += 1;
    if (!state.best || RARITY_ORDER.indexOf(rarity) > RARITY_ORDER.indexOf(state.best)) state.best = rarity;
    saveState();

    els.openingStage.classList.add('hidden');
    els.resultStage.classList.remove('hidden');
    els.resultRarity.textContent = rarityInfo.name;
    els.resultRarity.style.setProperty('--result-color', rarityInfo.color);
    els.resultEmoji.textContent = food.emoji;
    els.resultName.textContent = food.name;
    els.resultText.textContent = isNew
      ? 'New snack discovered! It is now on your shelf.'
      : `Duplicate found — you now have ×${state.found[food.id]}.`;
    els.resultClose.textContent = isNew ? 'Add to collection' : 'Sweet, got it';
    els.openCard.classList.add('reveal');

    renderStats();
    renderCollection();
  }, 1200);
}

function closeResult() {
  if (els.resultStage.classList.contains('hidden')) return;
  els.overlay.classList.add('hidden');
  isOpening = false;
  renderStats();
  els.resultClose.focus({ preventScroll: true });
}

function resetGame() {
  const confirmed = window.confirm('Reset all progress? Your money and snack collection will be wiped.');
  if (!confirmed) return;

  state = { ...defaultState, found: {} };
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors.
  }
  isOpening = false;
  els.overlay.classList.add('hidden');
  renderAll();
  showToast('Save reset. A fresh snack journey begins!');
}

function renderAll() {
  renderStats();
  renderCollection();
}

els.coin.addEventListener('click', pressCoin);
els.resultClose.addEventListener('click', closeResult);
els.resetButton.addEventListener('click', resetGame);
els.overlay.addEventListener('click', (event) => {
  if (event.target === els.overlay) closeResult();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeResult();
  if (isOpening || event.repeat) return;
  if (event.code === 'Space') {
    event.preventDefault();
    pressCoin();
  } else if (['1', '2', '3'].includes(event.key) && BOXES[Number(event.key) - 1]) {
    openBox(BOXES[Number(event.key) - 1].id);
  }
});

// Winter countdown: 19 Dec 2026, 12:00 PM EST (UTC-5) = 17:00 UTC
const WINTER_START = Date.UTC(2026, 11, 19, 17, 0, 0);

function updateCountdown() {
  const banner = $('winterBanner');
  const diff = WINTER_START - Date.now();
  if (diff <= 0) {
    banner.classList.add('live');
    $('winterLabel').textContent = 'Winter Event is live!';
    return;
  }
  const pad = (n) => String(n).padStart(2, '0');
  const s = Math.floor(diff / 1000);
  $('cdDays').textContent = pad(Math.floor(s / 86400));
  $('cdHours').textContent = pad(Math.floor((s % 86400) / 3600));
  $('cdMins').textContent = pad(Math.floor((s % 3600) / 60));
  $('cdSecs').textContent = pad(s % 60);
}
updateCountdown();
setInterval(updateCountdown, 1000);

renderBoxes();
renderAll();