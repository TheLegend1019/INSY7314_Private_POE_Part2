export const patterns = {
  name: /^[A-Za-z ,.'-]{2,60}$/,
  swift: /^[A-Z0-9]{8}([A-Z0-9]{3})?$/,
  iban: /^[A-Z0-9]{10,34}$/,
  currency: /^[A-Z]{3}$/,
  amount: /^(?:0|[1-9]\d{0,12})(?:\.\d{1,2})?$/,
  reference: /^[A-Za-z0-9 ,.'\-]{0,140}$/,
  username: /^[A-Za-z0-9_.-]{3,32}$/
};

export function isValidPayment(input: any) {
  const { beneficiaryName, accountNumber, swift, bankName, amount, currency, reference, customerId } = input || {};
  return (
    patterns.name.test(beneficiaryName) &&
    patterns.iban.test(accountNumber) &&
    patterns.swift.test(swift) &&
    patterns.name.test(bankName) &&
    patterns.amount.test(String(amount)) &&
    patterns.currency.test(currency) &&
    patterns.reference.test(reference || '') &&
    Number.isInteger(customerId) && customerId > 0
  );
}

export function isStrongPassword(pw: string) {
  // min 12, upper, lower, digit, special
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[~!@#$%^&*()_+\-={}\[\]:;"'<>?,./]).{12,}$/.test(pw);
}

export function isValidIBAN(raw: string): boolean {
  if (!raw) return false;
  const iban = raw.replace(/\s+/g, '').toUpperCase();
  if (iban.length < 15 || iban.length > 34) return false;
  // Move first 4 chars to the end
  const rearranged = iban.slice(4) + iban.slice(0, 4);
  // Convert to digits: A=10 ... Z=35
  let numeric = '';
  for (const ch of rearranged) {
    if (ch >= 'A' && ch <= 'Z') numeric += (ch.charCodeAt(0) - 55).toString(); // 'A'->10
    else if (/\d/.test(ch)) numeric += ch;
    else return false;
  }
  // Compute mod 97 using chunked BigInt to avoid overflow
  let remainder = 0n;
  for (let i = 0; i < numeric.length; i += 9) {
    const part = BigInt(remainder.toString() + numeric.slice(i, i + 9));
    remainder = part % 97n;
  }
  return remainder === 1n;
}
