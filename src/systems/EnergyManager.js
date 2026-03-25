import { ENERGY } from '../config/gameConfig.js';

const ENERGY_SAVE_KEY = 'chickenPlinko_energy';

export default class EnergyManager {
  constructor() {
    this.maxEnergy = ENERGY.max;
    this.currentEnergy = ENERGY.max;
    this.regenMs = ENERGY.regenMs;
    this.lastRegenTime = Date.now();
    this.load();
    this.processOfflineRegen();
  }

  useEnergy() {
    if (this.currentEnergy <= 0) return false;
    this.currentEnergy--;
    this.save();
    return true;
  }

  refillWithGold(progression) {
    if (this.currentEnergy >= this.maxEnergy) return false;
    if (!progression.spendGold(ENERGY.refillCost)) return false;
    this.currentEnergy = this.maxEnergy;
    this.lastRegenTime = Date.now();
    this.save();
    return true;
  }

  processOfflineRegen() {
    const now = Date.now();
    const elapsed = now - this.lastRegenTime;
    const regained = Math.floor(elapsed / this.regenMs);
    if (regained > 0 && this.currentEnergy < this.maxEnergy) {
      this.currentEnergy = Math.min(this.maxEnergy, this.currentEnergy + regained);
      this.lastRegenTime = now - (elapsed % this.regenMs);
      this.save();
    }
  }

  getTimeUntilNextRegen() {
    if (this.currentEnergy >= this.maxEnergy) return 0;
    const elapsed = Date.now() - this.lastRegenTime;
    return Math.max(0, this.regenMs - elapsed);
  }

  tick() {
    if (this.currentEnergy >= this.maxEnergy) return;
    const now = Date.now();
    const elapsed = now - this.lastRegenTime;
    if (elapsed >= this.regenMs) {
      const regained = Math.floor(elapsed / this.regenMs);
      this.currentEnergy = Math.min(this.maxEnergy, this.currentEnergy + regained);
      this.lastRegenTime = now - (elapsed % this.regenMs);
      this.save();
    }
  }

  save() {
    try {
      localStorage.setItem(ENERGY_SAVE_KEY, JSON.stringify({
        currentEnergy: this.currentEnergy,
        lastRegenTime: this.lastRegenTime,
      }));
    } catch (e) { /* noop */ }
  }

  load() {
    try {
      const raw = localStorage.getItem(ENERGY_SAVE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        this.currentEnergy = data.currentEnergy ?? ENERGY.max;
        this.lastRegenTime = data.lastRegenTime ?? Date.now();
      }
    } catch (e) { /* noop */ }
  }
}
