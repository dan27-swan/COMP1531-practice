import { test, expect } from 'vitest';
import { call } from './q4_helpers.ts';

test('phase a: start fresh, add two to-dos, finish one', () => {
  expect(call('DELETE', '/clear').status).toBe(200);
  expect(call('POST', '/todos', { title: 'Revise HTTP' }).body).toStrictEqual({ todoId: 1 });
  expect(call('POST', '/todos', { title: 'Practice exam' }).body).toStrictEqual({ todoId: 2 });
  expect(call('PUT', '/todos/2', { done: true }).status).toBe(200);
  expect(call('GET', '/todos').body).toStrictEqual({
    todos: [
      { todoId: 1, title: 'Revise HTTP', done: false },
      { todoId: 2, title: 'Practice exam', done: true },
    ],
  });
});
