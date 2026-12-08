import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(100, 'Name must be under 100 characters.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(160, 'Email must be under 160 characters.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Please enter a brief subject (at least 3 characters).')
    .max(160, 'Subject must be under 160 characters.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please include a few details in your message (at least 10 characters).')
    .max(3000, 'Message must be under 3,000 characters.'),
  botField: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export interface ContactSubmissionResult {
  ok: boolean;
  channel: 'netlify-forms' | 'error';
  message: string;
}

/**
 * Submits validated inquiries directly through Netlify Forms (with honeypot
 * protection and Netlify's server-side spam filtering enabled at deploy time).
 */
export async function submitContactForm(
  values: ContactFormValues
): Promise<ContactSubmissionResult> {
  const parsed = contactFormSchema.safeParse(values);
  if (!parsed.success) {
    return {
      ok: false,
      channel: 'error',
      message: parsed.error.issues[0]?.message || 'Please review the form fields and try again.',
    };
  }

  // Honeypot spam trap
  if (values.botField && values.botField.trim().length > 0) {
    return {
      ok: true,
      channel: 'netlify-forms',
      message: 'Thank you. Your message has been received.',
    };
  }

  try {
    const body = new URLSearchParams({
      'form-name': 'contact',
      'bot-field': '',
      name: parsed.data.name,
      email: parsed.data.email,
      subject: parsed.data.subject,
      message: parsed.data.message,
    }).toString();

    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });

    if (res.ok) {
      return {
        ok: true,
        channel: 'netlify-forms',
        message: `Thank you, ${parsed.data.name}. Your message has been submitted and John Kyle will get back to you at ${parsed.data.email}.`,
      };
    }
  } catch {
    // Network or local dev error
  }

  return {
    ok: false,
    channel: 'error',
    message:
      'Unable to reach the form endpoint right now. Please email johnkyle.lastimosa99@gmail.com directly.',
  };
}
