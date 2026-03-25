import { BINS } from '../config/gameConfig.js';

export default class Bin {
  constructor(scene, x, y, width, rarity, index) {
    this.scene = scene;
    this.rarity = rarity;
    this.index = index;
    this.color = BINS.colors[rarity];

    this.sensor = scene.matter.add.rectangle(x, y, width - 4, BINS.height, {
      isStatic: true,
      isSensor: true,
      label: `bin_${index}`,
    });
    this.sensor.binRef = this;

    this.graphic = scene.add.rectangle(x, y, width - 4, BINS.height, this.color, 0.6)
      .setStrokeStyle(2, this.color);

    const label = rarity.charAt(0);
    this.label = scene.add.text(x, y, label, {
      fontSize: '14px',
      color: '#ffffff',
      fontFamily: 'Arial',
      fontStyle: 'bold',
    }).setOrigin(0.5);
  }
}
