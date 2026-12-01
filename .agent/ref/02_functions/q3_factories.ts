export function makeMultiplier(n: number): (x: number) => number {
  return x => x * n;
}

export function makeCounter(start: number): { increment: () => number; reset: () => void; value: () => number } {
  let count = start;
  return {
    increment: () => {
      count += 1;
      return count;
    },
    reset: () => {
      count = start;
    },
    value: () => count,
  };
}

export function once<T>(fn: () => T): () => T {
  let called = false;
  let result: T | undefined;
  return () => {
    if (!called) {
      result = fn();
      called = true;
    }
    return result as T;
  };
}

export function compose(f: (x: number) => number, g: (x: number) => number): (x: number) => number {
  return x => f(g(x));
}
