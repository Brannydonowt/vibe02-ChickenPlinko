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
    
    // Outer glow
    this.glow = scene.add.circle(0, 0, BOARD.pinRadius * 2.5, 0x88ccff, 0.3);
    this.glow.setBlendMode(Phaser.BlendModes.ADD);
    
    // Inner core
    this.core = scene.add.circle(0, 0, BOARD.pinRadius, 0xffffff, 1);
    
    this.container.add([this.glow, this.core]);
    this.graphic = this.container; // Keep reference for GameScene tweens
  }
}
