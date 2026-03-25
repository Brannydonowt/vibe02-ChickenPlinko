import { GAME_WIDTH, GAME_HEIGHT } from '../config/gameConfig.js';
import { getAllItems } from '../systems/LootTable.js';

export default class CollectionScene extends Phaser.Scene {
  constructor() {
    super({ key: 'CollectionScene' });
  }

  init(data) {
    this.progression = data.progression;
  }

  create() {
    this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x0e0e1a, 0.95);

    
    const cm = this.progression.collection;
    this.add.text(GAME_WIDTH / 2, 50, '📖 Collection Book', {
      fontSize: '24px',
      color: '#ffffff',
      fontFamily: 'Arial',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 85, `${cm.getCollectedCount()} / ${cm.getTotalPossible()} (${cm.getCompletionPercent()}%)`, {
      fontSize: '16px',
      color: '#aaaaff',
      fontFamily: 'Arial',
    }).setOrigin(0.5);

    const allItems = getAllItems();
    const cols = 5;
    const cellSize = 64;
    const startX = (GAME_WIDTH - cols * cellSize) / 2 + cellSize / 2;
    const startY = 130;

    allItems.forEach((item, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = startX + col * cellSize;
      const y = startY + row * cellSize;

      const found = cm.isCollected(item.name);
      const count = cm.getCount(item.name);

      this.add.rectangle(x, y, cellSize - 6, cellSize - 6, found ? 0x333355 : 0x1a1a2a, 0.8)
        .setStrokeStyle(1, found ? 0x6666aa : 0x333333);

      this.add.text(x, y - 8, found ? item.emoji : '?', {
        fontSize: found ? '24px' : '20px',
        color: found ? '#ffffff' : '#444444',
      }).setOrigin(0.5);

      if (found) {
        this.add.text(x, y + 16, `x${count}`, {
          fontSize: '10px',
          color: '#aaaaaa',
          fontFamily: 'Arial',
        }).setOrigin(0.5);
      }
    });

    // Close button
    const closeBtn = this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT - 60, 160, 44, 0x664444, 0.9)
      .setStrokeStyle(2, 0xaa6666)
      .setInteractive({ useHandCursor: true });
    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT - 60, '✕ Close', {
      fontSize: '18px', color: '#ffffff', fontFamily: 'Arial', fontStyle: 'bold',
    }).setOrigin(0.5);
    closeBtn.on('pointerdown', () => this.scene.stop());
  }
}
