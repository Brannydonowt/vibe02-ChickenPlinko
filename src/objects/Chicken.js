import { GAME_WIDTH, CHICKEN } from '../config/gameConfig.js';

export default class Chicken {
  constructor(scene) {
    this.scene = scene;
    const margin = 40;
    this.minX = margin;
    this.maxX = GAME_WIDTH - margin;
    this.x = GAME_WIDTH / 2;
    this.direction = 1;

    this.graphic = scene.add.rectangle(this.x, CHICKEN.y, CHICKEN.width, CHICKEN.height, 0xff8c00)
      .setStrokeStyle(2, 0xffa040);

    this.label = scene.add.text(this.x, CHICKEN.y, '🐔', {
      fontSize: '28px',
    }).setOrigin(0.5);
  }

  update() {
    this.x += CHICKEN.speed * this.direction;
    if (this.x >= this.maxX || this.x <= this.minX) {
      this.direction *= -1;
    }
    this.graphic.setX(this.x);
    this.label.setX(this.x);
  }

  getDropX() {
    return this.x;
  }
}
