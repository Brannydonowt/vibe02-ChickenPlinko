import { GAME_WIDTH, GAME_HEIGHT, UPGRADE_COSTS, RARITY_WEIGHTS_BY_LEVEL } from '../config/gameConfig.js';

export default class UpgradeScene extends Phaser.Scene {
  constructor() {
    super({ key: 'UpgradeScene' });
  }

  init(data) {
    this.progression = data.progression;
  }

  create() {
    this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x0e0e1a, 0.95);

    if (this.textures.exists('icon_upgrade')) {
      this.add.image(GAME_WIDTH / 2 - 80, 60, 'icon_upgrade').setDisplaySize(28, 28);
    }
    this.add.text(GAME_WIDTH / 2, 60, 'Upgrades', {
      fontSize: '28px',
      color: '#ffffff',
      fontFamily: 'Arial',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.goldIcon = null;
    if (this.textures.exists('icon_coin')) {
      this.goldIcon = this.add.image(GAME_WIDTH / 2 - 50, 100, 'icon_coin').setDisplaySize(18, 18);
    }
    this.goldDisplay = this.add.text(GAME_WIDTH / 2, 100, '', {
      fontSize: '18px',
      color: '#ffd700',
      fontFamily: 'Arial',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.createBinUpgrade(180);
    this.createChickenUpgrade(360);
    this.createCloseButton();
    this.refreshDisplay();
  }

  playSound(key) {
    try {
      if (this.sound && this.sound.get(key)) {
        this.sound.play(key);
      }
    } catch (e) { /* noop */ }
  }

  createBinUpgrade(yStart) {
    if (this.textures.exists('icon_star')) {
      this.add.image(GAME_WIDTH / 2 - 75, yStart, 'icon_star').setDisplaySize(22, 22);
    }
    this.add.text(GAME_WIDTH / 2, yStart, 'Bin Rarity', {
      fontSize: '22px',
      color: '#44aaff',
      fontFamily: 'Arial',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.binLevelText = this.add.text(GAME_WIDTH / 2, yStart + 35, '', {
      fontSize: '16px', color: '#cccccc', fontFamily: 'Arial',
    }).setOrigin(0.5);

    this.binWeightsText = this.add.text(GAME_WIDTH / 2, yStart + 60, '', {
      fontSize: '12px', color: '#888888', fontFamily: 'Arial', align: 'center',
    }).setOrigin(0.5);

    this.binUpgradeBtn = this.add.rectangle(GAME_WIDTH / 2, yStart + 100, 200, 40, 0x2266aa, 0.9)
      .setStrokeStyle(2, 0x4488cc)
      .setInteractive({ useHandCursor: true });

    this.binUpgradeBtnText = this.add.text(GAME_WIDTH / 2, yStart + 100, '', {
      fontSize: '14px', color: '#ffffff', fontFamily: 'Arial', fontStyle: 'bold',
    }).setOrigin(0.5);

    this.binUpgradeBtn.on('pointerdown', () => {
      this.playSound('button_click');
      this.upgradeBin();
    });
  }

  createChickenUpgrade(yStart) {
    this.add.text(GAME_WIDTH / 2, yStart, 'Chicken Power', {
      fontSize: '22px',
      color: '#ff8c00',
      fontFamily: 'Arial',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.chickenLevelText = this.add.text(GAME_WIDTH / 2, yStart + 35, '', {
      fontSize: '16px', color: '#cccccc', fontFamily: 'Arial',
    }).setOrigin(0.5);

    this.chickenDescText = this.add.text(GAME_WIDTH / 2, yStart + 60, '', {
      fontSize: '12px', color: '#888888', fontFamily: 'Arial', align: 'center',
    }).setOrigin(0.5);

    this.chickenUpgradeBtn = this.add.rectangle(GAME_WIDTH / 2, yStart + 100, 200, 40, 0xaa6622, 0.9)
      .setStrokeStyle(2, 0xcc8844)
      .setInteractive({ useHandCursor: true });

    this.chickenUpgradeBtnText = this.add.text(GAME_WIDTH / 2, yStart + 100, '', {
      fontSize: '14px', color: '#ffffff', fontFamily: 'Arial', fontStyle: 'bold',
    }).setOrigin(0.5);

    this.chickenUpgradeBtn.on('pointerdown', () => {
      this.playSound('button_click');
      this.upgradeChicken();
    });
  }

  createCloseButton() {
    const btn = this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT - 80, 160, 44, 0x664444, 0.9)
      .setStrokeStyle(2, 0xaa6666)
      .setInteractive({ useHandCursor: true });

    if (this.textures.exists('icon_close')) {
      this.add.image(GAME_WIDTH / 2 - 40, GAME_HEIGHT - 80, 'icon_close').setDisplaySize(18, 18);
    }
    this.add.text(GAME_WIDTH / 2 + 4, GAME_HEIGHT - 80, 'Close', {
      fontSize: '18px', color: '#ffffff', fontFamily: 'Arial', fontStyle: 'bold',
    }).setOrigin(0.5);

    btn.on('pointerdown', () => {
      this.playSound('button_click');
      this.scene.stop();
    });
  }

  upgradeBin() {
    const level = this.progression.binLevel;
    const maxLevel = UPGRADE_COSTS.bin.length - 1;
    if (level >= maxLevel) return;

    const cost = UPGRADE_COSTS.bin[level + 1];
    if (this.progression.spendGold(cost)) {
      this.progression.binLevel++;
      this.progression.save();
      this.playSound('upgrade_purchase');
      this.playSound('level_up');
      this.refreshDisplay();
    } else {
      this.playSound('error_denied');
    }
  }

  upgradeChicken() {
    const level = this.progression.chickenLevel;
    const maxLevel = UPGRADE_COSTS.chicken.length - 1;
    if (level >= maxLevel) return;

    const cost = UPGRADE_COSTS.chicken[level + 1];
    if (this.progression.spendGold(cost)) {
      this.progression.chickenLevel++;
      this.progression.save();
      this.playSound('upgrade_purchase');
      this.playSound('level_up');
      this.refreshDisplay();
    } else {
      this.playSound('error_denied');
    }
  }

  refreshDisplay() {
    this.goldDisplay.setText(`${this.progression.gold}`);

    const binLvl = this.progression.binLevel;
    const binMax = UPGRADE_COSTS.bin.length - 1;
    this.binLevelText.setText(`Level ${binLvl + 1} / ${binMax + 1}`);

    const weights = RARITY_WEIGHTS_BY_LEVEL[binLvl];
    this.binWeightsText.setText(
      `C:${weights.Common}% U:${weights.Uncommon}% R:${weights.Rare}% E:${weights.Epic}% L:${weights.Legendary}%`
    );

    if (binLvl >= binMax) {
      this.binUpgradeBtnText.setText('MAX');
      this.binUpgradeBtn.setFillStyle(0x333333, 0.5);
    } else {
      const cost = UPGRADE_COSTS.bin[binLvl + 1];
      this.binUpgradeBtnText.setText(`Upgrade (${cost}g)`);
      this.binUpgradeBtn.setFillStyle(this.progression.gold >= cost ? 0x2266aa : 0x333333, 0.9);
    }

    const cLvl = this.progression.chickenLevel;
    const cMax = UPGRADE_COSTS.chicken.length - 1;
    this.chickenLevelText.setText(`Level ${cLvl + 1} / ${cMax + 1}`);

    const descriptions = [
      '1 egg per drop',
      '10% chance for 2 eggs',
      '20% chance for 2 eggs',
      '30% chance for 2 eggs',
      '40% chance for 2 eggs + faster',
    ];
    this.chickenDescText.setText(descriptions[cLvl] || '');

    if (cLvl >= cMax) {
      this.chickenUpgradeBtnText.setText('MAX');
      this.chickenUpgradeBtn.setFillStyle(0x333333, 0.5);
    } else {
      const cost = UPGRADE_COSTS.chicken[cLvl + 1];
      this.chickenUpgradeBtnText.setText(`Upgrade (${cost}g)`);
      this.chickenUpgradeBtn.setFillStyle(this.progression.gold >= cost ? 0xaa6622 : 0x333333, 0.9);
    }
  }
}
