import DOMPurify from 'dompurify';
export function sanitize(html: string) {
  return { __html: DOMPurify.sanitize(html) };
}
