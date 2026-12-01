import { test, expect } from 'vitest';
import { call } from './q4_helpers.ts';

test('phase b: after a restart, the to-dos (and done flags) are still there', () => {
  expect(call('GET', '/todos').body).toStrictEqual({
    todos: [
      { todoId: 1, title: 'Revise HTTP', done: false },
      { todoId: 2, title: 'Practice exam', done: true },
    ],
  });
});

test('phase b: ids keep counting up across the restart', () => {
  expect(call('POST', '/todos', { title: 'Sleep' }).body).toStrictEqual({ todoId: 3 });
});
