import { describe as group, test, expect } from 'vitest';
import { makeItem, totalValue, findByTag, applyDiscount, describe, Item } from '../q1_inventory.ts';

const pen: Item = makeItem('Pen', 2.5, ['stationery']);
const book: Item = makeItem('Book', 20, ['reading', 'gift']);

group('inventory', () => {
  test('makeItem', () => {
    expect(pen).toStrictEqual({ name: 'Pen', price: 2.5, tags: ['stationery'], inStock: true });
  });
  test('totalValue', () => {
    const total: number = totalValue([pen, book]);
    expect(total).toBe(22.5);
  });
  test('findByTag', () => {
    const found: Item[] = findByTag([pen, book], 'gift');
    expect(found).toStrictEqual([book]);
  });
  test('applyDiscount', () => {
    const cheaper: Item = applyDiscount(book, 25);
    expect(cheaper.price).toBe(15);
    expect(book.price).toBe(20);
  });
  test('describe', () => {
    const soldOut: Item = { ...pen, inStock: false };
    const text: string = describe(soldOut);
    expect(text).toBe('Pen: $2.50 (sold out)');
    expect(describe(book)).toBe('Book: $20.00');
  });
});
