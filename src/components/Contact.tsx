import { useState, type FormEvent } from 'react';
import { FaLinkedin } from 'react-icons/fa';
import { profile } from '../content';
import ExternalLink from './ExternalLink';
import Section from './Section';

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Errors = Partial<Record<'name' | 'email' | 'message', string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  if (!String(data.get('name')).trim()) errors.name = 'Please add your name.';
  if (!EMAIL_PATTERN.test(String(data.get('email')).trim())) errors.email = 'Please use a valid email address.';
  if (!String(data.get('message')).trim()) errors.message = 'Please write a short message.';
  return errors;
}

const fieldClass =
  'w-full rounded-lg border bg-ink px-4 py-3 text-white placeholder:text-muted/60 transition focus:border-accent focus:outline-none';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus('sending');
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <Section id="contact" eyebrow="Contact" title="Let’s work together" className="bg-panel/40">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          <p>
            I’m looking for full stack roles, remote or in Addis Ababa, and I take on freelance builds through FK Labs.
          </p>
          <p>Send me a message here or reach me on LinkedIn, and I’ll get back to you.</p>
          <ExternalLink
            href={profile.linkedin}
            className="inline-flex items-center gap-2 font-bold text-white hover:text-accent"
          >
            <FaLinkedin aria-hidden /> Message me on LinkedIn
          </ExternalLink>
        </div>

        {status === 'sent' ? (
          <div className="rounded-xl border border-accent/40 bg-accent/10 p-8" role="status">
            <p className="text-xl font-bold">Thanks, your message is in.</p>
            <p className="mt-2 text-muted">I’ll reply to the email you gave as soon as I can.</p>
          </div>
        ) : (
          <form
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            noValidate
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <input type="hidden" name="form-name" value="contact" />
            <p hidden>
              <label>
                Leave this empty: <input name="bot-field" />
              </label>
            </p>

            {(['name', 'email'] as const).map((field) => (
              <div key={field}>
                <label htmlFor={field} className="mb-2 block text-sm font-medium capitalize">
                  {field}
                </label>
                <input
                  id={field}
                  name={field}
                  type={field === 'email' ? 'email' : 'text'}
                  autoComplete={field}
                  aria-invalid={Boolean(errors[field])}
                  aria-describedby={errors[field] ? `${field}-error` : undefined}
                  className={`${fieldClass} ${errors[field] ? 'border-danger' : 'border-line'}`}
                />
                {errors[field] && (
                  <p id={`${field}-error`} className="mt-1.5 text-sm text-danger">
                    {errors[field]}
                  </p>
                )}
              </div>
            ))}

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={`${fieldClass} resize-y ${errors.message ? 'border-danger' : 'border-line'}`}
              />
              {errors.message && (
                <p id="message-error" className="mt-1.5 text-sm text-danger">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="rounded-lg bg-accent px-6 py-3 font-bold text-ink transition hover:bg-white disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>

            {status === 'error' && (
              <p className="text-sm text-danger" role="alert">
                Something went wrong sending that. Please try again, or message me on LinkedIn.
              </p>
            )}
          </form>
        )}
      </div>
    </Section>
  );
}
