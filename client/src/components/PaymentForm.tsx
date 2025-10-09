import React, { useMemo, useState } from 'react';
import { patterns } from '../utils/validation';
import { usePayments } from '../hooks/usePayments';

export function PaymentForm() {
  const { createPayment } = usePayments();
  const [form, setForm] = useState({
    beneficiaryName: '', accountNumber: '', swift: '', bankName: '', amount: '', currency: '', reference: ''
  });
  const [customerId] = useState<number>(1);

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

  const fields: { key: keyof typeof form; label: string; placeholder?: string }[] = [
    { key: 'beneficiaryName', label: 'Beneficiary name', placeholder: 'John Doe' },
    { key: 'accountNumber', label: 'Account / IBAN', placeholder: 'DE89 3704 0044 0532 0130 00' },
    { key: 'swift', label: 'SWIFT/BIC', placeholder: 'DEUTDEFF' },
    { key: 'bankName', label: 'Bank name', placeholder: 'Deutsche Bank' },
    { key: 'amount', label: 'Amount', placeholder: '1000.00' },
    // { key: 'currency', label: 'Currency (ISO)', placeholder: 'USD' },
    { key: 'reference', label: 'Reference (optional)', placeholder: 'Invoice #12345' },
  ];

  return (
    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); createPayment({ ...form, customerId }); setForm({beneficiaryName:'',accountNumber:'',swift:'',bankName:'',amount:'',currency:'',reference:''}); }}>
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Submit Payment</h2>
          <p className="text-sm text-base-content/60">All transfers are reviewed and may take up to 1 business day.</p>
        </div>
        <ul className="steps hidden md:inline-grid">
          <li className="step step-primary">Details</li>
          <li className={`step ${allValid ? 'step-primary' : ''}`}>Review</li>
          <li className="step">Confirmation</li>
        </ul>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fields.map(({ key, label, placeholder }) => (
          <div key={key} className="form-control">
            <label className="label"><span className="label-text">{label}</span></label>
            <input
              className={`input input-bordered ${errors[key] ? 'input-error' : ''}`}
              value={(form as any)[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              placeholder={placeholder}
            />
            {errors[key] && (
              <label className="label"><span className="label-text-alt text-error">{errors[key]}</span></label>
            )}
          </div>
        ))}
        <div className="form-control">
          <label className="label"><span className="label-text">Currency</span></label>
          <select className={`select select-bordered ${errors.currency ? 'select-error' : ''}`} value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}>
            <option value="">Select a currency</option>
            {['USD','EUR','GBP','ZAR','AUD','CAD','JPY','CNY'].map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errors.currency && (
            <label className="label"><span className="label-text-alt text-error">{errors.currency}</span></label>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="text-xs text-base-content/60">By submitting, you confirm details are accurate and consent to compliance checks.</div>
        <button className="btn btn-primary" type="submit" disabled={!allValid}>Submit</button>
      </div>
    </form>
  );
}
