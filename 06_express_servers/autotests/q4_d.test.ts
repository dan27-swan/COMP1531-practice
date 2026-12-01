import { test, expect } from 'vitest';
import { call } from './q4_helpers.ts';

test('phase d: clear persisted, and ids start again at 1', () => {
  expect(call('GET', '/todos').body).toStrictEqual({ todos: [] });
  expect(call('POST', '/todos', { title: 'Again' }).body).toStrictEqual({ todoId: 1 });
});
