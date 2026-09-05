import { useState, useMemo } from "react";

// ============================================================
// FONT LOADING
// ============================================================

if (typeof document !== "undefined") {
  const fontLink = document.createElement("link");
  fontLink.rel = "stylesheet";
  fontLink.href = "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap";
  document.head.appendChild(fontLink);
}

// ============================================================
// ELEMENT THEMES
// gradient : CSS linear-gradient string for the card art area
// accent   : main highlight color for borders and badges
// emoji    : element icon shown on cards and filters
// ============================================================

const ELEMENT_THEMES = {
  Fire:      { gradient: "linear-gradient(135deg, #ff4500, #8b0000)", accent: "#ff6633", emoji: "🔴" },
  Ice:       { gradient: "linear-gradient(135deg, #00cfff, #003399)", accent: "#00b4ff", emoji: "🔵" },
  Lightning: { gradient: "linear-gradient(135deg, #ffd700, #7700cc)", accent: "#ffcc00", emoji: "🟡" },
  Wind:      { gradient: "linear-gradient(135deg, #44ee55, #006622)", accent: "#33cc44", emoji: "🟢" },
  Dark:      { gradient: "linear-gradient(135deg, #9900cc, #110022)", accent: "#bb44ff", emoji: "🟣" },
  Holy:      { gradient: "linear-gradient(135deg, #fff8aa, #cc9900)", accent: "#ffdd00", emoji: "⚪" },
  Neutral:   { gradient: "linear-gradient(135deg, #aaaaaa, #333333)", accent: "#888888", emoji: "⬛" }
};

// ============================================================
// TYPE COLORS  (color of the type badge on each card)
// ============================================================

const TYPE_COLORS = {
  Materia:   "#555577",
  Hero:      "#c8a000",
  Summon:    "#9400d3",
  Spell:     "#0066cc",
  Equipment: "#bb5500",
  Support:   "#007733",
  Special:   "#cc2200"
};

// ============================================================
// RARITY COLORS
// ============================================================

const RARITY_COLORS = {
  Common:    "#888888",
  Uncommon:  "#22aa22",
  Rare:      "#3388ff",
  Legendary: "#ffd700"
};

// ============================================================
// FILTER LISTS  (used to populate dropdown menus)
// ============================================================

const ALL_GAMES     = ["FF1","FF2","FF3","FF4","FF5","FF6","FF7","FF8","FF9","FF10","FF11","FF12","FF13","FF15","FF16"];
const ALL_ELEMENTS  = ["Fire","Ice","Lightning","Wind","Dark","Holy","Neutral"];
const ALL_TYPES     = ["Materia","Hero","Summon","Spell","Equipment","Support","Special"];
const ALL_RARITIES  = ["Common","Uncommon","Rare","Legendary"];

// ============================================================
// CARD DATABASE  — all 250 cards
//
// Fields on every card:
//   id           unique number 1-250
//   number       set number string e.g. "031"
//   name         card name
//   type         Materia | Hero | Summon | Spell | Equipment | Support | Special
//   element      Fire | Ice | Lightning | Wind | Dark | Holy | Neutral
//   game         FF1 through FF16, or null for universal cards
//   rarity       Common | Uncommon | Rare | Legendary
//   cp           Crystal Point cost to play  (0 = free / resource)
//   atk          attack  (null for non-creature cards)
//   def          defense (null for non-creature cards)
//   hp           hit points (null for non-creature cards)
//   materiaSlots number of materia slots shown on the card (0-5)
//   ability      rules text
//   flavor       story quote
// ============================================================

const CARDS = [

  // ------------------------------------------------
  // MATERIA SHARDS  #001 - #030
  // 5 copies of each of the 6 elements = 30 cards.
  // These go to the Materia Zone, not the field.
  // ------------------------------------------------

  {
    id: 1, number: "001", name: "Fire Materia Shard",
    type: "Materia", element: "Fire", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Fire CP each turn.",
    flavor: '"The first flame. Ifrit's eternal hunger made solid."'
  },
  {
    id: 2, number: "002", name: "Fire Materia Shard",
    type: "Materia", element: "Fire", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Fire CP each turn.",
    flavor: '"Crimson as the world's first dawn."'
  },
  {
    id: 3, number: "003", name: "Fire Materia Shard",
    type: "Materia", element: "Fire", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Fire CP each turn.",
    flavor: '"Three flames, one purpose — the forge of empires."'
  },
  {
    id: 4, number: "004", name: "Fire Materia Shard",
    type: "Materia", element: "Fire", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Fire CP each turn.",
    flavor: '"An ember from the inferno that ends all ages."'
  },
  {
    id: 5, number: "005", name: "Fire Materia Shard",
    type: "Materia", element: "Fire", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Fire CP each turn.",
    flavor: '"The fifth flame burns coldest. It knows what fire costs."'
  },
  {
    id: 6, number: "006", name: "Ice Materia Shard",
    type: "Materia", element: "Ice", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Ice CP each turn.",
    flavor: '"Shiva's first breath, crystallized in silence."'
  },
  {
    id: 7, number: "007", name: "Ice Materia Shard",
    type: "Materia", element: "Ice", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Ice CP each turn.",
    flavor: '"The ice remembers every winter before this one."'
  },
  {
    id: 8, number: "008", name: "Ice Materia Shard",
    type: "Materia", element: "Ice", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Ice CP each turn.",
    flavor: '"Frozen mid-fall — a drop of the glacier's heart."'
  },
  {
    id: 9, number: "009", name: "Ice Materia Shard",
    type: "Materia", element: "Ice", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Ice CP each turn.",
    flavor: '"Cold as the pause between heartbeats."'
  },
  {
    id: 10, number: "010", name: "Ice Materia Shard",
    type: "Materia", element: "Ice", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Ice CP each turn.",
    flavor: '"Final winter held in a shard no larger than a fist."'
  },
  {
    id: 11, number: "011", name: "Lightning Materia Shard",
    type: "Materia", element: "Lightning", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Lightning CP each turn.",
    flavor: '"Ramuh's judgment — the first bolt he ever threw."'
  },
  {
    id: 12, number: "012", name: "Lightning Materia Shard",
    type: "Materia", element: "Lightning", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Lightning CP each turn.",
    flavor: '"Static born from two storm fronts colliding."'
  },
  {
    id: 13, number: "013", name: "Lightning Materia Shard",
    type: "Materia", element: "Lightning", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Lightning CP each turn.",
    flavor: '"A bolt seeking the tallest point in any room."'
  },
  {
    id: 14, number: "014", name: "Lightning Materia Shard",
    type: "Materia", element: "Lightning", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Lightning CP each turn.",
    flavor: '"Four charges held together by will alone."'
  },
  {
    id: 15, number: "015", name: "Lightning Materia Shard",
    type: "Materia", element: "Lightning", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Lightning CP each turn.",
    flavor: '"Storms always save the best strike for last."'
  },
  {
    id: 16, number: "016", name: "Wind Materia Shard",
    type: "Materia", element: "Wind", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Wind CP each turn.",
    flavor: '"Garuda's first wingbeat. The world still feels it."'
  },
  {
    id: 17, number: "017", name: "Wind Materia Shard",
    type: "Materia", element: "Wind", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Wind CP each turn.",
    flavor: '"A gale pressed flat and folded into crystal."'
  },
  {
    id: 18, number: "018", name: "Wind Materia Shard",
    type: "Materia", element: "Wind", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Wind CP each turn.",
    flavor: '"Three winds from three directions, meeting as one."'
  },
  {
    id: 19, number: "019", name: "Wind Materia Shard",
    type: "Materia", element: "Wind", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Wind CP each turn.",
    flavor: '"Restless as the sky the hour before a storm."'
  },
  {
    id: 20, number: "020", name: "Wind Materia Shard",
    type: "Materia", element: "Wind", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Wind CP each turn.",
    flavor: '"The final gust. It carries the names of the fallen."'
  },
  {
    id: 21, number: "021", name: "Dark Materia Shard",
    type: "Materia", element: "Dark", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Dark CP each turn.",
    flavor: '"Shadow that refuses to be cast — it simply is."'
  },
  {
    id: 22, number: "022", name: "Dark Materia Shard",
    type: "Materia", element: "Dark", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Dark CP each turn.",
    flavor: '"Darkness with weight. Not absence. Presence."'
  },
  {
    id: 23, number: "023", name: "Dark Materia Shard",
    type: "Materia", element: "Dark", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Dark CP each turn.",
    flavor: '"Three shadows meeting where no light has ever been."'
  },
  {
    id: 24, number: "024", name: "Dark Materia Shard",
    type: "Materia", element: "Dark", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Dark CP each turn.",
    flavor: '"The void's echo, compressed to something you can hold."'
  },
  {
    id: 25, number: "025", name: "Dark Materia Shard",
    type: "Materia", element: "Dark", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Dark CP each turn.",
    flavor: '"Deepest dark. Ancient. Patient. Absolute."'
  },
  {
    id: 26, number: "026", name: "Holy Materia Shard",
    type: "Materia", element: "Holy", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Holy CP each turn.",
    flavor: '"Alexander's first blessing. The world cracked open."'
  },
  {
    id: 27, number: "027", name: "Holy Materia Shard",
    type: "Materia", element: "Holy", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Holy CP each turn.",
    flavor: '"Light that heals before it touches."'
  },
  {
    id: 28, number: "028", name: "Holy Materia Shard",
    type: "Materia", element: "Holy", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Holy CP each turn.",
    flavor: '"Three prayers answered in crystalline form."'
  },
  {
    id: 29, number: "029", name: "Holy Materia Shard",
    type: "Materia", element: "Holy", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Holy CP each turn.",
    flavor: '"The warmth that remains after all flames are gone."'
  },
  {
    id: 30, number: "030", name: "Holy Materia Shard",
    type: "Materia", element: "Holy", game: null, rarity: "Common",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to your Materia Zone. Provides 1 Holy CP each turn.",
    flavor: '"The fifth light. It outlasts every darkness."'
  },

  // ------------------------------------------------
  // HEROES  #031 - #075
  // 45 hero cards covering FF1 through FF16
  // ------------------------------------------------

  {
    id: 31, number: "031", name: "Warrior of Light",
    type: "Hero", element: "Holy", game: "FF1", rarity: "Rare",
    cp: 4, atk: 4, def: 2, hp: 7, materiaSlots: 3,
    ability: "Legendary Weapon — When equipped with a Holy weapon, gain +2 ATK and Shield (block next 2 damage). Once per turn.",
    flavor: '"He carries no name. Only the light of four crystals and the weight of a dying world."'
  },
  {
    id: 32, number: "032", name: "Firion",
    type: "Hero", element: "Holy", game: "FF2", rarity: "Uncommon",
    cp: 3, atk: 3, def: 2, hp: 6, materiaSlots: 4,
    ability: "Wild Rose — Firion may equip 2 Equipment cards simultaneously. The second card costs 2 CP less.",
    flavor: '"For the wild rose. For everyone who has no one left to fight for them."'
  },
  {
    id: 33, number: "033", name: "Onion Knight",
    type: "Hero", element: "Wind", game: "FF3", rarity: "Uncommon",
    cp: 2, atk: 2, def: 1, hp: 4, materiaSlots: 5,
    ability: "Job Master — This card costs 1 less CP for each filled Materia Slot it has. Minimum cost is 0.",
    flavor: '"They called him Onion Knight as a joke. He made them deeply regret the joke."'
  },
  {
    id: 34, number: "034", name: "Cecil Harvey",
    type: "Hero", element: "Dark", game: "FF4", rarity: "Rare",
    cp: 4, atk: 3, def: 3, hp: 8, materiaSlots: 3,
    ability: "Paladin Oath — Pay 2 Holy CP: Cecil becomes Holy element, gains +2 ATK, and becomes immune to Dark spells.",
    flavor: '"Once a Dark Knight who served a tyrant. He chose the harder path: becoming the light."'
  },
  {
    id: 35, number: "035", name: "Kain Highwind",
    type: "Hero", element: "Wind", game: "FF4", rarity: "Uncommon",
    cp: 3, atk: 5, def: 1, hp: 5, materiaSlots: 2,
    ability: "Jump — Skip your next attack. The following turn deal double ATK damage and bypass the target's DEF entirely.",
    flavor: '"He falls like judgment from a sky that knows exactly where to strike."'
  },
  {
    id: 36, number: "036", name: "Rosa Farrell",
    type: "Hero", element: "Holy", game: "FF4", rarity: "Uncommon",
    cp: 3, atk: 1, def: 2, hp: 6, materiaSlots: 4,
    ability: "White Magic — Pay 1 Holy CP: Restore 3 HP to any Hero card or your Crystal. Once per turn.",
    flavor: '"Her prayers reach even the darkest moon. Nothing that loves is truly beyond saving."'
  },
  {
    id: 37, number: "037", name: "Bartz Klauser",
    type: "Hero", element: "Wind", game: "FF5", rarity: "Uncommon",
    cp: 3, atk: 3, def: 2, hp: 6, materiaSlots: 5,
    ability: "Mime — Copy the last ability used by any card in play this turn. Pay 1 CP of any type to activate.",
    flavor: '"Show me what you have got. Give me a moment. I will show you better."'
  },
  {
    id: 38, number: "038", name: "Galuf Halm Baldesion",
    type: "Hero", element: "Wind", game: "FF5", rarity: "Rare",
    cp: 4, atk: 4, def: 3, hp: 8, materiaSlots: 2,
    ability: "Old Warrior — Cannot be reduced below 1 HP by any single attack. Survives at 1 HP until your next turn ends.",
    flavor: '"No power in this world or the next can break a grandfather's will."'
  },
  {
    id: 39, number: "039", name: "Terra Branford",
    type: "Hero", element: "Fire", game: "FF6", rarity: "Rare",
    cp: 4, atk: 4, def: 2, hp: 7, materiaSlots: 5,
    ability: "Trance — When Terra HP drops to 2 or below, her ATK doubles until end of turn. Triggers once per game.",
    flavor: '"She feared the power living inside her. Then she chose to use it to save a dying world."'
  },
  {
    id: 40, number: "040", name: "Locke Cole",
    type: "Hero", element: "Fire", game: "FF6", rarity: "Uncommon",
    cp: 3, atk: 3, def: 1, hp: 5, materiaSlots: 3,
    ability: "Steal — When Locke attacks any card, steal 1 filled Materia counter from that card into your Materia Zone.",
    flavor: '"Treasure hunter. Not thief. There is a difference. He will explain it after taking your things."'
  },
  {
    id: 41, number: "041", name: "Celes Chere",
    type: "Hero", element: "Ice", game: "FF6", rarity: "Rare",
    cp: 4, atk: 3, def: 3, hp: 7, materiaSlots: 4,
    ability: "Runic Blade — Once per turn, absorb 1 spell cast by any player. Negate its effect and gain 1 CP of its element.",
    flavor: '"They made her a weapon. She chose to become something harder to classify: a hero."'
  },
  {
    id: 42, number: "042", name: "Edgar Figaro",
    type: "Hero", element: "Lightning", game: "FF6", rarity: "Uncommon",
    cp: 4, atk: 3, def: 3, hp: 7, materiaSlots: 3,
    ability: "Tools — Once per turn, search your deck for any Equipment card, reveal it, and put it in your hand.",
    flavor: '"A king who wears grease and gears as a crown. He prefers it that way."'
  },
  {
    id: 43, number: "043", name: "Sabin Figaro",
    type: "Hero", element: "Fire", game: "FF6", rarity: "Uncommon",
    cp: 3, atk: 5, def: 1, hp: 6, materiaSlots: 2,
    ability: "Blitz — When attacking with no Equipment card equipped, deals +2 bonus ATK damage. His fists are the equipment.",
    flavor: '"He suplex'd a train. With his bare hands. This is documented historical fact."'
  },
  {
    id: 44, number: "044", name: "Cloud Strife",
    type: "Hero", element: "Lightning", game: "FF7", rarity: "Legendary",
    cp: 5, atk: 5, def: 2, hp: 9, materiaSlots: 5,
    ability: "Omnislash — Pay 3 Lightning CP: Deal 8 damage to any target, ignoring all DEF. Once per game.",
    flavor: '"Ex-SOLDIER. Mercenary. And whether he likes it or not — a hero. He is learning to accept that."'
  },
  {
    id: 45, number: "045", name: "Tifa Lockhart",
    type: "Hero", element: "Fire", game: "FF7", rarity: "Rare",
    cp: 4, atk: 4, def: 2, hp: 8, materiaSlots: 4,
    ability: "Final Heaven — When Tifa would be destroyed, she first deals her ATK as damage to the attacker.",
    flavor: '"She fights not just with her fists but with everything she believes in. She believes in a lot."'
  },
  {
    id: 46, number: "046", name: "Aerith Gainsborough",
    type: "Hero", element: "Holy", game: "FF7", rarity: "Legendary",
    cp: 4, atk: 2, def: 2, hp: 7, materiaSlots: 5,
    ability: "Great Gospel — Pay 2 Holy CP: Restore 4 HP to all your Heroes. Works even after Aerith has been destroyed.",
    flavor: '"The planet spoke to her. She was the only one who truly listened."'
  },
  {
    id: 47, number: "047", name: "Barret Wallace",
    type: "Hero", element: "Fire", game: "FF7", rarity: "Rare",
    cp: 4, atk: 4, def: 3, hp: 9, materiaSlots: 3,
    ability: "Big Shot — Barret can attack the opponent Crystal directly at any time, ignoring all Blockers and DEF.",
    flavor: '"He fights for Marlene. He fights for the planet. When you fight for everything, you hit harder."'
  },
  {
    id: 48, number: "048", name: "Yuffie Kisaragi",
    type: "Hero", element: "Wind", game: "FF7", rarity: "Uncommon",
    cp: 3, atk: 3, def: 1, hp: 6, materiaSlots: 5,
    ability: "Materia Hunter — When Yuffie enters play, steal 1 filled Materia Slot from any target card into your zone.",
    flavor: '"She came for the materia. She stayed because saving the world turned out to be more fun."'
  },
  {
    id: 49, number: "049", name: "Red XIII",
    type: "Hero", element: "Fire", game: "FF7", rarity: "Uncommon",
    cp: 3, atk: 3, def: 2, hp: 7, materiaSlots: 4,
    ability: "Cosmo Memory — Pay 2 Fire CP: All your Hero cards gain +2 ATK until end of turn.",
    flavor: '"Ancient as the stars. He will outlive everyone he loves. He fights to make that worth it."'
  },
  {
    id: 50, number: "050", name: "Vincent Valentine",
    type: "Hero", element: "Dark", game: "FF7", rarity: "Legendary",
    cp: 5, atk: 4, def: 2, hp: 8, materiaSlots: 3,
    ability: "Chaos Form — Pay 2 Dark CP: Gains +3 ATK and Chaos Slam which deals 5 damage to all enemies. Once per game.",
    flavor: '"He chose the coffin to escape his past. His past knocked on the lid and waited patiently."'
  },
  {
    id: 51, number: "051", name: "Squall Leonhart",
    type: "Hero", element: "Ice", game: "FF8", rarity: "Rare",
    cp: 4, atk: 4, def: 3, hp: 8, materiaSlots: 4,
    ability: "Lion Heart — When Squall HP is 3 or below, he gains +3 ATK. The lion fights hardest at defeat's edge.",
    flavor: '"Whatever. I will end it. That is all you need to know about where I stand."'
  },
  {
    id: 52, number: "052", name: "Rinoa Heartilly",
    type: "Hero", element: "Wind", game: "FF8", rarity: "Rare",
    cp: 4, atk: 3, def: 2, hp: 7, materiaSlots: 5,
    ability: "Angel Wing — Pay 1 Wind CP: Draw 2 cards then discard 1. With all 5 slots filled, all your Spells cost 0 CP.",
    flavor: '"She reached across a collapsing sky to find him. And she did."'
  },
  {
    id: 53, number: "053", name: "Quistis Trepe",
    type: "Hero", element: "Lightning", game: "FF8", rarity: "Uncommon",
    cp: 3, atk: 2, def: 3, hp: 6, materiaSlots: 4,
    ability: "Blue Magic — When any card is destroyed this turn, copy its ability. You may use it once at no CP cost.",
    flavor: '"She mastered every technique. Every one except the one that lets her forget."'
  },
  {
    id: 54, number: "054", name: "Zidane Tribal",
    type: "Hero", element: "Wind", game: "FF9", rarity: "Rare",
    cp: 4, atk: 4, def: 2, hp: 7, materiaSlots: 4,
    ability: "Trance Dyne — When HP drops to 2 or below, deal 4 damage to all enemy cards. Triggers once per game.",
    flavor: '"You do not need a reason to help people. That is the only lesson worth learning."'
  },
  {
    id: 55, number: "055", name: "Garnet Til Alexandros",
    type: "Hero", element: "Holy", game: "FF9", rarity: "Rare",
    cp: 4, atk: 2, def: 2, hp: 7, materiaSlots: 5,
    ability: "Eidolon Pact — All Summon cards cost 1 less CP while Garnet is in play.",
    flavor: '"A princess who chose adventure. A queen who chose her people. A summoner who chose both."'
  },
  {
    id: 56, number: "056", name: "Vivi Ornitier",
    type: "Hero", element: "Fire", game: "FF9", rarity: "Rare",
    cp: 3, atk: 4, def: 1, hp: 5, materiaSlots: 5,
    ability: "Doomsday — Pay 3 CP of any mix of elements: Deal 6 damage to all cards in play including your own.",
    flavor: '"He wondered why he existed. He spent his life making the answer matter to everyone around him."'
  },
  {
    id: 57, number: "057", name: "Adelbert Steiner",
    type: "Hero", element: "Lightning", game: "FF9", rarity: "Uncommon",
    cp: 4, atk: 4, def: 4, hp: 8, materiaSlots: 2,
    ability: "Sword Magic — When Steiner is paired with any Mage-type Hero, all that Mage spells deal +2 bonus damage.",
    flavor: '"Duty is a blade. He keeps his sharp. He follows it wherever it leads, even to righteousness."'
  },
  {
    id: 58, number: "058", name: "Tidus",
    type: "Hero", element: "Ice", game: "FF10", rarity: "Rare",
    cp: 4, atk: 4, def: 2, hp: 7, materiaSlots: 4,
    ability: "Spiral Cut — If undamaged this turn, Tidus attacks twice. The second attack deals half ATK.",
    flavor: '"He laughed at the end of the world. Sometimes that is the only honest response available."'
  },
  {
    id: 59, number: "059", name: "Yuna",
    type: "Hero", element: "Holy", game: "FF10", rarity: "Legendary",
    cp: 5, atk: 2, def: 3, hp: 8, materiaSlots: 5,
    ability: "Grand Summon — All Summon cards cost 2 less CP while Yuna is in play.",
    flavor: '"She dances to free the dead. She fights to protect the living. She loves to keep both possible."'
  },
  {
    id: 60, number: "060", name: "Auron",
    type: "Hero", element: "Fire", game: "FF10", rarity: "Legendary",
    cp: 5, atk: 5, def: 3, hp: 9, materiaSlots: 3,
    ability: "Masamune Strike — Once per turn, deal damage equal to the target DEF stat directly to the opponent Crystal.",
    flavor: '"This is your story. It was never mine. But I stayed to make sure you told it right."'
  },
  {
    id: 61, number: "061", name: "Wakka",
    type: "Hero", element: "Lightning", game: "FF10", rarity: "Uncommon",
    cp: 3, atk: 3, def: 2, hp: 6, materiaSlots: 3,
    ability: "Attack Reels — When Wakka attacks, flip a coin. Heads attacks twice. Tails deals +2 damage instead.",
    flavor: '"Ya, brother. The goal is to win, ya? Doesn't matter how you get there."'
  },
  {
    id: 62, number: "062", name: "Shantotto",
    type: "Hero", element: "Lightning", game: "FF11", rarity: "Legendary",
    cp: 5, atk: 5, def: 2, hp: 7, materiaSlots: 5,
    ability: "Manafont — Each time you cast a Spell card, gain 1 Lightning Materia counter in your Materia Zone.",
    flavor: '"Oh ho ho! Did you think yourself her equal? How utterly, irreversibly delightful!"'
  },
  {
    id: 63, number: "063", name: "Vaan",
    type: "Hero", element: "Wind", game: "FF12", rarity: "Uncommon",
    cp: 3, atk: 3, def: 2, hp: 6, materiaSlots: 4,
    ability: "Sky Pirate — Once per turn, search your deck for any Equipment card, reveal it, and put it in your hand.",
    flavor: '"He wanted the sky. He got a war. He managed somehow to win both."'
  },
  {
    id: 64, number: "064", name: "Ashe",
    type: "Hero", element: "Lightning", game: "FF12", rarity: "Rare",
    cp: 5, atk: 4, def: 3, hp: 8, materiaSlots: 4,
    ability: "Dynast-King Wrath — Pay 2 Lightning CP: Destroy target card with DEF 3 or less. That player loses 2 CP.",
    flavor: '"She had every reason to choose vengeance. She chose her people. That is what makes her a queen."'
  },
  {
    id: 65, number: "065", name: "Balthier",
    type: "Hero", element: "Fire", game: "FF12", rarity: "Rare",
    cp: 4, atk: 4, def: 2, hp: 7, materiaSlots: 3,
    ability: "Leading Man — Cannot be targeted by opponent Spells or abilities while any other ally is in play.",
    flavor: '"I play the leading man, darling. And the leading man never dies. It is contractual."'
  },
  {
    id: 66, number: "066", name: "Lightning",
    type: "Hero", element: "Lightning", game: "FF13", rarity: "Legendary",
    cp: 5, atk: 5, def: 3, hp: 8, materiaSlots: 4,
    ability: "Gestalt Drive — Pay 2 Lightning CP: Attack all enemy cards in one sweeping action this turn.",
    flavor: '"My name is Lightning. From now on that is who I am. The name I carry into every battle."'
  },
  {
    id: 67, number: "067", name: "Snow Villiers",
    type: "Hero", element: "Ice", game: "FF13", rarity: "Rare",
    cp: 4, atk: 4, def: 4, hp: 10, materiaSlots: 3,
    ability: "Sovereign Fist — Each turn, redirect up to 2 damage from any ally incoming attack to Snow instead.",
    flavor: '"The hero never gives up. That is the only rule worth following. Simple. Non-negotiable."'
  },
  {
    id: 68, number: "068", name: "Hope Estheim",
    type: "Hero", element: "Holy", game: "FF13", rarity: "Uncommon",
    cp: 3, atk: 3, def: 2, hp: 6, materiaSlots: 5,
    ability: "Last Resort — Draw 2 cards each time any of your allied cards is destroyed.",
    flavor: '"There is no such thing as a world without hope. He proved it. That was always the point."'
  },
  {
    id: 69, number: "069", name: "Noctis Lucis Caelum",
    type: "Hero", element: "Dark", game: "FF15", rarity: "Legendary",
    cp: 6, atk: 5, def: 3, hp: 10, materiaSlots: 5,
    ability: "Royal Arms — Once per turn, search your deck for an Equipment card and play it immediately at no CP cost.",
    flavor: '"The chosen king walks in darkness to bring the dawn. He walks it alone so others need not."'
  },
  {
    id: 70, number: "070", name: "Ignis Scientia",
    type: "Hero", element: "Fire", game: "FF15", rarity: "Rare",
    cp: 4, atk: 3, def: 3, hp: 7, materiaSlots: 4,
    ability: "Analyse — Once per turn, force your opponent to reveal 3 random cards from their hand to you.",
    flavor: '"I have come up with a new recipe. It involves the precise defeat of everything in our path."'
  },
  {
    id: 71, number: "071", name: "Prompto Argentum",
    type: "Hero", element: "Lightning", game: "FF15", rarity: "Uncommon",
    cp: 3, atk: 4, def: 1, hp: 6, materiaSlots: 4,
    ability: "Snapshot — When Prompto enters play, immediately deal 2 damage to any target of your choice.",
    flavor: '"Cheer up! We are alive, together, and things are slightly less terrible than an hour ago."'
  },
  {
    id: 72, number: "072", name: "Gladiolus Amicitia",
    type: "Hero", element: "Fire", game: "FF15", rarity: "Rare",
    cp: 4, atk: 5, def: 3, hp: 9, materiaSlots: 2,
    ability: "Survival — When HP drops to 2 or below, Gladiolus immediately and permanently gains +3 DEF.",
    flavor: '"Strength is not just muscle. It is knowing when to stand and how long to stay standing."'
  },
  {
    id: 73, number: "073", name: "Clive Rosfield",
    type: "Hero", element: "Fire", game: "FF16", rarity: "Legendary",
    cp: 6, atk: 6, def: 3, hp: 10, materiaSlots: 5,
    ability: "Ifrit Flame — Pay 2 Fire CP: Deal 6 damage ignoring DEF. Gains +1 ATK per Fire Materia in your zone.",
    flavor: '"He carries the fire of the Phoenix and the fury of Ifrit. Burning is all he has ever known."'
  },
  {
    id: 74, number: "074", name: "Jill Warrick",
    type: "Hero", element: "Ice", game: "FF16", rarity: "Rare",
    cp: 4, atk: 3, def: 3, hp: 8, materiaSlots: 4,
    ability: "Shiva Embrace — Pay 2 Ice CP: Freeze target for 2 full turns. Frozen cards cannot attack or use abilities.",
    flavor: '"Her Dominant power is cold. But her heart burns fiercer than any Eikon she has ever faced."'
  },
  {
    id: 75, number: "075", name: "Joshua Rosfield",
    type: "Hero", element: "Holy", game: "FF16", rarity: "Legendary",
    cp: 5, atk: 4, def: 2, hp: 8, materiaSlots: 5,
    ability: "Phoenix Blessing — When Joshua is destroyed, return him to play at end of your next turn with 3 HP.",
    flavor: '"The Phoenix dies so others may rise. This has always been his truth. He carries it quietly."'
  },

  // ------------------------------------------------
  // SUMMONS  #076 - #099  (24 cards)
  // Played for their effect then sent to graveyard.
  // ------------------------------------------------

  {
    id: 76, number: "076", name: "Ifrit",
    type: "Summon", element: "Fire", game: null, rarity: "Rare",
    cp: 5, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Hellfire — Deal 5 Fire damage to all enemy cards. If Clive Rosfield is in play, deal 7 instead.",
    flavor: '"From ancient flames the Eikon answers. The world blisters at his name."'
  },
  {
    id: 77, number: "077", name: "Shiva",
    type: "Summon", element: "Ice", game: null, rarity: "Rare",
    cp: 5, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Diamond Dust — Freeze all enemy cards for 1 turn. Frozen targets take +2 damage from Ice sources.",
    flavor: '"Her kiss is winter. Her embrace lasts longer than any battle. They all end in cold."'
  },
  {
    id: 78, number: "078", name: "Ramuh",
    type: "Summon", element: "Lightning", game: null, rarity: "Rare",
    cp: 5, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Judgement Bolt — Deal 4 Lightning damage to target. Draw 1 card. If target is destroyed, draw 2 instead.",
    flavor: '"The elder god passes judgment. His bolt does not miss. Justice has no concept of range."'
  },
  {
    id: 79, number: "079", name: "Garuda",
    type: "Summon", element: "Wind", game: null, rarity: "Rare",
    cp: 5, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Aerial Blast — Deal 3 Wind damage to all enemies. Return one target Support card to its owner hand.",
    flavor: '"Queen of the sky. Her wings darken every sun they pass beneath."'
  },
  {
    id: 80, number: "080", name: "Titan",
    type: "Summon", element: "Wind", game: null, rarity: "Rare",
    cp: 6, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Earthen Fury — Deal 4 damage to all enemies. All your cards gain +2 DEF until end of your next turn.",
    flavor: '"When Titan strikes the earth, the earth does not argue. Mountains become memory."'
  },
  {
    id: 81, number: "081", name: "Leviathan",
    type: "Summon", element: "Ice", game: null, rarity: "Rare",
    cp: 6, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Tidal Wave — Deal 5 Ice damage to all enemies. Restore 3 HP to each of your Heroes simultaneously.",
    flavor: '"From the deep it rises. Nothing stands dry before it. Nothing stays standing after."'
  },
  {
    id: 82, number: "082", name: "Bahamut",
    type: "Summon", element: "Dark", game: null, rarity: "Legendary",
    cp: 8, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Mega Flare — Deal 8 damage to ALL enemy cards AND the opponent Crystal simultaneously. Ignores all DEF.",
    flavor: '"King of Eidolons. One breath unmakes armies. Two have never been necessary."'
  },
  {
    id: 83, number: "083", name: "Odin",
    type: "Summon", element: "Dark", game: null, rarity: "Legendary",
    cp: 7, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Zantetsuken — Instantly destroy any one target card. All Materia on it are permanently scattered and lost.",
    flavor: '"He does not wound. He divides existence and non-existence with one clean stroke."'
  },
  {
    id: 84, number: "084", name: "Phoenix",
    type: "Summon", element: "Fire", game: null, rarity: "Rare",
    cp: 6, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Flames of Rebirth — Resurrect one destroyed Hero at half HP. Deal 4 Fire damage to all enemies.",
    flavor: '"It dies in flame. From that flame, everything worth saving is reborn."'
  },
  {
    id: 85, number: "085", name: "Alexander",
    type: "Summon", element: "Holy", game: null, rarity: "Legendary",
    cp: 7, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Holy Judgment — Deal 6 Holy damage to all enemies. Grant all your cards Holy Shield which blocks 1 damage this turn.",
    flavor: '"Divine fortress. The judgment of heaven made iron and immovable."'
  },
  {
    id: 86, number: "086", name: "Carbuncle",
    type: "Summon", element: "Holy", game: null, rarity: "Uncommon",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Ruby Light — All your cards gain +2 DEF until end of turn. The next Spell targeting any of your cards is reflected.",
    flavor: '"Small. But its ruby gem refracts everything the darkness sends."'
  },
  {
    id: 87, number: "087", name: "Sylph",
    type: "Summon", element: "Wind", game: null, rarity: "Uncommon",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Whispering Wind — Steal 3 HP from any target. Transfer those 3 HP to any of your Heroes or your Crystal.",
    flavor: '"The wind spirits take what is not freely given. They have never apologized for it."'
  },
  {
    id: 88, number: "088", name: "Diabolos",
    type: "Summon", element: "Dark", game: null, rarity: "Rare",
    cp: 6, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Gravity — Reduce target current HP by half rounded down. Cannot reduce below 1 HP. Ignores DEF.",
    flavor: '"He bends space to drag all light down with him. Stars follow eventually."'
  },
  {
    id: 89, number: "089", name: "Anima",
    type: "Summon", element: "Dark", game: null, rarity: "Legendary",
    cp: 7, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Oblivion — Deal 9 damage to any one target. You lose 3 HP from your Crystal as her price of agony.",
    flavor: '"She screams for eternity. Her pain is your power. This was never mercy."'
  },
  {
    id: 90, number: "090", name: "Yojimbo",
    type: "Summon", element: "Dark", game: null, rarity: "Rare",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Zanmato — Pay an additional 3 CP of any type as a Gil tribute: Instantly destroy any one target card.",
    flavor: '"He serves those who pay. His blade has no principle. Only price."'
  },
  {
    id: 91, number: "091", name: "Magus Sisters",
    type: "Summon", element: "Holy", game: null, rarity: "Legendary",
    cp: 7, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Delta Attack — Inflict 3 separate hits of 3 Holy damage each. Distribute these hits freely among any targets.",
    flavor: '"Three sisters. One devastating triangle. No defensive formation survives the geometry."'
  },
  {
    id: 92, number: "092", name: "Knights of the Round",
    type: "Summon", element: "Holy", game: null, rarity: "Legendary",
    cp: 10, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Ultimate End — Deal 2 damage to all enemies 13 times for 26 total. Distribute freely. Ignores all DEF.",
    flavor: '"Thirteen knights answer the call. None return until the battle is completely won."'
  },
  {
    id: 93, number: "093", name: "Ark",
    type: "Summon", element: "Dark", game: null, rarity: "Legendary",
    cp: 8, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Eternal Darkness — Deal 7 Dark damage to all enemies. Cards destroyed this way release no Materia.",
    flavor: '"It transforms into annihilation itself. The universe holds its breath. Then the breath ends."'
  },
  {
    id: 94, number: "094", name: "Eden",
    type: "Summon", element: "Lightning", game: null, rarity: "Legendary",
    cp: 9, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Eternal Breath — Deal 10 Lightning damage to one target. If it is destroyed, deal 3 splash to all remaining enemies.",
    flavor: '"The most powerful Eidolon drawn from the stars. She never forgot where she came from."'
  },
  {
    id: 95, number: "095", name: "Pandemonium",
    type: "Summon", element: "Dark", game: null, rarity: "Rare",
    cp: 6, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Chaos — Both players discard 3 cards with opponent choosing which ones you discard. Both lose 2 CP immediately.",
    flavor: '"The fortress of chaos devours order on contact. It has never been selective about whose order."'
  },
  {
    id: 96, number: "096", name: "Lakshmi",
    type: "Summon", element: "Holy", game: null, rarity: "Uncommon",
    cp: 5, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Allure — Restore 5 HP to any one Hero. That Hero permanently gains +1 DEF from her blessing.",
    flavor: '"Beauty and grace beyond mortal understanding. Her gifts outlast the summoning."'
  },
  {
    id: 97, number: "097", name: "Siren",
    type: "Summon", element: "Wind", game: null, rarity: "Uncommon",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Silent Voice — Silence target card for 2 turns. Silenced cards cannot use any abilities.",
    flavor: '"Her song stops spells mid-cast. Her silence is the deadlier weapon."'
  },
  {
    id: 98, number: "098", name: "Asura",
    type: "Summon", element: "Holy", game: null, rarity: "Rare",
    cp: 6, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Triple Form — Choose one: Heal restores 5 HP to all allies, Shield gives all allies +3 DEF, Strike deals 5 Holy to all foes.",
    flavor: '"Three faces: life, protection, fury. She gives whichever one you need most."'
  },
  {
    id: 99, number: "099", name: "Catoblepas",
    type: "Summon", element: "Dark", game: null, rarity: "Uncommon",
    cp: 5, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Stone Gaze — Petrify target for 2 turns. Petrified cards cannot act. Dealing damage breaks the effect early.",
    flavor: '"One look. That is all it takes. And stone does not heal."'
  },

  // ------------------------------------------------
  // SPELLS  #100 - #149  (50 cards)
  // Played for their effect then sent to graveyard.
  // ------------------------------------------------

  {
    id: 100, number: "100", name: "Fire",
    type: "Spell", element: "Fire", game: null, rarity: "Common",
    cp: 1, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Deal 2 Fire damage to any target.",
    flavor: '"The simplest flame can start the greatest conflagration."'
  },
  {
    id: 101, number: "101", name: "Fira",
    type: "Spell", element: "Fire", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Deal 3 Fire damage to any target. If target is Ice element, deal 5 damage instead.",
    flavor: '"Second tier magic. Only fools underestimate the second tier."'
  },
  {
    id: 102, number: "102", name: "Firaga",
    type: "Spell", element: "Fire", game: null, rarity: "Uncommon",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Deal 5 Fire damage to target. Deal 3 Fire splash damage to all cards adjacent to the target.",
    flavor: '"When Firaga erupts, there is no such thing as a bystander."'
  },
  {
    id: 103, number: "103", name: "Flare",
    type: "Spell", element: "Fire", game: null, rarity: "Rare",
    cp: 6, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Deal 7 damage to any target, ignoring all DEF. Bypasses all elemental resistances.",
    flavor: '"It does not burn. It unmakes."'
  },
  {
    id: 104, number: "104", name: "Blizzard",
    type: "Spell", element: "Ice", game: null, rarity: "Common",
    cp: 1, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Deal 2 Ice damage to any target. Target attacks last in the current turn.",
    flavor: '"The cold is patient. The cold always wins."'
  },
  {
    id: 105, number: "105", name: "Blizzara",
    type: "Spell", element: "Ice", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Deal 3 Ice damage to target. Freeze target for 1 turn. Frozen targets cannot attack and take +1 damage from all sources.",
    flavor: '"When the ice binds, the battle is already decided."'
  },
  {
    id: 106, number: "106", name: "Blizzaga",
    type: "Spell", element: "Ice", game: null, rarity: "Uncommon",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Deal 5 Ice damage to all enemy cards simultaneously. Freeze all damaged targets for 1 turn.",
    flavor: '"The glacial age, compressed into one devastating moment."'
  },
  {
    id: 107, number: "107", name: "Thunder",
    type: "Spell", element: "Lightning", game: null, rarity: "Common",
    cp: 1, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Deal 2 Lightning damage to any target. Draw 1 card.",
    flavor: '"Quick as thought. Bright as truth."'
  },
  {
    id: 108, number: "108", name: "Thundara",
    type: "Spell", element: "Lightning", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Deal 3 Lightning damage to target. Draw 1 card. If this destroys the target, draw 2 cards instead.",
    flavor: '"Speed and power, united in one crackling arc."'
  },
  {
    id: 109, number: "109", name: "Thundaga",
    type: "Spell", element: "Lightning", game: null, rarity: "Uncommon",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Deal 5 Lightning damage to all enemies. Draw 1 card for each card damaged this way.",
    flavor: '"From one cloud, lightning strikes everywhere at once."'
  },
  {
    id: 110, number: "110", name: "Aero",
    type: "Spell", element: "Wind", game: null, rarity: "Common",
    cp: 1, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Deal 2 Wind damage to target. Return 1 Equipment attached to that target to its owner hand.",
    flavor: '"The wind takes what the wind pleases."'
  },
  {
    id: 111, number: "111", name: "Aerora",
    type: "Spell", element: "Wind", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Deal 3 Wind damage to target. Return that target card to its owner hand. Equipment stays on the field.",
    flavor: '"The gale does not discriminate between warriors and walls."'
  },
  {
    id: 112, number: "112", name: "Aeroga",
    type: "Spell", element: "Wind", game: null, rarity: "Uncommon",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Return all enemy Support cards to their owner hand. Deal 2 Wind damage to each card returned this way.",
    flavor: '"Aeroga does not destroy. It simply tidies up."'
  },
  {
    id: 113, number: "113", name: "Cure",
    type: "Spell", element: "Holy", game: null, rarity: "Common",
    cp: 1, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Restore 3 HP to any target card or your Crystal.",
    flavor: '"Green light, warm hands. Pain retreating."'
  },
  {
    id: 114, number: "114", name: "Cura",
    type: "Spell", element: "Holy", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Restore 5 HP to any target card or your Crystal.",
    flavor: '"More than a bandage. A gift of light from healer to wounded."'
  },
  {
    id: 115, number: "115", name: "Curaga",
    type: "Spell", element: "Holy", game: null, rarity: "Uncommon",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Restore 7 HP to all your cards and 5 HP to your Crystal simultaneously.",
    flavor: '"The greatest healers do not choose who to save. They save everyone."'
  },
  {
    id: 116, number: "116", name: "Holy",
    type: "Spell", element: "Holy", game: null, rarity: "Legendary",
    cp: 6, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Deal 10 damage to Dark-element targets. Deal 5 to all other targets. Ignores DEF on all targets.",
    flavor: '"The planet last hope made weapon. The ultimate white magic."'
  },
  {
    id: 117, number: "117", name: "Bio",
    type: "Spell", element: "Dark", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Poison target — deal 2 damage per turn for 3 turns. Poisoned cards cannot heal above their current HP.",
    flavor: '"Slow and certain. The most patient of all magics."'
  },
  {
    id: 118, number: "118", name: "Drain",
    type: "Spell", element: "Dark", game: null, rarity: "Uncommon",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Steal 3 HP from any target. Transfer those exact 3 HP to any of your cards or your Crystal.",
    flavor: '"Life taken is life given. Balance maintained in darkness."'
  },
  {
    id: 119, number: "119", name: "Death",
    type: "Spell", element: "Dark", game: null, rarity: "Rare",
    cp: 5, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Instantly destroy target card with current HP of 4 or below. Legendary cards are immune to Death.",
    flavor: '"It does not hurt. It simply stops."'
  },
  {
    id: 120, number: "120", name: "Ultima",
    type: "Spell", element: "Neutral", game: null, rarity: "Legendary",
    cp: 8, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Deal 10 damage to all enemy cards and 5 damage to opponent Crystal. Ignores all DEF and resistances.",
    flavor: '"The last spell. The only one that matters when everything else is over."'
  },
  {
    id: 121, number: "121", name: "Haste",
    type: "Spell", element: "Neutral", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Target card attacks twice this turn. Draw 1 card at end of turn.",
    flavor: '"Time does not slow for heroes. It speeds up."'
  },
  {
    id: 122, number: "122", name: "Slow",
    type: "Spell", element: "Neutral", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Target card cannot attack during its controller next attack step.",
    flavor: '"Time is a weapon. Slow it and you disarm your enemy."'
  },
  {
    id: 123, number: "123", name: "Stop",
    type: "Spell", element: "Neutral", game: null, rarity: "Uncommon",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Target card skips its controller entire next turn. Cannot move, attack, or use abilities.",
    flavor: '"Everything pauses. Everything except the spell taking hold."'
  },
  {
    id: 124, number: "124", name: "Reflect",
    type: "Spell", element: "Neutral", game: null, rarity: "Uncommon",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Target card gains Reflect. The next Spell that targets it is reflected to a random enemy target instead.",
    flavor: '"The spell never arrives. It was always going somewhere else."'
  },
  {
    id: 125, number: "125", name: "Protect",
    type: "Spell", element: "Holy", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Target card gains +2 DEF for 2 turns.",
    flavor: '"A white ward against the physical world cruelty."'
  },
  {
    id: 126, number: "126", name: "Shell",
    type: "Spell", element: "Holy", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Target card takes 2 less damage from all Spell effects for 2 turns.",
    flavor: '"Magic meets magic. The second bends around the first."'
  },
  {
    id: 127, number: "127", name: "Silence",
    type: "Spell", element: "Neutral", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Target card cannot use any abilities for 2 turns. It can still attack normally.",
    flavor: '"A mage without a voice is a warrior without hands."'
  },
  {
    id: 128, number: "128", name: "Berserk",
    type: "Spell", element: "Fire", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Target gains +3 ATK but must attack a random target each turn and cannot use abilities for 3 turns.",
    flavor: '"Power without direction. A blade with no hilt."'
  },
  {
    id: 129, number: "129", name: "Regen",
    type: "Spell", element: "Holy", game: null, rarity: "Uncommon",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Target card gains Regen — restore 2 HP at the start of each turn for 3 turns.",
    flavor: '"Healing takes time. Regen gives you that time."'
  },
  {
    id: 130, number: "130", name: "Meteor",
    type: "Spell", element: "Dark", game: null, rarity: "Legendary",
    cp: 7, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Deal 4 damage to 3 randomly chosen targets. Can hit the same target more than once. Ignores DEF.",
    flavor: '"From the void between stars, Sephiroth final answer."'
  },
  {
    id: 131, number: "131", name: "Quake",
    type: "Spell", element: "Neutral", game: null, rarity: "Uncommon",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Deal 4 damage to all Support cards on both sides of the field. Hero and Summon cards are unaffected.",
    flavor: '"The earth shakes for the small things first."'
  },
  {
    id: 132, number: "132", name: "Tornado",
    type: "Spell", element: "Wind", game: null, rarity: "Rare",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Reduce all enemy cards HP by half rounded down. No card can be reduced below 1 HP this way.",
    flavor: '"The storm does not kill. It just makes the killing easier."'
  },
  {
    id: 133, number: "133", name: "Comet",
    type: "Spell", element: "Neutral", game: null, rarity: "Uncommon",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Deal 5 damage to 1 random enemy. If it hits a Hero card, deal 3 to 1 additional random target.",
    flavor: '"Stars fall where they will. That is the terror of it."'
  },
  {
    id: 134, number: "134", name: "Gravity",
    type: "Spell", element: "Dark", game: null, rarity: "Uncommon",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Reduce any target HP by half rounded down. Cannot reduce below 1 HP. Ignores DEF.",
    flavor: '"Every atom bends toward a heavier truth."'
  },
  {
    id: 135, number: "135", name: "Break",
    type: "Spell", element: "Dark", game: null, rarity: "Rare",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Petrify target Hero for 2 turns. Petrified Heroes cannot act and take +3 damage from all sources.",
    flavor: '"Stone does not dream. But maybe it wishes."'
  },
  {
    id: 136, number: "136", name: "Doom",
    type: "Spell", element: "Dark", game: null, rarity: "Rare",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Place a Doom counter on target. After 3 of your turns pass, that card is instantly destroyed.",
    flavor: '"The timer starts. Everything else is just waiting."'
  },
  {
    id: 137, number: "137", name: "Warp",
    type: "Spell", element: "Wind", game: null, rarity: "Uncommon",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Shuffle target card back into its owner deck. All Materia on that card are permanently lost.",
    flavor: '"Gone. Not dead — but gone is sometimes worse."'
  },
  {
    id: 138, number: "138", name: "Float",
    type: "Spell", element: "Wind", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Target card is immune to Quake, ground-based effects, and melee attacks for 2 turns.",
    flavor: '"Above the fray. Beyond the reach of lesser weapons."'
  },
  {
    id: 139, number: "139", name: "Dispel",
    type: "Spell", element: "Neutral", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Remove all active buffs and enchantments from any target. Does not affect base stats.",
    flavor: '"The spell the spellcaster fears most."'
  },
  {
    id: 140, number: "140", name: "Esuna",
    type: "Spell", element: "Holy", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Remove all debuffs from any target — Poison, Slow, Silence, Petrify, Freeze, Berserk, Doom all cleared.",
    flavor: '"Light finds every shadow. Even the shadows inside."'
  },
  {
    id: 141, number: "141", name: "Raise",
    type: "Spell", element: "Holy", game: null, rarity: "Uncommon",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resurrect one destroyed Hero from your graveyard at half their maximum HP. They enter with no Materia.",
    flavor: '"Not all endings are endings."'
  },
  {
    id: 142, number: "142", name: "Arise",
    type: "Spell", element: "Holy", game: null, rarity: "Rare",
    cp: 6, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resurrect one destroyed Hero at full HP. They may re-enter with up to 2 Materia of your choice from your zone.",
    flavor: '"The difference between Raise and Arise is the will to truly return."'
  },
  {
    id: 143, number: "143", name: "Libra",
    type: "Spell", element: "Neutral", game: null, rarity: "Common",
    cp: 1, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Force opponent to reveal their full hand to you until end of your next turn.",
    flavor: '"You see the scales. You see exactly where they tip."'
  },
  {
    id: 144, number: "144", name: "Scan",
    type: "Spell", element: "Neutral", game: null, rarity: "Common",
    cp: 1, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Reveal all stats, abilities, and Materia of any one target card. Draw 1 card.",
    flavor: '"Knowledge is the first weapon. Scan arms you before the fight begins."'
  },
  {
    id: 145, number: "145", name: "Sleep",
    type: "Spell", element: "Dark", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Put target to sleep for 2 turns. Sleeping cards cannot act. They wake immediately if damaged.",
    flavor: '"The kindest paralysis. The enemy never sees what follows."'
  },
  {
    id: 146, number: "146", name: "Confuse",
    type: "Spell", element: "Dark", game: null, rarity: "Uncommon",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Confuse target for 2 turns. That card attacks a random target including allies each turn.",
    flavor: '"A good soldier turned against their own. The cruellest tactic."'
  },
  {
    id: 147, number: "147", name: "Mini",
    type: "Spell", element: "Wind", game: null, rarity: "Uncommon",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Reduce target ATK to 0 for 2 turns. Target cannot deal combat damage. Abilities still function normally.",
    flavor: '"It does not disrespect the enemy. It makes them smaller."'
  },
  {
    id: 148, number: "148", name: "Toad",
    type: "Spell", element: "Dark", game: null, rarity: "Uncommon",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Reduce target DEF to 0 for 2 turns. Target takes full unmitigated damage from all sources.",
    flavor: '"Ribbit. (And the paladin weeps.)"'
  },
  {
    id: 149, number: "149", name: "Meltdown",
    type: "Spell", element: "Fire", game: null, rarity: "Rare",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Permanently reduce target DEF by 3 with a minimum of 0. Also deal 3 Fire damage to that target.",
    flavor: '"Not a wound. A permanent condition."'
  },

  // ------------------------------------------------
  // EQUIPMENT  #150 - #185  (36 cards)
  // Attach to any Hero or Support card on the field.
  // ------------------------------------------------

  {
    id: 150, number: "150", name: "Buster Sword",
    type: "Equipment", element: "Neutral", game: "FF7", rarity: "Rare",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 3,
    ability: "Equipped Hero gains +3 ATK. Cloud Strife bonus: gains +1 extra ATK and Parry which negates 1 physical attack per turn.",
    flavor: '"Too big to be a sword. More like a slab of iron with a handle. Cloud makes it look elegant."'
  },
  {
    id: 151, number: "151", name: "Ultima Weapon",
    type: "Equipment", element: "Neutral", game: null, rarity: "Legendary",
    cp: 6, atk: null, def: null, hp: null, materiaSlots: 5,
    ability: "Equipped Hero ATK becomes equal to their current HP replacing their base ATK. Also grants +1 DEF.",
    flavor: '"The ultimate blade learns from its wielder endurance. The more you hurt, the harder it hits."'
  },
  {
    id: 152, number: "152", name: "Masamune",
    type: "Equipment", element: "Dark", game: "FF7", rarity: "Legendary",
    cp: 5, atk: null, def: null, hp: null, materiaSlots: 2,
    ability: "Equipped Hero gains +4 ATK and First Strike which means they always deal damage before the opponent in combat.",
    flavor: '"Sephiroth blade. Its length mocks the concept of distance."'
  },
  {
    id: 153, number: "153", name: "Excalibur",
    type: "Equipment", element: "Holy", game: "FF9", rarity: "Rare",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 3,
    ability: "Equipped Hero gains +3 ATK and +2 DEF. All attacks by this Hero deal +2 Holy bonus damage to Dark enemies.",
    flavor: '"The legendary holy blade. Even its light wounds the darkness."'
  },
  {
    id: 154, number: "154", name: "Ragnarok",
    type: "Equipment", element: "Fire", game: "FF6", rarity: "Rare",
    cp: 5, atk: null, def: null, hp: null, materiaSlots: 3,
    ability: "Equipped Hero gains +4 ATK. Attacks deal 2 bonus Fire damage. On kill: draw 1 card.",
    flavor: '"The sword of the apocalypse. It burns because it has no other mode."'
  },
  {
    id: 155, number: "155", name: "Gunblade",
    type: "Equipment", element: "Lightning", game: "FF8", rarity: "Rare",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 2,
    ability: "Equipped Hero gains +3 ATK. Trigger Pull — once per combat deal +2 bonus damage and stun target for 1 turn.",
    flavor: '"Part sword. Part gun. All Squall."'
  },
  {
    id: 156, number: "156", name: "Brotherhood",
    type: "Equipment", element: "Ice", game: "FF10", rarity: "Uncommon",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 2,
    ability: "Equipped Hero gains +2 ATK and +1 DEF. Tidus bonus: gains double ATK when Wakka is also in play.",
    flavor: '"A gift from Wakka. It remembers his friendship with every swing."'
  },
  {
    id: 157, number: "157", name: "Caladbolg",
    type: "Equipment", element: "Lightning", game: "FF10", rarity: "Rare",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 3,
    ability: "Equipped Hero ATK increases as HP decreases — ATK equals base plus missing HP divided by 2 rounded up.",
    flavor: '"When the wielder suffers, the blade hungers."'
  },
  {
    id: 158, number: "158", name: "Nirvana",
    type: "Equipment", element: "Holy", game: "FF10", rarity: "Rare",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 5,
    ability: "Equipped Hero gains +2 ATK. Yuna bonus: Summon cards cost 1 less CP while this weapon is equipped.",
    flavor: '"A staff made for summoning. In Yuna hands it makes the impossible feel routine."'
  },
  {
    id: 159, number: "159", name: "Lionheart",
    type: "Equipment", element: "Ice", game: "FF8", rarity: "Legendary",
    cp: 5, atk: null, def: null, hp: null, materiaSlots: 3,
    ability: "Equipped Hero gains +4 ATK. Squall bonus: once per turn may deal double ATK damage.",
    flavor: '"The lion fights hardest when it has the most to lose. Squall always has the most to lose."'
  },
  {
    id: 160, number: "160", name: "Rising Sun",
    type: "Equipment", element: "Wind", game: "FF7", rarity: "Uncommon",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 4,
    ability: "Equipped Hero gains +2 ATK and +1 DEF and Ranged which allows attacking any target. Yuffie bonus: draw 1 card per turn.",
    flavor: '"She throws it. It comes back. The enemy does not."'
  },
  {
    id: 161, number: "161", name: "Save the Queen",
    type: "Equipment", element: "Holy", game: null, rarity: "Rare",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 3,
    ability: "Equipped Hero gains +2 ATK and +3 DEF. This Hero is immune to all Dark-element spells and effects.",
    flavor: '"The queen blade. It does not falter. It does not submit."'
  },
  {
    id: 162, number: "162", name: "Flame Tongue",
    type: "Equipment", element: "Fire", game: null, rarity: "Common",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 2,
    ability: "Equipped Hero gains +2 ATK. All attacks by this Hero deal 2 bonus Fire damage.",
    flavor: '"The blade drinks flame. The flame never goes out."'
  },
  {
    id: 163, number: "163", name: "Ice Brand",
    type: "Equipment", element: "Ice", game: null, rarity: "Common",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 2,
    ability: "Equipped Hero gains +2 ATK. Each attack has a 50 percent chance to Freeze the target for 1 turn.",
    flavor: '"Cold steel that makes colder truths."'
  },
  {
    id: 164, number: "164", name: "Thunder Blade",
    type: "Equipment", element: "Lightning", game: null, rarity: "Common",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 2,
    ability: "Equipped Hero gains +2 ATK. Attacks deal Lightning bonus damage. Draw 1 card on any kill made.",
    flavor: '"The storm blade crackles with the joy of the hunt."'
  },
  {
    id: 165, number: "165", name: "Spear of Longinus",
    type: "Equipment", element: "Wind", game: null, rarity: "Rare",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 3,
    ability: "Equipped Hero gains +3 ATK. All attacks from this Hero completely ignore the target DEF.",
    flavor: '"The divine lance that pierces all falsehood. And all armor."'
  },
  {
    id: 166, number: "166", name: "Angel Wing Crossbow",
    type: "Equipment", element: "Wind", game: "FF8", rarity: "Uncommon",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 4,
    ability: "Equipped Hero gains +2 ATK and Ranged which allows attacking any target. Rinoa bonus: draw 1 extra card per turn.",
    flavor: '"Wings made of strung wire and hope. They carry her farther than either alone."'
  },
  {
    id: 167, number: "167", name: "Death Penalty",
    type: "Equipment", element: "Dark", game: "FF7", rarity: "Legendary",
    cp: 6, atk: null, def: null, hp: null, materiaSlots: 2,
    ability: "Equipped Hero gains +5 ATK. Vincent Valentine bonus: ATK doubles permanently after 3 kills while equipped.",
    flavor: '"A gun loaded with every wrong ever done to him. The magazine never empties."'
  },
  {
    id: 168, number: "168", name: "Twin Stinger",
    type: "Equipment", element: "Lightning", game: "FF7", rarity: "Legendary",
    cp: 5, atk: null, def: null, hp: null, materiaSlots: 5,
    ability: "Equipped Hero gains +3 ATK and +2 DEF. Cloud bonus: Parry which negates 1 physical attack per turn. Has 5 materia slots.",
    flavor: '"Two edges. Five materia slots. Cloud most complete weapon."'
  },
  {
    id: 169, number: "169", name: "Genji Armor",
    type: "Equipment", element: "Neutral", game: null, rarity: "Rare",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 2,
    ability: "Equipped Hero gains +4 DEF and +2 HP. Cannot be reduced below 1 HP in any single hit.",
    flavor: '"The legendary armor of a legendary warrior. It holds the scars of a thousand battles."'
  },
  {
    id: 170, number: "170", name: "Dragon Mail",
    type: "Equipment", element: "Fire", game: null, rarity: "Uncommon",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 2,
    ability: "Equipped Hero gains +3 DEF and is immune to Fire damage. Fire damage instead heals this Hero.",
    flavor: '"Forged from scales. The dragon fury becomes your shield."'
  },
  {
    id: 171, number: "171", name: "Ice Shield",
    type: "Equipment", element: "Ice", game: null, rarity: "Common",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 2,
    ability: "Equipped Hero gains +2 DEF and +1 HP and is immune to Ice damage and all Freeze effects.",
    flavor: '"Cold absorbs cold. The ice finds no purchase here."'
  },
  {
    id: 172, number: "172", name: "Thunder God Armor",
    type: "Equipment", element: "Lightning", game: null, rarity: "Rare",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 3,
    ability: "Equipped Hero gains +3 DEF and is immune to Lightning damage. Counter — when hit by Lightning, deal 2 damage back.",
    flavor: '"Kefka built it. Celes made it meaningful by wearing it against him."'
  },
  {
    id: 173, number: "173", name: "Mystile",
    type: "Equipment", element: "Neutral", game: "FF7", rarity: "Legendary",
    cp: 5, atk: null, def: null, hp: null, materiaSlots: 3,
    ability: "Equipped Hero gains +3 DEF. Evasion — 30 percent chance to completely avoid any incoming attack.",
    flavor: '"The rarest armor in the world. The enemy needs to actually hit it first."'
  },
  {
    id: 174, number: "174", name: "Minerva Band",
    type: "Equipment", element: "Holy", game: "FF7", rarity: "Uncommon",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 3,
    ability: "Equipped Hero gains +2 DEF and +3 HP and is immune to one element chosen when this card is equipped.",
    flavor: '"The goddess band. It filters the world cruelty."'
  },
  {
    id: 175, number: "175", name: "Power Belt",
    type: "Equipment", element: "Fire", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 1,
    ability: "Equipped Hero gains +2 ATK permanently.",
    flavor: '"Simple. Efficient. And those bruises are very real."'
  },
  {
    id: 176, number: "176", name: "Magic Armlet",
    type: "Equipment", element: "Holy", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 2,
    ability: "Equipped Hero takes 2 less damage from all Spell effects.",
    flavor: '"An armlet inscribed with every warding rune ever invented."'
  },
  {
    id: 177, number: "177", name: "Protect Ring",
    type: "Equipment", element: "Holy", game: null, rarity: "Common",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 2,
    ability: "Equipped Hero gains Regen — restore 1 HP at the start of each of your turns.",
    flavor: '"The ring that makes time itself a healer."'
  },
  {
    id: 178, number: "178", name: "Ribbon",
    type: "Equipment", element: "Holy", game: null, rarity: "Rare",
    cp: 4, atk: null, def: null, hp: null, materiaSlots: 1,
    ability: "Equipped Hero is immune to ALL status effects — Poison, Silence, Sleep, Confuse, Slow, Petrify, Freeze, Berserk, Mini, Toad, Doom.",
    flavor: '"A pretty little ribbon that says: not today."'
  },
  {
    id: 179, number: "179", name: "Hero Shield",
    type: "Equipment", element: "Holy", game: null, rarity: "Uncommon",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 2,
    ability: "Equipped Hero gains +3 DEF. Block — once per turn, completely negate 1 incoming physical attack.",
    flavor: '"A shield that has seen a thousand battles. It has never been broken."'
  },
  {
    id: 180, number: "180", name: "Royal Raiment",
    type: "Equipment", element: "Dark", game: "FF15", rarity: "Legendary",
    cp: 5, atk: null, def: null, hp: null, materiaSlots: 3,
    ability: "Equipped Hero gains +2 ATK, +3 DEF, and +3 HP. Noctis bonus: Royal Arms ability costs 1 less CP.",
    flavor: '"A king wears his legacy. Noctis wears his burden."'
  },
  {
    id: 181, number: "181", name: "Carbuncle Ring",
    type: "Equipment", element: "Holy", game: null, rarity: "Uncommon",
    cp: 3, atk: null, def: null, hp: null, materiaSlots: 2,
    ability: "Equipped Hero gains permanent Reflect. Spells targeting this Hero are reflected to a random enemy instead.",
    flavor: '"The Carbuncle gift made jewelry."'
  },
  {
    id: 182, number: "182", name: "Black Hood",
    type: "Equipment", element: "Dark", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 1,
    ability: "Equipped Hero gains +1 ATK. Evasion — 20 percent chance to dodge any incoming attack.",
    flavor: '"The shadow does not fight. It simply is not where the blade lands."'
  },
  {
    id: 183, number: "183", name: "Star Pendant",
    type: "Equipment", element: "Holy", game: null, rarity: "Common",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 1,
    ability: "Equipped Hero is permanently immune to Poison and Bio effects.",
    flavor: '"A small star. Enough to hold back the dark."'
  },
  {
    id: 184, number: "184", name: "Cursed Ring",
    type: "Equipment", element: "Dark", game: null, rarity: "Uncommon",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 1,
    ability: "Free to equip. Equipped Hero gains +4 ATK but loses 1 HP per turn. Cannot be voluntarily unequipped.",
    flavor: '"Great power. Terrible cost. The wearer learns which matters more."'
  },
  {
    id: 185, number: "185", name: "Zantetsuken Scimitar",
    type: "Equipment", element: "Dark", game: null, rarity: "Legendary",
    cp: 6, atk: null, def: null, hp: null, materiaSlots: 2,
    ability: "Equipped Hero gains +4 ATK. Each attack has a 20 percent chance to instantly destroy the target outright.",
    flavor: '"Odin edge repurposed. Every swing is a gamble."'
  },

  // ------------------------------------------------
  // SUPPORT  #186 - #240  (55 cards)
  // Creatures, allies, and enemies used in decks.
  // Up to 5 Support cards may be in play at once.
  // ------------------------------------------------

  {
    id: 186, number: "186", name: "Chocobo",
    type: "Support", element: "Wind", game: null, rarity: "Common",
    cp: 1, atk: 2, def: 1, hp: 3, materiaSlots: 1,
    ability: "Dash — This card can attack the same turn it enters play. Ignores summoning sickness.",
    flavor: '"Kweh!"'
  },
  {
    id: 187, number: "187", name: "Fat Chocobo",
    type: "Support", element: "Wind", game: null, rarity: "Uncommon",
    cp: 3, atk: 2, def: 3, hp: 6, materiaSlots: 2,
    ability: "Hoard — When Fat Chocobo enters play, search your deck for any Equipment or Materia card and put it in your hand.",
    flavor: '"He stores everything. Including things you forgot you needed."'
  },
  {
    id: 188, number: "188", name: "Black Chocobo",
    type: "Support", element: "Wind", game: null, rarity: "Common",
    cp: 2, atk: 2, def: 2, hp: 4, materiaSlots: 1,
    ability: "Fly — Ignores all ground-based blockers and effects. Can attack directly unless blocked by another Flying card.",
    flavor: '"The sky is the only road a black chocobo needs."'
  },
  {
    id: 189, number: "189", name: "Moogle",
    type: "Support", element: "Holy", game: null, rarity: "Common",
    cp: 1, atk: 1, def: 1, hp: 2, materiaSlots: 1,
    ability: "Kupo — Draw 1 card when Moogle enters play. Pay 2 CP to heal any Hero for 2 HP.",
    flavor: '"Kupo!"'
  },
  {
    id: 190, number: "190", name: "Mog",
    type: "Support", element: "Wind", game: "FF6", rarity: "Uncommon",
    cp: 2, atk: 2, def: 1, hp: 3, materiaSlots: 2,
    ability: "Dance — At the start of each turn, apply one random buff to all your cards: +1 ATK, +1 DEF, +1 HP, or Draw 1.",
    flavor: '"He dances not for show. He dances to change the world."'
  },
  {
    id: 191, number: "191", name: "Goblin",
    type: "Support", element: "Dark", game: null, rarity: "Common",
    cp: 1, atk: 2, def: 0, hp: 2, materiaSlots: 0,
    ability: "Goblin Punch — Deal bonus damage equal to this card ATK when attacking a target with the same ATK value.",
    flavor: '"Small. Angry. Surprisingly effective."'
  },
  {
    id: 192, number: "192", name: "Goblin Captain",
    type: "Support", element: "Dark", game: null, rarity: "Common",
    cp: 2, atk: 3, def: 1, hp: 3, materiaSlots: 1,
    ability: "Rally — All Goblin cards on the field gain +1 ATK while Goblin Captain is in play.",
    flavor: '"He leads Goblins. Somehow that is more impressive than it sounds."'
  },
  {
    id: 193, number: "193", name: "Tonberry",
    type: "Support", element: "Dark", game: null, rarity: "Uncommon",
    cp: 3, atk: 5, def: 0, hp: 3, materiaSlots: 1,
    ability: "Everyone Grudge — When attacked, deal 1 damage per card in any player graveyard to the attacker.",
    flavor: '"It walks. It holds a knife. It remembers everything."'
  },
  {
    id: 194, number: "194", name: "Cactuar",
    type: "Support", element: "Wind", game: null, rarity: "Common",
    cp: 2, atk: 1, def: 1, hp: 2, materiaSlots: 0,
    ability: "1000 Needles — When Cactuar is attacked, deal exactly 3 damage to the attacker ignoring their DEF.",
    flavor: '"It did not start the fight. It just always finishes it the same way."'
  },
  {
    id: 195, number: "195", name: "Malboro",
    type: "Support", element: "Dark", game: null, rarity: "Rare",
    cp: 4, atk: 3, def: 2, hp: 6, materiaSlots: 2,
    ability: "Bad Breath — When Malboro attacks, inflict Poison, Slow, Silence, and Confuse on target simultaneously.",
    flavor: '"Its breath is its greatest weapon. And its only personality."'
  },
  {
    id: 196, number: "196", name: "Behemoth",
    type: "Support", element: "Dark", game: null, rarity: "Rare",
    cp: 5, atk: 5, def: 3, hp: 8, materiaSlots: 2,
    ability: "Meteor Crash — When Behemoth is destroyed by any means, cast Meteor at no cost targeting all enemies.",
    flavor: '"Even dying, the Behemoth has something left to say."'
  },
  {
    id: 197, number: "197", name: "Sahagin",
    type: "Support", element: "Ice", game: null, rarity: "Common",
    cp: 2, atk: 2, def: 1, hp: 3, materiaSlots: 1,
    ability: "Water Strike — Deal 2 Ice damage to any target when Sahagin attacks.",
    flavor: '"From the deep water. Always from the deep water."'
  },
  {
    id: 198, number: "198", name: "Lamia",
    type: "Support", element: "Dark", game: null, rarity: "Uncommon",
    cp: 3, atk: 3, def: 1, hp: 4, materiaSlots: 2,
    ability: "Entice — When Lamia attacks a Hero, that Hero is Confused for 1 turn and attacks random targets.",
    flavor: '"She does not fight. She makes her enemies fight each other for her."'
  },
  {
    id: 199, number: "199", name: "Dragon",
    type: "Support", element: "Fire", game: null, rarity: "Uncommon",
    cp: 4, atk: 4, def: 2, hp: 7, materiaSlots: 2,
    ability: "Fire Breath — In addition to its normal attack, deal 3 Fire damage to all enemies when Dragon attacks.",
    flavor: '"Ancient. Proud. Furious. In this context all the same thing."'
  },
  {
    id: 200, number: "200", name: "Ice Dragon",
    type: "Support", element: "Ice", game: null, rarity: "Uncommon",
    cp: 4, atk: 4, def: 2, hp: 7, materiaSlots: 2,
    ability: "Blizzard Breath — Deal 3 Ice damage to all enemies and Freeze 1 random target when attacking.",
    flavor: '"The cold kind of dragon. Somehow still more dangerous."'
  },
  {
    id: 201, number: "201", name: "Thunder Dragon",
    type: "Support", element: "Lightning", game: null, rarity: "Uncommon",
    cp: 4, atk: 4, def: 2, hp: 7, materiaSlots: 2,
    ability: "Thunder Breath — Deal 3 Lightning damage to all enemies. Controller draws 1 card when this card attacks.",
    flavor: '"The arc of its breath is the arc of a thunderstorm."'
  },
  {
    id: 202, number: "202", name: "Shinra Soldier",
    type: "Support", element: "Lightning", game: "FF7", rarity: "Common",
    cp: 1, atk: 2, def: 1, hp: 2, materiaSlots: 0,
    ability: "Backup — Grant +1 ATK to Barret Wallace or Cloud Strife while this card is in play.",
    flavor: '"Just following orders. As always. With a gun."'
  },
  {
    id: 203, number: "203", name: "SOLDIER 1st Class",
    type: "Support", element: "Lightning", game: "FF7", rarity: "Uncommon",
    cp: 3, atk: 4, def: 2, hp: 5, materiaSlots: 3,
    ability: "Elite Guard — This card is immune to all effects from Support cards. Only Spells and Heroes may affect it.",
    flavor: '"First Class. The title earns itself in blood."'
  },
  {
    id: 204, number: "204", name: "Turk",
    type: "Support", element: "Dark", game: "FF7", rarity: "Uncommon",
    cp: 3, atk: 3, def: 2, hp: 5, materiaSlots: 2,
    ability: "Bounty — Destroy any one target Support card. That card Materia transfers to your Materia Zone.",
    flavor: '"Clean, efficient, professional. And never cheap."'
  },
  {
    id: 205, number: "205", name: "Reno",
    type: "Support", element: "Lightning", game: "FF7", rarity: "Rare",
    cp: 4, atk: 3, def: 2, hp: 7, materiaSlots: 3,
    ability: "Pyramid Trap — Once per turn, trap one target Hero. Trapped Heroes cannot act until freed or 1 turn passes.",
    flavor: '"Yo. Work is work. And work just found you."'
  },
  {
    id: 206, number: "206", name: "Rude",
    type: "Support", element: "Lightning", game: "FF7", rarity: "Uncommon",
    cp: 4, atk: 4, def: 3, hp: 7, materiaSlots: 2,
    ability: "Kick — When attacking, also deal 3 damage to a secondary target and skip primary target next attack.",
    flavor: '"He does not talk. He communicates in fists. Very efficient."'
  },
  {
    id: 207, number: "207", name: "Elena",
    type: "Support", element: "Lightning", game: "FF7", rarity: "Common",
    cp: 3, atk: 2, def: 2, hp: 5, materiaSlots: 2,
    ability: "Overconfident — Elena gains +2 ATK but attacks a random target each turn and cannot choose targets.",
    flavor: '"She is enthusiastic. Direction is a work in progress."'
  },
  {
    id: 208, number: "208", name: "Rufus Shinra",
    type: "Support", element: "Lightning", game: "FF7", rarity: "Rare",
    cp: 5, atk: 3, def: 3, hp: 8, materiaSlots: 3,
    ability: "Dark Nation — All Shinra-type cards in play gain +1 DEF. Pay 2 CP to draw 1 card once per turn.",
    flavor: '"A new era of Shinra. Still the same old Shinra."'
  },
  {
    id: 209, number: "209", name: "Black Mage",
    type: "Support", element: "Fire", game: null, rarity: "Common",
    cp: 2, atk: 3, def: 0, hp: 3, materiaSlots: 3,
    ability: "Spellcaster — All Spells you cast cost 1 less CP while Black Mage is in play.",
    flavor: '"The pointy hat is a warning. Heed it."'
  },
  {
    id: 210, number: "210", name: "White Mage",
    type: "Support", element: "Holy", game: null, rarity: "Common",
    cp: 2, atk: 1, def: 1, hp: 4, materiaSlots: 3,
    ability: "Devotion — Cure costs 0 CP while White Mage is in play. All healing effects restore +1 additional HP.",
    flavor: '"The healer who wins wars without striking a single blow."'
  },
  {
    id: 211, number: "211", name: "Red Mage",
    type: "Support", element: "Fire", game: null, rarity: "Uncommon",
    cp: 3, atk: 2, def: 1, hp: 4, materiaSlots: 4,
    ability: "Balanced — You may cast Spells of any element at half CP cost rounded up while Red Mage is in play.",
    flavor: '"Master of everything. Grandmaster of nothing. Still irreplaceable."'
  },
  {
    id: 212, number: "212", name: "Blue Mage",
    type: "Support", element: "Ice", game: null, rarity: "Uncommon",
    cp: 3, atk: 2, def: 1, hp: 4, materiaSlots: 4,
    ability: "Learn — Copy the ability of the last card destroyed by any player. Use it once at no CP cost.",
    flavor: '"He studies the enemy. Then becomes worse than them."'
  },
  {
    id: 213, number: "213", name: "Geomancer",
    type: "Support", element: "Wind", game: null, rarity: "Uncommon",
    cp: 3, atk: 2, def: 2, hp: 4, materiaSlots: 3,
    ability: "Terrain — At the start of your turn, deal 2 damage of the active Field card element to one target.",
    flavor: '"He fights with the land. The land is everywhere."'
  },
  {
    id: 214, number: "214", name: "Dragoon",
    type: "Support", element: "Wind", game: null, rarity: "Common",
    cp: 3, atk: 4, def: 1, hp: 5, materiaSlots: 2,
    ability: "Jump — Skip this card next attack. The following turn deal double ATK damage and bypass DEF entirely.",
    flavor: '"From the clouds, a spear. Always from the clouds."'
  },
  {
    id: 215, number: "215", name: "Summoner",
    type: "Support", element: "Holy", game: null, rarity: "Uncommon",
    cp: 3, atk: 1, def: 1, hp: 4, materiaSlots: 4,
    ability: "Summon Assist — All Summon cards cost 2 less CP while Summoner is in play.",
    flavor: '"They are not the power. They are the key to it."'
  },
  {
    id: 216, number: "216", name: "Monk",
    type: "Support", element: "Fire", game: null, rarity: "Common",
    cp: 2, atk: 4, def: 0, hp: 5, materiaSlots: 2,
    ability: "Bare Fist — This card gains +1 ATK for each empty Equipment slot it has. Maximum bonus is +3 ATK.",
    flavor: '"The best weapon is discipline. The second best is the fist."'
  },
  {
    id: 217, number: "217", name: "Thief",
    type: "Support", element: "Wind", game: null, rarity: "Common",
    cp: 2, atk: 2, def: 1, hp: 3, materiaSlots: 3,
    ability: "Pickpocket — When this card attacks, steal 1 Materia counter from the defending card.",
    flavor: '"The quick hand is the honest hand. Quick is relative."'
  },
  {
    id: 218, number: "218", name: "Paladin",
    type: "Support", element: "Holy", game: null, rarity: "Uncommon",
    cp: 3, atk: 2, def: 4, hp: 6, materiaSlots: 3,
    ability: "Cover — Once per turn, redirect 1 incoming attack from any of your allies to Paladin instead.",
    flavor: '"The shield kneels so others may stand."'
  },
  {
    id: 219, number: "219", name: "Dark Knight",
    type: "Support", element: "Dark", game: null, rarity: "Common",
    cp: 3, atk: 4, def: 2, hp: 5, materiaSlots: 3,
    ability: "Soul Eater — Before combat, spend 1 HP to gain +2 bonus ATK damage on that attack. Activate before attacking.",
    flavor: '"Power sourced from pain. The dark path pays in blood."'
  },
  {
    id: 220, number: "220", name: "Archer",
    type: "Support", element: "Wind", game: null, rarity: "Common",
    cp: 2, atk: 3, def: 0, hp: 3, materiaSlots: 2,
    ability: "Ranged — Can attack any target bypassing frontline blockers. Cannot be blocked by non-Flying cards.",
    flavor: '"Distance is not a problem. Distance is the point."'
  },
  {
    id: 221, number: "221", name: "Orc",
    type: "Support", element: "Dark", game: null, rarity: "Common",
    cp: 1, atk: 2, def: 1, hp: 2, materiaSlots: 0,
    ability: "Brute Force — Deal +1 additional damage when this card ATK is greater than the target DEF.",
    flavor: '"An Orc. It does what Orcs do."'
  },
  {
    id: 222, number: "222", name: "Bomb",
    type: "Support", element: "Fire", game: null, rarity: "Uncommon",
    cp: 2, atk: 0, def: 0, hp: 3, materiaSlots: 0,
    ability: "Self-Destruct — When Bomb is destroyed by any means, deal 5 Fire damage to all cards on the field both sides.",
    flavor: '"It is a bomb. The name is not subtle."'
  },
  {
    id: 223, number: "223", name: "Flan",
    type: "Support", element: "Holy", game: null, rarity: "Common",
    cp: 2, atk: 1, def: 3, hp: 4, materiaSlots: 1,
    ability: "Absorb — Choose one element when Flan enters play. Flan absorbs that element and heals from it instead of taking damage.",
    flavor: '"Jiggly. Inoffensive. Nearly impossible to actually kill."'
  },
  {
    id: 224, number: "224", name: "Mandragora",
    type: "Support", element: "Wind", game: null, rarity: "Common",
    cp: 1, atk: 1, def: 1, hp: 2, materiaSlots: 0,
    ability: "Howl — Draw 1 card when Mandragora enters play. Draw 1 card when Mandragora is destroyed.",
    flavor: '"Its scream is terrible. Its leaves are useful. Life contains such contradictions."'
  },
  {
    id: 225, number: "225", name: "Cockatrice",
    type: "Support", element: "Wind", game: null, rarity: "Common",
    cp: 2, atk: 2, def: 1, hp: 3, materiaSlots: 1,
    ability: "Stone Gaze — When Cockatrice attacks, 30 percent chance to petrify target for 1 turn.",
    flavor: '"It does not mean to. That is just how it looks at everyone."'
  },
  {
    id: 226, number: "226", name: "Antlion",
    type: "Support", element: "Dark", game: null, rarity: "Common",
    cp: 3, atk: 3, def: 2, hp: 4, materiaSlots: 1,
    ability: "Quicksand — When Antlion attacks, apply Slow to target for 2 turns. Slowed targets always attack last.",
    flavor: '"The trap is the patience. The patience is the trap."'
  },
  {
    id: 227, number: "227", name: "Floating Eye",
    type: "Support", element: "Dark", game: null, rarity: "Common",
    cp: 2, atk: 1, def: 1, hp: 2, materiaSlots: 1,
    ability: "Hypnotic Gaze — When Floating Eye attacks, target becomes Confused and attacks random targets for 1 turn.",
    flavor: '"It floats. It watches. It makes you forget which side you are on."'
  },
  {
    id: 228, number: "228", name: "Deathmatch Sergeant",
    type: "Support", element: "Fire", game: null, rarity: "Uncommon",
    cp: 3, atk: 4, def: 2, hp: 5, materiaSlots: 2,
    ability: "Overdrive — When HP drops to 2 or below, permanently gain +2 ATK until this card is destroyed.",
    flavor: '"Cornered animals fight hardest. He knows this. He plans for it."'
  },
  {
    id: 229, number: "229", name: "Magitek Trooper",
    type: "Support", element: "Lightning", game: "FF6", rarity: "Common",
    cp: 3, atk: 3, def: 3, hp: 5, materiaSlots: 2,
    ability: "Beam Cannon — Once per turn, deal 2 Lightning damage to any target of your choice.",
    flavor: '"The Empire made them. Terra used to drive one. She finds that uncomfortable."'
  },
  {
    id: 230, number: "230", name: "Imperial Soldier",
    type: "Support", element: "Lightning", game: "FF6", rarity: "Common",
    cp: 2, atk: 3, def: 1, hp: 4, materiaSlots: 1,
    ability: "Formation — All Empire-type cards in play gain +1 ATK while Imperial Soldier is in play.",
    flavor: '"The Empire has many soldiers. Each is expendable. Most know it."'
  },
  {
    id: 231, number: "231", name: "Al Bhed Psyches",
    type: "Support", element: "Wind", game: "FF10", rarity: "Uncommon",
    cp: 3, atk: 3, def: 2, hp: 5, materiaSlots: 2,
    ability: "Machina Guard — This card is immune to all effects from Summon cards and abilities.",
    flavor: '"They trust machines over miracles. Sometimes the machines are right."'
  },
  {
    id: 232, number: "232", name: "Guardian Corps",
    type: "Support", element: "Lightning", game: "FF13", rarity: "Common",
    cp: 2, atk: 2, def: 2, hp: 4, materiaSlots: 1,
    ability: "Vigilance — The first attack each turn targeting any of your cards is reduced by 1 damage.",
    flavor: '"Sanctum first line. Not their last. Not even close."'
  },
  {
    id: 233, number: "233", name: "Galbadian Soldier",
    type: "Support", element: "Ice", game: "FF8", rarity: "Common",
    cp: 2, atk: 3, def: 1, hp: 4, materiaSlots: 1,
    ability: "Sniper — This card attacks ignore the target DEF entirely.",
    flavor: '"Galbadia trains soldiers to hit first and aim second. In that order."'
  },
  {
    id: 234, number: "234", name: "Alexandrian Knight",
    type: "Support", element: "Holy", game: "FF9", rarity: "Uncommon",
    cp: 3, atk: 3, def: 3, hp: 5, materiaSlots: 2,
    ability: "Royal Guard — Shield all your Hero cards from 1 hit per turn. Only applies to Heroes not Support cards.",
    flavor: '"Queen Brahne finest. Garnet reluctant defenders. History is complicated."'
  },
  {
    id: 235, number: "235", name: "Burmecian Soldier",
    type: "Support", element: "Wind", game: "FF9", rarity: "Common",
    cp: 2, atk: 2, def: 2, hp: 4, materiaSlots: 2,
    ability: "Dragon Claw — Gains +1 ATK for each Dragoon or Dragon-type card in play on either side.",
    flavor: '"The Burmecian people endured. So did their soldiers."'
  },
  {
    id: 236, number: "236", name: "Niflheim Soldier",
    type: "Support", element: "Dark", game: "FF15", rarity: "Common",
    cp: 2, atk: 2, def: 2, hp: 4, materiaSlots: 1,
    ability: "Daemon Hunt — Gains +2 ATK when attacking Holy-element targets.",
    flavor: '"Ardyn soldiers. They serve the long darkness without knowing its full cost."'
  },
  {
    id: 237, number: "237", name: "Iron Giant",
    type: "Support", element: "Dark", game: null, rarity: "Rare",
    cp: 5, atk: 5, def: 5, hp: 8, materiaSlots: 2,
    ability: "Immovable — Cannot be targeted by Wind spells. Immune to all push, pull, and movement effects.",
    flavor: '"It has always been here. It will always be here. It outlasts questions about why."'
  },
  {
    id: 238, number: "238", name: "Ultima Weapon Boss",
    type: "Support", element: "Dark", game: null, rarity: "Legendary",
    cp: 7, atk: 6, def: 4, hp: 12, materiaSlots: 3,
    ability: "Beam of Ultima — When attacking, also deal 3 damage to the target equipped weapon and destroy it if it reaches 0.",
    flavor: '"The weapon built to end all other weapons."'
  },
  {
    id: 239, number: "239", name: "Omega Weapon",
    type: "Support", element: "Dark", game: null, rarity: "Legendary",
    cp: 8, atk: 7, def: 5, hp: 14, materiaSlots: 2,
    ability: "Omega Protocol — When destroyed, deal 4 damage to all cards and 6 damage to the opponent Crystal.",
    flavor: '"Created to destroy the world if the world proved unworthy. The bar was never defined."'
  },
  {
    id: 240, number: "240", name: "Jenova",
    type: "Support", element: "Dark", game: "FF7", rarity: "Legendary",
    cp: 7, atk: 5, def: 3, hp: 12, materiaSlots: 3,
    ability: "Reunion — At the start of each of your turns, return 1 Dark-type card from your graveyard to your hand.",
    flavor: '"Not a monster. Not a mother. Something older and stranger than both words."'
  },

  // ------------------------------------------------
  // SPECIAL  #241 - #250  (10 cards)
  // Legendary cards, field cards, and event cards.
  // ------------------------------------------------

  {
    id: 241, number: "241", name: "Crystal of Light",
    type: "Special", element: "Holy", game: null, rarity: "Legendary",
    cp: 0, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Resource — Play to Materia Zone. Provides 1 CP of any element chosen each turn. Counts as all 6 Materia types.",
    flavor: '"The first crystal. The last hope. Every era begins and ends with its light."'
  },
  {
    id: 242, number: "242", name: "Chaos",
    type: "Special", element: "Dark", game: null, rarity: "Legendary",
    cp: 8, atk: 7, def: 4, hp: 14, materiaSlots: 4,
    ability: "Discord — While Chaos is in play, all players play with revealed hands. Chaos gains +1 ATK per card opponent holds.",
    flavor: '"In the beginning was chaos. Chaos remembers. Chaos has always been patient."'
  },
  {
    id: 243, number: "243", name: "Cosmos",
    type: "Special", element: "Holy", game: null, rarity: "Legendary",
    cp: 8, atk: 4, def: 4, hp: 14, materiaSlots: 5,
    ability: "Order — While Cosmos is in play, all players draw 2 extra cards per turn. Your Crystal gains 1 HP per turn.",
    flavor: '"She is the light that chaos circles. Without her there is only the war that never ends."'
  },
  {
    id: 244, number: "244", name: "Gilgamesh",
    type: "Special", element: "Wind", game: null, rarity: "Legendary",
    cp: 6, atk: 5, def: 3, hp: 10, materiaSlots: 4,
    ability: "Weapon Collector — When Gilgamesh enters play, equip 2 random Equipment cards from your deck at no CP cost.",
    flavor: '"Across every world, every age, every iteration. He seeks the true Excalibur. He has not found it."'
  },
  {
    id: 245, number: "245", name: "Omega",
    type: "Special", element: "Dark", game: null, rarity: "Legendary",
    cp: 10, atk: 8, def: 6, hp: 20, materiaSlots: 1,
    ability: "Perfect Form — Immune to ALL Spell and Ability effects. Can only be damaged through direct combat. Cannot be targeted.",
    flavor: '"The test. The final judgment. Few survive. None forget."'
  },
  {
    id: 246, number: "246", name: "Crystal Shard",
    type: "Special", element: "Holy", game: null, rarity: "Rare",
    cp: 2, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Event — Restore 5 HP to your Crystal and gain 1 CP of any type. Play limit: 1 per turn.",
    flavor: '"A fragment of the source. Even fragments can save the world."'
  },
  {
    id: 247, number: "247", name: "World of Ruin",
    type: "Special", element: "Dark", game: "FF6", rarity: "Rare",
    cp: 5, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Field — All cards lose 1 HP at end of each player turn. Dark-element cards are immune. Replaces the active Field card.",
    flavor: '"Kefka won. This is what that looks like."'
  },
  {
    id: 248, number: "248", name: "Gran Pulse",
    type: "Special", element: "Fire", game: "FF13", rarity: "Rare",
    cp: 5, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Field — All Fire and Lightning cards gain +1 ATK. Cards entering play deal 1 damage immediately. Replaces active Field.",
    flavor: '"The world below Cocoon. Wild. Ancient. It never forgave being forgotten."'
  },
  {
    id: 249, number: "249", name: "Zanarkand",
    type: "Special", element: "Holy", game: "FF10", rarity: "Rare",
    cp: 5, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Field — All Holy cards gain +1 HP at start of each turn. All Summon costs are reduced by 1 CP. Replaces active Field.",
    flavor: '"The city of dreams, dreamed by the dead. Beautiful and impossible."'
  },
  {
    id: 250, number: "250", name: "Midgar",
    type: "Special", element: "Lightning", game: "FF7", rarity: "Rare",
    cp: 5, atk: null, def: null, hp: null, materiaSlots: 0,
    ability: "Field — All Lightning and Dark cards gain +1 DEF. Shinra-type cards enter play with 1 free Materia counter. Replaces active Field.",
    flavor: '"The city built on ruin. The city that built ruin. The city that kept going anyway."'
  }

]; // end of CARDS array
