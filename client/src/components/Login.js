import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { patterns } from '../utils/validation';
export function Login() {
    const { login } = useAuth();
    const [username, setUsername] = useState('customer1');
    const [password, setPassword] = useState('StrongP@ssw0rd!');
    const canSubmit = patterns.username.test(username) && password.length >= 12;
    return (_jsxs("form", { onSubmit: (e) => { e.preventDefault(); login(username, password); }, children: [_jsx("h2", { children: "Login" }), _jsxs("div", { children: [_jsx("label", { children: "Username" }), _jsx("input", { value: username, onChange: (e) => setUsername(e.target.value) })] }), _jsxs("div", { children: [_jsx("label", { children: "Password" }), _jsx("input", { type: "password", value: password, onChange: (e) => setPassword(e.target.value) })] }), _jsx("button", { type: "submit", disabled: !canSubmit, children: "Login" })] }));
}
