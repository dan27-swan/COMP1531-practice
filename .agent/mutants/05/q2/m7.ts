export function validatePassword(pw: string): string[] {
  if (pw.length < 8) {
    return ['too short'];
  }
  if (pw.length > 64) {
    return ['too long'];
  }
  if (!/[0-9]/.test(pw)) {
    return ['needs a number'];
  }
  if (!/[A-Z]/.test(pw)) {
    return ['needs an uppercase letter'];
  }
  if (!/[a-z]/.test(pw)) {
    return ['needs a lowercase letter'];
  }
  if (pw.includes(' ')) {
    return ['contains spaces'];
  }
  return [];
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
