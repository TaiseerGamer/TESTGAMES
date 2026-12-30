// FOOD BOX SIMULATOR v0.1.0 — THE WORLD EXPANSION
"use strict";

const SAVE_KEY = "foodBoxSimulatorSave";
const RARITIES = ["Common", "Uncommon", "Rare", "Epic", "Legendary", "Mythic"];
const RARITY_WEIGHTS = [55, 25, 12, 5, 2.5, 0.5];

const starterFoods = [
  ["Apple","🍎","Common"],["Banana","🍌","Common"],["Bread","🍞","Common"],["Cookie","🍪","Common"],
  ["Carrot","🥕","Common"],["Potato","🥔","Common"],["Egg","🥚","Common"],["Donut","🍩","Common"],
  ["Burger","🍔","Uncommon"],["Pizza","🍕","Uncommon"],["Sandwich","🥪","Uncommon"],["Taco","🌮","Uncommon"],
  ["Popcorn","🍿","Uncommon"],["Pancakes","🥞","Uncommon"],["Sushi","🍣","Rare"],["Ramen","🍜","Rare"],
  ["Steak","🥩","Rare"],["Shrimp","🍤","Rare"],["Ice Cream","🍨","Rare"],["Lobster","🦞","Epic"],
  ["Birthday Cake","🎂","Epic"],["Chocolate Cake","🍰","Epic"],["Golden Apple","🍏","Epic"],
  ["Golden Burger","🍔✨","Legendary"],["Golden Pizza","🍕✨","Legendary"],["Royal Cake","🎂👑","Legendary"],
  ["Rainbow Donut","🍩🌈","Mythic"],["Cosmic Burger","🍔🌌","Mythic"],["Galaxy Pizza","🍕🌌","Mythic"]
].map(([name,emoji,rarity])=>({name,emoji,rarity,world:"Starter"}));

const worldDefinitions = [
  {id:"Starter",name:"Starter World",emoji:"🌱",cost:0,description:"Your first stop. The original food collection.",foods:starterFoods},
  {id:"Candy",name:"Candy World",emoji:"🍬",cost:25000,description:"A colorful world full of sweet discoveries.",foods:[
    ["Gummy Bear","🐻","Common"],["Lollipop","🍭","Common"],["Jelly Beans","🫘","Common"],["Marshmallow","☁️","Common"],["Chocolate Bar","🍫","Common"],
    ["Cupcake","🧁","Uncommon"],["Cotton Candy","🍬","Uncommon"],["Waffle","🧇","Uncommon"],["Brownie","🍫","Uncommon"],
    ["Caramel Apple","🍎","Rare"],["Candy Apple","🍏","Rare"],["Macarons","🍬","Rare"],
    ["Chocolate Fountain","🍫","Epic"],["Sugar Castle Cake","🏰","Legendary"],["Prism Candy","💎","Mythic"]
  ]},
  {id:"Sushi",name:"Sushi World",emoji:"🍣",cost:150000,description:"Explore a world inspired by Japanese cuisine.",foods:[
    ["Miso Soup","🥣","Common"],["Edamame","🫛","Common"],["Rice Ball","🍙","Common"],["Seaweed Salad","🥗","Common"],
    ["Tempura","🍤","Uncommon"],["Udon","🍜","Uncommon"],["Onigiri Deluxe","🍙","Uncommon"],
    ["Dumplings","🥟","Rare"],["Sashimi Platter","🍣","Rare"],["Tuna Roll","🍣","Rare"],
    ["Dragon Roll","🐉","Epic"],["Wagyu Bowl","🍲","Epic"],["Sushi Boat","⛵","Epic"],
    ["Golden Omakase","✨","Legendary"],["Ocean Crown Sushi","👑","Mythic"]
  ]},
  {id:"Tropical",name:"Tropical World",emoji:"🌴",cost:1000000,description:"Discover island treats and exotic meals.",foods:[
    ["Coconut","🥥","Common"],["Mango","🥭","Common"],["Pineapple","🍍","Common"],["Watermelon","🍉","Common"],
    ["Papaya","🧡","Uncommon"],["Kiwi","🥝","Uncommon"],["Passion Fruit","🟣","Uncommon"],
    ["Burrito","🌯","Rare"],["Nachos","🧀","Rare"],["French Fries","🍟","Rare"],
    ["Seafood Platter","🦐","Epic"],["Tropical Smoothie","🥤","Epic"],
    ["Island Feast","🍱","Legendary"],["Sunset Fruit Bowl","🌅","Legendary"],["Paradise Pizza","🌺","Mythic"]
  ]},
  {id:"Cosmic",name:"Cosmic Food World",emoji:"🌌",cost:10000000,description:"The rarest foods are waiting among the stars.",foods:[
    ["Star Cookie","⭐","Common"],["Moon Mochi","🌙","Common"],["Comet Popcorn","☄️","Common"],
    ["Nebula Noodles","🍜","Uncommon"],["Meteor Meatball","☄️","Uncommon"],["Stardust Shake","🥤","Uncommon"],
    ["Galaxy Donut","🍩🌌","Rare"],["Planet Pancake","🥞🪐","Rare"],
    ["Dragon Burger","🐉🍔","Epic"],["Celestial Ramen","🍜✨","Epic"],
    ["Black Hole Brownie","🕳️","Legendary"],["Supernova Sushi","💥","Legendary"],["Astral Lobster","🦞✨","Legendary"],
    ["Eternal Cosmic Feast","🌌🍱","Mythic"],["Universe Cake","🎂🌠","Mythic"]
  ]}
];

const foods = worldDefinitions.flatMap(w=>w.foods.map(f=>({...f,world:w.id})));

const legacyWinter = [
  ["Frost Cookie","🍪❄️","Common"],["Snowflake Candy","🍬","Common"],["Hot Cocoa","☕","Uncommon"],["Gingerbread","🍪","Uncommon"],
  ["Snowman Cupcake","🧁","Rare"],["Frozen Donut","🍩🧊","Rare"],["Crystal Ice Cream","🍨💎","Epic"],["Frostbite Cake","🎂❄️","Epic"],
  ["Aurora Dessert","🍧🌌","Legendary"],["Glacier Golden Feast","🍱💠","Mythic"]
].map(([name,emoji,rarity])=>({name,emoji,rarity}));

const legacyChristmas = [
  ["Candy Cane Cookie","🍪🍬","Common"],["Mint Chocolate","🍫","Common"],["Christmas Pudding","🍮","Uncommon"],["Peppermint Cocoa","☕🍬","Uncommon"],
  ["Reindeer Cupcake","🧁🦌","Rare"],["Snow Globe Donut","🍩❄️","Rare"],["Holiday Macaron","🍬🎄","Epic"],["Golden Gingerbread","🍪✨","Epic"],
  ["Santa's Feast","🍱🎅","Legendary"],["Star of Christmas","🌟🎄","Mythic"]
].map(([name,emoji,rarity])=>({name,emoji,rarity}));

const boxes = [
  {id:"basic",name:"Basic Box",emoji:"📦",price:25,luck:1,description:"A simple box for new collectors."},
  {id:"premium",name:"Premium Box",emoji:"🎁",price:100,luck:1.25,description:"A better chance at uncommon discoveries."},
  {id:"legendary",name:"Legendary Box",emoji:"💎",price:300,luck:1.55,description:"A stronger chance at rare foods."},
  {id:"deluxe",name:"Deluxe Box",emoji:"🧰",price:1000,luck:1.9,description:"A premium box with improved odds."},
  {id:"royal",name:"Royal Box",emoji:"👑",price:5000,luck:2.3,description:"For collectors chasing high rarities."},
  {id:"cosmic",name:"Cosmic Box",emoji:"🌌",price:25000,luck:2.8,description:"A powerful box for serious collectors."},
  {id:"divine",name:"Divine Box",emoji:"✨",price:100000,luck:3.4,description:"Excellent odds for legendary foods."},
  {id:"mystery",name:"Mystery Box",emoji:"❔",price:500000,luck:4.2,description:"The most powerful standard box."}
];

const upgradeTypes = [
  {id:"click",name:"Click Power",emoji:"🪙",description:"+1 base money per click",base:100,step:1},
  {id:"luck",name:"Lucky Finder",emoji:"🍀",description:"Improves the odds of higher rarities",base:250,step:0.18},
  {id:"box",name:"Box Bonus",emoji:"📦",description:"Earn a small coin bonus when opening boxes",base:500,step:0.05}
];

const achievementDefinitions = [
  ["First Click","Earn money for the first time.",s=>s.totalClicks>=1,100],
  ["Getting Started","Earn $1,000 total.",s=>s.totalEarned>=1000,250],
  ["Pocket Full","Hold $5,000 at once.",s=>s.money>=5000,500],
  ["Big Saver","Hold $50,000 at once.",s=>s.money>=50000,2500],
  ["First Box","Open your first box.",s=>s.boxesOpened>=1,150],
  ["Box Fan","Open 25 boxes.",s=>s.boxesOpened>=25,1000],
  ["Box Expert","Open 100 boxes.",s=>s.boxesOpened>=100,5000],
  ["Box Legend","Open 500 boxes.",s=>s.boxesOpened>=500,20000],
  ["Food Finder","Discover 10 foods.",s=>Object.keys(s.inventory).filter(k=>s.inventory[k]>0).length>=10,1000],
  ["Collector","Discover 25 foods.",s=>Object.keys(s.inventory).filter(k=>s.inventory[k]>0).length>=25,2500],
  ["Food Master","Discover 50 foods.",s=>Object.keys(s.inventory).filter(k=>s.inventory[k]>0).length>=50,7500],
  ["Full Index","Discover all 89 foods.",s=>foods.every(f=>(s.inventory[f.name]||0)>0),50000],
  ["Rare Find","Discover a Rare food.",s=>hasRarity("Rare"),500],
  ["Epic Find","Discover an Epic food.",s=>hasRarity("Epic"),1000],
  ["Legendary Find","Discover a Legendary food.",s=>hasRarity("Legendary"),3000],
  ["Mythic Find","Discover a Mythic food.",s=>hasRarity("Mythic"),10000],
  ["World Traveler","Unlock Candy World.",s=>s.unlockedWorlds.includes("Candy"),1000],
  ["Sushi Explorer","Unlock Sushi World.",s=>s.unlockedWorlds.includes("Sushi"),5000],
  ["Island Explorer","Unlock Tropical World.",s=>s.unlockedWorlds.includes("Tropical"),15000],
  ["Beyond the Stars","Unlock Cosmic Food World.",s=>s.unlockedWorlds.includes("Cosmic"),50000],
  ["First Rebirth","Rebirth once.",s=>s.rebirths>=1,1000],
  ["Rebirth Veteran","Rebirth 5 times.",s=>s.rebirths>=5,10000],
  ["Upgrade Beginner","Purchase 5 upgrades.",s=>totalUpgradeLevels()>=5,1000],
  ["Upgrade Master","Reach 20 upgrade levels total.",s=>totalUpgradeLevels()>=20,5000],
  ["Dedicated Player","Reach a 7-day login streak.",s=>s.loginStreak>=7,5000]
];

let state = createDefaultState();

function createDefaultState(){
  return {
    money:0, boxesOpened:0, inventory:{}, clickLevel:0, legacyClickBonus:0, luckLevel:0, boxLevel:0,
    unlockedWorlds:["Starter"], rebirths:0, tokens:0, totalClicks:0, totalEarned:0,
    totalSpent:0, totalFoodsFound:0, totalUpgrades:0, dailyDate:"", dailyClicks:0,
    dailyBoxes:0, challengeIds:[], challengeProgress:{}, claimedChallenges:[],
    lastLoginDate:"", loginStreak:0, loginClaimDate:"", claimedAchievements:[],
    legacyWinter:{}, legacyChristmas:{}, lastResult:null
  };
}

function number(v,min=0){return Math.max(min,Number(v)||0);}

function loadGame(){
  try{
    const raw=localStorage.getItem(SAVE_KEY);
    if(!raw)return;
    const old=JSON.parse(raw)||{};
    const fresh=createDefaultState();

    state={...fresh,...old};
    state.money=number(old.money);
    state.boxesOpened=number(old.boxesOpened);
    state.inventory=old.inventory&&typeof old.inventory==="object"?old.inventory:{};
    state.clickLevel=number(old.clickLevel);
    state.legacyClickBonus=Math.max(number(old.legacyClickBonus),Math.max(0,number(old.clickValue,1)-1));
    state.luckLevel=number(old.luckLevel);
    state.boxLevel=number(old.boxLevel);
    state.unlockedWorlds=Array.isArray(old.unlockedWorlds)?old.unlockedWorlds:["Starter"];
    if(!state.unlockedWorlds.includes("Starter"))state.unlockedWorlds.unshift("Starter");
    state.rebirths=number(old.rebirths);
    state.tokens=number(old.tokens);
    state.totalClicks=number(old.totalClicks);
    state.totalEarned=number(old.totalEarned, state.money);
    state.totalSpent=number(old.totalSpent);
    state.totalFoodsFound=number(old.totalFoodsFound);
    state.totalUpgrades=number(old.totalUpgrades);
    state.claimedAchievements=Array.isArray(old.claimedAchievements)?old.claimedAchievements:[];
    state.challengeIds=Array.isArray(old.challengeIds)?old.challengeIds:[];
    state.challengeProgress=old.challengeProgress||{};
    state.claimedChallenges=Array.isArray(old.claimedChallenges)?old.claimedChallenges:[];
    state.loginStreak=number(old.loginStreak);
    state.lastLoginDate=old.lastLoginDate||"";
    state.loginClaimDate=old.loginClaimDate||"";
    state.legacyWinter={...(old.legacyWinter||{}),...(old.winterInventory||{})};
    state.legacyChristmas={...(old.legacyChristmas||{}),...(old.christmasInventory||{})};

    [
      "winterInventory","christmasInventory","snowflakes","candyCanes",
      "clicksSinceSnowflake","clicksSinceCandyCane","winterUpgradeCount",
      "christmasClickUpgradeCount","christmasLuckLevel","christmasDailyRewardDate",
      "christmasQuestData","dailyQuestData"
    ].forEach(k=>delete state[k]);

    state.dailyDate=old.dailyDate||"";
    state.dailyClicks=number(old.dailyClicks);
    state.dailyBoxes=number(old.dailyBoxes);
    ensureChallenges();
  }catch(e){
    console.warn("Save migration issue:",e);
  }
}

function saveGame(){
  try{localStorage.setItem(SAVE_KEY,JSON.stringify(state));}
  catch(e){console.error("Save failed:",e);}
}

function moneyText(n){return "$"+Math.floor(n).toLocaleString();}
function ownedCount(){return foods.filter(f=>(state.inventory[f.name]||0)>0).length;}
function totalUpgradeLevels(){return state.clickLevel+state.luckLevel+state.boxLevel;}
function clickReward(){return Math.max(1,1+state.clickLevel+state.legacyClickBonus+state.rebirths)*(1+state.rebirths*.1);}
function rebirthRequirement(){return 1000000*Math.pow(5,state.rebirths);}
function rebirthBonus(){return state.rebirths*10;}
function hasRarity(r){return foods.some(f=>f.rarity===r&&(state.inventory[f.name]||0)>0);}
function rarityClass(r){return r.toLowerCase();}

function weightedRarity(luck){
  const weights=RARITY_WEIGHTS.map((w,i)=>w*Math.pow(luck,i*.85));
  let roll=Math.random()*weights.reduce((a,b)=>a+b,0);
  for(let i=0;i<weights.length;i++){
    roll-=weights[i];
    if(roll<=0)return RARITIES[i];
  }
  return "Common";
}

function availableFoods(){
  return foods.filter(f=>state.unlockedWorlds.includes(f.world));
}

function randomFood(box){
  const luck=box.luck*(1+state.luckLevel*.18)*(1+state.rebirths*.03);
  const rarity=weightedRarity(luck);
  const pool=availableFoods().filter(f=>f.rarity===rarity);
  const fallback=availableFoods();
  const list=pool.length?pool:fallback;
  return list[Math.floor(Math.random()*list.length)]||foods[0];
}

function showResult(food,boxName){
  state.inventory[food.name]=(state.inventory[food.name]||0)+1;
  state.totalFoodsFound++;
  state.lastResult={food,boxName};
  document.getElementById("result").innerHTML=`<div class="result-card"><div class="result-food">${food.emoji}</div><h3>${food.name}</h3><span class="rarity ${rarityClass(food.rarity)}">${food.rarity}</span><p>${food.world} World · Owned: ${state.inventory[food.name]}</p><small>${boxName}</small></div>`;
}

function openBox(id){
  const box=boxes.find(b=>b.id===id);
  if(!box)return;
  if(state.money<box.price){
    message("Not enough money",`You need ${moneyText(box.price)} to open the ${box.name}.`);
    return;
  }
  state.money-=box.price;
  state.totalSpent+=box.price;
  state.boxesOpened++;
  state.dailyBoxes++;
  const bonus=Math.floor(state.money*(state.boxLevel*.005));
  if(bonus>0)state.money+=bonus;
  const food=randomFood(box);
  showResult(food,box.name);
  updateChallenges();
  updateAll();
  saveGame();
}

function message(title,body){
  document.getElementById("result").innerHTML=`<div class="message-card"><h3>${title}</h3><p>${body}</p></div>`;
}

function earnMoney(){
  const reward=clickReward();
  state.money+=reward;
  state.totalClicks++;
  state.totalEarned+=reward;
  state.dailyClicks++;
  updateChallenges();
  updateAll();
  saveGame();
}

function renderBoxes(){
  document.getElementById("boxGrid").innerHTML=boxes.map(b=>`<article class="game-card box-card"><div class="card-emoji">${b.emoji}</div><h3>${b.name}</h3><strong class="price">${moneyText(b.price)}</strong><p>${b.description}</p><p class="muted">Luck ×${b.luck.toFixed(2)}</p><button class="primary" data-box="${b.id}" ${state.money<b.price?"disabled":""}>Open Box</button></article>`).join("");
  document.querySelectorAll("[data-box]").forEach(btn=>btn.addEventListener("click",()=>openBox(btn.dataset.box)));
}

function renderWorlds(){
  document.getElementById("worldGrid").innerHTML=worldDefinitions.map(w=>{
    const unlocked=state.unlockedWorlds.includes(w.id);
    const found=w.foods.filter(f=>(state.inventory[f[0]]||0)>0).length;
    return `<article class="game-card world-card ${unlocked?"unlocked":""}"><div class="card-emoji">${w.emoji}</div><h3>${w.name}</h3><p>${w.description}</p><p class="muted">${found}/${w.foods.length} foods discovered</p>${unlocked?'<span class="status">UNLOCKED</span>':`<strong class="price">${moneyText(w.cost)}</strong><button class="primary" data-world="${w.id}" ${state.money<w.cost?"disabled":""}>Unlock World</button>`}</article>`;
  }).join("");
  document.querySelectorAll("[data-world]").forEach(btn=>btn.addEventListener("click",()=>unlockWorld(btn.dataset.world)));
}

function unlockWorld(id){
  const w=worldDefinitions.find(x=>x.id===id);
  if(!w||state.unlockedWorlds.includes(id))return;
  if(state.money<w.cost){
    message("Not enough money",`You need ${moneyText(w.cost)} to unlock ${w.name}.`);
    return;
  }
  state.money-=w.cost;
  state.totalSpent+=w.cost;
  state.unlockedWorlds.push(id);
  message("World unlocked!",`${w.emoji} ${w.name} is now open. Its foods can appear in your boxes!`);
  updateAll();
  saveGame();
}

function renderUpgrades(){
  document.getElementById("upgradeGrid").innerHTML=upgradeTypes.map(u=>{
    const level=state[u.id+"Level"];
    const cost=Math.floor(u.base*Math.pow(2.05,level));
    return `<article class="game-card upgrade-card"><div class="card-emoji">${u.emoji}</div><h3>${u.name}</h3><p>${u.description}</p><div class="level">LEVEL ${level}/10</div><div class="progress"><span style="width:${level*10}%"></span></div><strong class="price">${level>=10?"MAX LEVEL":moneyText(cost)}</strong><button class="primary" data-upgrade="${u.id}" ${level>=10||state.money<cost?"disabled":""}>${level>=10?"Maxed":"Upgrade"}</button></article>`;
  }).join("");
  document.querySelectorAll("[data-upgrade]").forEach(btn=>btn.addEventListener("click",()=>buyUpgrade(btn.dataset.upgrade)));
}

function buyUpgrade(id){
  const u=upgradeTypes.find(x=>x.id===id);
  if(!u)return;
  const key=id+"Level";
  const level=state[key];
  if(level>=10)return;
  const cost=Math.floor(u.base*Math.pow(2.05,level));
  if(state.money<cost)return message("Not enough money",`You need ${moneyText(cost)} for this upgrade.`);
  state.money-=cost;
  state.totalSpent+=cost;
  state[key]++;
  state.totalUpgrades++;
  updateAll();
  saveGame();
}

function doRebirth(){
  const req=rebirthRequirement();
  if(state.money<req)return;
  const gained=Math.max(1,Math.floor(Math.sqrt(state.money/req)));
  state.money=0;
  state.rebirths++;
  state.tokens+=gained;
  message("Rebirth complete!",`You earned ${gained} Rebirth Token${gained===1?"":"s"}. Your permanent click bonus increased!`);
  updateAll();
  saveGame();
}

function dailyKey(){
  const d=new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}

function previousDate(key){
  const d=new Date(key+"T12:00:00");
  d.setDate(d.getDate()-1);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}

function prepareDaily(){
  const today=dailyKey();
  if(state.dailyDate!==today){
    state.dailyDate=today;
    state.dailyClicks=0;
    state.dailyBoxes=0;
    state.challengeIds=[];
    state.challengeProgress={};
    state.claimedChallenges=[];
    ensureChallenges();
  }
  const yesterday=previousDate(today);
  if(state.lastLoginDate!==today){
    state.loginStreak=state.lastLoginDate===yesterday?state.loginStreak+1:1;
    state.lastLoginDate=today;
  }
}

const challengePool=[
  {id:"click10",name:"Warm Up",desc:"Click the coin 10 times.",goal:10,reward:250,type:"click"},
  {id:"click20",name:"Quick Fingers",desc:"Click the coin 20 times.",goal:20,reward:500,type:"click"},
  {id:"click50",name:"Clicking Session",desc:"Click the coin 50 times.",goal:50,reward:900,type:"click"},
  {id:"click100",name:"Coin Collector",desc:"Click the coin 100 times.",goal:100,reward:1500,type:"click"},
  {id:"click200",name:"Click Champion",desc:"Click the coin 200 times.",goal:200,reward:3000,type:"click"},
  {id:"box1",name:"First Discovery",desc:"Open 1 food box.",goal:1,reward:200,type:"box"},
  {id:"box2",name:"Double Discovery",desc:"Open 2 food boxes.",goal:2,reward:450,type:"box"},
  {id:"box3",name:"Box Opener",desc:"Open 3 food boxes.",goal:3,reward:750,type:"box"},
  {id:"box5",name:"Box Collector",desc:"Open 5 food boxes.",goal:5,reward:1200,type:"box"},
  {id:"box10",name:"Box Marathon",desc:"Open 10 food boxes.",goal:10,reward:2500,type:"box"},
  {id:"earn500",name:"Small Savings",desc:"Earn $500 by clicking today.",goal:500,reward:250,type:"earn"},
  {id:"earn1000",name:"Pocket Change",desc:"Earn $1,000 by clicking today.",goal:1000,reward:450,type:"earn"},
  {id:"earn2500",name:"Pocket Builder",desc:"Earn $2,500 by clicking today.",goal:2500,reward:800,type:"earn"},
  {id:"earn5000",name:"Big Day",desc:"Earn $5,000 by clicking today.",goal:5000,reward:1500,type:"earn"},
  {id:"earn10000",name:"Money Maker",desc:"Earn $10,000 by clicking today.",goal:10000,reward:3000,type:"earn"},
  {id:"earn25000",name:"High Roller",desc:"Earn $25,000 by clicking today.",goal:25000,reward:6000,type:"earn"},
  {id:"click300",name:"Dedicated Clicker",desc:"Click the coin 300 times.",goal:300,reward:4500,type:"click"},
  {id:"box15",name:"Box Specialist",desc:"Open 15 food boxes.",goal:15,reward:4000,type:"box"},
  {id:"earn50000",name:"Fortune Builder",desc:"Earn $50,000 by clicking today.",goal:50000,reward:10000,type:"earn"},
  {id:"click500",name:"Clicking Legend",desc:"Click the coin 500 times.",goal:500,reward:7500,type:"click"}
];

function ensureChallenges(){
  if(state.challengeIds.length===0){
    const pool=[...challengePool].sort(()=>Math.random()-.5);
    state.challengeIds=pool.slice(0,3).map(x=>x.id);
    state.challengeProgress={};
    state.claimedChallenges=[];
  }
}

function updateChallenges(){
  state.challengeIds.forEach(id=>{
    const c=challengePool.find(x=>x.id===id);
    if(!c)return;
    if(c.type==="click")state.challengeProgress[id]=state.dailyClicks;
    if(c.type==="box")state.challengeProgress[id]=state.dailyBoxes;
    if(c.type==="earn")state.challengeProgress[id]=Math.min(c.goal,(state.challengeProgress[id]||0)+clickReward());
  });
}

function claimChallenge(id){
  const c=challengePool.find(x=>x.id===id);
  if(!c||state.claimedChallenges.includes(id))return;
  if((state.challengeProgress[id]||0)<c.goal)return;
  state.claimedChallenges.push(id);
  state.money+=c.reward;
  state.totalEarned+=c.reward;
  updateAll();
  saveGame();
}

function claimDaily(){
  const today=dailyKey();
  if(state.loginClaimDate===today)return;
  const reward=100+Math.min(14,state.loginStreak-1)*50;
  state.money+=reward;
  state.totalEarned+=reward;
  state.loginClaimDate=today;
  updateAll();
  saveGame();
  message("Daily reward claimed!",`You received ${moneyText(reward)}. Come back tomorrow!`);
}

function renderDaily(){
  const today=dailyKey();
  const reward=100+Math.min(14,state.loginStreak-1)*50;
  document.getElementById("streakText").textContent=`🔥 Current login streak: ${state.loginStreak} day${state.loginStreak===1?"":"s"}`;
  document.getElementById("loginReward").textContent=moneyText(reward);
  const loginBtn=document.getElementById("claimLoginButton");
  loginBtn.disabled=state.loginClaimDate===today;
  loginBtn.textContent=loginBtn.disabled?"Claimed Today ✓":"Claim Daily Reward";
  document.getElementById("challengeList").innerHTML=state.challengeIds.map(id=>{
    const c=challengePool.find(x=>x.id===id);
    if(!c)return "";
    const p=Math.min(c.goal,state.challengeProgress[id]||0);
    const claimed=state.claimedChallenges.includes(id);
    return `<div class="challenge"><div><strong>${c.name}</strong><p>${c.desc}</p><small>${p.toLocaleString()} / ${c.goal.toLocaleString()} · Reward ${moneyText(c.reward)}</small></div><button class="secondary" data-challenge="${id}" ${claimed||p<c.goal?"disabled":""}>${claimed?"Claimed":"Claim"}</button></div>`;
  }).join("");
  document.querySelectorAll("[data-challenge]").forEach(b=>b.addEventListener("click",()=>claimChallenge(b.dataset.challenge)));
}

function renderAchievements(){
  document.getElementById("achievementGrid").innerHTML=achievementDefinitions.map(([name,desc,check,reward],i)=>{
    const done=state.claimedAchievements.includes(i);
    return `<article class="achievement ${done?"earned":""}"><div class="achievement-icon">${done?"🏅":"🔒"}</div><div><strong>${name}</strong><p>${desc}</p><small>Reward: ${moneyText(reward)} ${done?"· Claimed":"· "+(check(state)?"Ready to claim":"In progress")}</small></div><button class="secondary" data-achievement="${i}" ${done||!check(state)?"disabled":""}>${done?"Claimed":"Claim"}</button></article>`;
  }).join("");
  document.querySelectorAll("[data-achievement]").forEach(b=>b.addEventListener("click",()=>claimAchievement(Number(b.dataset.achievement))));
}

function claimAchievement(i){
  const a=achievementDefinitions[i];
  if(!a||state.claimedAchievements.includes(i)||!a[2](state))return;
  state.claimedAchievements.push(i);
  state.money+=a[3];
  state.totalEarned+=a[3];
  updateAll();
  saveGame();
}

// FOOD INDEX 2.0 — corrected renderer
function renderCollection(){
  const grid = document.getElementById("foodCollection");
  const empty = document.getElementById("collectionEmpty");

  if (!grid) {
    console.error("Food Index: #foodCollection is missing from index.html");
    return;
  }

  const search = (document.getElementById("foodSearch")?.value || "").trim().toLowerCase();
  const rarity = document.getElementById("rarityFilter")?.value || "all";
  const world = document.getElementById("worldFilter")?.value || "all";

  const source = Array.isArray(foods) ? foods : [];
  const inventory = state?.inventory && typeof state.inventory === "object" ? state.inventory : {};

  const filtered = source.filter(food =>
    (!search || String(food.name || "").toLowerCase().includes(search)) &&
    (rarity === "all" || food.rarity === rarity) &&
    (world === "all" || food.world === world)
  );

  grid.innerHTML = filtered.map(food => {
    const qty = Number(inventory[food.name] || 0);
    const found = qty > 0;
    const rarityClassName = String(food.rarity || "Common").toLowerCase();
    const worldName = worldDefinitions.find(w => w.id === food.world)?.name || food.world || "Unknown World";

    return `<article class="food-item ${rarityClassName}-border ${found ? "found" : ""}">
      <div class="food-emoji">${found ? food.emoji : "❔"}</div>
      <strong>${found ? food.name : "???"}</strong>
      <span class="rarity ${rarityClassName}">${food.rarity || "Common"}</span>
      <small>${worldName} · Owned: ${qty}</small>
    </article>`;
  }).join("");

  if (empty) {
    empty.textContent = source.length
      ? "No foods match those filters."
      : "Food data failed to load. Check that the v0.1.0 script.js is connected.";

    empty.classList.toggle("hidden", filtered.length > 0);
  }

  console.info(`Food Index rendered: ${filtered.length}/${source.length} foods`);
}

function renderLegacy(containerId,list,inventory){
  document.getElementById(containerId).innerHTML=list.map(f=>{
    const qty=inventory[f.name]||0;
    return `<article class="food-item ${f.rarity.toLowerCase()}-border ${qty>0?"found":""}"><div>${qty>0?f.emoji:"❔"}</div><strong>${qty>0?f.name:"???"}</strong><span class="rarity ${f.rarity.toLowerCase()}">${f.rarity}</span><small>Owned: ${qty}</small></article>`;
  }).join("");
}

function renderStats(){
  const rows=[
    ["Total clicks",state.totalClicks.toLocaleString()],
    ["Total money earned",moneyText(state.totalEarned)],
    ["Total money spent",moneyText(state.totalSpent)],
    ["Foods discovered",`${ownedCount()} / ${foods.length}`],
    ["Food copies collected",state.totalFoodsFound.toLocaleString()],
    ["Total upgrades",state.totalUpgrades.toLocaleString()],
    ["Achievements claimed",`${state.claimedAchievements.length} / 25`],
    ["Daily login streak",`${state.loginStreak} days`],
    ["Rebirth tokens earned",state.tokens.toLocaleString()],
    ["Worlds unlocked",`${state.unlockedWorlds.length} / 5`]
  ];

  document.getElementById("statisticsGrid").innerHTML=rows.map(([a,b])=>`<div class="stat-line"><span>${a}</span><strong>${b}</strong></div>`).join("");
}

function renderRebirth(){
  const req=rebirthRequirement();
  document.getElementById("rebirthTitle").textContent=`Rebirth ${state.rebirths+1}`;
  document.getElementById("rebirthInfo").textContent=`Requirement: ${moneyText(req)} · Current money: ${moneyText(state.money)} · Reward: ${Math.max(1,Math.floor(Math.sqrt(state.money/req)))} token(s)`;
  document.getElementById("rebirthBonus").textContent=`+${rebirthBonus()}%`;
  document.getElementById("rebirthButton").disabled=state.money<req;
}

function updateAll(){
  document.getElementById("money").textContent=moneyText(state.money);
  document.getElementById("foodCount").textContent=`${ownedCount()}/${foods.length}`;
  document.getElementById("boxCount").textContent=state.boxesOpened.toLocaleString();
  document.getElementById("rebirthCount").textContent=state.rebirths.toLocaleString();
  document.getElementById("tokenCount").textContent=state.tokens.toLocaleString();
  document.getElementById("worldCount").textContent=`${state.unlockedWorlds.length}/5`;
  document.getElementById("clickValue").textContent=moneyText(clickReward());

  renderBoxes();
  renderWorlds();
  renderUpgrades();
  renderRebirth();
  renderDaily();
  renderAchievements();
  renderCollection();

  renderLegacy("winterCollection",legacyWinter,state.legacyWinter);
  renderLegacy("christmasCollection",legacyChristmas,state.legacyChristmas);
  renderStats();
}

function resetGame(){
  if(!confirm("Reset all Food Box Simulator progress? This cannot be undone."))return;
  localStorage.removeItem(SAVE_KEY);
  state=createDefaultState();
  prepareDaily();
  updateAll();
  message("Game reset","Your new Food Box Simulator journey starts now.");
  saveGame();
}

function init(){
  loadGame();
  prepareDaily();

  // Render the Food Index independently during startup.
  renderCollection();

  document.getElementById("coinButton").addEventListener("click",earnMoney);
  document.getElementById("rebirthButton").addEventListener("click",doRebirth);
  document.getElementById("claimLoginButton").addEventListener("click",claimDaily);
  document.getElementById("resetButton").addEventListener("click",resetGame);

  ["foodSearch","rarityFilter","worldFilter"].forEach(id => {
    document.getElementById(id).addEventListener(
      id==="foodSearch" ? "input" : "change",
      renderCollection
    );
  });

  updateAll();
  saveGame();

  setInterval(()=>{
    prepareDaily();
    updateAll();
    saveGame();
  },30000);

  window.addEventListener("beforeunload",saveGame);
}

init();