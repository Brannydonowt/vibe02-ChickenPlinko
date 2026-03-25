const ITEMS = {
  Common: [
    { name: 'Pebble', emoji: '🪨', gold: 5 },
    { name: 'Twig', emoji: '🪵', gold: 5 },
    { name: 'Feather', emoji: '🪶', gold: 8 },
    { name: 'Seed', emoji: '🌰', gold: 6 },
    { name: 'Worm', emoji: '🪱', gold: 7 },
  ],
  Uncommon: [
    { name: 'Silver Coin', emoji: '🪙', gold: 15 },
    { name: 'Clover', emoji: '🍀', gold: 18 },
    { name: 'Mushroom', emoji: '🍄', gold: 12 },
    { name: 'Acorn', emoji: '🌰', gold: 14 },
    { name: 'Shell', emoji: '🐚', gold: 16 },
  ],
  Rare: [
    { name: 'Sapphire', emoji: '💎', gold: 40 },
    { name: 'Golden Feather', emoji: '✨', gold: 45 },
    { name: 'Magic Scroll', emoji: '📜', gold: 35 },
    { name: 'Crystal', emoji: '🔮', gold: 50 },
  ],
  Epic: [
    { name: 'Dragon Scale', emoji: '🐉', gold: 100 },
    { name: 'Phoenix Egg', emoji: '🥚', gold: 120 },
    { name: 'Enchanted Ring', emoji: '💍', gold: 110 },
  ],
  Legendary: [
    { name: 'Crown of Ages', emoji: '👑', gold: 300 },
    { name: 'Cosmic Egg', emoji: '🌌', gold: 500 },
  ],
};

export function getAllItems() {
  const all = [];
  for (const [rarity, items] of Object.entries(ITEMS)) {
    for (const item of items) {
      all.push({ ...item, rarity });
    }
  }
  return all;
}

export function rollLoot(rarity) {
  const pool = ITEMS[rarity];
  if (!pool || pool.length === 0) return { name: 'Nothing', emoji: '❓', gold: 1, rarity: 'Common' };
  const item = pool[Math.floor(Math.random() * pool.length)];
  return { ...item, rarity };
}

export function rollMegaLoot(rarity, count = 3) {
  const results = [];
  for (let i = 0; i < count; i++) {
    results.push(rollLoot(rarity));
  }
  return results;
}

/**
 * Roll rarity using weighted odds from the bin upgrade level,
 * then pick a random item from that rarity tier.
 */
export function rollWithWeights(weights) {
  const total = Object.values(weights).reduce((a, b) => a + b, 0);
  let roll = Math.random() * total;
  for (const [rarity, weight] of Object.entries(weights)) {
    roll -= weight;
    if (roll <= 0) return rollLoot(rarity);
  }
  return rollLoot('Common');
}

export function rollMegaWithWeights(weights, count = 3) {
  const results = [];
  for (let i = 0; i < count; i++) {
    results.push(rollWithWeights(weights));
  }
  return results;
}
