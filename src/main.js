import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT } from './config/gameConfig.js';
import GameScene from './scenes/GameScene.js';
import HUDScene from './scenes/HUDScene.js';
import UpgradeScene from './scenes/UpgradeScene.js';
import CollectionScene from './scenes/CollectionScene.js';
import LeaderboardScene from './scenes/LeaderboardScene.js';
import ProgressionManager from './systems/ProgressionManager.js';
import EnergyManager from './systems/EnergyManager.js';

const progression = new ProgressionManager();
const energyManager = new EnergyManager();

class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  create() {
    this.scene.start('GameScene', { progression, energyManager });
  }
}

const config = {
  type: Phaser.AUTO,
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  parent: 'game',
  backgroundColor: '#1a1a2e',
  physics: {
    default: 'matter',
    matter: {
      gravity: { y: 1 },
      debug: false,
    },
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [BootScene, GameScene, HUDScene, UpgradeScene, CollectionScene, LeaderboardScene],
};

new Phaser.Game(config);
