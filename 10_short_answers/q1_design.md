# 10 q1 · Design principles (4 marks)

```ts
// pricing.ts
export function invoiceTotal(items: { price: number }[]): number {
  let total = 0;
  for (const item of items) {
    total += item.price * 1.1;
  }
  return total;
}

export function receiptLine(item: { name: string; price: number }): string {
  return `${item.name}: $${(item.price * 1.1).toFixed(2)}`;
}

export function refundAmount(item: { price: number }): number {
  return item.price * 1.1;
}

// We only sell in Australia, but we might need this one day.
export function convertToYen(aud: number, rate: number, roundingMode: 'up' | 'down' | 'nearest'): number {
  const yen = aud * rate;
  return roundingMode === 'up' ? Math.ceil(yen) : roundingMode === 'down' ? Math.floor(yen) : Math.round(yen);
}
```

**a)** Identify **two** design principles this code violates, and point to the evidence for each. (2 marks)

**b)** Refactor the code so it no longer violates them. (2 marks)

## Your answer

<!-- dot points are fine -->
