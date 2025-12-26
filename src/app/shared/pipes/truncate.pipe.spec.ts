import { TruncatePipe } from './truncate.pipe';

describe('TruncatePipe', () => {
  let pipe: TruncatePipe;

  beforeEach(() => {
    pipe = new TruncatePipe();
  });

  it('повертає рядок без змін, якщо він коротший за limit', () => {
    expect(pipe.transform('Hello', 10)).toBe('Hello');
  });

  it('обрізає рядок і додає суфікс', () => {
    expect(pipe.transform('1234567890', 5, '...')).toBe('12345...');
  });

  it('працює з null/undefined (не падає)', () => {
    expect(pipe.transform(null, 5)).toBe('');
    expect(pipe.transform(undefined, 5)).toBe('');
  });
});
