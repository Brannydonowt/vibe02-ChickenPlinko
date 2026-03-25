const ITEMS = {
  Common: [
    { name: 'Pebble', emoji: '🪨', icon: 'loot_bone', silhouette: 'sil_bone', gold: 5 },
    { name: 'Twig', emoji: '🪵', icon: 'loot_seeds', silhouette: 'sil_seeds', gold: 5 },
    { name: 'Feather', emoji: '🪶', icon: 'loot_feather', silhouette: 'sil_feather', gold: 8 },
    { name: 'Seed', emoji: '🌰', icon: 'loot_seeds', silhouette: 'sil_seeds', gold: 6 },
    { name: 'Worm', emoji: '🪱', icon: 'loot_mushroom', silhouette: 'sil_mushroom', gold: 7 },
  ],
  Uncommon: [
    { name: 'Silver Coin', emoji: '🪙', icon: 'loot_silver_coin', silhouette: 'sil_coin', gold: 15 },
    { name: 'Clover', emoji: '🍀', icon: 'loot_flower', silhouette: 'sil_flower', gold: 18 },
    { name: 'Mushroom', emoji: '🍄', icon: 'loot_mushroom_blue', silhouette: 'sil_mushroom', gold: 12 },
    { name: 'Acorn', emoji: '🌰', icon: 'loot_apple', silhouette: 'sil_apple', gold: 14 },
    { name: 'Shell', emoji: '🐚', icon: 'loot_seashell', silhouette: 'sil_seashell', gold: 16 },
  ],
  Rare: [
    { name: 'Sapphire', emoji: '💎', icon: 'loot_sapphire', silhouette: 'sil_gem', gold: 40 },
    { name: 'Golden Feather', emoji: '✨', icon: 'loot_golden_feather', silhouette: 'sil_feather', gold: 45 },
    { name: 'Magic Scroll', emoji: '📜', icon: 'loot_scroll', silhouette: 'sil_scroll', gold: 35 },
    { name: 'Crystal', emoji: '🔮', icon: 'loot_crystal', silhouette: 'sil_crystal', gold: 50 },
  ],
  Epic: [
    { name: 'Dragon Scale', emoji: '🐉', icon: 'loot_dragon_scale', silhouette: 'sil_dragon_scale', gold: 100 },
    { name: 'Phoenix Egg', emoji: '🥚', icon: 'loot_phoenix_egg', silhouette: 'sil_egg', gold: 120 },
    { name: 'Enchanted Ring', emoji: '💍', icon: 'loot_enchanted_ring', silhouette: 'sil_gem', gold: 110 },
  ],
  Legendary: [
    { name: 'Crown of Ages', emoji: '👑', icon: 'loot_crown', silhouette: 'sil_star_gem', gold: 300 },
    { name: 'Cosmic Egg', emoji: '🌌', icon: 'loot_cosmic_egg', silhouette: 'sil_star_gem', gold: 500 },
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
  if (!pool || pool.length === 0) return { name: 'Nothing', emoji: '❓', icon: null, silhouette: null, gold: 1, rarity: 'Common' };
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
