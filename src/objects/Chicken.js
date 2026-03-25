import { GAME_WIDTH, CHICKEN } from '../config/gameConfig.js';

export default class Chicken {
  constructor(scene) {
    this.scene = scene;
    const margin = 40;
    this.minX = margin;
    this.maxX = GAME_WIDTH - margin;
    this.x = GAME_WIDTH / 2;
    this.direction = 1;

    this.container = scene.add.container(this.x, CHICKEN.y);
    this.container.setDepth(12);

    if (scene.textures.exists('chicken_sprite')) {
      this.sprite = scene.add.image(0, 0, 'chicken_sprite');
      const targetW = CHICKEN.width;
      const targetH = CHICKEN.height;
      const sx = targetW / this.sprite.width;
      const sy = targetH / this.sprite.height;
      const s = Math.min(sx, sy);
      this.sprite.setScale(s);
      this.sprite.setOrigin(0.5, 0.5);
      this.container.add(this.sprite);
      this.graphic = this.sprite;
    } else {
      this.graphic = scene.add.graphics()
        .fillStyle(0xff8c00, 0.9)
        .fillRoundedRect(-CHICKEN.width / 2, -CHICKEN.height / 2, CHICKEN.width, CHICKEN.height, 12)
        .lineStyle(2, 0xffa040, 1)
        .strokeRoundedRect(-CHICKEN.width / 2, -CHICKEN.height / 2, CHICKEN.width, CHICKEN.height, 12);
      this.label = scene.add.text(0, 0, '🐔', {
        fontSize: '28px',
      }).setOrigin(0.5);
      this.container.add([this.graphic, this.label]);
    }

    this.updateFacing();

    // Bobbing animation
    scene.tweens.add({
      targets: this.container,
      y: CHICKEN.y - 5,
      duration: 500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  updateFacing() {
    if (this.sprite) {
      // Sprite faces right by default
      this.sprite.setFlipX(this.direction < 0);
    }
  }

  update() {
    this.x += CHICKEN.speed * this.direction;
    if (this.x >= this.maxX || this.x <= this.minX) {
      this.direction *= -1;
    }
    this.container.setX(this.x);
    this.updateFacing();
  }

  getDropX() {
    return this.x;
  }
}
