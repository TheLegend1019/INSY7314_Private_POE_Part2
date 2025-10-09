import { isValidIBAN } from '../utils/validation';

describe('IBAN Mod-97 validation', () => {
  it('validates correct IBANs', () => {
    expect(isValidIBAN('DE89 3704 0044 0532 0130 00')).toBe(true);
    expect(isValidIBAN('GB82 WEST 1234 5698 7654 32')).toBe(true);
    expect(isValidIBAN('FR14 2004 1010 0505 0001 3M02 606')).toBe(true);
    expect(isValidIBAN('IT60 X054 2811 1010 0000 0123 456')).toBe(true);
  });

  it('rejects invalid IBANs', () => {
    expect(isValidIBAN('DE89 3704 0044 0532 0130 01')).toBe(false); // wrong checksum
    expect(isValidIBAN('GB82 WEST 1234 5698 7654 33')).toBe(false); // wrong checksum
    expect(isValidIBAN('INVALID')).toBe(false); // too short
    expect(isValidIBAN('')).toBe(false); // empty
    expect(isValidIBAN('DE89 3704 0044 0532 0130')).toBe(false); // too short
  });

  it('handles various formats', () => {
    expect(isValidIBAN('DE89370400440532013000')).toBe(true); // no spaces
    expect(isValidIBAN('de89 3704 0044 0532 0130 00')).toBe(true); // lowercase
    expect(isValidIBAN('  DE89 3704 0044 0532 0130 00  ')).toBe(true); // extra spaces
  });
});