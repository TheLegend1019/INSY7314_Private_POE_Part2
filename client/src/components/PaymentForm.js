import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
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
        const e = {};
        if (form.beneficiaryName && !patterns.name.test(form.beneficiaryName))
            e.beneficiaryName = 'Invalid name';
        if (form.accountNumber && !patterns.iban.test(form.accountNumber))
            e.accountNumber = 'Invalid account';
        if (form.swift && !patterns.swift.test(form.swift))
            e.swift = 'Invalid SWIFT/BIC';
        if (form.bankName && !patterns.name.test(form.bankName))
            e.bankName = 'Invalid bank name';
        if (form.amount && !patterns.amount.test(form.amount))
            e.amount = 'Invalid amount';
        if (form.currency && !patterns.currency.test(form.currency))
            e.currency = 'Invalid currency';
        if (form.reference && !patterns.reference.test(form.reference))
            e.reference = 'Invalid reference';
        return e;
    }, [form]);
    const allValid = ['beneficiaryName', 'accountNumber', 'swift', 'bankName', 'amount', 'currency']
        .every((k) => form[k] && !errors[k]);
    return (_jsxs("form", { onSubmit: (e) => { e.preventDefault(); if (!user)
            return; createPayment({ ...form, customerId: user.id }); setForm({ beneficiaryName: '', accountNumber: '', swift: '', bankName: '', amount: '', currency: '', reference: '' }); }, children: [_jsx("h2", { children: "Submit Payment" }), Object.keys(form).map((k) => (_jsxs("div", { children: [_jsx("label", { children: k }), _jsx("input", { value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) }), errors[k] && _jsx("small", { style: { color: 'red' }, children: errors[k] })] }, k))), _jsx("button", { type: "submit", disabled: !allValid, children: "Submit" })] }));
}
