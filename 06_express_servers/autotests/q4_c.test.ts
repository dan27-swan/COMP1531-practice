import { test, expect } from 'vitest';
import { call } from './q4_helpers.ts';

test('phase c: the third to-do survived too', () => {
  expect(call('GET', '/todos').body.todos).toHaveLength(3);
});

test('phase c: clear', () => {
  expect(call('DELETE', '/clear').status).toBe(200);
  expect(call('GET', '/todos').body).toStrictEqual({ todos: [] });
});
