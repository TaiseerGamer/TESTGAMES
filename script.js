// =====================================
// FOOD BOX SIMULATOR v0.0.3 — CHRISTMAS EVENT
// THE WINTER EVENT - BUG FIX
// =====================================

"use strict";

const WINTER_START = new Date("2026-12-19T12:00:00-05:00");
const WINTER_END = new Date("2027-01-02T12:00:00-05:00");
const CHRISTMAS_UPDATE_START = new Date("2026-12-26T12:00:00-05:00");
const SAVE_KEY = "foodBoxSimulatorSave";
const CHRISTMAS_END = WINTER_END;

let money = 0;
let boxesOpened = 0;
let inventory = {};
let clickValue = 1;
let snowflakes = 0;
let winterInventory = {};
let winterUpgradeCount = 0;
let candyCanes = 0;
let christmasInventory = {};
let clicksSinceCandyCane = 0;
let christmasClickUpgradeCount = 0;
let christmasLuckLevel = 0;
let christmasDailyRewardDate = "";
let christmasQuestData = { date: "", boxes: 0, clicks: 0, claimedBoxes: false, claimedClicks: false };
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

const christmasFoods = [
  { name: "Candy Cane Cookie", emoji: "🍪🍬", rarity: "Common", weight: 30 },
  { name: "Mint Chocolate", emoji: "🍫", rarity: "Common", weight: 25 },
  { name: "Christmas Pudding", emoji: "🍮", rarity: "Uncommon", weight: 18 },
  { name: "Peppermint Cocoa", emoji: "☕🍬", rarity: "Uncommon", weight: 12 },
  { name: "Reindeer Cupcake", emoji: "🧁🦌", rarity: "Rare", weight: 7 },
  { name: "Snow Globe Donut", emoji: "🍩❄️", rarity: "Rare", weight: 4 },
  { name: "Holiday Macaron", emoji: "🍬🎄", rarity: "Epic", weight: 2 },
  { name: "Golden Gingerbread", emoji: "🍪✨", rarity: "Epic", weight: 1.2 },
  { name: "Santa's Feast", emoji: "🍱🎅", rarity: "Legendary", weight: 0.65 },
  { name: "Star of Christmas", emoji: "🌟🎄", rarity: "Mythic", weight: 0.15 }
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

function isChristmasActive() {
  const now = new Date();
  return now >= CHRISTMAS_UPDATE_START && now < CHRISTMAS_END;
}

function rarityClass(rarity) {
  return rarity === "Legendary" ? "legendary-text" : rarity.toLowerCase();
}

function rarityBorderClass(rarity) {
  return rarity.toLowerCase() + "-border";
}

function updateOneCountdown(prefix, target, liveText, beforeText, endedAt = null) {
  const now = new Date();
  const status = document.getElementById(prefix + "Status");
  const countdown = document.getElementById(prefix + "Countdown");
  if (!status || !countdown) return;

  if (endedAt && now >= endedAt) {
    status.textContent = prefix === "christmas" ? "THE CHRISTMAS EVENT HAS ENDED" : "THE WINTER EVENT HAS ENDED";
    status.classList.add("event-live");
    countdown.innerHTML = '<div class="countdown-live">EVENT ENDED</div>';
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
  const diff = target.getTime() - now.getTime();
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
  updateOneCountdown("christmas", CHRISTMAS_UPDATE_START, "THE CHRISTMAS EVENT IS LIVE!", "The Christmas Event starts in:", CHRISTMAS_END);
  updateEventAvailability();
}

function updateEventAvailability() {
  const active = isWinterActive();
  const pill = document.getElementById("winterAvailability");
  const winterBoxButton = document.getElementById("winterBoxButton");
  const upgradeButton = document.getElementById("upgradeButton");
  const quests = document.getElementById("questsSection");

  if (pill) {
    if (active) {
      pill.textContent = "EVENT LIVE";
      pill.className = "event-pill live-pill";
    } else if (new Date() < WINTER_START) {
      pill.textContent = "COMING SOON";
      pill.className = "event-pill";
    } else {
      pill.textContent = "EVENT ENDED";
      pill.className = "event-pill ended-pill";
    }
  }

  if (winterBoxButton) winterBoxButton.disabled = !active || snowflakes < 75;
  if (upgradeButton) upgradeButton.disabled = !active || snowflakes < 100;
  if (quests) quests.classList.toggle("event-locked", !active);

  const upgradeStatus = document.getElementById("upgradeStatus");
  if (upgradeStatus) upgradeStatus.textContent = `Upgrade owned: ${winterUpgradeCount}`;
  updateQuestUI();
}

function updateChristmasAvailability() {
  const active = isChristmasActive();
  const pill = document.getElementById("christmasAvailability");
  if (pill) {
    if (active) {
      pill.textContent = "EVENT LIVE";
      pill.className = "event-pill christmas-live-pill";
    } else if (new Date() < CHRISTMAS_UPDATE_START) {
      pill.textContent = "COMING SOON";
      pill.className = "event-pill";
    } else {
      pill.textContent = "EVENT ENDED";
      pill.className = "event-pill ended-pill";
    }
  }
  const boxButton = document.getElementById("christmasBoxButton");
  const clickButton = document.getElementById("christmasClickUpgradeButton");
  const luckButton = document.getElementById("christmasLuckButton");
  const dailyButton = document.getElementById("christmasDailyRewardButton");
  const quests = document.getElementById("christmasQuestsSection");
  if (boxButton) boxButton.disabled = !active || candyCanes < 60;
  if (clickButton) clickButton.disabled = !active || candyCanes < 120;
  if (luckButton) {
    const nextLuckCost = 90 * (christmasLuckLevel + 1);
    luckButton.textContent = christmasLuckLevel >= 5 ? "MAX LEVEL" : `${nextLuckCost} 🍬`;
    luckButton.disabled = !active || candyCanes < nextLuckCost || christmasLuckLevel >= 5;
  }
  if (dailyButton) dailyButton.disabled = !active || christmasDailyRewardDate === localDateKey();
  if (quests) quests.classList.toggle("event-locked", !active);
  const clickStatus = document.getElementById("christmasClickUpgradeStatus");
  const luckStatus = document.getElementById("christmasLuckStatus");
  const dailyStatus = document.getElementById("christmasDailyRewardStatus");
  if (clickStatus) clickStatus.textContent = `Purchased: ${christmasClickUpgradeCount}`;
  if (luckStatus) luckStatus.textContent = `Luck level: ${christmasLuckLevel} / 5`;
  if (dailyStatus) dailyStatus.textContent = christmasDailyRewardDate === localDateKey() ? "Today's gift claimed! Come back tomorrow." : "One gift per day.";
  updateChristmasQuestUI();
}

function localDateKey() {
  // Use the player's local calendar date for daily quest resets.
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function refreshDailyQuests() {
  const today = localDateKey();
  if (!dailyQuestData || dailyQuestData.date !== today) {
    dailyQuestData = { date: today, boxes: 0, clicks: 0, claimedBoxes: false, claimedClicks: false };
  }
  if (!christmasQuestData || christmasQuestData.date !== today) {
    christmasQuestData = { date: today, boxes: 0, clicks: 0, claimedBoxes: false, claimedClicks: false };
  }
}

function saveGame() {
  const saveData = {
    money, boxesOpened, inventory, clickValue, snowflakes, winterInventory,
    winterUpgradeCount, clicksSinceSnowflake, dailyQuestData,
    candyCanes, christmasInventory, clicksSinceCandyCane, christmasClickUpgradeCount,
    christmasLuckLevel, christmasDailyRewardDate, christmasQuestData
  };
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
  } catch (error) {
    console.error("Could not save game:", error);
  }
}

function loadGame() {
  try {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      const data = JSON.parse(saved);
      money = Math.max(0, Number(data.money) || 0);
      boxesOpened = Math.max(0, Number(data.boxesOpened) || 0);
      clickValue = Math.max(1, Number(data.clickValue) || 1);
      inventory = data.inventory && typeof data.inventory === "object" && !Array.isArray(data.inventory) ? data.inventory : {};
      snowflakes = Math.max(0, Number(data.snowflakes) || 0);
      winterInventory = data.winterInventory && typeof data.winterInventory === "object" && !Array.isArray(data.winterInventory) ? data.winterInventory : {};
      winterUpgradeCount = Math.max(0, Number(data.winterUpgradeCount) || 0);
      clicksSinceSnowflake = Math.max(0, Number(data.clicksSinceSnowflake) || 0);
      candyCanes = Math.max(0, Number(data.candyCanes) || 0);
      christmasInventory = data.christmasInventory && typeof data.christmasInventory === "object" && !Array.isArray(data.christmasInventory) ? data.christmasInventory : {};
      clicksSinceCandyCane = Math.max(0, Number(data.clicksSinceCandyCane) || 0);
      christmasClickUpgradeCount = Math.max(0, Number(data.christmasClickUpgradeCount) || 0);
      christmasLuckLevel = Math.min(5, Math.max(0, Number(data.christmasLuckLevel) || 0));
      christmasDailyRewardDate = String(data.christmasDailyRewardDate || "");
      if (data.christmasQuestData && typeof data.christmasQuestData === "object") {
        christmasQuestData = {
          date: String(data.christmasQuestData.date || ""),
          boxes: Math.max(0, Number(data.christmasQuestData.boxes) || 0),
          clicks: Math.max(0, Number(data.christmasQuestData.clicks) || 0),
          claimedBoxes: Boolean(data.christmasQuestData.claimedBoxes),
          claimedClicks: Boolean(data.christmasQuestData.claimedClicks)
        };
      }
      if (data.dailyQuestData && typeof data.dailyQuestData === "object") {
        dailyQuestData = {
          date: String(data.dailyQuestData.date || ""),
          boxes: Math.max(0, Number(data.dailyQuestData.boxes) || 0),
          clicks: Math.max(0, Number(data.dailyQuestData.clicks) || 0),
          claimedBoxes: Boolean(data.dailyQuestData.claimedBoxes),
          claimedClicks: Boolean(data.dailyQuestData.claimedClicks)
        };
      }
    }
  } catch (error) {
    console.error("Save loading error:", error);
  }

  refreshDailyQuests();
  updateUI();
  updateCollection();
  updateWinterCollection();
  updateChristmasCollection();
  updateEventAvailability();
  updateChristmasAvailability();
}

function earnMoney() {
  money += clickValue;

  if (isWinterActive()) {
    dailyQuestData.clicks += clickValue;
    clicksSinceSnowflake++;
    if (clicksSinceSnowflake >= 10) {
      const earned = Math.floor(clicksSinceSnowflake / 10);
      snowflakes += earned;
      clicksSinceSnowflake %= 10;
      showMessage("❄️ Snowflakes Earned!", `You earned ${earned} Snowflake${earned === 1 ? "" : "s"}!`);
    }
  }
  if (isChristmasActive()) {
    christmasQuestData.clicks += clickValue;
    clicksSinceCandyCane++;
    if (clicksSinceCandyCane >= 8) {
      const earned = Math.floor(clicksSinceCandyCane / 8);
      candyCanes += earned;
      clicksSinceCandyCane %= 8;
      showMessage("🍬 Candy Canes Earned!", `You earned ${earned} Candy Cane${earned === 1 ? "" : "s"}!`);
    }
  }

  updateUI();
  updateQuestUI();
  updateChristmasAvailability();
  saveGame();
}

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
  if (isChristmasActive()) {
    const candyReward = boxType === "basic" ? 4 : boxType === "premium" ? 7 : 12;
    candyCanes += candyReward;
    christmasQuestData.boxes++;
  }

  showFoodResult(food, box.name, inventory[food.name], false);
  updateUI();
  updateCollection();
  updateQuestUI();
  updateChristmasAvailability();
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
  saveGame();
}

function weightedChristmasFood() {
  const luckMultiplier = 1 + christmasLuckLevel * 0.18;
  const total = christmasFoods.reduce((sum, food) => {
    const rarityIndex = ["Common", "Uncommon", "Rare", "Epic", "Legendary", "Mythic"].indexOf(food.rarity);
    return sum + food.weight * Math.pow(luckMultiplier, Math.max(0, rarityIndex));
  }, 0);
  let roll = Math.random() * total;
  for (const food of christmasFoods) {
    const rarityIndex = ["Common", "Uncommon", "Rare", "Epic", "Legendary", "Mythic"].indexOf(food.rarity);
    roll -= food.weight * Math.pow(luckMultiplier, Math.max(0, rarityIndex));
    if (roll <= 0) return food;
  }
  return christmasFoods[0];
}

function openChristmasBox() {
  if (!isChristmasActive()) {
    showMessage("🎄 Christmas Box Unavailable", "The Christmas Box is available only during the Christmas Event.");
    return;
  }
  if (candyCanes < 60) {
    showMessage("🍬 Not Enough Candy Canes!", `You need 60 Candy Canes. You currently have ${candyCanes}.`);
    return;
  }
  candyCanes -= 60;
  const food = weightedChristmasFood();
  christmasInventory[food.name] = (christmasInventory[food.name] || 0) + 1;
  showFoodResult(food, "Christmas Box", christmasInventory[food.name], true);
  updateUI();
  updateChristmasCollection();
  updateChristmasAvailability();
  saveGame();
}

function buyChristmasClickUpgrade() {
  if (!isChristmasActive()) return;
  if (candyCanes < 120) {
    showMessage("🍬 Not Enough Candy Canes!", "You need 120 Candy Canes for this upgrade.");
    return;
  }
  candyCanes -= 120;
  clickValue += 2;
  christmasClickUpgradeCount++;
  showMessage("✨ Festive Upgrade Purchased!", `You now earn $${clickValue} per click.`);
  updateUI();
  updateChristmasAvailability();
  saveGame();
}

function buyChristmasLuckUpgrade() {
  if (!isChristmasActive()) return;
  if (christmasLuckLevel >= 5) {
    showMessage("🍀 Maximum Luck Reached", "Your Holiday Luck is already at the maximum level.");
    return;
  }
  const cost = 90 * (christmasLuckLevel + 1);
  if (candyCanes < cost) {
    showMessage("🍬 Not Enough Candy Canes!", `You need ${cost} Candy Canes for the next level.`);
    return;
  }
  candyCanes -= cost;
  christmasLuckLevel++;
  showMessage("🍀 Holiday Luck Upgraded!", `Your Christmas Box luck is now level ${christmasLuckLevel} / 5.`);
  updateUI();
  updateChristmasAvailability();
  saveGame();
}

function claimChristmasDailyReward() {
  if (!isChristmasActive()) return;
  const today = localDateKey();
  if (christmasDailyRewardDate === today) {
    showMessage("🎅 Daily Gift Already Claimed", "Come back tomorrow for another Christmas gift!");
    return;
  }
  christmasDailyRewardDate = today;
  candyCanes += 25;
  showMessage("🎁 Daily Christmas Gift!", "You received 25 Candy Canes!");
  updateUI();
  updateChristmasAvailability();
  saveGame();
}

function claimChristmasQuest(type) {
  if (!isChristmasActive()) return;
  refreshDailyQuests();
  if (type === "boxes" && christmasQuestData.boxes >= 2 && !christmasQuestData.claimedBoxes) {
    christmasQuestData.claimedBoxes = true;
    candyCanes += 30;
  } else if (type === "clicks" && christmasQuestData.clicks >= 150 && !christmasQuestData.claimedClicks) {
    christmasQuestData.claimedClicks = true;
    candyCanes += 20;
  } else {
    showMessage("🎯 Christmas Quest Not Ready", "Complete the challenge before claiming its Candy Cane reward.");
    return;
  }
  showMessage("🎉 Christmas Quest Complete!", "Your Candy Canes have been added!");
  updateUI();
  updateChristmasQuestUI();
  updateChristmasAvailability();
  saveGame();
}

function updateChristmasQuestUI() {
  const boxProgress = document.getElementById("christmasQuestBoxesProgress");
  const clickProgress = document.getElementById("christmasQuestClicksProgress");
  const boxClaim = document.getElementById("christmasQuestBoxesClaim");
  const clickClaim = document.getElementById("christmasQuestClicksClaim");
  const active = isChristmasActive();
  if (boxProgress) boxProgress.textContent = `${Math.min(christmasQuestData.boxes, 2)} / 2`;
  if (clickProgress) clickProgress.textContent = `${Math.min(christmasQuestData.clicks, 150)} / 150`;
  if (boxClaim) {
    boxClaim.disabled = !active || christmasQuestData.boxes < 2 || christmasQuestData.claimedBoxes;
    boxClaim.textContent = christmasQuestData.claimedBoxes ? "Claimed ✓" : "Claim 30 🍬";
  }
  if (clickClaim) {
    clickClaim.disabled = !active || christmasQuestData.clicks < 150 || christmasQuestData.claimedClicks;
    clickClaim.textContent = christmasQuestData.claimedClicks ? "Claimed ✓" : "Claim 20 🍬";
  }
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

// Called by the HTML quest buttons.
function claimQuest(type) {
  if (type === "boxes") claimBoxQuest();
  if (type === "clicks") claimClickQuest();
}

function updateQuestUI() {
  const boxProgress = document.getElementById("questBoxesProgress");
  const clickProgress = document.getElementById("questClicksProgress");
  const boxClaim = document.getElementById("questBoxesClaim");
  const clickClaim = document.getElementById("questClicksClaim");
  const active = isWinterActive();

  if (boxProgress) boxProgress.textContent = `${Math.min(dailyQuestData.boxes, 3)} / 3`;
  if (clickProgress) clickProgress.textContent = `${Math.min(dailyQuestData.clicks, 100)} / 100`;

  if (boxClaim) {
    boxClaim.disabled = !active || dailyQuestData.boxes < 3 || dailyQuestData.claimedBoxes;
    boxClaim.textContent = dailyQuestData.claimedBoxes ? "Claimed" : "Claim 40 ❄️";
  }
  if (clickClaim) {
    clickClaim.disabled = !active || dailyQuestData.clicks < 100 || dailyQuestData.claimedClicks;
    clickClaim.textContent = dailyQuestData.claimedClicks ? "Claimed" : "Claim 25 ❄️";
  }
}

function showFoodResult(food, boxName, quantity, isWinter) {
  const result = document.getElementById("result");
  if (!result) return;

  result.innerHTML = `
    <div class="result-card ${isWinter ? "winter-result" : ""}">
      <div class="result-food">${food.emoji}</div>
      <div class="result-name">${food.name}</div>
      <div class="result-rarity ${rarityClass(food.rarity)}">${food.rarity}</div>
      <p class="result-owned">${boxName} • Owned: ${quantity}</p>
    </div>
  `;
}

function showMessage(title, message) {
  const result = document.getElementById("result");
  if (!result) return;
  result.innerHTML = `<div class="message-card"><h3>${title}</h3><p>${message}</p></div>`;
}

function updateUI() {
  const moneyElement = document.getElementById("money");
  const boxesElement = document.getElementById("boxCount");
  const foodElement = document.getElementById("foodCount");
  const snowflakesElement = document.getElementById("snowflakes");
  const candyCanesElement = document.getElementById("candyCanes");
  const clickValueElement = document.getElementById("clickValue");

  if (moneyElement) moneyElement.textContent = `$${money.toLocaleString()}`;
  if (boxesElement) boxesElement.textContent = boxesOpened.toLocaleString();
  if (foodElement) foodElement.textContent = foods.filter(food => (inventory[food.name] || 0) > 0).length;
  if (snowflakesElement) snowflakesElement.textContent = snowflakes.toLocaleString();
  if (candyCanesElement) candyCanesElement.textContent = candyCanes.toLocaleString();
  if (clickValueElement) clickValueElement.textContent = clickValue.toLocaleString();

  document.querySelectorAll(".box-card button").forEach((button, index) => {
    const type = ["basic", "premium", "legendary"][index];
    if (type) button.disabled = money < boxes[type].price;
  });

  const active = isWinterActive();
  const winterBoxButton = document.getElementById("winterBoxButton");
  const upgradeButton = document.getElementById("upgradeButton");
  if (winterBoxButton) winterBoxButton.disabled = !active || snowflakes < 75;
  if (upgradeButton) upgradeButton.disabled = !active || snowflakes < 100;

  updateQuestUI();
  updateChristmasAvailability();
}

function renderCollection(containerId, foodList, ownedItems, isWinter = false) {
  const collection = document.getElementById(containerId);
  if (!collection) return;

  collection.innerHTML = "";
  foodList.forEach(food => {
    const quantity = Number(ownedItems[food.name]) || 0;
    const collected = quantity > 0;
    const item = document.createElement("div");
    item.className = `food-card ${rarityBorderClass(food.rarity)} ${isWinter ? "winter-food-card" : ""}`;
    item.innerHTML = `
      <div class="food-icon">${collected ? food.emoji : "❔"}</div>
      <h3>${collected ? food.name : "???"}</h3>
      <p class="${rarityClass(food.rarity)}">${food.rarity}</p>
      <p class="quantity">Owned: ${quantity}</p>
    `;
    collection.appendChild(item);
  });
}

function updateCollection() {
  renderCollection("foodCollection", foods, inventory, false);
}

function updateWinterCollection() {
  renderCollection("winterCollection", winterFoods, winterInventory, true);
}

function updateChristmasCollection() {
  renderCollection("christmasCollection", christmasFoods, christmasInventory, true);
}

function resetGame() {
  const confirmed = window.confirm("Reset all Food Box Simulator progress? This cannot be undone.");
  if (!confirmed) return;

  money = 0;
  boxesOpened = 0;
  inventory = {};
  clickValue = 1;
  snowflakes = 0;
  winterInventory = {};
  winterUpgradeCount = 0;
  clicksSinceSnowflake = 0;
  candyCanes = 0;
  christmasInventory = {};
  clicksSinceCandyCane = 0;
  christmasClickUpgradeCount = 0;
  christmasLuckLevel = 0;
  christmasDailyRewardDate = "";
  christmasQuestData = { date: localDateKey(), boxes: 0, clicks: 0, claimedBoxes: false, claimedClicks: false };
  dailyQuestData = { date: localDateKey(), boxes: 0, clicks: 0, claimedBoxes: false, claimedClicks: false };

  try {
    localStorage.removeItem(SAVE_KEY);
  } catch (error) {
    console.error("Could not clear saved game:", error);
  }

  const result = document.getElementById("result");
  if (result) result.innerHTML = "<p>Game reset. Open a box to discover a food!</p>";
  updateUI();
  updateCollection();
  updateWinterCollection();
  updateChristmasCollection();
  updateEventAvailability();
  updateChristmasAvailability();
  saveGame();
}

function initializeGame() {
  document.getElementById("coinButton")?.addEventListener("click", earnMoney);
  document.getElementById("resetButton")?.addEventListener("click", resetGame);
  loadGame();
  updateCountdowns();

  window.setInterval(() => {
    refreshDailyQuests();
    updateCountdowns();
    updateUI();
    updateChristmasAvailability();
  }, 1000);

  window.setInterval(saveGame, 10000);
  window.addEventListener("beforeunload", saveGame);
}

initializeGame();