import React, { useMemo, useState } from 'react';
import { patterns } from '../utils/validation';
import { usePayments } from '../hooks/usePayments';
import { useAuth } from '../hooks/useAuth';

export function PaymentForm() {
  const { createPayment } = usePayments();
  const [form, setForm] = useState({
    beneficiaryName: '', accountNumber: '', swift: '', bankName: '', amount: '', currency: '', reference: ''
  });
  const { user } = useAuth();

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (form.beneficiaryName && !patterns.name.test(form.beneficiaryName)) e.beneficiaryName = 'Invalid name';
    if (form.accountNumber && !patterns.iban.test(form.accountNumber)) e.accountNumber = 'Invalid account';
    if (form.swift && !patterns.swift.test(form.swift)) e.swift = 'Invalid SWIFT/BIC';
    if (form.bankName && !patterns.name.test(form.bankName)) e.bankName = 'Invalid bank name';
    if (form.amount && !patterns.amount.test(form.amount)) e.amount = 'Invalid amount';
    if (form.currency && !patterns.currency.test(form.currency)) e.currency = 'Invalid currency';
    if (form.reference && !patterns.reference.test(form.reference)) e.reference = 'Invalid reference';
    return e;
  }, [form]);

  const allValid = ['beneficiaryName','accountNumber','swift','bankName','amount','currency']
    .every((k) => (form as any)[k] && !errors[k]);

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (!user) return; createPayment({ ...form, customerId: user.id }); setForm({beneficiaryName:'',accountNumber:'',swift:'',bankName:'',amount:'',currency:'',reference:''}); }}>
      <h2>Submit Payment</h2>
      {Object.keys(form).map((k) => (
        <div key={k}>
          <label>{k}</label>
          <input value={(form as any)[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
          {errors[k] && <small style={{ color: 'red' }}>{errors[k]}</small>}
        </div>
      ))}
      <button type="submit" disabled={!allValid}>Submit</button>
    </form>
  );
}
