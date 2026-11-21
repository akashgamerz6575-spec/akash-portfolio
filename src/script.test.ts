import { beforeEach, describe, expect, it } from 'vitest';
import { updateCopyrightYear } from './utils';

describe('updateCopyrightYear', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('updates the textContent of the year element successfully', () => {
    const span = document.createElement('span');
    span.id = 'year';
    span.textContent = '2000';
    document.body.appendChild(span);

    const fixedDate = new Date(2026, 0, 1);
    const result = updateCopyrightYear('year', fixedDate);

    expect(result.success).toBe(true);
    expect(result.year).toBe(2026);
    expect(span.textContent).toBe('2026');
  });

  it('handles missing DOM element gracefully without throwing errors', () => {
    const fixedDate = new Date(2026, 0, 1);
    const result = updateCopyrightYear('nonexistent-element', fixedDate);

    expect(result.success).toBe(false);
    expect(result.year).toBe(2026);
  });

  it('defaults to current year when date parameter is omitted', () => {
    const span = document.createElement('span');
    span.id = 'year';
    document.body.appendChild(span);

    const result = updateCopyrightYear('year');
    const currentYear = new Date().getFullYear();

    expect(result.success).toBe(true);
    expect(result.year).toBe(currentYear);
    expect(span.textContent).toBe(String(currentYear));
  });
});
