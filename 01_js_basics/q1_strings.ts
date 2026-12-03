// 01 q1 - Assorted strings. See README.md.
// Check: python3 check.py 01 q1


export function reverseString(s: string): string {
  // TODO
  let string = '';
  for (let i = s.length - 1; i >= 0; i--) {
    string += s[i];
  }
  return string;
}

export function isPalindrome(s: string): boolean {
  let string = '';
  let reverse = reverseString(s);
  let reverseS = ''
  for (let i = 0; i < s.length; i++) {
    let letter = s[i];
    if (letter !== undefined && /^[a-z0-9]$/i.test(letter)) {
      string += s[i];
    }
  }

  for (let i = 0; i < reverse.length; i++) {
    let letter = reverse[i]
    if (letter !== undefined && /^[a-z0-9]$/i.test(letter)) {
      reverseS += reverse[i];
    }
  }
  
  return reverseS.toLowerCase() === string.toLowerCase();
}

export function titleCase(s: string): string {
  // TODO
  let string = '';
  let isSpaced = true;
  for (let i = 0; i < s.length; i++) {

    if (s[i] === ' ') {
      isSpaced = true;
      string += s[i];
      continue;
    }
    if (isSpaced === true) {
      string += s.toUpperCase()[i];
    } else {
      string += s[i]?.toLowerCase();
    }
    isSpaced = false;
  }
  return string;
}
