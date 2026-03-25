import { BOARD } from '../config/gameConfig.js';

export default class Pin {
  constructor(scene, x, y) {
    this.scene = scene;
    this.body = scene.matter.add.circle(x, y, BOARD.pinRadius, {
      isStatic: true,
      restitution: 0.5,
      friction: 0.0,
      label: 'pin',
    });

    this.container = scene.add.container(x, y);

    // Soft warm glow (moccasin), lower intensity than old cyan
    this.glow = scene.add.circle(0, 0, BOARD.pinRadius * 2.5, 0xffe4b5, 0.22);
    this.glow.setBlendMode(Phaser.BlendModes.ADD);

    // Wooden peg core
    this.core = scene.add.circle(0, 0, BOARD.pinRadius, 0x8b6914, 1);
    this.core.setStrokeStyle(1, 0x5c3d0a, 1);

    this.container.add([this.glow, this.core]);
    this.container.setDepth(0);
    this.graphic = this.container; // Keep reference for GameScene tweens
  }
}
