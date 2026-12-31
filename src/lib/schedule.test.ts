import { describe, expect, it } from 'vitest';
import type { RawRow } from '../types';
import { buildEvent } from './parse';
import { formatEventDates } from './schedule';

const row = (date: string, startTime: string, endTime: string): RawRow => ({
  date,
  venue: 'Main Stage',
  item: 'Band',
  details: '',
  startTime,
  endTime,
});
const dates = (rows: RawRow[]) => formatEventDates(buildEvent('Fair', rows, new Date(2026, 0, 1)));

describe('formatEventDates', () => {
  it('is empty without slots', () => {
    expect(dates([])).toBe('');
  });

  it('shows one day, even when the last act runs past midnight', () => {
    const out = dates([row('9/12/2026', '1:00 PM', '2:00 PM'), row('9/12/2026', '11:00 PM', '1:00 AM')]);
    expect(out).toContain('12');
    expect(out).not.toContain('–');
  });

  it('shows the first and last day of a multi-day event', () => {
    const out = dates([row('9/13/2026', '1:00 PM', '2:00 PM'), row('9/12/2026', '1:00 PM', '2:00 PM')]);
    expect(out).toMatch(/12.* – .*13/);
  });
});
