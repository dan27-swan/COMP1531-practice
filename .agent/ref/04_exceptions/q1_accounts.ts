export type Account = { name: string; age: number; email: string };

export function createAccount(name: string, age: number, email: string): Account {
  if (name.trim() === '') {
    throw new Error('Name is required');
  }
  if (!Number.isInteger(age) || age < 13) {
    throw new Error('Must be at least 13');
  }
  const parts = email.split('@');
  if (parts.length !== 2 || parts[0] === '' || parts[1] === '') {
    throw new Error('Invalid email');
  }
  return { name: name.trim(), age, email: email.toLowerCase() };
}

export function tryCreate(name: string, age: number, email: string): Account | string {
  try {
    return createAccount(name, age, email);
  } catch (e) {
    return (e as Error).message;
  }
}
