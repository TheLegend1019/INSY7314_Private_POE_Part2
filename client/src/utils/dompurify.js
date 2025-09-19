import DOMPurify from 'dompurify';
export function sanitize(html) {
    return { __html: DOMPurify.sanitize(html) };
}
