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
    this.graphic = scene.add.circle(x, y, BOARD.pinRadius, 0xffffff, 0.7);
  }
}
