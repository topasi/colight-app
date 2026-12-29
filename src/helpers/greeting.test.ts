import { getGreeting } from '@/helpers/greeting';

describe('getGreeting', () => {
  it.each([
    [4, 'Good evening'],
    [5, 'Good morning'],
    [11, 'Good morning'],
    [12, 'Good afternoon'],
    [17, 'Good afternoon'],
    [18, 'Good evening'],
    [0, 'Good evening'],
  ])('at %i:00 says %s', (hour, greeting) => {
    expect(getGreeting(new Date(2026, 0, 1, hour))).toBe(greeting);
  });
});
