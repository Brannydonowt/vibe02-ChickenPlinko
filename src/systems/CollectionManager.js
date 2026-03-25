import { getAllItems } from './LootTable.js';

export default class CollectionManager {
  constructor() {
    this.collected = new Map();
    this.allItems = getAllItems();
  }

  addItem(item) {
    const key = item.name;
    const isNew = !this.collected.has(key);
    const current = this.collected.get(key) || 0;
    this.collected.set(key, current + 1);
    return { isNew, totalCount: current + 1 };
  }

  getCollectedCount() {
    return this.collected.size;
  }

  getTotalPossible() {
    return this.allItems.length;
  }

  getCompletionPercent() {
    return Math.round((this.getCollectedCount() / this.getTotalPossible()) * 100);
  }

  isCollected(itemName) {
    return this.collected.has(itemName);
  }

  getCount(itemName) {
    return this.collected.get(itemName) || 0;
  }

  toJSON() {
    return Object.fromEntries(this.collected);
  }

  fromJSON(data) {
    this.collected = new Map(Object.entries(data || {}));
  }
}
