import { jsx as _jsx } from "react/jsx-runtime";
export function StatusChip({ status }) {
    const cls = status === 'PENDING_REVIEW' ? 'badge-warning' : 'badge-success';
    return _jsx("span", { className: `badge ${cls}`, children: status });
}
