import { expect, test } from 'vitest'
import { generatePassword, pxToRem } from './utils'

test('Password Generator: length check', () => {
    const length = 20;
    const pass = generatePassword(length);
    expect(pass).toHaveLength(length);
});

test('Unit Converter: px to rem', () => {
    // Test if 16px really gives 1rem with Base 16
    expect(pxToRem(16, 16)).toBe(1);
    expect(pxToRem(32, 16)).toBe(2);
});