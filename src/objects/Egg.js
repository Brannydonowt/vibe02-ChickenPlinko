import { EGG, CHICKEN } from '../config/gameConfig.js';

export default class Egg {
  constructor(scene, x, isMega = false) {
    this.scene = scene;
    this.isMega = isMega;
    this.settled = false;

    const radius = isMega ? EGG.megaRadius : EGG.radius;
    const color = isMega ? 0xffd700 : 0xfafafa;

    this.body = scene.matter.add.circle(x, CHICKEN.y + 30, radius, {
      restitution: EGG.restitution,
      friction: EGG.friction,
      density: EGG.density,
      label: isMega ? 'megaEgg' : 'egg',
    });
    this.body.eggRef = this;

    this.graphic = scene.add.circle(x, CHICKEN.y + 30, radius, color)
      .setStrokeStyle(2, isMega ? 0xffab00 : 0xcccccc);

    if (isMega) {
      this.emoji = scene.add.text(x, CHICKEN.y + 30, '⭐', {
        fontSize: `${radius}px`,
      }).setOrigin(0.5);
    }
  }

  update() {
    if (this.body && this.body.position) {
      this.graphic.setPosition(this.body.position.x, this.body.position.y);
      if (this.emoji) {
        this.emoji.setPosition(this.body.position.x, this.body.position.y);
      }
    }
  }

  destroy() {
    this.scene.matter.world.remove(this.body);
    this.graphic.destroy();
    if (this.emoji) this.emoji.destroy();
  }
}
