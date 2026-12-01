// GIVEN - don't change this file. Write your tests in q2_server.test.ts.

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

type Product = { productId: number; name: string; price: number };
type CartItem = { productId: number; quantity: number };

let products: Product[] = [];
let cart: CartItem[] = [];
let nextId = 1;

export function clear(): Record<string, never> {
  products = [];
  cart = [];
  nextId = 1;
  return {};
}

export function productAdd(name: unknown, price: unknown): { productId: number } {
  if (typeof name !== 'string' || name.trim() === '') {
    throw new HttpError(400, 'Invalid name');
  }
  if (typeof price !== 'number' || !(price > 0)) {
    throw new HttpError(400, 'Invalid price');
  }
  const productId = nextId;
  nextId += 1;
  products.push({ productId, name, price });
  return { productId };
}

export function productList(maxPrice?: number): { products: Product[] } {
  const chosen = maxPrice === undefined ? products : products.filter(p => p.price <= maxPrice);
  return { products: [...chosen].sort((a, b) => a.price - b.price || a.productId - b.productId) };
}

export function findProduct(productId: number): Product | undefined {
  return products.find(p => p.productId === productId);
}

export function cartAdd(productId: number, quantity: unknown): Record<string, never> {
  if (!Number.isInteger(quantity) || (quantity as number) < 1) {
    throw new HttpError(400, 'Invalid quantity');
  }
  const existing = cart.find(i => i.productId === productId);
  if (existing) {
    existing.quantity += quantity as number;
  } else {
    cart.push({ productId, quantity: quantity as number });
  }
  return {};
}

export function cartView(): { items: CartItem[]; total: number } {
  let total = 0;
  for (const item of cart) {
    total += (findProduct(item.productId)?.price ?? 0) * item.quantity;
  }
  return { items: cart.map(i => ({ ...i })), total: Math.round(total * 100) / 100 };
}
