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

  preload() {
    // HUD icons
    this.load.image('icon_coin', 'assets/icons/coin.png');
    this.load.image('icon_energy', 'assets/icons/energy.png');
    this.load.image('icon_book', 'assets/icons/book.png');
    this.load.image('icon_upgrade', 'assets/icons/upgrade.png');
    this.load.image('icon_trophy', 'assets/icons/trophy.png');
    this.load.image('icon_star', 'assets/icons/star.png');
    this.load.image('icon_close', 'assets/icons/close.png');

    // Farm / sky theme
    this.load.image('bg_sky', 'farm/bg-sky.png');
    this.load.image('bg_clouds', 'farm/bg-clouds.png');
    this.load.image('chicken_sprite', 'farm/chicken.png');
    this.load.image('bucket', 'farm/bucket.png');
    this.load.image('bush', 'farm/bush.png');
    this.load.image('tree_decor', 'farm/tree.png');
    this.load.image('wheat', 'farm/wheat.png');
    this.load.image('fence_decor', 'farm/fence.png');

    // Egg sprites
    this.load.image('egg_white', 'assets/icons/egg-white.png');
    this.load.image('egg_green', 'assets/icons/egg-green.png');
    this.load.image('egg_blue', 'assets/icons/egg-blue.png');
    this.load.image('egg_purple', 'assets/icons/egg-purple.png');
    this.load.image('egg_yellow', 'assets/icons/egg-yellow.png');
    this.load.image('egg_red', 'assets/icons/egg-red.png');

    // Loot item icons
    this.load.image('loot_feather', 'assets/icons/loot-feather.png');
    this.load.image('loot_seeds', 'assets/icons/loot-seeds.png');
    this.load.image('loot_bone', 'assets/icons/loot-bone.png');
    this.load.image('loot_seashell', 'assets/icons/loot-seashell.png');
    this.load.image('loot_mushroom', 'assets/icons/loot-mushroom.png');
    this.load.image('loot_silver_coin', 'assets/icons/loot-silver-coin.png');
    this.load.image('loot_flower', 'assets/icons/loot-flower.png');
    this.load.image('loot_mushroom_blue', 'assets/icons/loot-mushroom-blue.png');
    this.load.image('loot_apple', 'assets/icons/loot-apple.png');
    this.load.image('loot_sapphire', 'assets/icons/loot-sapphire.png');
    this.load.image('loot_golden_feather', 'assets/icons/loot-golden-feather.png');
    this.load.image('loot_scroll', 'assets/icons/loot-scroll.png');
    this.load.image('loot_crystal', 'assets/icons/loot-crystal.png');
    this.load.image('loot_dragon_scale', 'assets/icons/loot-dragon-scale.png');
    this.load.image('loot_phoenix_egg', 'assets/icons/loot-phoenix-egg.png');
    this.load.image('loot_enchanted_ring', 'assets/icons/loot-enchanted-ring.png');
    this.load.image('loot_crown', 'assets/icons/loot-crown.png');
    this.load.image('loot_cosmic_egg', 'assets/icons/loot-cosmic-egg.png');

    // Silhouettes for unfound collection items
    this.load.image('sil_feather', 'assets/icons/loot-feather-silhouette.png');
    this.load.image('sil_seeds', 'assets/icons/loot-seeds-silhouette.png');
    this.load.image('sil_bone', 'assets/icons/loot-bone-silhouette.png');
    this.load.image('sil_seashell', 'assets/icons/loot-seashell-silhouette.png');
    this.load.image('sil_mushroom', 'assets/icons/loot-mushroom-silhouette.png');
    this.load.image('sil_coin', 'assets/icons/loot-coin-silhouette.png');
    this.load.image('sil_flower', 'assets/icons/loot-flower-silhouette.png');
    this.load.image('sil_apple', 'assets/icons/loot-apple-silhouette.png');
    this.load.image('sil_gem', 'assets/icons/loot-gem-silhouette.png');
    this.load.image('sil_scroll', 'assets/icons/loot-scroll-silhouette.png');
    this.load.image('sil_crystal', 'assets/icons/loot-crystal-silhouette.png');
    this.load.image('sil_dragon_scale', 'assets/icons/loot-dragon-scale-silhouette.png');
    this.load.image('sil_egg', 'assets/icons/loot-egg-silhouette.png');
    this.load.image('sil_star_gem', 'assets/icons/loot-star-gem-silhouette.png');

    // Sound effects
    this.load.audio('egg_drop', 'assets/sfx/egg-drop.wav');
    this.load.audio('pin_bounce', 'assets/sfx/pin-bounce.ogg');
    this.load.audio('bin_land', 'assets/sfx/bin-land.ogg');
    this.load.audio('hatch', 'assets/sfx/hatch.ogg');
    this.load.audio('gold_collect', 'assets/sfx/gold-collect.ogg');
    this.load.audio('mega_fanfare', 'assets/sfx/mega-fanfare.ogg');
    this.load.audio('rare_alert', 'assets/sfx/rare-alert.ogg');
    this.load.audio('epic_alert', 'assets/sfx/epic-alert.ogg');
    this.load.audio('legendary_alert', 'assets/sfx/legendary-alert.ogg');
    this.load.audio('button_click', 'assets/sfx/pin-bounce.ogg');
    this.load.audio('upgrade_purchase', 'assets/sfx/upgrade-purchase.ogg');
    this.load.audio('error_denied', 'assets/sfx/error-denied.ogg');
    this.load.audio('level_up', 'assets/sfx/level-up.wav');
    this.load.audio('bg_music', 'assets/sfx/bg-music.ogg');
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
  backgroundColor: '#87CEEB',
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
