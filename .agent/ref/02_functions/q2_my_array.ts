export function myMap<T, U>(items: T[], fn: (item: T, index: number) => U): U[] {
  const out: U[] = [];
  let index = 0;
  for (const item of items) {
    out.push(fn(item, index));
    index += 1;
  }
  return out;
}

export function myFilter<T>(items: T[], keep: (item: T) => boolean): T[] {
  const out: T[] = [];
  for (const item of items) {
    if (keep(item)) {
      out.push(item);
    }
  }
  return out;
}

export function myReduce<T, A>(items: T[], fn: (acc: A, item: T) => A, initial: A): A {
  let acc = initial;
  for (const item of items) {
    acc = fn(acc, item);
  }
  return acc;
}

export function myFind<T>(items: T[], pred: (item: T) => boolean): T | undefined {
  for (const item of items) {
    if (pred(item)) {
      return item;
    }
  }
  return undefined;
}
