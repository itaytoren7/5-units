import { describe, expect, it } from 'vitest';
import { checkNumeric } from './checker';

const num = (answer: number, tol?: number) => ({ kind: 'numeric' as const, answer, verify: String(answer), ...(tol === undefined ? {} : { tol }) });

describe('checkNumeric', () => {
  it('accepts an exact expression', () => {
    expect(checkNumeric('8/3', num(8 / 3))).toBe('correct');
    expect(checkNumeric('sqrt(2)', num(Math.SQRT2))).toBe('correct');
  });
  it('accepts the answer rounded to 2 decimal places, as the player promises', () => {
    expect(checkNumeric('2.67', num(8 / 3))).toBe('correct');
    expect(checkNumeric('-0.78', num(-7 / 9))).toBe('correct');
    expect(checkNumeric('1.41', num(Math.SQRT2))).toBe('correct');
  });
  it('rejects a wrong rounding or truncation', () => {
    expect(checkNumeric('2.66', num(8 / 3))).toBe('wrong');
    expect(checkNumeric('2.7', num(8 / 3))).toBe('wrong');
  });
  it('keeps an explicit tolerance as the only rule', () => {
    expect(checkNumeric('0.20', num(0.2014, 0.0005))).toBe('wrong');
    expect(checkNumeric('0.201', num(0.2014, 0.0005))).toBe('correct');
  });
  it('does not round tiny answers to zero', () => {
    expect(checkNumeric('0', num(0.003))).toBe('wrong');
    expect(checkNumeric('0.06', num(0.0625))).toBe('wrong');
  });
});
