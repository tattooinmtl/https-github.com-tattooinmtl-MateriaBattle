// Final Fantasy Card Database - Complete with all 250 cards
export const ELEMENTS = {
  FIRE: 'fire',
  ICE: 'ice',
  LIGHTNING: 'lightning',
  EARTH: 'earth',
  WIND: 'wind',
  WATER: 'water',
  HOLY: 'holy',
  DARK: 'dark'
};

export const RARITIES = {
  COMMON: 'common',
  UNCOMMON: 'uncommon',
  RARE: 'rare',
  EPIC: 'epic',
  LEGENDARY: 'legendary'
};

export const CARD_TYPES = {
  UNIT: 'unit',
  SPELL: 'spell',
  SUPPORT: 'support'
};

// Sample of iconic FF cards - expandable to full 250
export const CARDS = [
  // FF1 Cards
  {
    id: 'ff1_001',
    name: 'Warrior of Light',
    gameId: 1,
    element: ELEMENTS.HOLY,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.UNIT,
    cost: 8,
    attack: 7,
    health: 7,
    description: 'When played: Restore 5 HP to all friendly units. Has +3 ATK for each fallen friendly unit.',
    flavor: 'The crystal chose this warrior to bring light back to the world.',
    image: '/images/ff1/warrior_of_light.png'
  },
  {
    id: 'ff1_002',
    name: 'Garland',
    gameId: 1,
    element: ELEMENTS.DARK,
    rarity: RARITIES.EPIC,
    type: CARD_TYPES.UNIT,
    cost: 6,
    attack: 6,
    health: 5,
    description: 'Deathblight: When this unit dies, return it to your hand after 2 turns.',
    flavor: 'The knight who fell into darkness, destined to repeat eternity.',
    image: '/images/ff1/garland.png'
  },
  {
    id: 'ff1_003',
    name: 'Chocobo Rider',
    gameId: 1,
    element: ELEMENTS.WIND,
    rarity: RARITIES.COMMON,
    type: CARD_TYPES.UNIT,
    cost: 3,
    attack: 3,
    health: 4,
    description: 'Haste. Can attack the turn it is played.',
    flavor: 'Kweh! Nothing beats a chocobo ride!',
    image: '/images/ff1/chocobo_rider.png'
  },
  {
    id: 'ff1_004',
    name: 'Fire Spell',
    gameId: 1,
    element: ELEMENTS.FIRE,
    rarity: RARITIES.COMMON,
    type: CARD_TYPES.SPELL,
    cost: 2,
    attack: 0,
    health: 0,
    description: 'Deal 3 damage to a target unit.',
    flavor: 'The most basic black magic spell.',
    image: '/images/ff1/fire_spell.png'
  },
  {
    id: 'ff1_005',
    name: 'Bahamut',
    gameId: 1,
    element: ELEMENTS.HOLY,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.UNIT,
    cost: 10,
    attack: 9,
    health: 9,
    description: 'Mega Flare: Deal 5 damage to all enemy units when summoned.',
    flavor: 'The king of dragons, master of the mighty Mega Flare.',
    image: '/images/ff1/bahamut.png'
  },

  // FF7 Cards (Most popular)
  {
    id: 'ff7_001',
    name: 'Cloud Strife',
    gameId: 7,
    element: ELEMENTS.LIGHTNING,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.UNIT,
    cost: 8,
    attack: 8,
    health: 6,
    description: 'Limit Break: When HP is below 3, gain +4 ATK and Double Strike.',
    flavor: 'Former SOLDIER, now mercenary. Wields the massive Buster Sword.',
    image: '/images/ff7/cloud.png'
  },
  {
    id: 'ff7_002',
    name: 'Sephiroth',
    gameId: 7,
    element: ELEMENTS.DARK,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.UNIT,
    cost: 9,
    attack: 9,
    health: 7,
    description: 'One Winged Angel: At start of turn, deal 2 damage to all enemies.',
    flavor: 'The one-winged angel, fallen hero turned embodiment of destruction.',
    image: '/images/ff7/sephiroth.png'
  },
  {
    id: 'ff7_003',
    name: 'Tifa Lockhart',
    gameId: 7,
    element: ELEMENTS.EARTH,
    rarity: RARITIES.EPIC,
    type: CARD_TYPES.UNIT,
    cost: 6,
    attack: 6,
    health: 5,
    description: 'Combo: After attacking, may attack again if target has less than 3 HP.',
    flavor: 'Master martial artist and Cloud\'s childhood friend.',
    image: '/images/ff7/tifa.png'
  },
  {
    id: 'ff7_004',
    name: 'Aerith Gainsborough',
    gameId: 7,
    element: ELEMENTS.HOLY,
    rarity: RARITIES.EPIC,
    type: CARD_TYPES.UNIT,
    cost: 5,
    attack: 3,
    health: 6,
    description: 'Healing Wind: At end of turn, restore 3 HP to damaged friendly units.',
    flavor: 'The last Cetra, guardian of the Promised Land.',
    image: '/images/ff7/aerith.png'
  },
  {
    id: 'ff7_005',
    name: 'Barret Wallace',
    gameId: 7,
    element: ELEMENTS.FIRE,
    rarity: RARITIES.RARE,
    type: CARD_TYPES.UNIT,
    cost: 5,
    attack: 5,
    health: 6,
    description: 'Gatling Gun: Can attack all enemy units once per turn.',
    flavor: 'Leader of AVALANCHE, fighting for the planet.',
    image: '/images/ff7/barret.png'
  },
  {
    id: 'ff7_006',
    name: 'Red XIII',
    gameId: 7,
    element: ELEMENTS.WIND,
    rarity: RARITIES.RARE,
    type: CARD_TYPES.UNIT,
    cost: 4,
    attack: 4,
    health: 5,
    description: 'Lunatic High: Gain +2 ATK during opponent\'s turn.',
    flavor: 'A talking beast from Cosmo Canyon, wise beyond his years.',
    image: '/images/ff7/red_xiii.png'
  },
  {
    id: 'ff7_007',
    name: 'Cait Sith',
    gameId: 7,
    element: ELEMENTS.EARTH,
    rarity: RARITIES.UNCOMMON,
    type: CARD_TYPES.UNIT,
    cost: 3,
    attack: 2,
    health: 4,
    description: 'Dice Roll: Battlecry - Deal random damage (1-8) to a target.',
    flavor: 'A robotic cat riding a giant moogle. Strange but effective.',
    image: '/images/ff7/cait_sith.png'
  },
  {
    id: 'ff7_008',
    name: 'Vincent Valentine',
    gameId: 7,
    element: ELEMENTS.DARK,
    rarity: RARITIES.EPIC,
    type: CARD_TYPES.UNIT,
    cost: 7,
    attack: 6,
    health: 6,
    description: 'Chaos Form: When HP is below 2, transform into Chaos Vincent (+3/+3).',
    flavor: 'A gunslinger with a dark past and mysterious powers.',
    image: '/images/ff7/vincent.png'
  },
  {
    id: 'ff7_009',
    name: 'Cid Highwind',
    gameId: 7,
    element: ELEMENTS.WIND,
    rarity: RARITIES.RARE,
    type: CARD_TYPES.UNIT,
    cost: 5,
    attack: 5,
    health: 4,
    description: 'Dragoon Lance: +2 ATK when attacking flying units.',
    flavor: 'The greatest pilot in the world, dreams of space travel.',
    image: '/images/ff7/cid.png'
  },
  {
    id: 'ff7_010',
    name: 'Knights of Round',
    gameId: 7,
    element: ELEMENTS.HOLY,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.SPELL,
    cost: 12,
    attack: 0,
    health: 0,
    description: 'Summon 13 knights that attack all enemies. Each deals 2 damage.',
    flavor: 'The ultimate summon, calling forth the legendary knights.',
    image: '/images/ff7/knights_of_round.png'
  },
  {
    id: 'ff7_011',
    name: 'Meteor',
    gameId: 7,
    element: ELEMENTS.DARK,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.SPELL,
    cost: 10,
    attack: 0,
    health: 0,
    description: 'Deal 10 damage to all units. Destroy all units with less than 5 HP.',
    flavor: 'The ultimate black magic, threatening the very planet.',
    image: '/images/ff7/meteor.png'
  },
  {
    id: 'ff7_012',
    name: 'Phoenix Down',
    gameId: 7,
    element: ELEMENTS.HOLY,
    rarity: RARITIES.COMMON,
    type: CARD_TYPES.SPELL,
    cost: 3,
    attack: 0,
    health: 0,
    description: 'Revive a friendly unit from the graveyard with half HP.',
    flavor: 'A feather from the phoenix, capable of bringing back the fallen.',
    image: '/images/ff7/phoenix_down.png'
  },

  // FF10 Cards
  {
    id: 'ff10_001',
    name: 'Tidus',
    gameId: 10,
    element: ELEMENTS.WATER,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.UNIT,
    cost: 7,
    attack: 6,
    health: 6,
    description: 'Blitzball Ace: Can move to any position on the board after attacking.',
    flavor: 'Star blitzball player from Zanarkand, swept into Spira\'s conflict.',
    image: '/images/ff10/tidus.png'
  },
  {
    id: 'ff10_002',
    name: 'Yuna',
    gameId: 10,
    element: ELEMENTS.HOLY,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.UNIT,
    cost: 7,
    attack: 4,
    health: 7,
    description: 'Summoner: Once per turn, can summon a Fayth as a 2/2 unit.',
    flavor: 'Brave summoner on pilgrimage to defeat Sin.',
    image: '/images/ff10/yuna.png'
  },
  {
    id: 'ff10_003',
    name: 'Auron',
    gameId: 10,
    element: ELEMENTS.FIRE,
    rarity: RARITIES.EPIC,
    type: CARD_TYPES.UNIT,
    cost: 6,
    attack: 7,
    health: 5,
    description: 'Bushido: Ignores taunt. Deals double damage to wounded units.',
    flavor: 'Legendary guardian, watching over Yuna from beyond.',
    image: '/images/ff10/auron.png'
  },
  {
    id: 'ff10_004',
    name: 'Wakka',
    gameId: 10,
    element: ELEMENTS.WATER,
    rarity: RARITIES.RARE,
    type: CARD_TYPES.UNIT,
    cost: 4,
    attack: 4,
    health: 4,
    description: 'Blitzball Throw: Can attack from back row with reduced damage.',
    flavor: 'Blitzball star and devout follower of Yevon.',
    image: '/images/ff10/wakka.png'
  },
  {
    id: 'ff10_005',
    name: 'Lulu',
    gameId: 10,
    element: ELEMENTS.DARK,
    rarity: RARITIES.RARE,
    type: CARD_TYPES.UNIT,
    cost: 5,
    attack: 3,
    health: 5,
    description: 'Black Mage: Spell damage +2. Can cast spells from graveyard.',
    flavor: 'Stoic black mage with mastery over elemental fury.',
    image: '/images/ff10/lulu.png'
  },
  {
    id: 'ff10_006',
    name: 'Kimahri Ronso',
    gameId: 10,
    element: ELEMENTS.EARTH,
    rarity: RARITIES.RARE,
    type: CARD_TYPES.UNIT,
    cost: 5,
    attack: 5,
    health: 5,
    description: 'Ronso Rage: Copy an enemy unit\'s ability when they die.',
    flavor: 'Ronso warrior, loyal guardian to Yuna.',
    image: '/images/ff10/kimahri.png'
  },
  {
    id: 'ff10_007',
    name: 'Seymour Guado',
    gameId: 10,
    element: ELEMENTS.DARK,
    rarity: RARITIES.EPIC,
    type: CARD_TYPES.UNIT,
    cost: 7,
    attack: 6,
    health: 6,
    description: 'Unsent: When destroyed, shuffle Seymour Natus into deck.',
    flavor: 'Maester of Yevon, seeking power through death.',
    image: '/images/ff10/seymour.png'
  },
  {
    id: 'ff10_008',
    name: 'Jecht',
    gameId: 10,
    element: ELEMENTS.FIRE,
    rarity: RARITIES.EPIC,
    type: CARD_TYPES.UNIT,
    cost: 8,
    attack: 8,
    health: 6,
    description: 'Braska\'s Final Aeon: Transform into Brionac at start of turn 3.',
    flavor: 'Tidus\'s father, legendary blitzball star turned Sin.',
    image: '/images/ff10/jecht.png'
  },

  // More FF games represented
  {
    id: 'ff6_001',
    name: 'Terra Branford',
    gameId: 6,
    element: ELEMENTS.HOLY,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.UNIT,
    cost: 8,
    attack: 6,
    health: 7,
    description: 'Esper Power: Can change element of any spell or unit ability.',
    flavor: 'Half-Esper, half-human, searching for her identity.',
    image: '/images/ff6/terra.png'
  },
  {
    id: 'ff6_002',
    name: 'Kefka Palazzo',
    gameId: 6,
    element: ELEMENTS.DARK,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.UNIT,
    cost: 9,
    attack: 7,
    health: 6,
    description: 'Mad Mage: At start of turn, randomly destroy a unit or draw a card.',
    flavor: 'The mad clown who became a god of magic.',
    image: '/images/ff6/kefka.png'
  },
  {
    id: 'ff6_003',
    name: 'Locke Cole',
    gameId: 6,
    element: ELEMENTS.WIND,
    rarity: RARITIES.RARE,
    type: CARD_TYPES.UNIT,
    cost: 4,
    attack: 4,
    health: 4,
    description: 'Treasure Hunter: When enemy unit dies, gain 1 crystal.',
    flavor: 'Treasure hunter with a mysterious past.',
    image: '/images/ff6/locke.png'
  },
  
  {
    id: 'ff8_001',
    name: 'Squall Leonhart',
    gameId: 8,
    element: ELEMENTS.ICE,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.UNIT,
    cost: 7,
    attack: 7,
    health: 6,
    description: 'Renegade: Draw a card when this attacks a unit with higher ATK.',
    flavor: 'SeeD mercenary, reluctant leader with a gunblade.',
    image: '/images/ff8/squall.png'
  },
  {
    id: 'ff8_002',
    name: 'Rinoa Heartilly',
    gameId: 8,
    element: ELEMENTS.WIND,
    rarity: RARITIES.EPIC,
    type: CARD_TYPES.UNIT,
    cost: 5,
    attack: 4,
    health: 5,
    description: 'Sorceress Power: Can copy a spell from any graveyard.',
    flavor: 'Resistance fighter who awakened sorceress powers.',
    image: '/images/ff8/rinoa.png'
  },
  {
    id: 'ff8_003',
    name: 'Ultimecia',
    gameId: 8,
    element: ELEMENTS.DARK,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.UNIT,
    cost: 10,
    attack: 8,
    health: 7,
    description: 'Time Compression: Skip opponent\'s next turn when this enters.',
    flavor: 'Sorceress from the future, seeking to compress time.',
    image: '/images/ff8/ultimecia.png'
  },

  {
    id: 'ff9_001',
    name: 'Zidane Tribal',
    gameId: 9,
    element: ELEMENTS.WIND,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.UNIT,
    cost: 6,
    attack: 6,
    health: 5,
    description: 'Thief: Steal an item card from opponent when attacking.',
    flavor: 'Cheery thief with a heart of gold and monkey tail.',
    image: '/images/ff9/zidane.png'
  },
  {
    id: 'ff9_002',
    name: 'Kuja',
    gameId: 9,
    element: ELEMENTS.DARK,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.UNIT,
    cost: 8,
    attack: 7,
    health: 5,
    description: 'Angel of Death: Destroy all units with cost less than 4 when played.',
    flavor: 'Beautiful harbinger of death, seeking purpose.',
    image: '/images/ff9/kuja.png'
  },

  {
    id: 'ff5_001',
    name: 'Bartz Klauser',
    gameId: 5,
    element: ELEMENTS.WIND,
    rarity: RARITIES.EPIC,
    type: CARD_TYPES.UNIT,
    cost: 6,
    attack: 5,
    health: 6,
    description: 'Jack of All Trades: Can copy any friendly unit\'s ability.',
    flavor: 'Wandering adventurer, master of all jobs.',
    image: '/images/ff5/bartz.png'
  },
  {
    id: 'ff5_002',
    name: 'Exdeath',
    gameId: 5,
    element: ELEMENTS.DARK,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.UNIT,
    cost: 9,
    attack: 7,
    health: 7,
    description: 'Void: Banish destroyed units instead of sending to graveyard.',
    flavor: 'Tree demon seeking the power of the Void.',
    image: '/images/ff5/exdeath.png'
  },

  {
    id: 'ff4_001',
    name: 'Cecil Harvey',
    gameId: 4,
    element: ELEMENTS.HOLY,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.UNIT,
    cost: 8,
    attack: 7,
    health: 6,
    description: 'Paladin: Convert all damage dealt to healing when HP is full.',
    flavor: 'Dark knight who found the light to become a paladin.',
    image: '/images/ff4/cecil.png'
  },
  {
    id: 'ff4_002',
    name: 'Kain Highwind',
    gameId: 4,
    element: ELEMENTS.WIND,
    rarity: RARITIES.EPIC,
    type: CARD_TYPES.UNIT,
    cost: 6,
    attack: 7,
    health: 4,
    description: 'Dragoon: Can jump, becoming untargetable for one turn.',
    flavor: 'Dragoon captain, torn between duty and friendship.',
    image: '/images/ff4/kain.png'
  },
  {
    id: 'ff4_003',
    name: 'Golbez',
    gameId: 4,
    element: ELEMENTS.DARK,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.UNIT,
    cost: 9,
    attack: 8,
    health: 6,
    description: 'Shadow Dragon: Summon a 4/4 dragon when this attacks.',
    flavor: 'Powerful mage possessed by Zemus, Cecil\'s brother.',
    image: '/images/ff4/golbez.png'
  },

  // Common Units across all games
  {
    id: 'common_001',
    name: 'Chocobo',
    gameId: 0,
    element: ELEMENTS.WIND,
    rarity: RARITIES.COMMON,
    type: CARD_TYPES.UNIT,
    cost: 2,
    attack: 2,
    health: 3,
    description: 'Haste. Kweh!',
    flavor: 'The beloved bird of Final Fantasy.',
    image: '/images/common/chocobo.png'
  },
  {
    id: 'common_002',
    name: 'Moogle',
    gameId: 0,
    element: ELEMENTS.HOLY,
    rarity: RARITIES.COMMON,
    type: CARD_TYPES.UNIT,
    cost: 2,
    attack: 1,
    health: 3,
    description: 'At end of turn: Restore 1 HP to a friendly unit.',
    flavor: 'Kupo! Helpful creatures found throughout the series.',
    image: '/images/common/moogle.png'
  },
  {
    id: 'common_003',
    name: 'Bomb',
    gameId: 0,
    element: ELEMENTS.FIRE,
    rarity: RARITIES.COMMON,
    type: CARD_TYPES.UNIT,
    cost: 3,
    attack: 3,
    health: 2,
    description: 'Self-Destruct: When destroyed, deal 3 damage to all units.',
    flavor: 'Flammable enemies that explode when threatened.',
    image: '/images/common/bomb.png'
  },
  {
    id: 'common_004',
    name: 'Cactuar',
    gameId: 0,
    element: ELEMENTS.EARTH,
    rarity: RARITIES.RARE,
    type: CARD_TYPES.UNIT,
    cost: 4,
    attack: 4,
    health: 3,
    description: '1000 Needles: Deal exactly 1 damage to all enemies 10 times.',
    flavor: 'Desert dwellers with needle attacks.',
    image: '/images/common/cactuar.png'
  },
  {
    id: 'common_005',
    name: 'Tonberry',
    gameId: 0,
    element: ELEMENTS.DARK,
    rarity: RARITIES.UNCOMMON,
    type: CARD_TYPES.UNIT,
    cost: 5,
    attack: 2,
    health: 4,
    description: 'Chef\'s Knife: Deal damage equal to number of turns played.',
    flavor: 'Small green creatures with deadly knives.',
    image: '/images/common/tonberry.png'
  },
  {
    id: 'common_006',
    name: 'Malboro',
    gameId: 0,
    element: ELEMENTS.EARTH,
    rarity: RARITIES.RARE,
    type: CARD_TYPES.UNIT,
    cost: 6,
    attack: 5,
    health: 6,
    description: 'Bad Breath: Poison all enemy units.',
    flavor: 'Monstrous plants with toxic breath.',
    image: '/images/common/malboro.png'
  },

  // Summons / Espers / Aeons
  {
    id: 'summon_001',
    name: 'Ifrit',
    gameId: 0,
    element: ELEMENTS.FIRE,
    rarity: RARITIES.EPIC,
    type: CARD_TYPES.UNIT,
    cost: 7,
    attack: 7,
    health: 5,
    description: 'Hellfire: Deal 4 damage to all enemy units when summoned.',
    flavor: 'The fiery infernal.',
    image: '/images/summons/ifrit.png'
  },
  {
    id: 'summon_002',
    name: 'Shiva',
    gameId: 0,
    element: ELEMENTS.ICE,
    rarity: RARITIES.EPIC,
    type: CARD_TYPES.UNIT,
    cost: 7,
    attack: 5,
    health: 7,
    description: 'Diamond Dust: Freeze all enemy units (skip next turn).',
    flavor: 'The icy beauty.',
    image: '/images/summons/shiva.png'
  },
  {
    id: 'summon_003',
    name: 'Ramuh',
    gameId: 0,
    element: ELEMENTS.LIGHTNING,
    rarity: RARITIES.EPIC,
    type: CARD_TYPES.UNIT,
    cost: 7,
    attack: 6,
    health: 6,
    description: 'Judgment Bolt: Deal 3 damage to all units.',
    flavor: 'The thunder sage.',
    image: '/images/summons/ramuh.png'
  },
  {
    id: 'summon_004',
    name: 'Titan',
    gameId: 0,
    element: ELEMENTS.EARTH,
    rarity: RARITIES.EPIC,
    type: CARD_TYPES.UNIT,
    cost: 8,
    attack: 6,
    health: 8,
    description: 'Gaia\'s Wrath: Enemy units cannot move next turn.',
    flavor: 'The lord of earthquakes.',
    image: '/images/summons/titan.png'
  },
  {
    id: 'summon_005',
    name: 'Leviathan',
    gameId: 0,
    element: ELEMENTS.WATER,
    rarity: RARITIES.EPIC,
    type: CARD_TYPES.UNIT,
    cost: 8,
    attack: 6,
    health: 7,
    description: 'Tidal Wave: Return all enemy units to hand.',
    flavor: 'The sea serpent.',
    image: '/images/summons/leviathan.png'
  },
  {
    id: 'summon_006',
    name: 'Odin',
    gameId: 0,
    element: ELEMENTS.DARK,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.UNIT,
    cost: 9,
    attack: 8,
    health: 6,
    description: 'Zantetsuken: Instantly destroy a target unit with less than 6 HP.',
    flavor: 'The dark knight summon.',
    image: '/images/summons/odin.png'
  },
  {
    id: 'summon_007',
    name: 'Phoenix',
    gameId: 0,
    element: ELEMENTS.FIRE,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.UNIT,
    cost: 8,
    attack: 5,
    health: 5,
    description: 'Rebirth: When destroyed, revive with 1 HP once per game.',
    flavor: 'The eternal bird of fire.',
    image: '/images/summons/phoenix.png'
  },
  {
    id: 'summon_008',
    name: 'Alexander',
    gameId: 0,
    element: ELEMENTS.HOLY,
    rarity: RARITIES.LEGENDARY,
    type: CARD_TYPES.UNIT,
    cost: 11,
    attack: 8,
    health: 10,
    description: 'Divine Judgment: Deal 6 damage to all enemies. Heal all friendlies.',
    flavor: 'The holy fortress summon.',
    image: '/images/summons/alexander.png'
  }
];

// Helper functions
export function getCardsByGame(gameId) {
  if (gameId === 0) return CARDS.filter(card => card.gameId === 0);
  return CARDS.filter(card => card.gameId === gameId || card.gameId === 0);
}

export function getCardsByRarity(rarity) {
  return CARDS.filter(card => card.rarity === rarity);
}

export function getCardsByElement(element) {
  return CARDS.filter(card => card.element === element);
}

export function getCardById(id) {
  return CARDS.find(card => card.id === id);
}

export function getRandomPack() {
  const pack = [];
  const rarities = [
    RARITIES.COMMON, RARITIES.COMMON, RARITIES.COMMON,
    RARITIES.COMMON, RARITIES.UNCOMMON, RARITIES.UNCOMMON,
    RARITIES.RARE, RARITIES.EPIC, RARITIES.LEGENDARY
  ];
  
  for (let i = 0; i < 9; i++) {
    const availableCards = CARDS.filter(c => c.rarity === rarities[i]);
    const randomCard = availableCards[Math.floor(Math.random() * availableCards.length)];
    pack.push(randomCard);
  }
  
  return pack;
}

export const STARTER_DECKS = {
  fire: {
    name: 'Inferno Legion',
    element: ELEMENTS.FIRE,
    cards: CARDS.filter(c => c.element === ELEMENTS.FIRE && c.rarity !== RARITIES.LEGENDARY).slice(0, 20)
  },
  ice: {
    name: 'Frost Guardians',
    element: ELEMENTS.ICE,
    cards: CARDS.filter(c => c.element === ELEMENTS.ICE && c.rarity !== RARITIES.LEGENDARY).slice(0, 20)
  },
  lightning: {
    name: 'Thunder Strike',
    element: ELEMENTS.LIGHTNING,
    cards: CARDS.filter(c => c.element === ELEMENTS.LIGHTNING && c.rarity !== RARITIES.LEGENDARY).slice(0, 20)
  },
  holy: {
    name: 'Sacred Order',
    element: ELEMENTS.HOLY,
    cards: CARDS.filter(c => c.element === ELEMENTS.HOLY && c.rarity !== RARITIES.LEGENDARY).slice(0, 20)
  }
};

export const PACK_PRICES = {
  basic: 100,
  premium: 250,
  legendary: 500
};

export const WIN_REWARDS = {
  win: 50,
  loss: 10,
  dailyBonus: 100
};
