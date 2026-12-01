import { describe, test, expect, beforeEach, afterEach } from 'vitest';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { safeParse, loadSettings, saveSettings, DEFAULTS } from '../q3_settings.ts';

let dir = '';
beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'q3settings-'));
});
afterEach(() => {
  fs.rmSync(dir, { recursive: true, force: true });
});
const file = (name: string, content?: string) => {
  const p = path.join(dir, name);
  if (content !== undefined) {
    fs.writeFileSync(p, content);
  }
  return p;
};

describe('safeParse', () => {
  test('valid JSON', () => {
    expect(safeParse('{"a":1}', null)).toStrictEqual({ a: 1 });
    expect(safeParse('[1,2]', null)).toStrictEqual([1, 2]);
  });
  test('invalid JSON gives the fallback', () => {
    expect(safeParse('{oops', 'fallback')).toBe('fallback');
    expect(safeParse('', 0)).toBe(0);
  });
});

describe('loadSettings', () => {
  test('missing file gives defaults', () => {
    expect(loadSettings(file('nope.json'))).toStrictEqual({ theme: 'light', fontSize: 14 });
  });
  test('invalid JSON gives defaults', () => {
    expect(loadSettings(file('bad.json', '{theme: dark'))).toStrictEqual({ theme: 'light', fontSize: 14 });
  });
  test('valid values are used', () => {
    expect(loadSettings(file('ok.json', '{"theme":"dark","fontSize":20}'))).toStrictEqual({ theme: 'dark', fontSize: 20 });
  });
  test('each bad field falls back separately', () => {
    expect(loadSettings(file('a.json', '{"theme":"blue","fontSize":20}'))).toStrictEqual({ theme: 'light', fontSize: 20 });
    expect(loadSettings(file('b.json', '{"theme":"dark","fontSize":"20"}'))).toStrictEqual({ theme: 'dark', fontSize: 14 });
  });
  test('font size limits are inclusive', () => {
    expect(loadSettings(file('c.json', '{"fontSize":8}')).fontSize).toBe(8);
    expect(loadSettings(file('d.json', '{"fontSize":72}')).fontSize).toBe(72);
    expect(loadSettings(file('e.json', '{"fontSize":7}')).fontSize).toBe(14);
    expect(loadSettings(file('f.json', '{"fontSize":73}')).fontSize).toBe(14);
  });
  test('JSON that is not an object', () => {
    expect(loadSettings(file('g.json', 'null'))).toStrictEqual({ theme: 'light', fontSize: 14 });
    expect(loadSettings(file('h.json', '[1,2]'))).toStrictEqual({ theme: 'light', fontSize: 14 });
  });
  test('extra keys are ignored', () => {
    expect(loadSettings(file('i.json', '{"theme":"dark","fontSize":10,"x":1}'))).toStrictEqual({ theme: 'dark', fontSize: 10 });
  });
  test('returns a copy of the defaults', () => {
    const s = loadSettings(file('nope.json'));
    s.fontSize = 99;
    expect(DEFAULTS.fontSize).toBe(14);
  });
});

describe('saveSettings', () => {
  test('round trip', () => {
    const p = file('saved.json');
    saveSettings(p, { theme: 'dark', fontSize: 30 });
    expect(JSON.parse(fs.readFileSync(p, 'utf8'))).toStrictEqual({ theme: 'dark', fontSize: 30 });
    expect(loadSettings(p)).toStrictEqual({ theme: 'dark', fontSize: 30 });
  });
});
