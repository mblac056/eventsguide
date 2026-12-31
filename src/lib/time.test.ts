import { expect, it } from 'vitest';
import { formatUntil } from './time';

it('formatUntil scales from minutes to days', () => {
  const from = new Date(2026, 5, 1, 12, 0);
  const after = (min: number) => formatUntil(from, new Date(from.getTime() + min * 60_000));
  expect(after(0)).toBe('now');
  expect(after(25)).toBe('25 min');
  expect(after(130)).toBe('2h 10m');
  expect(after(47 * 60)).toBe('47h');
  expect(after(72 * 60)).toBe('3 days');
});
