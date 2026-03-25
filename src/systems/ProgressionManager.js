import CollectionManager from './CollectionManager.js';

const SAVE_KEY = 'chickenPlinko_save';

export default class ProgressionManager {
  constructor() {
    this.gold = 0;
    this.binLevel = 0;
    this.chickenLevel = 0;
    this.collection = new CollectionManager();
    this.load();
  }

  addGold(amount) {
    this.gold += amount;
    this.save();
  }

  spendGold(amount) {
    if (this.gold < amount) return false;
    this.gold -= amount;
    this.save();
    return true;
  }

  save() {
    const data = {
      gold: this.gold,
      binLevel: this.binLevel,
      chickenLevel: this.chickenLevel,
      collection: this.collection.toJSON(),
    };
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch (e) {
      // localStorage may be unavailable
    }
  }

  load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        this.gold = data.gold || 0;
        this.binLevel = data.binLevel || 0;
        this.chickenLevel = data.chickenLevel || 0;
        if (data.collection) {
          this.collection.fromJSON(data.collection);
        }
      }
    } catch (e) {
      // corrupted save, start fresh
    }
  }
}
