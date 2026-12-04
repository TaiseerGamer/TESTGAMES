const RARITIES = [
  { name: "Common", color: "#b8c0cc", foods: [["🍞", "Bread"], ["🍎", "Apple"], ["🥕", "Carrot"], ["🍌", "Banana"]] },
  { name: "Rare", color: "#4aa8ff", foods: [["🍔", "Burger"], ["🍕", "Pizza"], ["🌮", "Taco"], ["🍩", "Donut"]] },
  { name: "Epic", color: "#c06bff", foods: [["🍣", "Sushi"], ["🍜", "Ramen"], ["🥞", "Pancakes"]] },
  { name: "Legendary", color: "#ffb020", foods: [["🦞", "Lobster"], ["🎂", "Cake"], ["🥩", "Steak"]] },
];

// odds are percentages, in the same order as RARITIES
const BOXES = [
  { name: "📦 Basic Box", price: 25, odds: [75, 20, 4, 1] },
  { name: "🎁 Super Box", price: 100, odds: [45, 38, 13, 4] },
  { name: "👑 Golden Box", price: 500, odds: [10, 40, 35, 15] },
];

// money back when you get a food you already own
const DUPLICATE_REFUND = [5, 15, 50, 200];
const SAVE_KEY = "snackStashSave";
const $ = (id) => document.getElementById(id);
const fresh = () => ({ money: 0, level: 1, owned: {} });

let state = fresh();
try {
  state = { ...state, ...JSON.parse(localStorage.getItem(SAVE_KEY)) };
} catch (e) { /* no saved game available */ }

const upgradeCost = () => Math.round(50 * Math.pow(1.8, state.level - 1));

function save() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
}

function update() {
  $("money").textContent = state.money.toLocaleString("en-US");
  $("perClick").textContent = state.level;
  $("upgrade").textContent = `Upgrade coin ($${upgradeCost().toLocaleString("en-US")})`;
  $("upgrade").disabled = state.money < upgradeCost();
  document.querySelectorAll("[data-box]").forEach((button) => {
    button.disabled = state.money < BOXES[button.dataset.box].price;
  });
  save();
}

function drawCollection() {
  let found = 0;
  let total = 0;
  $("collection").innerHTML = RARITIES.map((rarity) => {
    const items = rarity.foods.map(([icon, name]) => {
      const count = state.owned[name] || 0;
      total++;
      if (count) found++;
      return count
        ? `<div class="item"><span>${icon}</span>${name}<br>x${count}</div>`
        : `<div class="item locked"><span>❓</span>???</div>`;
    }).join("");
    return `<div class="group" style="--c:${rarity.color}"><h3>${rarity.name}</h3><div class="items">${items}</div></div>`;
  }).join("");
  $("progress").textContent = `${found}/${total}`;
}

function rollRarity(odds) {
  let roll = Math.random() * 100;
  for (let i = 0; i < odds.length; i++) {
    roll -= odds[i];
    if (roll < 0) return i;
  }
  return odds.length - 1;
}

function openBox(box) {
  if (state.money < box.price) return;
  state.money -= box.price;

  const tier = rollRarity(box.odds);
  const rarity = RARITIES[tier];
  const [icon, name] = rarity.foods[Math.floor(Math.random() * rarity.foods.length)];
  const duplicate = Boolean(state.owned[name]);
  state.owned[name] = (state.owned[name] || 0) + 1;
  if (duplicate) state.money += DUPLICATE_REFUND[tier];

  $("card").style.setProperty("--c", rarity.color);
  $("resultIcon").textContent = icon;
  $("resultName").textContent = name;
  $("resultRarity").textContent = rarity.name;
  $("resultNote").textContent = duplicate ? `Duplicate! +$${DUPLICATE_REFUND[tier]} back` : "✨ New food unlocked!";
  $("modal").hidden = false;
  $("close").focus();

  drawCollection();
  update();
}

BOXES.forEach((box, i) => {
  const div = document.createElement("div");
  div.className = "box";
  const odds = box.odds.map((o, t) => `<span style="color:${RARITIES[t].color}">${RARITIES[t].name} ${o}%</span>`).join(" · ");
  div.innerHTML = `<h3>${box.name}</h3><p class="odds">${odds}</p><button class="btn" data-box="${i}">Open ($${box.price})</button>`;
  div.querySelector("button").addEventListener("click", () => openBox(box));
  $("boxes").appendChild(div);
});

$("coin").addEventListener("click", () => {
  state.money += state.level;
  update();
});

$("upgrade").addEventListener("click", () => {
  if (state.money < upgradeCost()) return;
  state.money -= upgradeCost();
  state.level++;
  update();
});

$("close").addEventListener("click", () => { $("modal").hidden = true; });

$("reset").addEventListener("click", () => {
  if (!confirm("Delete all your money and foods?")) return;
  state = fresh();
  drawCollection();
  update();
});

drawCollection();
update();