export type Order = {
  id: number;
  customer: string;
  amount: number;
  status: 'paid' | 'pending' | 'refunded';
};

export function paidTotal(orders: Order[]): number {
  return orders.filter(o => o.status === 'paid').reduce((sum, o) => sum + o.amount, 0);
}

export function customers(orders: Order[]): string[] {
  return [...new Set(orders.map(o => o.customer))].sort();
}

export function countByStatus(orders: Order[]): Record<string, number> {
  return orders.reduce((acc: Record<string, number>, o) => {
    acc[o.status] = (acc[o.status] ?? 0) + 1;
    return acc;
  }, {});
}

export function biggestOrder(orders: Order[]): Order | null {
  return orders.reduce<Order | null>((best, o) => (best === null || o.amount > best.amount ? o : best), null);
}
