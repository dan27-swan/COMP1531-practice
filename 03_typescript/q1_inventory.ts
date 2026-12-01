// 03 q1 - Add the types. See README.md.
// Check: python3 check.py 03 q1   (or: npx tsc --noEmit -p tsconfig.json to see every error in the folder)

export function makeItem(name, price, tags) {
  return { name, price, tags, inStock: true };
}

export function totalValue(items) {
  return items.reduce((sum, item) => sum + item.price, 0);
}

export function findByTag(items, tag) {
  return items.filter(item => item.tags.includes(tag));
}

export function applyDiscount(item, percent) {
  return { ...item, price: Math.round(item.price * (100 - percent)) / 100 };
}

export function describe(item) {
  return `${item.name}: $${item.price.toFixed(2)}${item.inStock ? '' : ' (sold out)'}`;
}
