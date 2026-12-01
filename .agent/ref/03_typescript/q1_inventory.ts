export type Item = { name: string; price: number; tags: string[]; inStock: boolean };

export function makeItem(name: string, price: number, tags: string[]): Item {
  return { name, price, tags, inStock: true };
}

export function totalValue(items: Item[]): number {
  return items.reduce((sum, item) => sum + item.price, 0);
}

export function findByTag(items: Item[], tag: string): Item[] {
  return items.filter(item => item.tags.includes(tag));
}

export function applyDiscount(item: Item, percent: number): Item {
  return { ...item, price: Math.round(item.price * (100 - percent)) / 100 };
}

export function describe(item: Item): string {
  return `${item.name}: $${item.price.toFixed(2)}${item.inStock ? '' : ' (sold out)'}`;
}
