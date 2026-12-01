// Mock Q23 a) - see QUESTION.md and swagger.yaml

// GIVEN
export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function clear(): Record<string, never> {
  // TODO: also reset your data here
  return {};
}

export function eventCreate(title: string, seats: number): { eventId: number } {
  // TODO
  return { eventId: -1 };
}

export function eventList(): { events: { eventId: number; title: string; seatsLeft: number }[] } {
  // TODO
  return { events: [] };
}

export function ticketsBuy(eventId: number, name: string, count: number): { ticketIds: number[] } {
  // TODO
  return { ticketIds: [] };
}

export function eventView(eventId: number): { eventId: number; title: string; seatsLeft: number; attendees: string[] } {
  // TODO
  return { eventId, title: '', seatsLeft: -1, attendees: [] };
}
