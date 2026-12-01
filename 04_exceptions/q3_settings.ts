// 04 q3 - EAFP with files. See README.md.  Restriction: no fs.existsSync.
// Check: python3 check.py 04 q3
import fs from 'fs';

export type Settings = { theme: 'light' | 'dark'; fontSize: number };

export const DEFAULTS: Settings = { theme: 'light', fontSize: 14 };

export function safeParse(text: string, fallback: unknown): unknown {
  // TODO
  return fallback;
}

export function loadSettings(path: string): Settings {
  // TODO
  return DEFAULTS;
}

export function saveSettings(path: string, settings: Settings): void {
  // TODO
  fs.writeFileSync(path, '');
}
