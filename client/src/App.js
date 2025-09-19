import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { Login } from './components/Login';
import { PaymentForm } from './components/PaymentForm';
import { PaymentsTable } from './components/PaymentsTable';
import { SSLBadge } from './components/SSLBadge';
import { useAuth } from './hooks/useAuth';
import { EmployeeReview } from './components/EmployeeReview';
export default function App() {
    const { token, user, logout } = useAuth();
    const [view, setView] = useState('submit');
    const body = useMemo(() => {
        if (!token)
            return _jsx(Login, {});
        return (_jsxs("div", { children: [_jsxs("nav", { style: { display: 'flex', gap: 12, alignItems: 'center' }, children: [_jsx("button", { onClick: () => setView('submit'), children: "Submit Payment" }), _jsx("button", { onClick: () => setView('my'), children: "My Payments" }), user?.role === 'EMPLOYEE' && (_jsx("button", { onClick: () => setView('review'), children: "Review Payments" })), _jsxs("span", { style: { marginLeft: 'auto' }, children: ["Signed in as ", user?.role] }), _jsx("button", { onClick: () => logout(), children: "Logout" })] }), view === 'submit' ? _jsx(PaymentForm, {}) : view === 'my' ? _jsx(PaymentsTable, {}) : _jsx(EmployeeReview, {})] }));
    }, [token, user?.role, view]);
    return (_jsxs("div", { style: { padding: 16 }, children: [_jsx("h1", { children: "Secure International Payments Portal" }), _jsx(SSLBadge, {}), body] }));
}
