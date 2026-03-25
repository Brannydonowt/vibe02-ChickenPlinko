export const GAME_WIDTH = 390;
export const GAME_HEIGHT = 844;

export const BOARD = {
  pinRows: 10,
  pinCols: 9,
  pinRadius: 5,
  pinSpacingX: 38,
  pinSpacingY: 48,
  topMargin: 160,
  sideMargin: 25,
};

export const BINS = {
  count: 8,
  height: 60,
  rarities: ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Epic', 'Rare', 'Uncommon'],
  colors: {
    Common: 0x9e9e9e,
    Uncommon: 0x4caf50,
    Rare: 0x2196f3,
    Epic: 0x9c27b0,
    Legendary: 0xffc107,
  },
};

export const EGG = {
  radius: 10,
  megaRadius: 16,
  restitution: 0.65,
  friction: 0.02,
  density: 0.0008,
  megaEvery: 10,
};

export const CHICKEN = {
  width: 50,
  height: 40,
  y: 80,
  speed: 2,
};

export const ENERGY = {
  max: 5,
  regenMs: 60000,
  refillCost: 50,
};

export const RARITY_WEIGHTS_BY_LEVEL = [
  { Common: 60, Uncommon: 25, Rare: 10, Epic: 4, Legendary: 1 },
  { Common: 50, Uncommon: 28, Rare: 14, Epic: 6, Legendary: 2 },
  { Common: 40, Uncommon: 30, Rare: 18, Epic: 9, Legendary: 3 },
  { Common: 30, Uncommon: 30, Rare: 22, Epic: 13, Legendary: 5 },
  { Common: 20, Uncommon: 28, Rare: 26, Epic: 18, Legendary: 8 },
];

export const UPGRADE_COSTS = {
  bin: [0, 200, 500, 1200, 3000],
  chicken: [0, 150, 400, 1000, 2500],
};
