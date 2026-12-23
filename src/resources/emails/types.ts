export interface EmailAttachment {
  /** File name shown to the recipient, e.g. "invoice.pdf". */
  filename: string;
  /** File body as a Buffer or a base64-encoded string. */
  content: Buffer | string;
  /** Optional MIME type, e.g. "application/pdf". */
  contentType?: string;
}

export interface SendEmailOptions {
  from: string;
  to: string;
  /** Addresses to copy. At most 50 recipients across to, cc and bcc. */
  cc?: string | string[];
  /** Addresses to copy without the other recipients seeing them. */
  bcc?: string | string[];
  subject: string;
  html: string;
  text?: string;
  attachments?: EmailAttachment[];
}

export interface Email {
  id: string;
  status?: string;
  from?: string;
  to?: string;
  cc?: string[];
  bcc?: string[];
  subject?: string;
  html?: string;
  text?: string;
  cost?: number;
  userId?: string;
  externalId?: string;
  deliveredAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type EmailList = Email[];
