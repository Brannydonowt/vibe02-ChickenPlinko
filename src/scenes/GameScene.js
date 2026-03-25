import { GAME_WIDTH, GAME_HEIGHT, BOARD, BINS, EGG, RARITY_WEIGHTS_BY_LEVEL } from '../config/gameConfig.js';
import Pin from '../objects/Pin.js';
import Bin from '../objects/Bin.js';
import Chicken from '../objects/Chicken.js';
import Egg from '../objects/Egg.js';
import { rollLoot, rollMegaLoot, rollWithWeights, rollMegaWithWeights } from '../systems/LootTable.js';

const RARITY_COLORS = {
  Common: 0x9e9e9e,
  Uncommon: 0x4caf50,
  Rare: 0x2196f3,
  Epic: 0x9c27b0,
  Legendary: 0xffc107,
};

export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  init(data) {
    this.progression = data.progression;
    this.energyManager = data.energyManager;
    this.eggs = [];
    this.bins = [];
    this.pins = [];
    this.dropCount = 0;
  }

  create() {
    this.createFarmBackground();

    this.createWalls();
    this.createPins();
    this.createBins();
    this.createGroundDecorations();
    this.chicken = new Chicken(this);

    this.matter.world.on('collisionstart', (event) => {
      this.handleCollisions(event.pairs);
    });

    this.input.on('pointerdown', () => {
      this.dropEgg();
    });

    this.createMegaProgressBar();
    this.updateDropCountText();

    this.scene.launch('HUDScene', {
      progression: this.progression,
      energyManager: this.energyManager,
    });

    if (this.sound && this.sound.get('bg_music') === null && this.cache.audio.exists('bg_music')) {
      this.sound.add('bg_music');
    }
    try {
      if (this.cache.audio.exists('bg_music') && !this.sound.get('bg_music')?.isPlaying) {
        this.sound.play('bg_music', { loop: true, volume: 0.15 });
      }
    } catch (e) { /* audio context not ready */ }
  }

  createFarmBackground() {
    if (this.textures.exists('bg_sky')) {
      const sky = this.add.image(GAME_WIDTH / 2, GAME_HEIGHT / 2, 'bg_sky');
      sky.setDisplaySize(GAME_WIDTH, GAME_HEIGHT);
      sky.setDepth(-30);
    } else {
      const fallback = this.add.graphics();
      fallback.fillGradientStyle(0x87ceeb, 0x87ceeb, 0xb0e0e6, 0xffdab9, 1);
      fallback.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
      fallback.setDepth(-30);
    }

    if (this.textures.exists('bg_clouds')) {
      const cloudStrip = this.add.image(GAME_WIDTH / 2, 95, 'bg_clouds');
      cloudStrip.setDisplaySize(GAME_WIDTH * 1.15, 100);
      cloudStrip.setAlpha(0.88);
      cloudStrip.setDepth(-29);
      this.tweens.add({
        targets: cloudStrip,
        x: { from: GAME_WIDTH / 2 - 18, to: GAME_WIDTH / 2 + 18 },
        duration: 12000,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.inOut',
      });
    }

    const grassTop = GAME_HEIGHT - 110;
    const grass = this.add.graphics();
    grass.fillGradientStyle(0x4a7c20, 0x4a7c20, 0x2d5016, 0x2d5016, 1);
    grass.fillRect(0, grassTop, GAME_WIDTH, GAME_HEIGHT - grassTop);
    grass.setDepth(-28);
  }

  createGroundDecorations() {
    const baseY = GAME_HEIGHT - 10;

    const place = (key, x, y, scale, flipX = false) => {
      if (!this.textures.exists(key)) return;
      const img = this.add.image(x, y, key);
      img.setScale(scale);
      if (flipX) img.setFlipX(true);
      img.setDepth(-25);
    };

    if (this.textures.exists('fence_decor')) {
      const fenceY = baseY - 22;
      const segments = 5;
      for (let i = 0; i < segments; i++) {
        const fx = (GAME_WIDTH / (segments - 1)) * i;
        place('fence_decor', fx, fenceY, 0.42);
      }
    }

    place('tree_decor', -20, baseY - 70, 0.52);
    place('tree_decor', GAME_WIDTH + 20, baseY - 70, 0.52, true);

    place('bush', 32, baseY - 18, 0.38);
    place('bush', GAME_WIDTH - 32, baseY - 18, 0.38, true);

    if (this.textures.exists('wheat')) {
      const binWidth = GAME_WIDTH / BINS.count;
      const boardBottom = BOARD.topMargin + BOARD.pinRows * BOARD.pinSpacingY;
      const wy = boardBottom + BINS.height * 0.65;
      for (let i = 1; i < BINS.count; i += 2) {
        const cx = i * binWidth;
        this.add.image(cx - 10, wy, 'wheat').setScale(0.48).setDepth(-25);
        this.add.image(cx + 10, wy + 2, 'wheat').setScale(0.42).setDepth(-25);
      }
    }
  }

  createMegaProgressBar() {
    this.megaProgressContainer = this.add.container(GAME_WIDTH / 2, 80);
    this.megaProgressContainer.setDepth(100);
    
    const barWidth = 200;
    const barHeight = 16;
    
    // Background — readable on bright sky
    const bg = this.add.graphics()
      .fillStyle(0x1a2e1a, 0.72)
      .fillRoundedRect(-barWidth / 2, -barHeight / 2, barWidth, barHeight, barHeight / 2)
      .lineStyle(2, 0x5a7a4a)
      .strokeRoundedRect(-barWidth / 2, -barHeight / 2, barWidth, barHeight, barHeight / 2);
      
    this.megaProgressFill = this.add.graphics();
    this.megaProgressContainer.add([bg, this.megaProgressFill]);
    
    this.megaText = this.add.text(0, -20, 'MEGA EGG PROGRESS', {
      fontSize: '12px',
      color: '#e8f0e8',
      fontFamily: 'Arial',
      fontStyle: 'bold',
      letterSpacing: 1
    }).setOrigin(0.5);
    
    this.megaProgressContainer.add(this.megaText);
  }

  createWalls() {
    const wallThickness = 20;
    const boardBottom = BOARD.topMargin + BOARD.pinRows * BOARD.pinSpacingY + BINS.height + 30;

    this.matter.add.rectangle(-wallThickness / 2, GAME_HEIGHT / 2, wallThickness, GAME_HEIGHT, { isStatic: true });
    this.matter.add.rectangle(GAME_WIDTH + wallThickness / 2, GAME_HEIGHT / 2, wallThickness, GAME_HEIGHT, { isStatic: true });
    this.matter.add.rectangle(GAME_WIDTH / 2, boardBottom + 40, GAME_WIDTH, wallThickness, {
      isStatic: true,
      isSensor: true,
      label: 'floor',
    });
  }

  createPins() {
    const startX = BOARD.sideMargin + BOARD.pinSpacingX / 2;
    const startY = BOARD.topMargin;

    for (let row = 0; row < BOARD.pinRows; row++) {
      const cols = row % 2 === 0 ? BOARD.pinCols : BOARD.pinCols - 1;
      const offsetX = row % 2 === 0 ? 0 : BOARD.pinSpacingX / 2;

      for (let col = 0; col < cols; col++) {
        const x = startX + col * BOARD.pinSpacingX + offsetX;
        const y = startY + row * BOARD.pinSpacingY;
        const pin = new Pin(this, x, y);
        this.pins.push(pin);
      }
    }
  }

  createBins() {
    const boardBottom = BOARD.topMargin + BOARD.pinRows * BOARD.pinSpacingY;
    const binWidth = GAME_WIDTH / BINS.count;
    const binY = boardBottom + BINS.height / 2;

    for (let i = 0; i < BINS.count; i++) {
      const x = binWidth / 2 + i * binWidth;
      const rarity = BINS.rarities[i];
      const bin = new Bin(this, x, binY, binWidth, rarity, i);
      this.bins.push(bin);
    }

    for (let i = 0; i <= BINS.count; i++) {
      const x = i * binWidth;
      this.matter.add.rectangle(x, boardBottom + BINS.height / 2, 4, BINS.height + 20, {
        isStatic: true,
        label: 'divider',
      });
      const div = this.add.rectangle(x, boardBottom + BINS.height / 2, 2, BINS.height + 20, 0x5c3d0a, 0.55);
      div.setDepth(1);
    }
  }

  dropEgg() {
    /*
    if (this.energyManager && this.energyManager.currentEnergy <= 0) {
      this.playSound('error_denied');
      return;
    }
    if (this.energyManager) this.energyManager.useEnergy();
    */

    this.dropCount++;
    const isMega = this.dropCount % EGG.megaEvery === 0;
    const dropX = this.chicken.getDropX();

    if (isMega) {
      this.megaEggFanfare();
      this.playSound('mega_fanfare');
    }

    this.playSound('egg_drop');

    const egg = new Egg(this, dropX, isMega);
    this.eggs.push(egg);

    const chickenLevel = this.progression ? this.progression.chickenLevel : 0;
    const bonusChance = chickenLevel * 0.1;
    if (bonusChance > 0 && Math.random() < bonusChance) {
      const offset = Phaser.Math.Between(-15, 15);
      this.time.delayedCall(80, () => {
        const bonus = new Egg(this, dropX + offset, false);
        this.eggs.push(bonus);
      });
    }

    this.updateDropCountText();
  }

  handleCollisions(pairs) {
    for (const pair of pairs) {
      const { bodyA, bodyB } = pair;
      const eggBody = this.findEggBody(bodyA, bodyB);
      const binBody = this.findBinBody(bodyA, bodyB);
      const pinBody = this.findLabelledBody(bodyA, bodyB, 'pin');

      // Egg hit a pin -- squash-and-stretch + pin glow
      if (eggBody && pinBody && eggBody.eggRef) {
        this.onPinBounce(eggBody.eggRef, pinBody);
      }

      if (eggBody && binBody && binBody.binRef) {
        const egg = eggBody.eggRef;
        if (egg && !egg.settled) {
          egg.settled = true;
          this.onEggLanded(egg, binBody.binRef);
        }
      }

      const floorBody = this.findLabelledBody(bodyA, bodyB, 'floor');
      const floorEgg = this.findEggBody(bodyA, bodyB);
      if (floorBody && floorEgg && floorEgg.eggRef && !floorEgg.eggRef.settled) {
        floorEgg.eggRef.settled = true;
        this.removeEgg(floorEgg.eggRef);
      }
    }
  }

  onPinBounce(egg, pinBody) {
    this.playSound('pin_bounce');

    // Squash-and-stretch on egg
    if (egg.graphic && !egg.settled) {
      this.tweens.add({
        targets: egg.graphic,
        scaleX: 1.3,
        scaleY: 0.7,
        duration: 50,
        yoyo: true,
        ease: 'Sine.easeOut',
      });
    }

    // Pin glow + particle burst
    const pin = this.pins.find(p => p.body === pinBody);
    if (pin) {
      // Glow pulse
      this.tweens.add({
        targets: pin.glow,
        scale: 1.5,
        alpha: 0.8,
        duration: 80,
        yoyo: true,
        ease: 'Sine.easeOut',
      });
      
      // Particle burst
      const x = pin.container.x;
      const y = pin.container.y;
      for (let i = 0; i < 4; i++) {
        const particle = this.add.circle(x, y, 2, i % 2 === 0 ? 0xffd700 : 0x90ee90);
        particle.setBlendMode(Phaser.BlendModes.ADD);
        const angle = Math.random() * Math.PI * 2;
        const speed = Phaser.Math.Between(10, 30);
        
        this.tweens.add({
          targets: particle,
          x: x + Math.cos(angle) * speed,
          y: y + Math.sin(angle) * speed,
          alpha: 0,
          scale: 0,
          duration: 300,
          ease: 'Power2',
          onComplete: () => particle.destroy()
        });
      }
    }
  }

  megaEggFanfare() {
    // Screen flash
    const flash = this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0xffd700, 0.4);
    this.tweens.add({
      targets: flash,
      alpha: 0,
      duration: 400,
      ease: 'Power2',
      onComplete: () => flash.destroy(),
    });

    // Camera shake
    this.cameras.main.shake(300, 0.01);

    // Mega announcement text
    const megaText = this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 50, '⭐ MEGA EGG! ⭐', {
      fontSize: '36px',
      color: '#ffd700',
      fontFamily: 'Arial',
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 4,
    }).setOrigin(0.5).setScale(0);

    this.tweens.add({
      targets: megaText,
      scale: 1.2,
      duration: 300,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.tweens.add({
          targets: megaText,
          alpha: 0,
          y: megaText.y - 40,
          duration: 800,
          delay: 400,
          ease: 'Power2',
          onComplete: () => megaText.destroy(),
        });
      },
    });
  }

  onEggLanded(egg, bin) {
    const landX = egg.body.position.x;
    const landY = egg.body.position.y;
    const isMega = egg.isMega;

    this.playSound('bin_land');

    this.time.delayedCall(100, () => {
      this.removeEgg(egg);

      // Hatch animation
      this.playHatchAnimation(landX, landY, bin.rarity, isMega);

      const binLevel = this.progression ? this.progression.binLevel : 0;
      const weights = RARITY_WEIGHTS_BY_LEVEL[binLevel] || RARITY_WEIGHTS_BY_LEVEL[0];

      let items;
      if (bin.rarity === 'Legendary' || bin.rarity === 'Epic') {
        items = isMega ? rollMegaLoot(bin.rarity, 3) : [rollLoot(bin.rarity)];
      } else {
        items = isMega ? rollMegaWithWeights(weights, 3) : [rollWithWeights(weights)];
      }

      let totalGold = 0;
      for (const item of items) {
        totalGold += item.gold;
        this.progression.collection.addItem(item);
      }
      this.progression.addGold(totalGold);
      this.playSound('gold_collect');

      // Rarity-specific alert
      const bestRarity = this.getBestRarity(items);
      if (bestRarity === 'Legendary') this.playSound('legendary_alert');
      else if (bestRarity === 'Epic') this.playSound('epic_alert');
      else if (bestRarity === 'Rare') this.playSound('rare_alert');

      this.showFloatingGold(landX, landY - 20, totalGold);

      const hudScene = this.scene.get('HUDScene');
      if (hudScene && hudScene.showLoot) {
        hudScene.showLoot(items);
      }

      this.playSound('hatch');
    });
  }

  playHatchAnimation(x, y, rarity, isMega) {
    const color = RARITY_COLORS[rarity] || 0xffffff;

    // Egg crack visual
    const shell = this.add.circle(x, y, isMega ? 18 : 12, 0xfafafa)
      .setStrokeStyle(2, 0xcccccc);

    this.tweens.add({
      targets: shell,
      scaleX: 1.5,
      scaleY: 1.5,
      alpha: 0,
      duration: 300,
      ease: 'Power2',
      onComplete: () => shell.destroy(),
    });

    // Particle burst
    const particleCount = isMega ? 20 : 10;
    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount;
      const speed = Phaser.Math.Between(40, isMega ? 120 : 80);
      const size = Phaser.Math.Between(2, 5);
      const particle = this.add.circle(x, y, size, color);
      particle.setBlendMode(Phaser.BlendModes.ADD);

      this.tweens.add({
        targets: particle,
        x: x + Math.cos(angle) * speed,
        y: y + Math.sin(angle) * speed,
        alpha: 0,
        scale: 0,
        duration: Phaser.Math.Between(400, 800),
        ease: 'Cubic.easeOut',
        onComplete: () => particle.destroy(),
      });
    }

    // Loot emoji pop
    const emoji = this.add.text(x, y, isMega ? '⭐' : '✨', {
      fontSize: isMega ? '36px' : '28px',
    }).setOrigin(0.5).setScale(0);

    this.tweens.add({
      targets: emoji,
      scale: 1.5,
      duration: 300,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.tweens.add({
          targets: emoji,
          alpha: 0,
          y: y - 50,
          duration: 600,
          delay: 300,
          ease: 'Cubic.easeIn',
          onComplete: () => emoji.destroy(),
        });
      },
    });
  }

  showFloatingGold(x, y, amount) {
    const text = this.add.text(x, y, `+${amount}g`, {
      fontSize: '18px',
      color: '#ffd700',
      fontFamily: 'Arial',
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 3,
    }).setOrigin(0.5);

    this.tweens.add({
      targets: text,
      y: y - 50,
      alpha: 0,
      duration: 1200,
      ease: 'Power2',
      onComplete: () => text.destroy(),
    });
  }

  getBestRarity(items) {
    const order = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
    let best = 0;
    for (const item of items) {
      const idx = order.indexOf(item.rarity);
      if (idx > best) best = idx;
    }
    return order[best];
  }

  playSound(key) {
    try {
      if (this.sound && this.cache.audio.exists(key)) {
        this.sound.play(key);
      }
    } catch (e) {
      // audio not available
    }
  }

  findEggBody(a, b) {
    if (a.label === 'egg' || a.label === 'megaEgg') return a;
    if (b.label === 'egg' || b.label === 'megaEgg') return b;
    return null;
  }

  findBinBody(a, b) {
    if (a.label && a.label.startsWith('bin_')) return a;
    if (b.label && b.label.startsWith('bin_')) return b;
    return null;
  }

  findLabelledBody(a, b, label) {
    if (a.label === label) return a;
    if (b.label === label) return b;
    return null;
  }

  removeEgg(egg) {
    const idx = this.eggs.indexOf(egg);
    if (idx !== -1) this.eggs.splice(idx, 1);
    egg.destroy();
  }

  updateDropCountText() {
    const currentProgress = this.dropCount % EGG.megaEvery;
    const barWidth = 196;
    const barHeight = 12;
    
    this.megaProgressFill.clear();
    
    if (currentProgress > 0) {
      const fillWidth = (currentProgress / EGG.megaEvery) * barWidth;
      this.megaProgressFill.fillStyle(0xffd700, 1);
      this.megaProgressFill.fillRoundedRect(-barWidth / 2 + 2, -barHeight / 2 + 2, fillWidth, barHeight - 4, (barHeight - 4) / 2);
    }
    
    if (currentProgress === EGG.megaEvery - 1) {
      this.megaText.setText('MEGA EGG READY!');
      this.megaText.setColor('#ffd700');
      if (!this.megaTween) {
        this.megaTween = this.tweens.add({
          targets: this.megaText,
          scale: 1.1,
          yoyo: true,
          repeat: -1,
          duration: 400
        });
      }
    } else {
      this.megaText.setText('MEGA EGG PROGRESS');
      this.megaText.setColor('#e8f0e8');
      if (this.megaTween) {
        this.megaTween.stop();
        this.megaTween = null;
        this.megaText.setScale(1);
      }
    }
  }

  update() {
    this.chicken.update();
    for (const egg of this.eggs) {
      egg.update();
    }
  }
}
