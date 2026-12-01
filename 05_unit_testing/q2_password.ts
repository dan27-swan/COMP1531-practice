// GIVEN - don't change this file. Write your tests in q2_password.test.ts.

export function validatePassword(pw: string): string[] {
  const problems: string[] = [];
  if (pw.length < 8) {
    problems.push('too short');
  }
  if (pw.length > 64) {
    problems.push('too long');
  }
  if (!/[0-9]/.test(pw)) {
    problems.push('needs a number');
  }
  if (!/[A-Z]/.test(pw)) {
    problems.push('needs an uppercase letter');
  }
  if (!/[a-z]/.test(pw)) {
    problems.push('needs a lowercase letter');
  }
  if (pw.includes(' ')) {
    problems.push('contains spaces');
  }
  return problems;
}

export function strength(pw: string): 'weak' | 'medium' | 'strong' {
  if (validatePassword(pw).length > 0) {
    return 'weak';
  }
  const hasSymbol = /[^A-Za-z0-9 ]/.test(pw);
  if (pw.length >= 12 && hasSymbol) {
    return 'strong';
  }
  return 'medium';
}
