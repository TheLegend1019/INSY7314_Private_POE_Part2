import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { patterns } from '../utils/validation';
import { usePayments } from '../hooks/usePayments';
export function PaymentForm() {
    const { createPayment } = usePayments();
    const [form, setForm] = useState({
        beneficiaryName: '', accountNumber: '', swift: '', bankName: '', amount: '', currency: '', reference: ''
    });
    const [customerId] = useState(1);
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
    const fields = [
        { key: 'beneficiaryName', label: 'Beneficiary name', placeholder: 'John Doe' },
        { key: 'accountNumber', label: 'Account / IBAN', placeholder: 'DE89 3704 0044 0532 0130 00' },
        { key: 'swift', label: 'SWIFT/BIC', placeholder: 'DEUTDEFF' },
        { key: 'bankName', label: 'Bank name', placeholder: 'Deutsche Bank' },
        { key: 'amount', label: 'Amount', placeholder: '1000.00' },
        // { key: 'currency', label: 'Currency (ISO)', placeholder: 'USD' },
        { key: 'reference', label: 'Reference (optional)', placeholder: 'Invoice #12345' },
    ];
    return (_jsxs("form", { className: "space-y-6", onSubmit: (e) => { e.preventDefault(); createPayment({ ...form, customerId }); setForm({ beneficiaryName: '', accountNumber: '', swift: '', bankName: '', amount: '', currency: '', reference: '' }); }, children: [_jsxs("div", { className: "flex items-end justify-between", children: [_jsxs("div", { children: [_jsx("h2", { className: "text-2xl font-semibold", children: "Submit Payment" }), _jsx("p", { className: "text-sm text-base-content/60", children: "All transfers are reviewed and may take up to 1 business day." })] }), _jsxs("ul", { className: "steps hidden md:inline-grid", children: [_jsx("li", { className: "step step-primary", children: "Details" }), _jsx("li", { className: `step ${allValid ? 'step-primary' : ''}`, children: "Review" }), _jsx("li", { className: "step", children: "Confirmation" })] })] }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [fields.map(({ key, label, placeholder }) => (_jsxs("div", { className: "form-control", children: [_jsx("label", { className: "label", children: _jsx("span", { className: "label-text", children: label }) }), _jsx("input", { className: `input input-bordered ${errors[key] ? 'input-error' : ''}`, value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }), placeholder: placeholder }), errors[key] && (_jsx("label", { className: "label", children: _jsx("span", { className: "label-text-alt text-error", children: errors[key] }) }))] }, key))), _jsxs("div", { className: "form-control", children: [_jsx("label", { className: "label", children: _jsx("span", { className: "label-text", children: "Currency" }) }), _jsxs("select", { className: `select select-bordered ${errors.currency ? 'select-error' : ''}`, value: form.currency, onChange: (e) => setForm({ ...form, currency: e.target.value }), children: [_jsx("option", { value: "", children: "Select a currency" }), ['USD', 'EUR', 'GBP', 'ZAR', 'AUD', 'CAD', 'JPY', 'CNY'].map(c => (_jsx("option", { value: c, children: c }, c)))] }), errors.currency && (_jsx("label", { className: "label", children: _jsx("span", { className: "label-text-alt text-error", children: errors.currency }) }))] })] }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsx("div", { className: "text-xs text-base-content/60", children: "By submitting, you confirm details are accurate and consent to compliance checks." }), _jsx("button", { className: "btn btn-primary", type: "submit", disabled: !allValid, children: "Submit" })] })] }));
}
