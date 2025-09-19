import { jsx as _jsx } from "react/jsx-runtime";
export function StatusChip({ status }) {
    const color = status === 'PENDING_REVIEW' ? '#f0ad4e' : '#5cb85c';
    return _jsx("span", { style: { background: color, color: '#000', padding: '2px 6px', borderRadius: 6 }, children: status });
}
