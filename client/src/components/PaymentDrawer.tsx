import React from 'react';
import { sanitize } from '../utils/dompurify';
export function PaymentDrawer({ text }: { text: string }) {
  return <div className="prose" dangerouslySetInnerHTML={sanitize(text)} />;
}
