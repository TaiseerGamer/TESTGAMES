/* Coin Kitchen v0.0.3 */
(() => {
  "use strict";

  const SAVE_VERSION = 2;
  const KEY = "coin-kitchen-v0";
  const BAK = "coin-kitchen-v0-bak";
  const HOLD_EVERY = 0.16;

  const RARITIES = [
    { id: "common", label: "Common" },
    { id: "uncommon", label: "Uncommon" },
    { id: "rare", label: "Rare" },
    { id: "epic", label: "Epic" },
    { id: "legendary", label: "Legendary" },
  ];

  const DUPE = { common: 2, uncommon: 8, rare: 22, epic: 60, legendary: 120 };

  const KICKER = {
    common: "New food!",
    uncommon: "Uncommon find!",
    rare: "Rare find!",
    epic: "Epic find!",
    legendary: "Legendary find!",
  };

  function sticker(inner) {
    return `<svg class="ico" viewBox="0 0 64 64" aria-hidden="true">${inner}</svg>`;
  }

  const INK = 'stroke="#3b2416" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';

  const ICONS = {
    apple: sticker(
      `<path d="M34 16c2-6 9-8 13-5" fill="none" ${INK}/><ellipse cx="44" cy="14" rx="6" ry="3.2" fill="#3f7d46" ${INK} transform="rotate(-18 44 14)"/><path d="M32 22c10 0 16 8 16 16 0 12-8 20-16 20s-16-8-16-20c0-8 6-16 16-16z" fill="#e23d3d" ${INK}/><ellipse cx="26" cy="32" rx="3" ry="5" fill="#fff" opacity=".35"/>`,
    ),
    bread: sticker(
      `<path d="M12 34c0-10 8-16 20-16s20 6 20 16v10c0 4-4 8-10 8H22c-6 0-10-4-10-8z" fill="#f0c37a" ${INK}/><path d="M18 30h28M20 36h24" fill="none" ${INK}/>`,
    ),
    carrot: sticker(
      `<path d="M32 18c10 8 14 20 10 34-8 2-16 2-20 0C16 38 20 26 32 18z" fill="#f08a24" ${INK}/><path d="M24 14c4 4 6 6 8 8M32 12c2 6 2 8 0 12M40 16c-4 4-6 6-8 8" fill="none" stroke="#2f7d46" stroke-width="2.4" stroke-linecap="round"/>`,
    ),
    milk: sticker(
      `<path d="M24 14h16l4 8v28a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V22z" fill="#fffaf3" ${INK}/><path d="M22 22h22" fill="none" ${INK}/><rect x="26" y="28" width="12" height="10" rx="2" fill="#d7ecf7" ${INK}/>`,
    ),
    banana: sticker(
      `<path d="M18 26c8-10 22-12 30-4 4 4 4 10-2 16-8 8-18 14-28 12 2-8 4-16 0-24z" fill="#ffe14a" ${INK}/><path d="M22 28c6 2 12 8 16 16" fill="none" stroke="#a86b09" stroke-width="2" stroke-linecap="round"/>`,
    ),
    cookie: sticker(
      `<circle cx="32" cy="34" r="16" fill="#e2b36a" ${INK}/><circle cx="26" cy="30" r="2" fill="#6a3b22"/><circle cx="36" cy="28" r="2.2" fill="#6a3b22"/><circle cx="34" cy="38" r="2" fill="#6a3b22"/><circle cx="26" cy="40" r="1.7" fill="#6a3b22"/>`,
    ),
    pizza: sticker(
      `<path d="M16 22h34L33 52z" fill="#f0c37a" ${INK}/><path d="M20 26l12 22" fill="none" stroke="#c23b28" stroke-width="6" stroke-linecap="round"/><circle cx="28" cy="32" r="2.3" fill="#c23b28"/><circle cx="34" cy="40" r="2.3" fill="#2f7d46"/>`,
    ),
    burger: sticker(
      `<path d="M16 28c0-6 6-10 16-10s16 4 16 10H16z" fill="#e2b36a" ${INK}/><rect x="16" y="30" width="32" height="5" rx="1" fill="#2f7d46" ${INK}/><rect x="16" y="36" width="32" height="6" fill="#8d4b2a" ${INK}/><path d="M16 44h32c0 5-6 8-16 8s-16-3-16-8z" fill="#f0c37a" ${INK}/>`,
    ),
    cone: sticker(
      `<path d="M26 30l6 24 6-24z" fill="#e2b36a" ${INK}/><circle cx="32" cy="26" r="10" fill="#f2a3c0" ${INK}/><circle cx="26" cy="24" r="6" fill="#fffaf3" ${INK}/>`,
    ),
    taco: sticker(
      `<path d="M10 26h44c-2 16-10 24-22 24S12 42 10 26z" fill="#f0c37a" ${INK}/><path d="M16 28c4 8 10 12 16 12s12-4 16-12" fill="#2f7d46" ${INK}/><path d="M20 30c2 4 6 6 12 6" fill="none" stroke="#c23b28" stroke-width="3" stroke-linecap="round"/>`,
    ),
    sushi: sticker(
      `<rect x="14" y="22" width="36" height="22" rx="11" fill="#2b2b2b" ${INK}/><rect x="18" y="26" width="28" height="14" rx="7" fill="#fffaf3"/><circle cx="32" cy="33" r="4" fill="#f08a24" stroke="#3b2416" stroke-width="1.6"/>`,
    ),
    donut: sticker(
      `<circle cx="32" cy="34" r="16" fill="#f2a3c0" ${INK}/><circle cx="32" cy="34" r="6" fill="#f4ead7" ${INK}/><path d="M24 24l2 3M36 22l1 3M42 32l3 1M22 38l3-1" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
    ),
    ramen: sticker(
      `<path d="M12 30h40v4c0 12-8 20-20 20S12 46 12 34z" fill="#fffaf3" ${INK}/><path d="M18 34c4 3 6 3 10 0s6-3 10 0 6 3 8 0" fill="none" stroke="#e2a01a" stroke-width="2.4"/><circle cx="40" cy="40" r="4" fill="#f0c37a" ${INK}/><path d="M22 18v8M32 16v10M42 18v8" fill="none" ${INK}/>`,
    ),
    waffle: sticker(
      `<rect x="14" y="18" width="36" height="32" rx="6" fill="#e2b36a" ${INK}/><path d="M14 28h36M14 38h36M26 18v32M38 18v32" fill="none" ${INK}/><rect x="28" y="14" width="10" height="8" rx="2" fill="#ffe14a" ${INK}/>`,
    ),
    mac: sticker(
      `<path d="M12 28h40v6c0 12-8 18-20 18S12 46 12 34z" fill="#f0c37a" ${INK}/><path d="M20 34c4 4 8 4 12 0s8-4 12 0" fill="none" stroke="#e2a01a" stroke-width="3" stroke-linecap="round"/><path d="M18 26c2-6 6-8 8-4M30 24c2-6 6-8 8-2" fill="none" ${INK}/>`,
    ),
    cupcake: sticker(
      `<path d="M20 36h24l-3 14H23z" fill="#f2a3c0" ${INK}/><path d="M22 36c0-8 6-12 10-12 2-6 10-8 14-2 4 1 6 6 2 10" fill="#c23b28" ${INK}/><circle cx="30" cy="28" r="2" fill="#fff"/>`,
    ),
    parfait: sticker(
      `<path d="M24 16h16l-2 34H26z" fill="#fffaf3" ${INK}/><path d="M25 28h14l-1 8H26z" fill="#f2a3c0"/><path d="M25 40h13l-1 8H26z" fill="#e2a01a"/><circle cx="32" cy="14" r="4" fill="#c23b28" ${INK}/>`,
    ),
    croissant: sticker(
      `<path d="M12 40c8-18 32-22 42-8-8 2-12 6-14 12-6 2-16 2-22 0-2-2-4-3-6-4z" fill="#f0c37a" ${INK}/><path d="M22 34c6-6 14-8 22-4" fill="none" stroke="#a86b09" stroke-width="2"/>`,
    ),
    cake: sticker(
      `<rect x="14" y="36" width="36" height="12" fill="#f2a3c0" ${INK}/><rect x="16" y="28" width="32" height="10" fill="#fffaf3" ${INK}/><rect x="18" y="20" width="28" height="10" fill="#e2a01a" ${INK}/><path d="M32 12v6" ${INK} fill="none"/><circle cx="32" cy="11" r="2.4" fill="#c23b28"/>`,
    ),
    dragon: sticker(
      `<ellipse cx="32" cy="36" rx="14" ry="16" fill="#e85aa0" ${INK}/><path d="M24 22c2-8 6-10 8-10s6 2 8 10" fill="#2f7d46" ${INK}/><circle cx="27" cy="34" r="1.3" fill="#2b2b2b"/><circle cx="33" cy="40" r="1.3" fill="#2b2b2b"/><circle cx="30" cy="46" r="1.2" fill="#2b2b2b"/>`,
    ),
    sundae: sticker(
      `<path d="M22 28h20l-3 22H25z" fill="#fffaf3" ${INK}/><circle cx="32" cy="26" r="9" fill="#f2d2b0" ${INK}/><path d="M24 30c6 3 10 3 16 0" fill="none" stroke="#6a3b22" stroke-width="3"/><circle cx="40" cy="18" r="3.5" fill="#c23b28" ${INK}/>`,
    ),
    pie: sticker(
      `<path d="M10 30h44L32 54z" fill="#c23b28" ${INK}/><path d="M10 30c6-8 14-10 22-10s16 2 22 10" fill="#f0c37a" ${INK}/><path d="M32 24l2.2 4.6 5 .6-3.7 3.4.9 5L32 35.2 27.6 37.6l.9-5-3.7-3.4 5-.6z" fill="#ffe14a" stroke="#3b2416" stroke-width="1.4" stroke-linejoin="round"/>`,
    ),
    cotton: sticker(
      `<circle cx="24" cy="28" r="8" fill="#f2a3c0" ${INK}/><circle cx="36" cy="26" r="10" fill="#d7ecf7" ${INK}/><circle cx="32" cy="34" r="8" fill="#fffaf3" ${INK}/><path d="M32 40v14" ${INK} fill="none"/>`,
    ),
    melon: sticker(
      `<circle cx="32" cy="36" r="16" fill="#b7d97a" ${INK}/><path d="M20 30c8 4 16 4 24 0M20 38c8 4 16 4 24 0" fill="none" stroke="#2f7d46" stroke-width="2"/><path d="M26 16h12l-2 6H28z" fill="#e2a01a" ${INK}/><path d="M29 16v-4M35 16v-4M32 16v-6" fill="none" ${INK}/>`,
    ),
    cocoa: sticker(
      `<path d="M16 26h28v16a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8z" fill="#8d4b2a" ${INK}/><path d="M44 30h6a6 6 0 0 1 0 12h-6" fill="none" ${INK}/><path d="M22 18c2 3 2 4 0 7M30 16c2 3 2 5 0 8M38 18c2 3 2 4 0 7" fill="none" ${INK}/>`,
    ),
    pretzel: sticker(
      `<path d="M20 40c0-14 8-22 12-22s12 8 12 22c0 4-2 8-6 8h-2c2-6 2-10 0-16-4 2-8 2-12 0 0 6 0 10 0 16h-2c-4 0-6-4-2-8z" fill="#e2b36a" ${INK}/><circle cx="26" cy="36" r="1.4" fill="#a86b09"/><circle cx="38" cy="36" r="1.4" fill="#a86b09"/>`,
    ),
    stew: sticker(
      `<path d="M12 30h40v6c0 12-8 18-20 18S12 48 12 36z" fill="#c23b28" ${INK}/><circle cx="24" cy="38" r="3" fill="#f08a24" ${INK}/><circle cx="34" cy="42" r="3" fill="#2f7d46" ${INK}/><circle cx="40" cy="36" r="2.4" fill="#f0c37a" ${INK}/><path d="M20 24c2 3 2 4 0 6M32 22c2 3 2 5 0 7" fill="none" ${INK}/>`,
    ),
    tart: sticker(
      `<path d="M12 36h40L32 54z" fill="#e2b36a" ${INK}/><path d="M12 36c4-8 12-12 20-12s16 4 20 12" fill="#fffaf3" ${INK}/><circle cx="24" cy="34" r="2" fill="#c23b28"/><circle cx="32" cy="32" r="2" fill="#2f7d46"/><circle cx="40" cy="34" r="2" fill="#c23b28"/>`,
    ),
    biscuit: sticker(
      `<circle cx="32" cy="34" r="16" fill="#f0c37a" ${INK}/><path d="M32 24l2.2 4.8 5.2.6-3.8 3.6 1 5.2L32 35.8 27.4 38.2l1-5.2-3.8-3.6 5.2-.6z" fill="#ffe14a" stroke="#3b2416" stroke-width="1.4" stroke-linejoin="round"/>`,
    ),
  };

  const BOX_ART = {
    sack: `<svg class="ico" viewBox="0 0 96 72" aria-hidden="true"><path d="M30 28h36l6 34H24z" fill="#e2b36a" stroke="#3b2416" stroke-width="2.4" stroke-linejoin="round"/><path d="M34 28c0-8 6-12 14-12s14 4 14 12" fill="#f0c37a" stroke="#3b2416" stroke-width="2.4"/><path d="M40 28c2 6 14 6 16 0" fill="none" stroke="#3b2416" stroke-width="2.2"/><circle cx="48" cy="46" r="6" fill="#c23b28" stroke="#3b2416" stroke-width="2"/></svg>`,
    picnic: `<svg class="ico" viewBox="0 0 96 72" aria-hidden="true"><path d="M22 32h52l-4 26H26z" fill="#c9843a" stroke="#3b2416" stroke-width="2.4"/><path d="M28 40v14M38 38v16M48 38v16M58 38v16M68 40v14" stroke="#e2b36a" stroke-width="2"/><path d="M30 32c4-12 32-12 36 0" fill="none" stroke="#3b2416" stroke-width="2.4"/><path d="M34 24h28v8H34z" fill="#2f7d46" stroke="#3b2416" stroke-width="2"/></svg>`,
    chest: `<svg class="ico" viewBox="0 0 96 72" aria-hidden="true"><path d="M18 30h60v28H18z" fill="#8d4b2a" stroke="#3b2416" stroke-width="2.4"/><path d="M18 30c0-10 12-16 30-16s30 6 30 16" fill="#a86b09" stroke="#3b2416" stroke-width="2.4"/><path d="M18 40h60" stroke="#e2a01a" stroke-width="4"/><rect x="42" y="36" width="12" height="10" rx="2" fill="#e2a01a" stroke="#3b2416" stroke-width="2"/><path d="M36 14h8l-2 6h-4zM52 14h8l-2 6h-4z" fill="#fffaf3" stroke="#3b2416" stroke-width="1.6"/></svg>`,
    frost: `<svg class="ico" viewBox="0 0 96 72" aria-hidden="true"><ellipse cx="48" cy="30" rx="26" ry="10" fill="#d7ecf7" stroke="#3b2416" stroke-width="2.4"/><path d="M22 30v18c0 8 12 14 26 14s26-6 26-14V30" fill="#fffaf3" stroke="#3b2416" stroke-width="2.4"/><ellipse cx="48" cy="30" rx="26" ry="8" fill="none" stroke="#3b2416" stroke-width="2.2"/><circle cx="48" cy="46" r="5" fill="#e2a01a" stroke="#3b2416" stroke-width="2"/></svg>`,
    crate: `<svg class="ico" viewBox="0 0 96 72" aria-hidden="true"><path d="M18 26h60v30H18z" fill="#c9843a" stroke="#3b2416" stroke-width="2.4"/><path d="M18 36h60M48 26v30M18 26l8-8h44l8 8" fill="none" stroke="#3b2416" stroke-width="2.4"/><path d="M48 18l2 4 4 .4-3 2.8.8 4L48 27.4 44.2 29.2l.8-4-3-2.8 4-.4z" fill="#ffe14a" stroke="#3b2416" stroke-width="1.4"/></svg>`,
  };

  const FOODS = [
    { id: "apple", name: "Crisp Apple", rarity: "common", blurb: "Sweet, crunchy, and ready for lunch." },
    { id: "bread", name: "Soft Bread", rarity: "common", blurb: "A warm loaf with a golden crust." },
    { id: "carrot", name: "Garden Carrot", rarity: "common", blurb: "Crunchy and bright orange." },
    { id: "milk", name: "Milk Bottle", rarity: "common", blurb: "Cold and creamy." },
    { id: "banana", name: "Sunny Banana", rarity: "common", blurb: "A pocket snack that peels easy." },
    { id: "cookie", name: "Chip Cookie", rarity: "common", blurb: "Soft, with melty chips." },
    { id: "pizza", name: "Pizza Slice", rarity: "uncommon", blurb: "Cheesy, with a crisp edge." },
    { id: "burger", name: "Mini Burger", rarity: "uncommon", blurb: "A little stack with a sesame top." },
    { id: "cone", name: "Swirl Cone", rarity: "uncommon", blurb: "A cool swirl on a crunchy cone." },
    { id: "taco", name: "Crunchy Taco", rarity: "uncommon", blurb: "A folded shell full of filling." },
    { id: "sushi", name: "Sushi Roll", rarity: "uncommon", blurb: "Rice, nori, and a bright center." },
    { id: "donut", name: "Glazed Donut", rarity: "uncommon", blurb: "A ring with a shiny coat." },
    { id: "ramen", name: "Ramen Bowl", rarity: "rare", blurb: "Noodles, broth, and a soft egg." },
    { id: "waffle", name: "Waffle Stack", rarity: "rare", blurb: "Crisp squares with a pat of butter." },
    { id: "mac", name: "Mac and Cheese", rarity: "rare", blurb: "Noodles in a cozy cheese sauce." },
    { id: "cupcake", name: "Berry Cupcake", rarity: "rare", blurb: "A tall swirl on a paper cup." },
    { id: "parfait", name: "Fruit Parfait", rarity: "rare", blurb: "Layers of fruit and cream." },
    { id: "croissant", name: "Golden Croissant", rarity: "epic", blurb: "Flaky layers, baked gold." },
    { id: "cake", name: "Layer Cake", rarity: "epic", blurb: "Three soft layers with frosting." },
    { id: "dragon", name: "Dragon Fruit", rarity: "epic", blurb: "A pink jewel with tiny seeds." },
    { id: "sundae", name: "Cocoa Sundae", rarity: "epic", blurb: "Ice cream, sauce, and a cherry." },
    { id: "pie", name: "Starberry Pie", rarity: "legendary", blurb: "A pie crowned with a star." },
    { id: "cotton", name: "Cloud Candy", rarity: "legendary", blurb: "A puff of sweet color on a stick." },
    { id: "melon", name: "Crown Melon", rarity: "legendary", blurb: "A royal melon with a tiny crown." },
  ];

  const EVENT_FOODS = [
    { id: "cocoa", name: "Warm Cocoa", rarity: "common", blurb: "A mug from the feature menu." },
    { id: "pretzel", name: "Soft Pretzel", rarity: "uncommon", blurb: "A salty twist, new for this event." },
    { id: "stew", name: "Cozy Stew", rarity: "rare", blurb: "A bowl of vegetables and broth." },
    { id: "tart", name: "Iced Tart", rarity: "epic", blurb: "A tart with a cool white top." },
    { id: "biscuit", name: "Star Biscuit", rarity: "legendary", blurb: "A feature prize stamped with a star." },
  ];

  const BOXES = [
    {
      id: "sack",
      name: "Snack Sack",
      price: 15,
      luck: "A little luck",
      tier: 1,
      odds: { common: 70, uncommon: 22, rare: 7, epic: 1, legendary: 0 },
    },
    {
      id: "picnic",
      name: "Picnic Hamper",
      price: 60,
      luck: "Better luck",
      tier: 2,
      odds: { common: 40, uncommon: 30, rare: 18, epic: 9, legendary: 3 },
    },
    {
      id: "chest",
      name: "Chef's Chest",
      price: 180,
      luck: "Best luck",
      tier: 3,
      odds: { common: 12, uncommon: 22, rare: 28, epic: 24, legendary: 14 },
    },
    {
      id: "frost",
      name: "Frost Tin",
      price: 40,
      luck: "Winter feature box",
      tier: 2,
      gate: "winter",
      pool: EVENT_FOODS,
      odds: { common: 55, uncommon: 28, rare: 13, epic: 4, legendary: 0 },
    },
    {
      id: "crate",
      name: "Feature Crate",
      price: 100,
      luck: "Part 2 feature box",
      tier: 3,
      gate: "part2",
      pool: EVENT_FOODS,
      odds: { common: 18, uncommon: 26, rare: 28, epic: 18, legendary: 10 },
    },
  ];

  const UPGRADES = [
    {
      id: "tap",
      name: "Bigger taps",
      blurb: "Each level adds 1 coin to every tap.",
      costs: [40, 120, 280, 600, 1200],
    },
    {
      id: "speed",
      name: "Quicker hands",
      blurb: "Hold the coin and coins come faster.",
      costs: [60, 180, 420, 900],
    },
  ];

  const GOALS = [
    {
      id: "tap50",
      name: "Warm up",
      detail: "Tap 50 coins from the coin.",
      reward: 20,
      met: () => state.tapped >= 50,
      progress: () => `${Math.min(state.tapped, 50)}/50`,
    },
    {
      id: "tap500",
      name: "Busy hands",
      detail: "Tap 500 coins from the coin.",
      reward: 80,
      met: () => state.tapped >= 500,
      progress: () => `${Math.min(state.tapped, 500)}/500`,
    },
    {
      id: "open5",
      name: "First boxes",
      detail: "Open 5 boxes.",
      reward: 30,
      met: () => state.opened >= 5,
      progress: () => `${Math.min(state.opened, 5)}/5`,
    },
    {
      id: "open20",
      name: "Box regular",
      detail: "Open 20 boxes.",
      reward: 90,
      met: () => state.opened >= 20,
      progress: () => `${Math.min(state.opened, 20)}/20`,
    },
    {
      id: "foods8",
      name: "Snack shelf",
      detail: "Find 8 different pantry foods.",
      reward: 50,
      met: () => foundCount() >= 8,
      progress: () => `${Math.min(foundCount(), 8)}/8`,
    },
    {
      id: "legend",
      name: "Fancy plate",
      detail: "Find a legendary pantry food.",
      reward: 120,
      met: () => FOODS.some((food) => food.rarity === "legendary" && (state.owned[food.id] || 0) > 0),
      progress: () =>
        FOODS.some((food) => food.rarity === "legendary" && (state.owned[food.id] || 0) > 0)
          ? "Ready"
          : "Not yet",
    },
  ];

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const app = document.getElementById("app");
  const coin = document.getElementById("coin");
  const coinsEl = document.getElementById("coins");
  const wallet = document.getElementById("wallet");
  const floaters = document.getElementById("floaters");
  const hint = document.getElementById("hint");
  const tapLine = document.getElementById("tap-line");
  const statsEl = document.getElementById("stats");
  const upgradesEl = document.getElementById("upgrades");
  const goalsEl = document.getElementById("goals");
  const toastEl = document.getElementById("toast");
  const boxesEl = document.getElementById("boxes");
  const pantryEl = document.getElementById("pantry");
  const progressLabel = document.getElementById("progress-label");
  const meter = document.getElementById("meter");
  const meterFill = document.getElementById("meter-fill");
  const completeEl = document.getElementById("complete");
  const featureEl = document.getElementById("feature-pantry");
  const featureNote = document.getElementById("feature-note");
  const muteBtn = document.getElementById("mute");
  const iconOn = document.getElementById("icon-on");
  const iconOff = document.getElementById("icon-off");
  const resetBtn = document.getElementById("reset");
  const reveal = document.getElementById("reveal");
  const revealCard = document.getElementById("reveal-card");
  const revealKicker = document.getElementById("reveal-kicker");
  const revealArt = document.getElementById("reveal-art");
  const revealName = document.getElementById("reveal-name");
  const revealRarity = document.getElementById("reveal-rarity");
  const revealBlurb = document.getElementById("reveal-blurb");
  const revealNote = document.getElementById("reveal-note");
  const revealOk = document.getElementById("reveal-ok");
  const revealAgain = document.getElementById("reveal-again");
  const confirmDlg = document.getElementById("confirm");
  const confirmYes = document.getElementById("confirm-yes");
  const confirmNo = document.getElementById("confirm-no");

  let state = load();
  let holding = false;
  let rafId = 0;
  let lastT = 0;
  let acc = 0;
  let holdTicks = 0;
  let audioCtx = null;
  let saveTimer = 0;
  let toastTimer = 0;
  let busy = false;
  let lastBoxId = null;
  let returnFocus = null;

  function clampInt(n, min, max) {
    n = Math.floor(Number(n));
    if (!Number.isFinite(n)) return min;
    return Math.min(max, Math.max(min, n));
  }

  function blankState() {
    return {
      version: SAVE_VERSION,
      coins: 0,
      owned: {},
      muted: false,
      upgrades: { tap: 0, speed: 0 },
      tapped: 0,
      opened: 0,
      goals: {},
    };
  }

  function migrate(data) {
    const base = blankState();
    if (!data || typeof data !== "object") return base;
    const owned = {};
    if (data.owned && typeof data.owned === "object") {
      for (const food of FOODS.concat(EVENT_FOODS)) {
        const n = clampInt(data.owned[food.id], 0, 9999);
        if (n > 0) owned[food.id] = n;
      }
    }
    const upgrades = { tap: 0, speed: 0 };
    if (data.upgrades && typeof data.upgrades === "object") {
      upgrades.tap = clampInt(data.upgrades.tap, 0, UPGRADES[0].costs.length);
      upgrades.speed = clampInt(data.upgrades.speed, 0, UPGRADES[1].costs.length);
    }
    const goals = {};
    if (data.goals && typeof data.goals === "object") {
      for (const goal of GOALS) {
        if (data.goals[goal.id]) goals[goal.id] = true;
      }
    }
    return {
      version: SAVE_VERSION,
      coins: clampInt(data.coins, 0, 1000000000),
      owned,
      muted: Boolean(data.muted),
      upgrades,
      tapped: clampInt(data.tapped, 0, 1000000000),
      opened: clampInt(data.opened, 0, 1000000000),
      goals,
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return blankState();
      return migrate(JSON.parse(raw));
    } catch {
      return blankState();
    }
  }

  function persist() {
    clearTimeout(saveTimer);
    try {
      const prev = localStorage.getItem(KEY);
      if (prev) localStorage.setItem(BAK, prev);
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage off or full — keep playing in memory */
    }
  }

  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(persist, 300);
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (ch) => {
      if (ch === "&") return "&" + "amp;";
      if (ch === "<") return "&" + "lt;";
      if (ch === ">") return "&" + "gt;";
      if (ch === '"') return "&" + "quot;";
      return "&" + "#39;";
    });
  }

  function foundCount() {
    return FOODS.filter((food) => (state.owned[food.id] || 0) > 0).length;
  }

  function rarityOf(id) {
    return RARITIES.find((rarity) => rarity.id === id);
  }

  function anyDialogOpen() {
    return Boolean(document.querySelector("dialog[open]"));
  }

  function toast(message) {
    toastEl.textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.textContent = "";
    }, 2200);
  }

  function paintCoins() {
    coinsEl.textContent = state.coins.toLocaleString("en-US");
    wallet.setAttribute("aria-label", `${state.coins} coins`);
  }

  function paintMute() {
    muteBtn.setAttribute("aria-pressed", state.muted ? "true" : "false");
    muteBtn.setAttribute("aria-label", state.muted ? "Turn sound on" : "Mute sound");
    iconOn.hidden = state.muted;
    iconOff.hidden = !state.muted;
  }

  function paintHint() {
    paintTapLine();
    const phase = eventPhase(Date.now());
    if (phase === "part2") {
      hint.textContent = "Part 2 is open. Each tap gives 2 coins.";
      return;
    }
    if (phase === "winter") {
      hint.textContent = "Winter features are open. Try the Frost Tin.";
      return;
    }
    if (phase === "preview") {
      hint.textContent = "Winter features open December 19 at 12:00 PM EST.";
      return;
    }
    const found = foundCount();
    hint.textContent =
      found === 0
        ? "Tap or hold the coin. Then open a box."
        : "Pricier boxes have better luck at fancy foods.";
  }

  function syncBoxes() {
    const now = Date.now();
    for (const box of BOXES) {
      const button = document.getElementById(`open-${box.id}`);
      const card = document.querySelector(`[data-box-card="${box.id}"]`);
      const gate = gateState(box, now);
      const short = gate.open && state.coins < box.price;
      const need = box.price - state.coins;
      const locked = !gate.open;
      if (card) card.classList.toggle("is-locked", locked);
      button.setAttribute("aria-disabled", locked || short ? "true" : "false");
      button.textContent = locked ? gate.label : short ? `Need ${need} more` : "Open";
      button.setAttribute(
        "aria-label",
        locked
          ? `${box.name} is closed. ${gate.label}`
          : short
            ? `Need ${need} more coins to open ${box.name}`
            : `Open ${box.name} for ${box.price} coins`,
      );
    }
  }

  function paintPantry() {
    const found = foundCount();
    progressLabel.textContent = `${found}/${FOODS.length}`;
    meter.setAttribute("aria-valuemax", String(FOODS.length));
    meter.setAttribute("aria-valuenow", String(found));
    meterFill.style.width = `${(found / FOODS.length) * 100}%`;
    completeEl.hidden = found !== FOODS.length;

    pantryEl.innerHTML = RARITIES.map((rarity) => {
      const group = FOODS.filter((food) => food.rarity === rarity.id);
      const have = group.filter((food) => (state.owned[food.id] || 0) > 0).length;
      const cards = group
        .map((food) => {
          const count = state.owned[food.id] || 0;
          if (!count) {
            return `<div class="food locked"><div class="mystery" aria-hidden="true">?</div><span class="food-name">Unknown</span></div>`;
          }
          const badge = count > 1 ? `<span class="badge">×${count}</span>` : "";
          return `<button type="button" class="food owned" data-food="${food.id}" data-owned="1">
            ${badge}
            ${ICONS[food.id]}
            <span class="food-name">${esc(food.name)}</span>
          </button>`;
        })
        .join("");
      return `<section class="rarity-block">
        <h3 class="rarity-h ${rarity.id}"><span class="swatch ${rarity.id}"></span>${esc(rarity.label)}<span class="frac">${have}/${group.length}</span></h3>
        <div class="foods">${cards}</div>
      </section>`;
    }).join("");
  }

  function renderBoxes() {
    boxesEl.innerHTML = BOXES.map((box) => {
      const bars = RARITIES.map(
        (rarity) =>
          `<span class="${rarity.id}" style="flex-grow:${box.odds[rarity.id] || 0}"></span>`,
      ).join("");
      const chances = RARITIES.map(
        (rarity) =>
          `<li><span class="swatch ${rarity.id}"></span>${esc(rarity.label)} ${box.odds[rarity.id] || 0}%</li>`,
      ).join("");
      const pips = [1, 2, 3]
        .map((n) => `<span class="pip${n <= box.tier ? " on" : ""}"></span>`)
        .join("");
      return `<article class="box tier-${box.tier}" data-box-card="${box.id}">
        <div class="box-art">${BOX_ART[box.id]}</div>
        <h3>${esc(box.name)}</h3>
        <p class="luck">${esc(box.luck)}</p>
        <div class="pips" aria-hidden="true">${pips}</div>
        <p class="price"><strong>${box.price}</strong> <span>coins</span></p>
        <div class="odds" aria-hidden="true">${bars}</div>
        <details>
          <summary>Chances</summary>
          <ul class="chances">${chances}</ul>
        </details>
        <button type="button" class="open" id="open-${box.id}" data-open="${box.id}">Open</button>
      </article>`;
    }).join("");
  }

  function paintFeature() {
    const phase = eventPhase(Date.now());
    featureNote.textContent =
      phase === "ended"
        ? "The feature event has ended. Foods you found stay here."
        : phase === "part2"
          ? "Part 2 is open. The Feature Crate has better luck."
          : phase === "winter"
            ? "The Frost Tin is open. Part 2 starts December 26."
            : "These foods unlock when the feature event is open.";
    featureEl.innerHTML = EVENT_FOODS.map((food) => {
      const count = state.owned[food.id] || 0;
      if (!count) {
        return `<div class="food locked"><div class="mystery" aria-hidden="true">?</div><span class="food-name">Unknown</span></div>`;
      }
      const badge = count > 1 ? `<span class="badge">×${count}</span>` : "";
      return `<button type="button" class="food owned" data-food="${food.id}" data-owned="1">
        ${badge}
        ${ICONS[food.id]}
        <span class="food-name">${esc(food.name)}</span>
      </button>`;
    }).join("");
  }

  function paintAll() {
    paintCoins();
    paintMute();
    paintHint();
    syncBoxes();
    syncShop();
    paintPantry();
    paintFeature();
  }

  function ensureAudio() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function blip(freq, dur, type, vol) {
    const ctx = audioCtx;
    if (!ctx || state.muted) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq * (0.97 + Math.random() * 0.06);
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  }

  function coinSound(soft) {
    blip(soft ? 660 : 880, soft ? 0.04 : 0.07, "sine", soft ? 0.028 : 0.05);
  }

  function playRevealSound(rarity) {
    const notes = {
      common: [523],
      uncommon: [523, 659],
      rare: [523, 659, 784],
      epic: [523, 659, 784, 1046],
      legendary: [392, 523, 659, 784, 1046],
    }[rarity];
    notes.forEach((freq, index) => {
      setTimeout(() => blip(freq, 0.14, "triangle", 0.05), index * 90);
    });
  }

  function pulseCoin() {
    if (reduceMotion) return;
    coin.classList.remove("pulse");
    void coin.offsetWidth;
    coin.classList.add("pulse");
  }

  function spawnFloater(amount) {
    if (reduceMotion) return;
    if (floaters.childElementCount > 12) return;
    const el = document.createElement("span");
    el.className = "floater";
    el.textContent = `+${amount}`;
    el.style.left = `${42 + Math.random() * 16}%`;
    el.style.top = "22%";
    floaters.appendChild(el);
    setTimeout(() => el.remove(), 720);
  }

  function earn(amount, opts = {}) {
    state.coins += amount;
    if (opts.track) state.tapped += amount;
    paintCoins();
    syncBoxes();
    syncShop();
    if (opts.float) spawnFloater(amount);
    if (opts.sound) coinSound(Boolean(opts.soft));
    if (opts.pulse) pulseCoin();
    scheduleSave();
  }

  function stopHold() {
    holding = false;
    coin.classList.remove("is-down");
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    lastT = 0;
    acc = 0;
    holdTicks = 0;
  }

  function tick(t) {
    if (!holding) return;
    if (!lastT) lastT = t;
    const dt = Math.min(0.05, (t - lastT) / 1000);
    lastT = t;
    acc += dt;
    let guard = 0;
    while (acc >= holdEvery() && guard < 3) {
      acc -= holdEvery();
      guard += 1;
      holdTicks += 1;
      earn(tapValue(), {
        float: holdTicks % 3 === 0,
        sound: true,
        soft: true,
        pulse: holdTicks % 2 === 0,
        track: true,
      });
    }
    rafId = requestAnimationFrame(tick);
  }

  function startHold() {
    if (holding || busy || anyDialogOpen()) return;
    ensureAudio();
    holding = true;
    coin.classList.add("is-down");
    earn(tapValue(), { float: true, sound: true, pulse: true, track: true });
    lastT = 0;
    acc = 0;
    holdTicks = 0;
    rafId = requestAnimationFrame(tick);
  }

  function roll(box) {
    const entries = RARITIES.map((rarity) => [rarity.id, box.odds[rarity.id] || 0]).filter(
      ([, weight]) => weight > 0,
    );
    let total = 0;
    for (const [, weight] of entries) total += weight;
    let pick = Math.random() * total;
    let rarity = entries[0][0];
    for (const [id, weight] of entries) {
      pick -= weight;
      if (pick < 0) {
        rarity = id;
        break;
      }
    }
    const pool = (box.pool || FOODS).filter((food) => food.rarity === rarity);
    if (!pool.length) return (box.pool || FOODS)[0];
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function showReveal(food, opts) {
    const rarity = rarityOf(food.rarity);
    revealCard.className = `reveal-card r-${food.rarity}`;
    revealArt.innerHTML = ICONS[food.id];
    revealName.textContent = food.name;
    revealRarity.innerHTML = `<span class="swatch ${food.rarity}"></span>${esc(rarity.label)}`;
    revealBlurb.textContent = food.blurb;
    if (opts.inspect) {
      revealKicker.textContent = "In your pantry";
      const count = state.owned[food.id] || 0;
      revealNote.textContent = count > 1 ? `You have ${count}.` : "You have 1.";
      revealOk.textContent = "Close";
      revealAgain.hidden = true;
    } else if (opts.isNew) {
      revealKicker.textContent = KICKER[food.rarity];
      revealNote.textContent = "Added to your pantry.";
      revealOk.textContent = "Nice!";
      paintAgain();
    } else {
      revealKicker.textContent = "Already collected";
      revealNote.textContent = `You already had this. +${opts.bonus} coins back.`;
      revealOk.textContent = "Nice!";
      paintAgain();
    }
    returnFocus = document.activeElement;
    reveal.showModal();
  }

  function paintAgain() {
    const box = BOXES.find((item) => item.id === lastBoxId);
    if (!box || state.coins < box.price) {
      revealAgain.hidden = true;
      return;
    }
    revealAgain.hidden = false;
    revealAgain.textContent = `Open another · ${box.price}`;
  }

  function openBox(id) {
    if (busy) return;
    const box = BOXES.find((item) => item.id === id);
    if (!box) return;
    const gate = gateState(box, Date.now());
    if (!gate.open) {
      const card = document.querySelector(`[data-box-card="${id}"]`);
      card.classList.remove("nudge");
      void card.offsetWidth;
      card.classList.add("nudge");
      toast(
        eventPhase(Date.now()) === "ended"
          ? "The feature event has ended."
          : gate.detail,
      );
      return;
    }
    if (state.coins < box.price) {
      const card = document.querySelector(`[data-box-card="${id}"]`);
      card.classList.remove("nudge");
      void card.offsetWidth;
      card.classList.add("nudge");
      toast(`Keep tapping! You need ${box.price - state.coins} more coins.`);
      return;
    }
    stopHold();
    busy = true;
    ensureAudio();
    state.coins -= box.price;
    state.opened += 1;
    const food = roll(box);
    const prev = state.owned[food.id] || 0;
    const isNew = prev === 0;
    state.owned[food.id] = prev + 1;
    let bonus = 0;
    if (!isNew) {
      bonus = DUPE[food.rarity];
      state.coins += bonus;
    }
    lastBoxId = id;
    paintAll();
    persist();
    playRevealSound(food.rarity);
    if (!reduceMotion && (food.rarity === "epic" || food.rarity === "legendary")) {
      app.classList.remove("shake", "shake-lg");
      void app.offsetWidth;
      app.classList.add(food.rarity === "legendary" ? "shake-lg" : "shake");
    }
    const found = foundCount();
    toastEl.textContent = "";
    showReveal(food, { isNew, bonus });
    const label = rarityOf(food.rarity).label;
    toast(
      isNew
        ? `${food.name}, ${label}. New food. Pantry ${found} of ${FOODS.length}.`
        : `${food.name} again. Plus ${bonus} coins.`,
    );
  }

  function closeReveal() {
    if (reveal.open) reveal.close();
  }

  coin.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    try {
      coin.setPointerCapture(event.pointerId);
    } catch {
      /* already released, or a synthetic pointer */
    }
    startHold();
  });
  coin.addEventListener("pointerup", stopHold);
  coin.addEventListener("pointercancel", stopHold);
  coin.addEventListener("lostpointercapture", stopHold);
  coin.addEventListener("contextmenu", (event) => event.preventDefault());
  coin.addEventListener("animationend", () => coin.classList.remove("pulse"));

  document.addEventListener("keydown", (event) => {
    if (event.key !== " " && event.key !== "Enter") return;
    if (anyDialogOpen()) return;
    const active = document.activeElement;
    if (event.key === "Enter" && active !== coin) return;
    if (event.key === " " && active && active.tagName === "BUTTON" && active !== coin) return;
    if (event.key === " " && active && active.tagName === "SUMMARY") return;
    event.preventDefault();
    if (!holding) startHold();
  });
  document.addEventListener("keyup", (event) => {
    if (event.key === " " || event.key === "Enter") stopHold();
  });

  boxesEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-open]");
    if (!button) return;
    openBox(button.dataset.open);
  });

  upgradesEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-buy]");
    if (!button) return;
    buyUpgrade(button.dataset.buy);
  });

  goalsEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-goal]");
    if (!button) return;
    claimGoal(button.dataset.goal);
  });

  pantryEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-food]");
    if (!button) return;
    const food = FOODS.concat(EVENT_FOODS).find((item) => item.id === button.dataset.food);
    if (!food) return;
    showReveal(food, { inspect: true });
  });

  revealOk.addEventListener("click", closeReveal);
  revealAgain.addEventListener("click", () => {
    const id = lastBoxId;
    closeReveal();
    busy = false;
    if (id) openBox(id);
  });
  reveal.addEventListener("close", () => {
    busy = false;
    if (returnFocus && typeof returnFocus.focus === "function") {
      returnFocus.focus({ preventScroll: true });
    }
  });
  reveal.addEventListener("click", (event) => {
    if (event.target === reveal) closeReveal();
  });

  muteBtn.addEventListener("click", () => {
    ensureAudio();
    state.muted = !state.muted;
    paintMute();
    persist();
    if (!state.muted) coinSound(false);
  });

  resetBtn.addEventListener("click", () => {
    stopHold();
    returnFocus = resetBtn;
    confirmDlg.showModal();
  });
  confirmNo.addEventListener("click", () => confirmDlg.close());
  confirmYes.addEventListener("click", () => {
    const muted = state.muted;
    state = blankState();
    state.muted = muted;
    persist();
    paintAll();
    toast("Pantry cleared.");
    confirmDlg.close();
  });
  confirmDlg.addEventListener("click", (event) => {
    if (event.target === confirmDlg) confirmDlg.close();
  });

  const WINTER_START = Date.parse("2026-12-19T12:00:00-05:00");
  const PART_START = Date.parse("2026-12-26T12:00:00-05:00");
  const EVENT_END = Date.parse("2027-01-02T12:00:00-05:00");
  const winterEl = document.getElementById("winter");
  const winterKicker = document.getElementById("winter-kicker");
  const winterWhen = document.getElementById("winter-when");
  const partKicker = document.getElementById("part-kicker");
  const partWhen = document.getElementById("part-when");
  const winterLive = document.getElementById("winter-live");
  const winterClock = {
    count: document.getElementById("winter-count"),
    here: document.getElementById("winter-here"),
    days: document.getElementById("winter-days"),
    hours: document.getElementById("winter-hours"),
    mins: document.getElementById("winter-mins"),
    secs: document.getElementById("winter-secs"),
    key: "",
  };
  const partClock = {
    count: document.getElementById("part-count"),
    here: document.getElementById("part-here"),
    days: document.getElementById("part-days"),
    hours: document.getElementById("part-hours"),
    mins: document.getElementById("part-mins"),
    secs: document.getElementById("part-secs"),
    key: "",
  };
  let winterRaf = 0;
  let shownPhase = "";
  let liveKey = "";

  function eventPhase(now) {
    if (now < WINTER_START) return "preview";
    if (now < PART_START) return "winter";
    if (now < EVENT_END) return "part2";
    return "ended";
  }

  function tapValue() {
    const base = 1 + (state.upgrades.tap || 0);
    return eventPhase(Date.now()) === "part2" ? base * 2 : base;
  }

  function holdEvery() {
    const level = state.upgrades.speed || 0;
    return Math.max(0.06, HOLD_EVERY - level * 0.025);
  }

  function paintTapLine() {
    const n = tapValue();
    const word = n === 1 ? "coin" : "coins";
    const doubled = eventPhase(Date.now()) === "part2";
    tapLine.textContent = doubled
      ? `Each tap gives ${n} ${word}. Part 2 doubles your kitchen tap.`
      : `Each tap gives ${n} ${word}.`;
    coin.setAttribute("aria-label", `Kitchen coin. Press to earn ${n} ${word}.`);
  }

  function syncShop() {
    statsEl.textContent = `Tapped ${state.tapped.toLocaleString("en-US")} · Boxes opened ${state.opened.toLocaleString("en-US")}`;
    for (const spec of UPGRADES) {
      const button = document.getElementById(`buy-${spec.id}`);
      const levelEl = document.getElementById(`lvl-${spec.id}`);
      if (!button || !levelEl) continue;
      const level = state.upgrades[spec.id] || 0;
      const maxed = level >= spec.costs.length;
      levelEl.textContent = maxed ? "Max" : `Level ${level}`;
      if (maxed) {
        button.textContent = "Maxed";
        button.setAttribute("aria-disabled", "true");
        continue;
      }
      const cost = spec.costs[level];
      const short = state.coins < cost;
      button.textContent = short ? `Need ${cost - state.coins} more` : `Buy · ${cost}`;
      button.setAttribute("aria-disabled", short ? "true" : "false");
      button.setAttribute("aria-label", `${short ? "Not enough coins to buy" : "Buy"} ${spec.name} for ${cost} coins`);
    }
    for (const goal of GOALS) {
      const button = document.getElementById(`goal-${goal.id}`);
      if (!button) continue;
      const claimed = Boolean(state.goals[goal.id]);
      const ready = goal.met();
      button.textContent = claimed ? "Claimed" : ready ? `Claim ${goal.reward}` : goal.progress();
      button.setAttribute("aria-disabled", claimed || !ready ? "true" : "false");
    }
  }

  function renderShop() {
    upgradesEl.innerHTML = UPGRADES.map(
      (spec) => `<article class="tool">
        <div class="tool-top">
          <h3>${esc(spec.name)}</h3>
          <span class="lvl" id="lvl-${spec.id}">Level 0</span>
        </div>
        <p>${esc(spec.blurb)}</p>
        <button type="button" class="open" id="buy-${spec.id}" data-buy="${spec.id}">Buy</button>
      </article>`,
    ).join("");
    goalsEl.innerHTML = GOALS.map(
      (goal) => `<article class="goal">
        <div class="goal-top">
          <h3>${esc(goal.name)}</h3>
          <span class="lvl">+${goal.reward}</span>
        </div>
        <p>${esc(goal.detail)}</p>
        <button type="button" class="open" id="goal-${goal.id}" data-goal="${goal.id}">${esc(goal.progress())}</button>
      </article>`,
    ).join("");
  }

  function buyUpgrade(id) {
    if (busy || anyDialogOpen()) return;
    const spec = UPGRADES.find((item) => item.id === id);
    if (!spec) return;
    const level = state.upgrades[id] || 0;
    if (level >= spec.costs.length) return;
    const cost = spec.costs[level];
    if (state.coins < cost) {
      toast(`Keep tapping! You need ${cost - state.coins} more coins.`);
      return;
    }
    state.coins -= cost;
    state.upgrades[id] = level + 1;
    paintAll();
    persist();
    toast(`${spec.name} is now level ${level + 1}.`);
  }

  function claimGoal(id) {
    if (busy || anyDialogOpen()) return;
    const goal = GOALS.find((item) => item.id === id);
    if (!goal || state.goals[id] || !goal.met()) return;
    state.goals[id] = true;
    state.coins += goal.reward;
    paintAll();
    persist();
    toast(`${goal.name} done. Plus ${goal.reward} coins.`);
  }

  function gateState(box, now) {
    if (!box.gate) return { open: true, label: "Open", detail: "" };
    const phase = eventPhase(now);
    if (phase === "ended") {
      return { open: false, label: "Event ended", detail: "The feature event has ended." };
    }
    if (box.gate === "winter" && phase === "preview") {
      return {
        open: false,
        label: "Opens Dec 19",
        detail: "Winter features open December 19 at 12:00 PM EST.",
      };
    }
    if (box.gate === "part2" && phase !== "part2") {
      return {
        open: false,
        label: "Opens Dec 26",
        detail: "Part 2 opens December 26 at 12:00 PM EST.",
      };
    }
    return { open: true, label: "Open", detail: "" };
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function splitLeft(target, now) {
    const left = target - now;
    if (left <= 0) return null;
    const total = Math.floor(left / 1000);
    return {
      days: Math.floor(total / 86400),
      hours: Math.floor((total % 86400) / 3600),
      mins: Math.floor((total % 3600) / 60),
      secs: total % 60,
    };
  }

  function paintClock(clock, parts, hereText) {
    if (!parts) {
      clock.count.hidden = true;
      clock.here.hidden = false;
      clock.here.textContent = hereText;
      return;
    }
    clock.count.hidden = false;
    clock.here.hidden = true;
    const key = `${parts.days}:${parts.hours}:${parts.mins}:${parts.secs}`;
    if (key === clock.key) return;
    clock.key = key;
    clock.days.textContent = String(parts.days);
    clock.hours.textContent = pad2(parts.hours);
    clock.mins.textContent = pad2(parts.mins);
    clock.secs.textContent = pad2(parts.secs);
  }

  function liveLine(phase, now) {
    if (phase === "ended") {
      return "The feature event has ended. It was for new features, not for celebrating.";
    }
    if (phase === "part2") {
      const left = splitLeft(EVENT_END, now);
      return `Part 2 is open. ${left.days} days, ${left.hours} hours, and ${left.mins} minutes until the feature event ends.`;
    }
    if (phase === "winter") {
      const left = splitLeft(PART_START, now);
      return `Winter features are open. ${left.days} days, ${left.hours} hours, and ${left.mins} minutes until part 2.`;
    }
    const winterLeft = splitLeft(WINTER_START, now);
    const partLeft = splitLeft(PART_START, now);
    return `${winterLeft.days} days until winter features. ${partLeft.days} days until part 2. This event is for new features, not for celebrating.`;
  }

  function paintWinter(forceLive) {
    const now = Date.now();
    const phase = eventPhase(now);
    if (phase === "preview") {
      winterKicker.textContent = "Winter features";
      winterWhen.textContent = "December 19, 2026 at 12:00 PM EST until January 2, 2027 at 12:00 PM EST";
      partKicker.textContent = "Part 2 countdown";
      partWhen.textContent = "Starts December 26, 2026 at 12:00 PM EST";
    } else if (phase === "winter") {
      winterKicker.textContent = "Winter features";
      winterWhen.textContent = "Open until January 2, 2027 at 12:00 PM EST";
      partKicker.textContent = "Part 2 countdown";
      partWhen.textContent = "Starts December 26, 2026 at 12:00 PM EST";
    } else if (phase === "part2") {
      winterKicker.textContent = "Winter features";
      winterWhen.textContent = "Open until January 2, 2027 at 12:00 PM EST";
      partKicker.textContent = "Part 2";
      partWhen.textContent = "Ends January 2, 2027 at 12:00 PM EST";
    } else {
      winterKicker.textContent = "Winter features";
      winterWhen.textContent = "Ended January 2, 2027 at 12:00 PM EST";
      partKicker.textContent = "Part 2";
      partWhen.textContent = "Ended January 2, 2027 at 12:00 PM EST";
    }

    paintClock(
      winterClock,
      phase === "preview" ? splitLeft(WINTER_START, now) : null,
      phase === "ended" ? "Winter features have ended." : "Winter features are open.",
    );
    paintClock(
      partClock,
      phase === "part2"
        ? splitLeft(EVENT_END, now)
        : phase === "ended"
          ? null
          : splitLeft(PART_START, now),
      phase === "ended" ? "Part 2 has ended." : "Part 2 is open.",
    );

    if (phase !== shownPhase) {
      shownPhase = phase;
      winterEl.dataset.phase = phase;
      syncBoxes();
      paintHint();
      paintFeature();
    }

    const minute = `${phase}:${Math.floor(now / 60000)}`;
    if (forceLive || minute !== liveKey) {
      liveKey = minute;
      winterLive.textContent = liveLine(phase, now);
    }
  }

  function winterFrame() {
    paintWinter(false);
    if (eventPhase(Date.now()) === "ended") {
      winterRaf = 0;
      return;
    }
    winterRaf = requestAnimationFrame(winterFrame);
  }

  function startWinterClock() {
    if (winterRaf || eventPhase(Date.now()) === "ended") return;
    winterRaf = requestAnimationFrame(winterFrame);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      stopHold();
      persist();
      return;
    }
    paintWinter(true);
    startWinterClock();
  });
  window.addEventListener("pagehide", persist);

  const codeDialog = document.getElementById("code-dialog");
  const codeBox = document.getElementById("code-box");
  const showCodeBtn = document.getElementById("show-code");
  const codeCopy = document.getElementById("code-copy");
  const codeClose = document.getElementById("code-close");
  let codeName = "index.html";

  async function loadCode(name) {
    codeName = name;
    codeBox.value = "Loading...";
    try {
      const res = await fetch(name + "?v=0.0.3a", { cache: "no-store" });
      codeBox.value = await res.text();
    } catch {
      codeBox.value = "Could not load " + name + ".";
    }
    codeCopy.textContent = "Copy " + name;
  }

  showCodeBtn.addEventListener("click", () => {
    stopHold();
    codeDialog.showModal();
    loadCode(codeName);
  });
  codeDialog.addEventListener("click", (event) => {
    const pick = event.target.closest("[data-code]");
    if (pick) loadCode(pick.dataset.code);
    if (event.target === codeDialog) codeDialog.close();
  });
  codeCopy.addEventListener("click", async () => {
    codeBox.focus();
    codeBox.select();
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(codeBox.value);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) {
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
    }
    toast(copied ? codeName + " copied. Paste it into a file with that name." : "Tap the box, select all, then copy.");
  });
  codeClose.addEventListener("click", () => codeDialog.close());

  renderBoxes();
  renderShop();
  paintAll();
  paintWinter(true);
  startWinterClock();
})();
