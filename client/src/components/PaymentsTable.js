import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { usePayments } from '../hooks/usePayments';
import { StatusChip } from './StatusChip';
export function PaymentsTable() {
    const { rows } = usePayments();
    return (_jsxs("div", { children: [_jsx("h2", { children: "My Payments" }), _jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Ref" }), _jsx("th", { children: "Beneficiary" }), _jsx("th", { children: "Amount" }), _jsx("th", { children: "Currency" }), _jsx("th", { children: "Status" })] }) }), _jsx("tbody", { children: rows.map((r) => (_jsxs("tr", { children: [_jsx("td", { children: _jsx("button", { onClick: () => navigator.clipboard.writeText(String(r.id)), children: r.id }) }), _jsx("td", { children: r.beneficiaryName }), _jsx("td", { children: r.amount }), _jsx("td", { children: r.currency }), _jsx("td", { children: _jsx(StatusChip, { status: r.status }) })] }, r.id))) })] })] }));
}
