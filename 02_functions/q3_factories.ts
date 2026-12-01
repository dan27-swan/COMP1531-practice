// 02 q3 - Function factories. See README.md.
// Check: python3 check.py 02 q3

export function makeMultiplier(n: number): (x: number) => number {
  // TODO
  return x => x;
}

export function makeCounter(start: number): { increment: () => number; reset: () => void; value: () => number } {
  // TODO
  return {
    increment: () => start,
    reset: () => {},
    value: () => start,
  };
}

export function once<T>(fn: () => T): () => T {
  // TODO
  return fn;
}

export function compose(f: (x: number) => number, g: (x: number) => number): (x: number) => number {
  // TODO
  return x => x;
}
