import { describe, test, expect, beforeEach } from 'vitest';
import request from 'sync-request-curl';

const URL = process.env.SERVER_URL ?? 'http://localhost:3000';

type Method = 'GET' | 'POST' | 'DELETE';
function call(method: Method, path: string, data: object = {}) {
  const options = method === 'POST' ? { json: data } : { qs: data };
  const res = request(method, `${URL}${path}`, options);
  let body;
  try {
    body = JSON.parse(res.body.toString());
  } catch {
    body = res.body.toString();
  }
  return { status: res.statusCode, body };
}
const ERROR = { error: expect.any(String) };

beforeEach(() => {
  call('DELETE', '/clear');
});

describe('events routes', () => {
  test('create and list', () => {
    expect(call('POST', '/events', { title: 'Revision', seats: 2 })).toStrictEqual({ status: 200, body: { eventId: 1 } });
    expect(call('GET', '/events')).toStrictEqual({ status: 200, body: { events: [{ eventId: 1, title: 'Revision', seatsLeft: 2 }] } });
  });
  test('400 on create', () => {
    expect(call('POST', '/events', { title: '', seats: 2 })).toStrictEqual({ status: 400, body: ERROR });
  });
  test('tickets and view', () => {
    call('POST', '/events', { title: 'Revision', seats: 3 });
    expect(call('POST', '/events/1/tickets', { name: 'Rani', count: 2 })).toStrictEqual({ status: 200, body: { ticketIds: [1, 2] } });
    expect(call('GET', '/events/1')).toStrictEqual({
      status: 200, body: { eventId: 1, title: 'Revision', seatsLeft: 1, attendees: ['Rani'] },
    });
  });
  test('404s and 400s', () => {
    call('POST', '/events', { title: 'Revision', seats: 1 });
    expect(call('GET', '/events/7')).toStrictEqual({ status: 404, body: ERROR });
    expect(call('POST', '/events/7/tickets', { name: 'Rani', count: 1 })).toStrictEqual({ status: 404, body: ERROR });
    expect(call('POST', '/events/1/tickets', { name: 'Rani', count: 2 })).toStrictEqual({ status: 400, body: ERROR });
  });
});
