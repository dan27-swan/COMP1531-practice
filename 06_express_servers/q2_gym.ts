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
  if (typeof name !== 'string' || name.trim() === '') throw new HttpError(400, 'Invalid name');
  if (typeof capacity !== 'number' || Number.isInteger(capacity) !== true || capacity > 50 || capacity < 1) throw new HttpError(400, 'Invalid capacity');
  const findClass = classes.findIndex(currClass => currClass.name.toLowerCase() === name.trim().toLowerCase());
  if (findClass !== -1) throw new HttpError(400, 'Class already exists');

  const newClass: GymClass = {
    classId: nextId,
    name: name.trim(),
    capacity: capacity,
    members: []
  };
  nextId++;
  classes.push(newClass);
  return { classId: newClass.classId };
}

export function classList(): { classes: { classId: number; name: string; spotsLeft: number }[] } {
  // TODO
  let classList: { classId: number; name: string; spotsLeft: number }[] = [];
  classList = classes.map((currClass) => {
    return {
      classId: currClass.classId,
      name: currClass.name,
      spotsLeft: currClass.capacity - currClass.members.length
    };
  });

  return { classes: classList };
}

export function classBook(classId: number, member: string): Record<string, never> {
  const index: number = classes.findIndex(currClass => currClass.classId === classId);
  if (index === -1) throw new HttpError(404, 'No such class');
  if (typeof member !== 'string' || member.trim() === '') throw new HttpError(400, 'Invalid member');
  const memberIndex = classes[index]?.members.findIndex(currMember => currMember === member);
  if (memberIndex !== -1 && memberIndex !== undefined) throw new HttpError(400, 'Already booked');
  if (classes[index]?.capacity === classes[index]?.members.length) throw new HttpError(400, 'Class is full');
  classes[index]?.members.push(member);
  return {};
}

export function classCancel(classId: number, member: string): Record<string, never> {
  // TODO
  const classIndex: number = classes.findIndex(currClass => currClass.classId === classId);
  const memberIndex: number | undefined = classes[classIndex]?.members.findIndex(currMember => currMember === member);
  if (classIndex === -1) throw new HttpError(404, 'No such class');
  if (memberIndex === -1 || memberIndex === undefined) throw new HttpError(400, 'Not booked');

  classes[classIndex]?.members.splice(memberIndex, 1);
  return {};
}

export function classRemove(classId: number): Record<string, never> {
  // TODO
  const classRemove: number | undefined = classes.findIndex(currClass => currClass.classId === classId);
  if (classRemove === -1) throw new HttpError(404, 'No such class');
  classes = classes.filter(currClass => currClass.classId !== classId); ;
  return {};
}
