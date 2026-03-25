import { GAME_WIDTH, GAME_HEIGHT, ENERGY } from '../config/gameConfig.js';

export default class HUDScene extends Phaser.Scene {
  constructor() {
    super({ key: 'HUDScene' });
  }

  init(data) {
    this.progression = data.progression;
    this.energyManager = data.energyManager;
  }

  create() {
    const iconSize = 20;

    // Gold display: centered pill badge
    const badgeWidth = 140;
    const badgeHeight = 36;
    const badgeX = GAME_WIDTH / 2;
    const badgeY = 30;

    this.add.graphics()
      .fillStyle(0x1a2e1a, 0.78)
      .fillRoundedRect(badgeX - badgeWidth / 2, badgeY - badgeHeight / 2, badgeWidth, badgeHeight, badgeHeight / 2)
      .lineStyle(2, 0xffd700, 0.9)
      .strokeRoundedRect(badgeX - badgeWidth / 2, badgeY - badgeHeight / 2, badgeWidth, badgeHeight, badgeHeight / 2);

    if (this.textures.exists('icon_coin')) {
      this.add.image(badgeX - badgeWidth / 2 + 20, badgeY, 'icon_coin').setDisplaySize(24, 24);
    }

    this.goldText = this.add.text(badgeX + 10, badgeY, '', {
      fontSize: '20px',
      color: '#ffd700',
      fontFamily: 'Arial',
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 2,
    }).setOrigin(0.5);

    // Collection display: icon + text
    /*
    if (this.textures.exists('icon_book')) {
      this.add.image(GAME_WIDTH - 16 - 50, 24, 'icon_book').setDisplaySize(iconSize, iconSize);
    }
    this.collectionText = this.add.text(GAME_WIDTH - 16, 16, '', {
      fontSize: '14px',
      color: '#aaaaff',
      fontFamily: 'Arial',
      stroke: '#000000',
      strokeThickness: 2,
    }).setOrigin(1, 0);
    */

    // Energy display: icon + text
    /*
    if (this.textures.exists('icon_energy')) {
      this.add.image(16 + iconSize / 2, 52, 'icon_energy').setDisplaySize(iconSize, iconSize);
    }
    this.energyText = this.add.text(16 + iconSize + 6, 44, '', {
      fontSize: '16px',
      color: '#ff6b6b',
      fontFamily: 'Arial',
      stroke: '#000000',
      strokeThickness: 2,
    });

    this.regenTimerText = this.add.text(16 + iconSize + 6, 66, '', {
      fontSize: '12px',
      color: '#aaaaaa',
      fontFamily: 'Arial',
      stroke: '#000000',
      strokeThickness: 1,
    });
    */

    // this.createBottomButtons();

    /*
    const btnY = GAME_HEIGHT - 40;
    this.buyEnergyBg = this.add.rectangle(GAME_WIDTH / 2, btnY, 180, 36, 0x444466, 0.8)
      .setStrokeStyle(2, 0x8888cc)
      .setInteractive({ useHandCursor: true });

    this.buyEnergyText = this.add.text(GAME_WIDTH / 2, btnY, `Refill (${ENERGY.refillCost}g)`, {
      fontSize: '14px',
      color: '#ffffff',
      fontFamily: 'Arial',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    if (this.textures.exists('icon_energy')) {
      this.add.image(GAME_WIDTH / 2 - 70, btnY, 'icon_energy').setDisplaySize(16, 16);
    }

    this.buyEnergyBg.on('pointerdown', () => {
      this.playSound('button_click');
      if (this.energyManager.refillWithGold(this.progression)) {
        this.flashButton(this.buyEnergyBg, 0x66ff66);
      } else {
        this.flashButton(this.buyEnergyBg, 0xff4444);
        this.playSound('error_denied');
      }
    });
    */

    this.lootPopup = this.add.text(GAME_WIDTH / 2, 120, '', {
      fontSize: '18px',
      color: '#ffffff',
      fontFamily: 'Arial',
      fontStyle: 'bold',
      align: 'center',
      stroke: '#000000',
      strokeThickness: 3,
    }).setOrigin(0.5).setAlpha(0);

    /*
    this.noEnergyText = this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2, 'No energy!\nWait or refill below', {
      fontSize: '20px',
      color: '#ff4444',
      fontFamily: 'Arial',
      fontStyle: 'bold',
      align: 'center',
      stroke: '#000000',
      strokeThickness: 3,
    }).setOrigin(0.5).setAlpha(0);
    */

    this.updateDisplay();
  }

  playSound(key) {
    try {
      if (this.sound && this.cache.audio.exists(key)) {
        this.sound.play(key);
      }
    } catch (e) { /* noop */ }
  }

  flashButton(btn, color) {
    btn.setFillStyle(color, 0.8);
    this.time.delayedCall(200, () => {
      btn.setFillStyle(0x444466, 0.8);
    });
  }

  updateDisplay() {
    this.goldText.setText(`${this.progression.gold}`);
    const cm = this.progression.collection;
    // this.collectionText.setText(`${cm.getCollectedCount()}/${cm.getTotalPossible()}`);

    if (this.energyManager) {
      this.energyManager.tick();
      // this.energyText.setText(`${this.energyManager.currentEnergy}/${this.energyManager.maxEnergy}`);

      const remaining = this.energyManager.getTimeUntilNextRegen();
      /*
      if (remaining > 0 && this.energyManager.currentEnergy < this.energyManager.maxEnergy) {
        const secs = Math.ceil(remaining / 1000);
        this.regenTimerText.setText(`Next in ${secs}s`);
      } else {
        this.regenTimerText.setText('');
      }

      this.noEnergyText.setAlpha(this.energyManager.currentEnergy <= 0 ? 0.8 : 0);
      */
    }
  }

  showLoot(items) {
    const lines = items.map(i => `${i.emoji} ${i.name} (+${i.gold}g)`);
    this.lootPopup.setText(lines.join('\n'));
    this.lootPopup.setAlpha(1);
    this.lootPopup.setY(120);
    this.tweens.add({
      targets: this.lootPopup,
      alpha: 0,
      y: 90,
      duration: 2000,
      ease: 'Power2',
    });

    const hasRare = items.some(i => i.rarity === 'Epic' || i.rarity === 'Legendary');
    const isMega = items.length > 1;
    if (hasRare || isMega) {
      this.showSharePopup(items);
    }
  }

  showSharePopup(items) {
    if (this.shareContainer) this.shareContainer.destroy();
    if (this.shareTimer) this.shareTimer.remove(false);

    const bg = this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, 300, 200, 0x1a1a3e, 0.95)
      .setStrokeStyle(2, 0xffd700);

    const title = this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 70, 'Amazing Drop!', {
      fontSize: '20px', color: '#ffd700', fontFamily: 'Arial', fontStyle: 'bold',
    }).setOrigin(0.5);

    if (this.textures.exists('icon_star')) {
      this.add.image(GAME_WIDTH / 2 - 80, GAME_HEIGHT / 2 - 70, 'icon_star').setDisplaySize(24, 24);
    }

    const lootLines = items.map(i => `${i.emoji} ${i.name}`).join('\n');
    const lootText = this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 15, lootLines, {
      fontSize: '16px', color: '#ffffff', fontFamily: 'Arial', align: 'center',
    }).setOrigin(0.5);

    const shareBtn = this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 50, 140, 36, 0x4488ff, 0.9)
      .setStrokeStyle(1, 0x6699ff)
      .setInteractive({ useHandCursor: true });
    const shareBtnText = this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 50, 'Copy to Share', {
      fontSize: '12px', color: '#ffffff', fontFamily: 'Arial', fontStyle: 'bold',
    }).setOrigin(0.5);

    shareBtn.on('pointerdown', () => {
      this.playSound('button_click');
      const text = `Chicken Plinko! I just got: ${items.map(i => `${i.emoji}${i.name}`).join(', ')}`;
      navigator.clipboard?.writeText(text).catch(() => {});
      shareBtnText.setText('Copied!');
      this.time.delayedCall(1000, () => shareBtnText.setText('Copy to Share'));
    });

    this.shareContainer = this.add.container(0, 0, [bg, title, lootText, shareBtn, shareBtnText]);

    this.shareTimer = this.time.delayedCall(4000, () => {
      if (this.shareContainer) {
        this.tweens.add({
          targets: this.shareContainer,
          alpha: 0,
          duration: 500,
          onComplete: () => {
            if (this.shareContainer) {
              this.shareContainer.destroy();
              this.shareContainer = null;
            }
          },
        });
      }
    });
  }

  createBottomButtons() {
    const btnWidth = 100;
    const btnHeight = 32;
    const y = GAME_HEIGHT - 80;
    const gap = 10;
    const totalWidth = 3 * btnWidth + 2 * gap;
    const startX = (GAME_WIDTH - totalWidth) / 2 + btnWidth / 2;
    const iconSm = 16;

    const makeBtn = (x, label, iconKey, color, cb) => {
      const bg = this.add.rectangle(x, y, btnWidth, btnHeight, color, 0.8)
        .setStrokeStyle(1, 0xffffff)
        .setInteractive({ useHandCursor: true });

      if (iconKey && this.textures.exists(iconKey)) {
        this.add.image(x - btnWidth / 2 + 14, y, iconKey).setDisplaySize(iconSm, iconSm);
        this.add.text(x + 6, y, label, {
          fontSize: '11px', color: '#ffffff', fontFamily: 'Arial', fontStyle: 'bold',
        }).setOrigin(0.5);
      } else {
        this.add.text(x, y, label, {
          fontSize: '12px', color: '#ffffff', fontFamily: 'Arial', fontStyle: 'bold',
        }).setOrigin(0.5);
      }

      bg.on('pointerdown', () => {
        this.playSound('button_click');
        cb();
      });
      return bg;
    };

    makeBtn(startX, 'Upgrades', 'icon_upgrade', 0x2266aa, () => {
      if (!this.scene.isActive('UpgradeScene')) {
        this.scene.launch('UpgradeScene', { progression: this.progression });
      }
    });

    makeBtn(startX + btnWidth + gap, 'Collection', 'icon_book', 0x6622aa, () => {
      if (!this.scene.isActive('CollectionScene')) {
        this.scene.launch('CollectionScene', { progression: this.progression });
      }
    });

    makeBtn(startX + 2 * (btnWidth + gap), 'Ranking', 'icon_trophy', 0xaa6622, () => {
      if (!this.scene.isActive('LeaderboardScene')) {
        this.scene.launch('LeaderboardScene', { progression: this.progression });
      }
    });
  }

  update() {
    this.updateDisplay();
  }
}
