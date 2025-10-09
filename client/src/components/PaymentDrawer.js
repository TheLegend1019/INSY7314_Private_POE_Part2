import { jsx as _jsx } from "react/jsx-runtime";
import { sanitize } from '../utils/dompurify';
export function PaymentDrawer({ text }) {
    return _jsx("div", { className: "prose", dangerouslySetInnerHTML: sanitize(text) });
}
