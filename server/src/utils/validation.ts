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
    patterns.iban.test(accountNumber) && isValidIBAN(accountNumber) &&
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

// Basic IBAN mod-97 check. Converts letters to numbers (A=10...Z=35),
// moves first 4 chars to end, interprets as big int string and ensures mod 97 == 1.
export function isValidIBAN(iban: string) {
  try {
    const cleaned = iban.replace(/\s+/g, '').toUpperCase();
    if (cleaned.length < 10 || cleaned.length > 34) return false;
    const rearranged = cleaned.slice(4) + cleaned.slice(0, 4);
    let expanded = '';
    for (const ch of rearranged) {
      const code = ch.charCodeAt(0);
      if (code >= 65 && code <= 90) {
        expanded += String(code - 55); // A=10
      } else if (code >= 48 && code <= 57) {
        expanded += ch;
      } else {
        return false;
      }
    }
    // mod 97 on large number string
    let remainder = 0;
    for (let i = 0; i < expanded.length; i += 7) {
      const chunk = String(remainder) + expanded.substring(i, i + 7);
      remainder = Number(BigInt(chunk) % 97n);
    }
    return remainder === 1;
  } catch {
    return false;
  }
}
