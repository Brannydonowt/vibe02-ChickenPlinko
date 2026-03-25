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

    const binWidth = width - 4;
    
    // Gradient bucket
    this.graphic = scene.add.graphics();
    this.graphic.fillGradientStyle(this.color, this.color, this.color, this.color, 0.1, 0.1, 0.8, 0.8);
    this.graphic.fillRect(x - binWidth / 2, y - BINS.height / 2, binWidth, BINS.height);
    
    // Top highlight line
    this.graphic.lineStyle(2, this.color, 1);
    this.graphic.beginPath();
    this.graphic.moveTo(x - binWidth / 2, y - BINS.height / 2);
    this.graphic.lineTo(x + binWidth / 2, y - BINS.height / 2);
    this.graphic.strokePath();

    const labelStr = rarity.charAt(0);
    const hexColor = '#' + this.color.toString(16).padStart(6, '0');
    
    this.label = scene.add.text(x, y, labelStr, {
      fontSize: '18px',
      color: '#ffffff',
      fontFamily: 'Arial',
      fontStyle: 'bold',
      stroke: hexColor,
      strokeThickness: 4,
      shadow: {
        offsetX: 0,
        y: 0,
        color: hexColor,
        blur: 8,
        stroke: true,
        fill: true
      }
    }).setOrigin(0.5);
  }
}
