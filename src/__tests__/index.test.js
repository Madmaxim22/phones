import { normalizePhoneNumber } from '../index.js';

test('Российские номера с 8 и +7', () => {
  expect(normalizePhoneNumber('8 (927) 000-00-00')).toBe('+79270000000');
  expect(normalizePhoneNumber('+7 960 000 00 00')).toBe('+79600000000');
  expect(normalizePhoneNumber('89270000000')).toBe('+79270000000');
  expect(normalizePhoneNumber('8-800-555-35-35')).toBe('+78005553535');
  expect(normalizePhoneNumber('+8-800-555-35-35')).toBe('+78005553535');
});

test('Международные номера', () => {
  expect(normalizePhoneNumber('+86 000 000 0000')).toBe('+860000000000');
  expect(normalizePhoneNumber('+1 800 555 1234')).toBe('+18005551234');
  expect(normalizePhoneNumber('+44 20 7946 0958')).toBe('+442079460958');
});

test('Некорректные номера', () => {
  expect(normalizePhoneNumber('abcde')).toBeNull();
  expect(normalizePhoneNumber('123')).toBe('+123');
  expect(normalizePhoneNumber('')).toBeNull();
});

test('Без знака +, начинающиеся с 8', () => {
  expect(normalizePhoneNumber('8 999 999 99 99')).toBe('+79999999999');
});

test('Без знака +, не начинающиеся с 8', () => {
  expect(normalizePhoneNumber('1234567890')).toBe('+1234567890');
});