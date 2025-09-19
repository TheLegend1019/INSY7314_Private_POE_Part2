import React from 'react';
import { sanitize } from '../utils/dompurify';
export function PaymentDrawer({ text }: { text: string }) {
  return <div dangerouslySetInnerHTML={sanitize(text)} />;
}
