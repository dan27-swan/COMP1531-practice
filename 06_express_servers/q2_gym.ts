// 06 q2 a) - the backend. See README.md and q2_swagger.yaml.
// Check: python3 check.py 06 q2

// GIVEN: throw one of these with the status code the route should respond with.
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

export function classCreate(name: string, capacity: number): { classId: number } {
  // TODO
  return { classId: -1 };
}

export function classList(): { classes: { classId: number; name: string; spotsLeft: number }[] } {
  // TODO
  return { classes: [] };
}

export function classBook(classId: number, member: string): Record<string, never> {
  // TODO
  return {};
}

export function classCancel(classId: number, member: string): Record<string, never> {
  // TODO
  return {};
}

export function classRemove(classId: number): Record<string, never> {
  // TODO
  return {};
}
