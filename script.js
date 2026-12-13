// =====================================
// FOOD BOX SIMULATOR v0.0.2
// THE WINTER EVENT
// =====================================

const WINTER_START = new Date("2026-12-19T12:00:00-05:00");
const WINTER_END = new Date("2027-01-02T12:00:00-05:00");
const CHRISTMAS_UPDATE_START = new Date("2026-12-26T12:00:00-05:00");
const SAVE_KEY = "foodBoxSimulatorSave";

let money = 0;
let boxesOpened = 0;
let inventory = {};
let clickValue = 1;
let snowflakes = 0;
let winterInventory = {};
let winterUpgradeCount = 0;
let totalClicksTowardQuest = 0;
let clicksSinceSnowflake = 0;
let dailyQuestData = { date: "", boxes: 0, clicks: 0, claimedBoxes: false, claimedClicks: false };

const boxes = {
  basic: { name: "Basic Box", price: 25, luck: 1, snowflakes: 3 },
  premium: { name: "Premium Box", price: 100, luck: 1.7, snowflakes: 6 },
  legendary: { name: "Legendary Box", price: 300, luck: 2.6, snowflakes: 10 }
};

const foods = [
  { name: "Apple", emoji: "🍎", rarity: "Common" },
  { name: "Banana", emoji: "🍌", rarity: "Common" },
  { name: "Bread", emoji: "🍞", rarity: "Common" },
  { name: "Cookie", emoji: "🍪", rarity: "Common" },
  { name: "Carrot", emoji: "🥕", rarity: "Common" },
  { name: "Potato", emoji: "🥔", rarity: "Common" },
  { name: "Egg", emoji: "🥚", rarity: "Common" },
  { name: "Donut", emoji: "🍩", rarity: "Common" },
  { name: "Burger", emoji: "🍔", rarity: "Uncommon" },
  { name: "Pizza", emoji: "🍕", rarity: "Uncommon" },
  { name: "Sandwich", emoji: "🥪", rarity: "Uncommon" },
  { name: "Taco", emoji: "🌮", rarity: "Uncommon" },
  { name: "Popcorn", emoji: "🍿", rarity: "Uncommon" },
  { name: "Pancakes", emoji: "🥞", rarity: "Uncommon" },
  { name: "Sushi", emoji: "🍣", rarity: "Rare" },
  { name: "Ramen", emoji: "🍜", rarity: "Rare" },
  { name: "Steak", emoji: "🥩", rarity: "Rare" },
  { name: "Shrimp", emoji: "🍤", rarity: "Rare" },
  { name: "Ice Cream", emoji: "🍨", rarity: "Rare" },
  { name: "Lobster", emoji: "🦞", rarity: "Epic" },
  { name: "Birthday Cake", emoji: "🎂", rarity: "Epic" },
  { name: "Chocolate Cake", emoji: "🍰", rarity: "Epic" },
  { name: "Golden Apple", emoji: "🍏", rarity: "Epic" },
  { name: "Golden Burger", emoji: "🍔✨", rarity: "Legendary" },
  { name: "Golden Pizza", emoji: "🍕✨", rarity: "Legendary" },
  { name: "Royal Cake", emoji: "🎂👑", rarity: "Legendary" },
  { name: "Rainbow Donut", emoji: "🍩🌈", rarity: "Mythic" },
  { name: "Cosmic Burger", emoji: "🍔🌌", rarity: "Mythic" },
  { name: "Galaxy Pizza", emoji: "🍕🌌", rarity: "Mythic" }
];

const winterFoods = [
  { name: "Frost Cookie", emoji: "🍪❄️", rarity: "Common", weight: 30 },
  { name: "Snowflake Candy", emoji: "🍬", rarity: "Common", weight: 25 },
  { name: "Hot Cocoa", emoji: "☕", rarity: "Uncommon", weight: 18 },
  { name: "Gingerbread", emoji: "🍪", rarity: "Uncommon", weight: 12 },
  { name: "Snowman Cupcake", emoji: "🧁", rarity: "Rare", weight: 7 },
  { name: "Frozen Donut", emoji: "🍩🧊", rarity: "Rare", weight: 4 },
  { name: "Crystal Ice Cream", emoji: "🍨💎", rarity: "Epic", weight: 2 },
  { name: "Frostbite Cake", emoji: "🎂❄️", rarity: "Epic", weight: 1.2 },
  { name: "Aurora Dessert", emoji: "🍧🌌", rarity: "Legendary", weight: 0.65 },
  { name: "Glacier Golden Feast", emoji: "🍱💠", rarity: "Mythic", weight: 0.15 }
];

const raritySettings = [
  { name: "Common", weight: 55 },
  { name: "Uncommon", weight: 25 },
  { name: "Rare", weight: 12 },
  { name: "Epic", weight: 5 },
  { name: "Legendary", weight: 2.5 },
  { name: "Mythic", weight: 0.5 }
];

function isWinterActive() {
  const now = new Date();
  return now >= WINTER_START && now < WINTER_END;
}

function updateOneCountdown(prefix, target, liveText, beforeText, endedAt = null) {
  const now = new Date();
  const status = document.getElementById(prefix + "Status");
  const countdown = document.getElementById(prefix + "Countdown");

  if (endedAt && now >= endedAt) {
    status.textContent = prefix === "winter" ? "THE WINTER EVENT HAS ENDED" : liveText;
    countdown.innerHTML = `<div class="countdown-live">${prefix === "winter" ? "EVENT ENDED" : "LIVE"}</div>`;
    status.classList.add("event-live");
    return;
  }
  if (now >= target) {
    status.textContent = liveText;
    status.classList.add("event-live");
    countdown.innerHTML = `<div class="countdown-live">${prefix === "winter" ? "❄️ EVENT LIVE ❄️" : "✨ UPDATE LIVE ✨"}</div>`;
    return;
  }

  status.textContent = beforeText;
  status.classList.remove("event-live");
  const diff = target - now;
  const values = {
    Days: Math.floor(diff / 86400000),
    Hours: Math.floor((diff / 3600000) % 24),
    Minutes: Math.floor((diff / 60000) % 60),
    Seconds: Math.floor((diff / 1000) % 60)
  };
  for (const [unit, value] of Object.entries(values)) {
    const node = document.getElementById(prefix + unit);
    if (node) node.textContent = String(value).padStart(2, "0");
  }
}

function updateCountdowns() {
  updateOneCountdown("winter", WINTER_START, "THE WINTER EVENT IS LIVE!", "The Winter Event starts in:", WINTER_END);
  updateOneCountdown("christmas", CHRISTMAS_UPDATE_START, "THE CHRISTMAS FEATURE UPDATE IS LIVE!", "The feature update starts in:");
  updateEventAvailability();
}

function updateEventAvailability() {
  const active = isWinterActive();
  const pill = document.getElementById("winterAvailability");
  const winterBoxButton = document.getElementById("winterBoxButton");
  const upgradeButton = document.getElementById("upgradeButton");
  const quests = document.getElementById("questsSection");
  if (!pill) return;

  if (active) {
    pill.textContent = "EVENT LIVE";
    pill.className = "event-pill live-pill";
    winterBoxButton.disabled = false;
    upgradeButton.disabled = false;
    quests.classList.remove("event-locked");
  } else if (new Date() < WINTER_START) {
    pill.textContent = "COMING SOON";
    pill.className = "event-pill";
    winterBoxButton.disabled = true;
    upgradeButton.disabled = true;
    quests.classList.add("event-locked");
  } else {
    pill.textContent = "EVENT ENDED";
    pill.className = "event-pill ended-pill";
    winterBoxButton.disabled = true;
    upgradeButton.disabled = true;
    quests.classList.add("event-locked");
  }
  document.getElementById("upgradeStatus").textContent = `Upgrade owned: ${winterUpgradeCount}`;
}

function localDateKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function refreshDailyQuests() {
  const today = localDateKey();
  if (dailyQuestData.date !== today) {
    dailyQuestData = { date: today, boxes: 0, clicks: 0, claimedBoxes: false, claimedClicks: false };
  }
}

function saveGame() {
  const saveData = {
    money, boxesOpened, inventory, clickValue, snowflakes, winterInventory,
    winterUpgradeCount, totalClicksTowardQuest, clicksSinceSnowflake, dailyQuestData
  };
  localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
}

function loadGame() {
  const saved = localStorage.getItem(SAVE_KEY);
  if (saved) {
    try {
      const data = JSON.parse(saved);
      money = Math.max(0, Number(data.money) || 0);
      boxesOpened = Math.max(0, Number(data.boxesOpened) || 0);
      clickValue = Math.max(1, Number(data.clickValue) || 1);
      inventory = data.inventory && typeof data.inventory === "object" && !Array.isArray(data.inventory) ? data.inventory : {};
      snowflakes = Math.max(0, Number(data.snowflakes) || 0);
      winterInventory = data.winterInventory && typeof data.winterInventory === "object" ? data.winterInventory : {};
      winterUpgradeCount = Math.max(0, Number(data.winterUpgradeCount) || 0);
      totalClicksTowardQuest = Math.max(0, Number(data.totalClicksTowardQuest) || 0);
      clicksSinceSnowflake = Math.max(0, Number(data.clicksSinceSnowflake) || 0);
      if (data.dailyQuestData && typeof data.dailyQuestData === "object") dailyQuestData = data.dailyQuestData;
    } catch (error) {
      console.error("Save loading error:", error);
    }
  }
  refreshDailyQuests();
  updateUI();
  updateCollection();
  updateWinterCollection();
  updateQuestUI();
}

function earnMoney() {
  money += clickValue;
  if (isWinterActive()) {
    totalClicksTowardQuest += clickValue;
    dailyQuestData.clicks += clickValue;
    clicksSinceSnowflake++;
    if (clicksSinceSnowflake >= 10) {
      const earned = Math.floor(clicksSinceSnowflake / 10);
      snowflakes += earned;
      clicksSinceSnowflake %= 10;
      showMessage("❄️ Snowflakes Earned!", `You earned ${earned} Snowflake${earned === 1 ? "" : "s"}!`);
    }
  }
  updateUI();
  updateQuestUI();
  saveGame();
}

document.getElementById("coinButton").addEventListener("click", earnMoney);

function getRandomRarity(luck) {
  const weighted = raritySettings.map((rarity, index) => ({
    name: rarity.name,
    weight: rarity.weight * Math.pow(luck, index * 0.85)
  }));
  let random = Math.random() * weighted.reduce((sum, item) => sum + item.weight, 0);
  for (const item of weighted) {
    random -= item.weight;
    if (random <= 0) return item.name;
  }
  return "Common";
}

function getRandomFood(rarity) {
  const options = foods.filter(food => food.rarity === rarity);
  return options[Math.floor(Math.random() * options.length)] || foods[0];
}

function openBox(boxType) {
  const box = boxes[boxType];
  if (!box) return;
  if (money < box.price) {
    showMessage("❌ Not Enough Money!", `You need $${box.price} to open this box.`);
    return;
  }
  money -= box.price;
  const food = getRandomFood(getRandomRarity(box.luck));
  inventory[food.name] = (inventory[food.name] || 0) + 1;
  boxesOpened++;
  if (isWinterActive()) {
    snowflakes += box.snowflakes;
    dailyQuestData.boxes++;
  }
  showFoodResult(food, box.name, inventory[food.name], false);
  updateUI();
  updateCollection();
  updateQuestUI();
  saveGame();
}

function weightedWinterFood() {
  const total = winterFoods.reduce((sum, food) => sum + food.weight, 0);
  let roll = Math.random() * total;
  for (const food of winterFoods) {
    roll -= food.weight;
    if (roll <= 0) return food;
  }
  return winterFoods[0];
}

function openWinterBox() {
  if (!isWinterActive()) {
    showMessage("❄️ Winter Box Unavailable", "The Winter Box can only be opened during the Winter Event.");
    return;
  }
  if (snowflakes < 75) {
    showMessage("❌ Not Enough Snowflakes!", `You need 75 Snowflakes. You currently have ${snowflakes}.`);
    return;
  }
  snowflakes -= 75;
  const food = weightedWinterFood();
  winterInventory[food.name] = (winterInventory[food.name] || 0) + 1;
  showFoodResult(food, "Winter Box", winterInventory[food.name], true);
  updateUI();
  updateWinterCollection();
  saveGame();
}

function buyWinterUpgrade() {
  if (!isWinterActive()) {
    showMessage("✨ Winter Shop Unavailable", "The Winter Shop is only available during the Winter Event.");
    return;
  }
  if (snowflakes < 100) {
    showMessage("❌ Not Enough Snowflakes!", `You need 100 Snowflakes. You currently have ${snowflakes}.`);
    return;
  }
  snowflakes -= 100;
  clickValue++;

    winterUpgradeCount++;
  showMessage("✨ Upgrade Purchased!", `Your money per click is now $${clickValue}!`);
  updateUI();
  updateEventAvailability();
  saveGame();
}

function claimBoxQuest() {
  if (!isWinterActive()) return;
  refreshDailyQuests();

  if (dailyQuestData.boxes < 3) {
    showMessage("Quest Not Complete", "Open 3 regular food boxes first!");
    return;
  }

  if (dailyQuestData.claimedBoxes) {
    showMessage("Already Claimed", "You already claimed this quest reward today.");
    return;
  }

  dailyQuestData.claimedBoxes = true;
  snowflakes += 40;
  showMessage("🎉 Quest Completed!", "You received 40 Snowflakes!");
  updateUI();
  updateQuestUI();
  saveGame();
}

function claimClickQuest() {
  if (!isWinterActive()) return;
  refreshDailyQuests();

  if (dailyQuestData.clicks < 100) {
    showMessage("Quest Not Complete", "Earn $100 by clicking the coin first!");
    return;
  }

  if (dailyQuestData.claimedClicks) {
    showMessage("Already Claimed", "You already claimed this quest reward today.");
    return;
  }

  dailyQuestData.claimedClicks = true;
  snowflakes += 25;
  showMessage("🎉 Quest Completed!", "You received 25 Snowflakes!");
  updateUI();
  updateQuestUI();
  saveGame();
}

function updateQuestUI() {
  const boxProgress = document.getElementById("boxQuestProgress");
  const clickProgress = document.getElementById("clickQuestProgress");
  const boxClaim = document.getElementById("boxQuestClaim");
  const clickClaim = document.getElementById("clickQuestClaim");

  if (!boxProgress || !clickProgress) return;

  boxProgress.textContent = `${Math.min(dailyQuestData.boxes, 3)}/3`;
  clickProgress.textContent = `$${Math.min(dailyQuestData.clicks, 100)}/$100`;

  if (boxClaim) {
    boxClaim.disabled = dailyQuestData.boxes < 3 || dailyQuestData.claimedBoxes;
    boxClaim.textContent = dailyQuestData.claimedBoxes ? "Claimed" : "Claim 40 ❄️";
  }

  if (clickClaim) {
    clickClaim.disabled = dailyQuestData.clicks < 100 || dailyQuestData.claimedClicks;
    clickClaim.textContent = dailyQuestData.claimedClicks ? "Claimed" : "Claim 25 ❄️";
  }
}

function showFoodResult(food, boxName, quantity, isWinter) {
  const result = document.getElementById("result");
  if (!result) return;

  const rarityClass = food.rarity.toLowerCase();

  result.innerHTML = `
    <div class="result-card ${isWinter ? "winter-result" : ""}">
      <div class="result-box-name">${boxName}</div>
      <div class="result-food-emoji">${food.emoji}</div>
      <h2>${food.name}</h2>
      <div class="rarity rarity-${rarityClass}">${food.rarity}</div>
      <p>You now own: <strong>${quantity}</strong></p>
    </div>
  `;
}

function showMessage(title, message) {
  const result = document.getElementById("result");
  if (!result) return;

  result.innerHTML = `
    <div class="message-card">
      <h2>${title}</h2>
      <p>${message}</p>
    </div>
  `;
}

function updateUI() {
  const moneyElement = document.getElementById("money");
  const boxesElement = document.getElementById("boxesOpened");
  const snowflakesElement = document.getElementById("snowflakes");
  const clickValueElement = document.getElementById("clickValue");

  if (moneyElement) moneyElement.textContent = `$${money.toLocaleString()}`;
  if (boxesElement) boxesElement.textContent = boxesOpened.toLocaleString();
  if (snowflakesElement) snowflakesElement.textContent = snowflakes.toLocaleString();
  if (clickValueElement) clickValueElement.textContent = `$${clickValue}`;

  Object.entries(boxes).forEach(([type, box]) => {
    const button = document.getElementById(type + "Button");
    if (button) {
      button.disabled = money < box.price;
    }
  });

  const winterBoxButton = document.getElementById("winterBoxButton");
  if (winterBoxButton && isWinterActive()) {
    winterBoxButton.disabled = snowflakes < 75;
  }

  const upgradeButton = document.getElementById("upgradeButton");
  if (upgradeButton && isWinterActive()) {
    upgradeButton.disabled = snowflakes < 100;
  }
}

function updateCollection() {
  const collection = document.getElementById("collection");
  if (!collection) return;

  collection.innerHTML = "";

  foods.forEach(food => {
    const quantity = inventory[food.name] || 0;
    const item = document.createElement("div");
    item.className = `collection-item ${quantity > 0 ? "collected" : "not-collected"}`;

    item.innerHTML = `
      <div class="collection-emoji">${quantity > 0 ? food.emoji : "❔"}</div>
      <strong>${quantity > 0 ? food.name : "???"}</strong>
      <span class="rarity rarity-${food.rarity.toLowerCase()}">${food.rarity}</span>
      <small>Owned: ${quantity}</small>
    `;

    collection.appendChild(item);
  });
}

function updateWinterCollection() {
  const collection = document.getElementById("winterCollection");
  if (!collection) return;

  collection.innerHTML = "";

  winterFoods.forEach(food => {
    const quantity = winterInventory[food.name] || 0;
    const item = document.createElement("div");
    item.className = `collection-item winter-collection-item ${quantity > 0 ? "collected" : "not-collected"}`;

    item.innerHTML = `
      <div class="collection-emoji">${quantity > 0 ? food.emoji : "❔"}</div>
      <strong>${quantity > 0 ? food.name : "???"}</strong>
      <span class="rarity rarity-${food.rarity.toLowerCase()}">${food.rarity}</span>
      <small>Owned: ${quantity}</small>
    `;

    collection.appendChild(item);
  });
}

// =====================================
// BUTTON CONNECTIONS
// =====================================

document.getElementById("basicButton")?.addEventListener("click", () => openBox("basic"));
document.getElementById("premiumButton")?.addEventListener("click", () => openBox("premium"));
document.getElementById("legendaryButton")?.addEventListener("click", () => openBox("legendary"));

document.getElementById("winterBoxButton")?.addEventListener("click", openWinterBox);
document.getElementById("upgradeButton")?.addEventListener("click", buyWinterUpgrade);

document.getElementById("boxQuestClaim")?.addEventListener("click", claimBoxQuest);
document.getElementById("clickQuestClaim")?.addEventListener("click", claimClickQuest);

// =====================================
// INITIALIZATION
// =====================================

loadGame();
updateCountdowns();

setInterval(() => {
  updateCountdowns();
  refreshDailyQuests();
  updateQuestUI();
}, 1000);

setInterval(saveGame, 10000);

window.addEventListener("beforeunload", saveGame);