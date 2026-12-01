// 02 q1 - Orders without loops. See README.md.  Restriction: no for/while loops.
// Check: python3 check.py 02 q1

export type Order = {
  id: number;
  customer: string;
  amount: number;
  status: 'paid' | 'pending' | 'refunded';
};

export function paidTotal(orders: Order[]): number {
  // TODO
  return 0;
}

export function customers(orders: Order[]): string[] {
  // TODO
  return [];
}

export function countByStatus(orders: Order[]): Record<string, number> {
  // TODO
  return {};
}

export function biggestOrder(orders: Order[]): Order | null {
  // TODO
  return null;
}
