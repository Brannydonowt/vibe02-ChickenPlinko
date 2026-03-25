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

    const slotW = width - 4;
    const displayW = Math.min(slotW - 4, 52);
    const displayH = BINS.height - 4;

    if (scene.textures.exists('bucket')) {
      this.bucket = scene.add.image(x, y, 'bucket');
      this.bucket.setDisplaySize(displayW, displayH);
      this.bucket.setTint(this.color);
      this.bucket.setDepth(2);
    } else {
      this.graphic = scene.add.graphics();
      this.graphic.fillGradientStyle(this.color, this.color, this.color, this.color, 0.1, 0.1, 0.8, 0.8);
      this.graphic.fillRect(x - slotW / 2, y - BINS.height / 2, slotW, BINS.height);
      this.graphic.lineStyle(2, this.color, 1);
      this.graphic.beginPath();
      this.graphic.moveTo(x - slotW / 2, y - BINS.height / 2);
      this.graphic.lineTo(x + slotW / 2, y - BINS.height / 2);
      this.graphic.strokePath();
      this.graphic.setDepth(2);
    }

    const labelStr = rarity.charAt(0);
    const hexColor = '#' + this.color.toString(16).padStart(6, '0');

    this.label = scene.add.text(x, y, labelStr, {
      fontSize: '18px',
      color: '#ffffff',
      fontFamily: 'Arial',
      fontStyle: 'bold',
      stroke: '#1a1a1a',
      strokeThickness: 5,
      shadow: {
        offsetX: 0,
        y: 1,
        color: '#000000',
        blur: 4,
        stroke: true,
        fill: true,
      },
    }).setOrigin(0.5).setDepth(3);
  }
}
