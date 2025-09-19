import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { api } from '../api';
import { useAuth } from '../hooks/useAuth';
export function EmployeeReview() {
    const { authHeader } = useAuth();
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    async function load() {
        setLoading(true);
        try {
            const data = await api('/payments/pending', { headers: authHeader() });
            setRows(data);
        }
        finally {
            setLoading(false);
        }
    }
    useEffect(() => { load(); }, []);
    async function act(id, action) {
        if (action === 'reject') {
            const reason = prompt('Enter rejection reason:') || '';
            await api(`/payments/${id}/reject`, { method: 'POST', headers: authHeader(), body: JSON.stringify({ reason }) });
        }
        else {
            await api(`/payments/${id}/approve`, { method: 'POST', headers: authHeader() });
        }
        await load();
    }
    if (loading)
        return _jsx("p", { children: "Loading\u2026" });
    return (_jsxs("div", { children: [_jsx("h2", { children: "Pending Payments" }), _jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "ID" }), _jsx("th", { children: "Beneficiary" }), _jsx("th", { children: "Amount" }), _jsx("th", { children: "Currency" }), _jsx("th", { children: "Actions" })] }) }), _jsx("tbody", { children: rows.map(r => (_jsxs("tr", { children: [_jsx("td", { children: r.id }), _jsx("td", { children: r.beneficiaryName }), _jsx("td", { children: r.amount }), _jsx("td", { children: r.currency }), _jsxs("td", { children: [_jsx("button", { onClick: () => act(r.id, 'approve'), children: "Approve" }), _jsx("button", { onClick: () => act(r.id, 'reject'), children: "Reject" })] })] }, r.id))) })] })] }));
}
