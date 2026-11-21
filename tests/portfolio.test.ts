import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('Portfolio HTML Document and Integrity Tests', () => {
  const htmlPath = resolve(__dirname, '../index.html');

  it('ensures index.html exists in root', () => {
    expect(existsSync(htmlPath)).toBe(true);
  });

  it('contains essential meta and accessibility tags', () => {
    const html = readFileSync(htmlPath, 'utf-8');

    expect(html).toContain('<!doctype html>');
    expect(html).toContain('<meta charset="UTF-8">');
    expect(html).toContain('name="viewport"');
    expect(html).toContain('Akash V');
    expect(html).toContain('id="year"');
    expect(html).toContain('id="main"');
  });

  it('references assets and style sheets properly', () => {
    const html = readFileSync(htmlPath, 'utf-8');

    expect(html).toContain('styles.css');
    expect(html).toContain('script.js');
  });
});
