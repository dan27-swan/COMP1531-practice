import fs from 'fs';

export type Settings = { theme: 'light' | 'dark'; fontSize: number };

export const DEFAULTS: Settings = { theme: 'light', fontSize: 14 };

export function safeParse(text: string, fallback: unknown): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return fallback;
  }
}

export function loadSettings(path: string): Settings {
  let raw: unknown;
  try {
    raw = JSON.parse(fs.readFileSync(path, 'utf8'));
  } catch {
    return { ...DEFAULTS };
  }
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    return { ...DEFAULTS };
  }
  const obj = raw as Record<string, unknown>;
  const theme = obj.theme === 'light' || obj.theme === 'dark' ? obj.theme : DEFAULTS.theme;
  const size = obj.fontSize;
  const fontSize = typeof size === 'number' && size >= 8 && size <= 72 ? size : DEFAULTS.fontSize;
  return { theme, fontSize };
}

export function saveSettings(path: string, settings: Settings): void {
  fs.writeFileSync(path, JSON.stringify(settings));
}
