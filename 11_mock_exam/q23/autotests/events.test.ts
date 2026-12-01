import { describe, test, expect, beforeEach } from 'vitest';
import { clear, eventCreate, eventList, ticketsBuy, eventView, HttpError } from '../events.ts';

function errorOf(fn: () => unknown): { status: number; message: string } | null {
  try {
    fn();
  } catch (e) {
    const err = e as HttpError;
    return { status: err.status, message: err.message };
  }
  return null;
}

beforeEach(() => {
  clear();
});

describe('eventCreate and eventList', () => {
  test('ids and trimmed titles', () => {
    expect(eventCreate('  Revision ', 10)).toStrictEqual({ eventId: 1 });
    expect(eventCreate('Party', 1000)).toStrictEqual({ eventId: 2 });
    expect(eventList()).toStrictEqual({
      events: [{ eventId: 1, title: 'Revision', seatsLeft: 10 }, { eventId: 2, title: 'Party', seatsLeft: 1000 }],
    });
  });
  test('errors', () => {
    expect(errorOf(() => eventCreate(' ', 10))).toStrictEqual({ status: 400, message: 'Invalid title' });
    expect(errorOf(() => eventCreate('X', 0))).toStrictEqual({ status: 400, message: 'Invalid seats' });
    expect(errorOf(() => eventCreate('X', 1001))).toStrictEqual({ status: 400, message: 'Invalid seats' });
    expect(errorOf(() => eventCreate('X', 2.5))).toStrictEqual({ status: 400, message: 'Invalid seats' });
  });
  test('clear resets ids', () => {
    eventCreate('A', 1);
    clear();
    expect(eventCreate('B', 1)).toStrictEqual({ eventId: 1 });
  });
});

describe('ticketsBuy and eventView', () => {
  test('ticket ids are global', () => {
    eventCreate('A', 5);
    eventCreate('B', 5);
    expect(ticketsBuy(1, 'Rani', 2)).toStrictEqual({ ticketIds: [1, 2] });
    expect(ticketsBuy(2, 'Bo', 1)).toStrictEqual({ ticketIds: [3] });
    expect(eventList().events.map(e => e.seatsLeft)).toStrictEqual([3, 4]);
  });
  test('attendees unique and sorted', () => {
    eventCreate('A', 10);
    ticketsBuy(1, 'Rani', 1);
    ticketsBuy(1, 'Bo', 2);
    ticketsBuy(1, 'Rani', 1);
    expect(eventView(1)).toStrictEqual({ eventId: 1, title: 'A', seatsLeft: 6, attendees: ['Bo', 'Rani'] });
  });
  test('errors in order', () => {
    eventCreate('A', 3);
    expect(errorOf(() => ticketsBuy(9, '', 0))).toStrictEqual({ status: 404, message: 'No such event' });
    expect(errorOf(() => ticketsBuy(1, ' ', 0))).toStrictEqual({ status: 400, message: 'Invalid name' });
    expect(errorOf(() => ticketsBuy(1, 'Rani', 11))).toStrictEqual({ status: 400, message: 'Invalid count' });
    expect(errorOf(() => ticketsBuy(1, 'Rani', 4))).toStrictEqual({ status: 400, message: 'Not enough seats' });
    expect(ticketsBuy(1, 'Rani', 3)).toStrictEqual({ ticketIds: [1, 2, 3] });
    expect(errorOf(() => eventView(2))).toStrictEqual({ status: 404, message: 'No such event' });
  });
});
