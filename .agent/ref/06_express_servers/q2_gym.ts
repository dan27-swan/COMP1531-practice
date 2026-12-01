export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

type GymClass = { classId: number; name: string; capacity: number; members: string[] };

let classes: GymClass[] = [];
let nextId = 1;

export function clear(): Record<string, never> {
  classes = [];
  nextId = 1;
  return {};
}

function findClass(classId: number): GymClass {
  const found = classes.find(c => c.classId === classId);
  if (found === undefined) {
    throw new HttpError(404, 'No such class');
  }
  return found;
}

export function classCreate(name: string, capacity: number): { classId: number } {
  if (typeof name !== 'string' || name.trim() === '') {
    throw new HttpError(400, 'Invalid name');
  }
  if (!Number.isInteger(capacity) || capacity < 1 || capacity > 50) {
    throw new HttpError(400, 'Invalid capacity');
  }
  const trimmed = name.trim();
  if (classes.some(c => c.name.toLowerCase() === trimmed.toLowerCase())) {
    throw new HttpError(400, 'Class already exists');
  }
  const classId = nextId;
  nextId += 1;
  classes.push({ classId, name: trimmed, capacity, members: [] });
  return { classId };
}

export function classList(): { classes: { classId: number; name: string; spotsLeft: number }[] } {
  return {
    classes: classes.map(c => ({ classId: c.classId, name: c.name, spotsLeft: c.capacity - c.members.length })),
  };
}

export function classBook(classId: number, member: string): Record<string, never> {
  const c = findClass(classId);
  if (typeof member !== 'string' || member.trim() === '') {
    throw new HttpError(400, 'Invalid member');
  }
  if (c.members.includes(member)) {
    throw new HttpError(400, 'Already booked');
  }
  if (c.members.length >= c.capacity) {
    throw new HttpError(400, 'Class is full');
  }
  c.members.push(member);
  return {};
}

export function classCancel(classId: number, member: string): Record<string, never> {
  const c = findClass(classId);
  if (!c.members.includes(member)) {
    throw new HttpError(400, 'Not booked');
  }
  c.members = c.members.filter(m => m !== member);
  return {};
}

export function classRemove(classId: number): Record<string, never> {
  findClass(classId);
  classes = classes.filter(c => c.classId !== classId);
  return {};
}
