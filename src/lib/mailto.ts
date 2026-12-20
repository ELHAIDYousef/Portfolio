export interface MailFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * Builds a mailto: link from the contact form.
 * Every value goes through encodeURIComponent, so a visitor cannot add
 * extra fields (cc, bcc, body) or break the link with & = ? or line breaks.
 */
export function buildMailto(to: string, fields: MailFields): string {
  const subject = fields.subject.replace(/[\r\n]+/g, " ").trim();
  const body = `${fields.message}\n\n— ${fields.name} (${fields.email})`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
