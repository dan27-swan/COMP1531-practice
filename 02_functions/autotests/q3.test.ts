import { describe, test, expect } from 'vitest';
import { makeMultiplier, makeCounter, once, compose } from '../q3_factories.ts';

describe('makeMultiplier', () => {
  test('triple and half', () => {
    expect(makeMultiplier(3)(5)).toBe(15);
    expect(makeMultiplier(0.5)(9)).toBe(4.5);
  });
});

describe('makeCounter', () => {
  test('counts up from start', () => {
    const c = makeCounter(10);
    expect(c.increment()).toBe(11);
    expect(c.increment()).toBe(12);
    expect(c.value()).toBe(12);
  });
  test('reset', () => {
    const c = makeCounter(3);
    c.increment();
    c.reset();
    expect(c.value()).toBe(3);
    expect(c.increment()).toBe(4);
  });
  test('counters are independent', () => {
    const a = makeCounter(0);
    const b = makeCounter(100);
    a.increment();
    a.increment();
    b.increment();
    expect(a.value()).toBe(2);
    expect(b.value()).toBe(101);
  });
});

describe('once', () => {
  test('calls fn only the first time', () => {
    let calls = 0;
    const init = once(() => {
      calls += 1;
      return 42;
    });
    expect(init()).toBe(42);
    expect(init()).toBe(42);
    expect(calls).toBe(1);
  });
  test('caches a falsy result too', () => {
    let calls = 0;
    const zero = once(() => {
      calls += 1;
      return 0;
    });
    zero();
    zero();
    expect(calls).toBe(1);
  });
});

describe('compose', () => {
  test('f(g(x))', () => {
    expect(compose(x => x + 1, x => x * 2)(5)).toBe(11);
    expect(compose(x => x * 2, x => x + 1)(5)).toBe(12);
  });
});
