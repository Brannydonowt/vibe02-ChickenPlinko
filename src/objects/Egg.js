import { EGG, CHICKEN } from '../config/gameConfig.js';

export default class Egg {
  constructor(scene, x, isMega = false) {
    this.scene = scene;
    this.isMega = isMega;
    this.settled = false;

    const radius = isMega ? EGG.megaRadius : EGG.radius;
    const textureKey = isMega ? 'egg_yellow' : 'egg_white';

    this.body = scene.matter.add.circle(x, CHICKEN.y + 30, radius, {
      restitution: EGG.restitution,
      friction: EGG.friction,
      density: EGG.density,
      label: isMega ? 'megaEgg' : 'egg',
    });
    this.body.eggRef = this;

    const displaySize = radius * 2.2;
    if (scene.textures.exists(textureKey)) {
      this.graphic = scene.add.image(x, CHICKEN.y + 30, textureKey)
        .setDisplaySize(displaySize, displaySize);
    } else {
      this.graphic = scene.add.circle(x, CHICKEN.y + 30, radius, isMega ? 0xffd700 : 0xfafafa)
        .setStrokeStyle(2, isMega ? 0xffab00 : 0xcccccc);
    }
  }

  update() {
    if (this.body && this.body.position) {
      this.graphic.setPosition(this.body.position.x, this.body.position.y);
    }
  }

  destroy() {
    this.scene.matter.world.remove(this.body);
    this.graphic.destroy();
  }
}
