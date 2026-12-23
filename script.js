// Foods: regular ones come from every normal box. winter/xmas ones only from event boxes.
const RARITIES = [
  { name: "Common", color: "#b8c0cc",
    foods: [["🍞", "Bread"], ["🍎", "Apple"], ["🥕", "Carrot"], ["🍌", "Banana"]],
    winter: [["☕", "Hot Cocoa"], ["🍲", "Warm Stew"]], xmas: [["🥛", "Eggnog"], ["🍬", "Candy Cane"]] },
  { name: "Rare", color: "#4aa8ff",
    foods: [["🍔", "Burger"], ["🍕", "Pizza"], ["🌮", "Taco"], ["🍩", "Donut"]],
    winter: [["🍪", "Gingerbread Cookie"], ["🧇", "Waffles"]], xmas: [["🧁", "Frosted Cupcake"], ["🌰", "Roasted Chestnuts"]] },
  { name: "Epic", color: "#c06bff",
    foods: [["🍣", "Sushi"], ["🍜", "Ramen"], ["🥞", "Pancakes"]],
    winter: [["🧀", "Cheese Fondue"]], xmas: [["🍗", "Roast Turkey"]] },
  { name: "Legendary", color: "#ffb020",
    foods: [["🦞", "Lobster"], ["🎂", "Cake"], ["🥩", "Steak"]],
    winter: [["🍧", "Snow Cone"]], xmas: [["🍰", "Yule Log Cake"]] },
];

// odds are percentages in RARITIES order. pool/from: event boxes need that event phase.
const BOXES = [
  { name: "📦 Basic Box", price: 25, odds: [75, 20, 4, 1] },
  { name: "🎁 Super Box", price: 100, odds: [45, 38, 13, 4] },
  { name: "❄️ Winter Box", price: 250, odds: [30, 40, 22, 8], pool: "winter", from: 1, tag: "Winter Event" },
  { name: "👑 Golden Box", price: 500, odds: [10, 40, 35, 15] },
  { name: "🎄 Christmas Box", price: 750, odds: [8, 32, 40, 20], pool: "xmas", from: 2, tag: "Event Part 2" },
];

// Event times (EST = UTC-5, so 12:00 PM EST = 17:00 UTC)
const T = {
  winterStart: Date.UTC(2026, 11, 19, 17, 0, 0),
  xmasStart: Date.UTC(2026, 11, 26, 17, 0, 0),
  end: Date.UTC(2027, 0, 2, 17, 0, 0),
};
// 0 = before winter, 1 = winter (part 1), 2 = christmas (part 2), 3 = ended
const phase = (now = Date.now()) => now < T.winterStart ? 0 : now < T.xmasStart ? 1 : now < T.end ? 2 : 3;

const DUPLICATE_REFUND = [5, 15, 50, 200];
const SAVE_KEY = "snackStashSave";
const $ = (id) => document.getElementById(id);
const fresh = () => ({ money: 0, level: 1, owned: {}, taps: 0, auto: 0, opened: 0 });
const LUCKY_CHANCE = 0.05; // 5% of taps are lucky and pay x5
const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 });
const num = (n) => (n >= 10000 ? compact.format(n) : n.toLocaleString("en-US"));

let state = fresh();
try {
  state = { ...state, ...JSON.parse(localStorage.getItem(SAVE_KEY)) };
} catch (e) { /* no saved game available */ }

const upgradeCost = () => Math.round(50 * Math.pow(1.8, state.level - 1));
const autoCost = () => Math.round(100 * Math.pow(1.5, state.auto));
const boxOpen = (box) => !box.pool || (phase() >= box.from && phase() < 3);

function save() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
}

function update() {
  $("money").textContent = num(state.money);
  $("perClick").textContent = state.level;
  $("taps").textContent = state.taps.toLocaleString("en-US");
  $("upgrade").textContent = `Upgrade coin ($${num(upgradeCost())})`;
  $("auto").textContent = `Auto Tapper Lv.${state.auto} ($${num(autoCost())})`;
  $("auto").disabled = state.money < autoCost();
  $("perSec").textContent = num(state.auto);
  $("opened").textContent = num(state.opened);
  $("upgrade").disabled = state.money < upgradeCost();
  document.querySelectorAll("[data-box]").forEach((button) => {
    const box = BOXES[button.dataset.box];
    const open = boxOpen(box);
    button.disabled = !open || state.money < box.price;
    button.closest(".box").classList.toggle("off", !open);
    const status = button.parentElement.querySelector(".status");
    if (status) status.textContent = open ? "" : phase() === 3 ? "Event ended" : box.from === 1 ? "Unlocks 19 Dec, 12:00 PM EST" : "Unlocks 26 Dec, 12:00 PM EST";
  });
  save();
}

function drawCollection() {
  let found = 0;
  let total = 0;
  $("collection").innerHTML = RARITIES.map((rarity) => {
    const list = [
      ...rarity.foods.map((f) => [...f, 0]),
      ...rarity.winter.map((f) => [...f, 1]),
      ...rarity.xmas.map((f) => [...f, 2]),
    ];
    const items = list.map(([icon, name, from]) => {
      const count = state.owned[name] || 0;
      if (from && !count && phase() < from) return ""; // event food not revealed yet
      total++;
      if (count) found++;
      const cls = from ? "item ev" : "item";
      return count
        ? `<div class="${cls}"><span>${icon}</span>${name}<br>x${count}</div>`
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
  if (!boxOpen(box) || state.money < box.price) return;
  state.money -= box.price;
  state.opened++;

  const tier = rollRarity(box.odds);
  const rarity = RARITIES[tier];
  const pool = rarity[box.pool || "foods"];
  const [icon, name] = pool[Math.floor(Math.random() * pool.length)];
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
  div.className = "box" + (box.pool ? ` event ${box.pool}` : "");
  const odds = box.odds.map((o, t) => `<span style="color:${RARITIES[t].color}">${RARITIES[t].name} ${o}%</span>`).join(" · ");
  const tag = box.tag ? `<span class="tag">${box.tag}</span>` : "";
  div.innerHTML = `<h3>${box.name}${tag}</h3><p class="odds">${odds}</p><button class="btn" data-box="${i}">Open ($${box.price})</button><p class="status"></p>`;
  div.querySelector("button").addEventListener("click", () => openBox(box));
  $("boxes").appendChild(div);
});

$("coin").addEventListener("click", (e) => {
  const lucky = Math.random() < LUCKY_CHANCE;
  const gain = state.level * (lucky ? 5 : 1);
  state.money += gain;
  state.taps++;
  const f = document.createElement("div");
  f.className = "float" + (lucky ? " lucky" : "");
  f.textContent = (lucky ? "🍀 LUCKY +$" : "+$") + num(gain);
  // keyboard clicks have no coordinates, so fall back to the coin's centre
  const r = $("coin").getBoundingClientRect();
  f.style.left = (e.clientX || r.left + r.width / 2) - 20 + "px";
  f.style.top = (e.clientY || r.top + r.height / 2) - 20 + "px";
  document.body.appendChild(f);
  setTimeout(() => f.remove(), 800);
  update();
});

$("upgrade").addEventListener("click", () => {
  if (state.money < upgradeCost()) return;
  state.money -= upgradeCost();
  state.level++;
  update();
});

$("auto").addEventListener("click", () => {
  if (state.money < autoCost()) return;
  state.money -= autoCost();
  state.auto++;
  update();
});

// Auto Tapper pays out once per second
setInterval(() => {
  if (state.auto > 0) { state.money += state.auto; update(); }
}, 1000);

$("close").addEventListener("click", () => { $("modal").hidden = true; });

$("reset").addEventListener("click", () => {
  if (!confirm("Delete all your money and foods?")) return;
  state = fresh();
  drawCollection();
  update();
});

// ---- Winter event banner ----
function fmt(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const p = (n) => String(n).padStart(2, "0");
  return `${Math.floor(s / 86400)}d ${p(Math.floor(s % 86400 / 3600))}h ${p(Math.floor(s % 3600 / 60))}m ${p(s % 60)}s`;
}

for (let i = 0; i < 26; i++) {
  const flake = document.createElement("span");
  flake.textContent = "❄";
  flake.style.left = Math.random() * 100 + "%";
  flake.style.fontSize = 10 + Math.random() * 14 + "px";
  flake.style.animationDuration = 8 + Math.random() * 10 + "s";
  flake.style.animationDelay = -Math.random() * 18 + "s";
  $("snow").appendChild(flake);
}

let lastPhase = -1;
function tick() {
  const now = Date.now();
  const p = phase(now);
  const box = $("winter");
  box.classList.toggle("live", p === 1 || p === 2);
  box.classList.toggle("ended", p === 3);
  $("snow").hidden = !(p === 1 || p === 2);

  if (p === 0) {
    $("wLabel").textContent = "starts in";
    $("wTime").textContent = fmt(T.winterStart - now);
    $("wPart2").textContent = "🎄 Part 2 (Christmas Event) starts 26 Dec, 12:00 PM EST";
  } else if (p === 1) {
    $("wLabel").textContent = "is live! Ends in";
    $("wTime").textContent = fmt(T.end - now);
    $("wPart2").textContent = "🎄 Part 2 (Christmas Event) starts in " + fmt(T.xmasStart - now);
  } else if (p === 2) {
    $("wLabel").textContent = "ends in";
    $("wTime").textContent = fmt(T.end - now);
    $("wPart2").textContent = "🎄 Part 2 (Christmas Event) is live!";
  } else {
    $("wLabel").textContent = "has ended";
    $("wTime").textContent = "Thanks for playing";
    $("wPart2").textContent = "Event foods you collected are yours to keep.";
  }

  if (p !== lastPhase) { // unlock / lock event boxes and foods
    lastPhase = p;
    drawCollection();
    update();
  }
}

drawCollection();
update();
tick();
setInterval(tick, 1000);