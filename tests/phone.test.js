import { formatPhone } from '../src/phone.js';

test('should format Russian numbers starting with 8', () => {
  expect(formatPhone('8 (927) 000-00-00')).toBe('+79270000000');
  expect(formatPhone('89600000000')).toBe('+79600000000');
});

test('should keep international numbers with +', () => {
  expect(formatPhone('+7 960 000 00 00')).toBe('+79600000000');
  expect(formatPhone('+86 000 000 0000')).toBe('+860000000000');
});

test('should handle numbers without + or 8', () => {
  expect(formatPhone('1234567890')).toBe('+1234567890');
});

test('should remove all non-digit/non-plus characters', () => {
  expect(formatPhone('+1 (234) 567-89-00 ext. 123')).toBe('+12345678900123');
});