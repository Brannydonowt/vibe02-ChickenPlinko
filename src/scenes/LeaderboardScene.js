import { GAME_WIDTH, GAME_HEIGHT } from '../config/gameConfig.js';

const FAKE_NAMES = [
  'ChickenLord', 'EggMaster99', 'PlinkoQueen', 'GoldenYolk',
  'FeatherFury', 'ShellShock', 'NestEgg', 'CluckNorris',
  'HenSolo', 'EggBert',
];

export default class LeaderboardScene extends Phaser.Scene {
  constructor() {
    super({ key: 'LeaderboardScene' });
  }

  init(data) {
    this.progression = data.progression;
  }

  create() {
    this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x0e0e1a, 0.95);

    if (this.textures.exists('icon_trophy')) {
      this.add.image(GAME_WIDTH / 2 - 90, 50, 'icon_trophy').setDisplaySize(28, 28);
    }
    this.add.text(GAME_WIDTH / 2, 50, 'Leaderboard', {
      fontSize: '24px',
      color: '#ffd700',
      fontFamily: 'Arial',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    const entries = this.generateLeaderboard();
    const startY = 110;
    const rowHeight = 36;

    entries.forEach((entry, i) => {
      const y = startY + i * rowHeight;
      const isPlayer = entry.isPlayer;

      const rankColor = i === 0 ? '#ffd700' : i === 1 ? '#c0c0c0' : i === 2 ? '#cd7f32' : '#888888';
      const bgColor = isPlayer ? 0x2244aa : 0x1a1a2e;

      this.add.rectangle(GAME_WIDTH / 2, y, GAME_WIDTH - 40, rowHeight - 4, bgColor, 0.7)
        .setStrokeStyle(isPlayer ? 2 : 1, isPlayer ? 0x4488ff : 0x333355);

      this.add.text(40, y, `#${i + 1}`, {
        fontSize: '14px', color: rankColor, fontFamily: 'Arial', fontStyle: 'bold',
      }).setOrigin(0, 0.5);

      this.add.text(80, y, entry.name, {
        fontSize: '14px', color: isPlayer ? '#ffffff' : '#cccccc', fontFamily: 'Arial',
      }).setOrigin(0, 0.5);

      if (this.textures.exists('icon_coin')) {
        this.add.image(GAME_WIDTH - 60, y, 'icon_coin').setDisplaySize(14, 14);
      }
      this.add.text(GAME_WIDTH - 40, y, `${entry.score}`, {
        fontSize: '14px', color: '#ffd700', fontFamily: 'Arial', fontStyle: 'bold',
      }).setOrigin(1, 0.5);
    });

    this.createCloseButton();
  }

  createCloseButton() {
    const closeBtn = this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT - 60, 160, 44, 0x664444, 0.9)
      .setStrokeStyle(2, 0xaa6666)
      .setInteractive({ useHandCursor: true });

    if (this.textures.exists('icon_close')) {
      this.add.image(GAME_WIDTH / 2 - 40, GAME_HEIGHT - 60, 'icon_close').setDisplaySize(18, 18);
    }
    this.add.text(GAME_WIDTH / 2 + 4, GAME_HEIGHT - 60, 'Close', {
      fontSize: '18px', color: '#ffffff', fontFamily: 'Arial', fontStyle: 'bold',
    }).setOrigin(0.5);

    closeBtn.on('pointerdown', () => {
      this.playSound('button_click');
      this.scene.stop();
    });
  }

  playSound(key) {
    try {
      if (this.sound && this.sound.get(key)) {
        this.sound.play(key);
      }
    } catch (e) { /* noop */ }
  }

  generateLeaderboard() {
    const playerGold = this.progression ? this.progression.gold : 0;
    const entries = FAKE_NAMES.map(name => ({
      name,
      score: Phaser.Math.Between(50, Math.max(500, playerGold * 2)),
      isPlayer: false,
    }));

    entries.push({ name: 'You', score: playerGold, isPlayer: true });
    entries.sort((a, b) => b.score - a.score);
    return entries.slice(0, 11);
  }
}
