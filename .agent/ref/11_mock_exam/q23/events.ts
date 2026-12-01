export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

type Event = { eventId: number; title: string; seats: number; buyers: string[]; sold: number };

let events: Event[] = [];
let nextEventId = 1;
let nextTicketId = 1;

export function clear(): Record<string, never> {
  events = [];
  nextEventId = 1;
  nextTicketId = 1;
  return {};
}

function findEvent(eventId: number): Event {
  const found = events.find(e => e.eventId === eventId);
  if (found === undefined) {
    throw new HttpError(404, 'No such event');
  }
  return found;
}

export function eventCreate(title: string, seats: number): { eventId: number } {
  if (typeof title !== 'string' || title.trim() === '') {
    throw new HttpError(400, 'Invalid title');
  }
  if (!Number.isInteger(seats) || seats < 1 || seats > 1000) {
    throw new HttpError(400, 'Invalid seats');
  }
  const eventId = nextEventId;
  nextEventId += 1;
  events.push({ eventId, title: title.trim(), seats, buyers: [], sold: 0 });
  return { eventId };
}

export function eventList(): { events: { eventId: number; title: string; seatsLeft: number }[] } {
  return { events: events.map(e => ({ eventId: e.eventId, title: e.title, seatsLeft: e.seats - e.sold })) };
}

export function ticketsBuy(eventId: number, name: string, count: number): { ticketIds: number[] } {
  const event = findEvent(eventId);
  if (typeof name !== 'string' || name.trim() === '') {
    throw new HttpError(400, 'Invalid name');
  }
  if (!Number.isInteger(count) || count < 1 || count > 10) {
    throw new HttpError(400, 'Invalid count');
  }
  if (event.sold + count > event.seats) {
    throw new HttpError(400, 'Not enough seats');
  }
  const ticketIds: number[] = [];
  for (let i = 0; i < count; i++) {
    ticketIds.push(nextTicketId);
    nextTicketId += 1;
  }
  event.sold += count;
  event.buyers.push(name);
  return { ticketIds };
}

export function eventView(eventId: number): { eventId: number; title: string; seatsLeft: number; attendees: string[] } {
  const e = findEvent(eventId);
  return { eventId: e.eventId, title: e.title, seatsLeft: e.seats - e.sold, attendees: [...new Set(e.buyers)].sort() };
}
