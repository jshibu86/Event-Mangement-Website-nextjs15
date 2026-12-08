'use client';

import { useState, type FormEvent } from 'react';
import { API_URL } from '@/lib/config';

type Errors = Record<string, string[]>;
type State =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent' }
  | { kind: 'error'; message: string; fields: Errors };

export function ContactForm() {
  const [state, setState] = useState<State>({ kind: 'idle' });

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ kind: 'sending' });

    // Plain JSON; the phone number is optional and left out when empty.
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    if (!data.phone?.trim()) delete data.phone;
    if (!data.subject?.trim()) delete data.subject;

    try {
      const res = await fetch(`${API_URL}/api/v1/site/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        form.reset();
        setState({ kind: 'sent' });
        return;
      }

      if (res.status === 422) {
        const body = (await res.json()) as { errors?: Errors };
        setState({ kind: 'error', message: 'Please check the highlighted fields.', fields: body.errors ?? {} });
      } else if (res.status === 429) {
        setState({ kind: 'error', message: 'Too many messages in a short time. Please try again in a few minutes.', fields: {} });
      } else {
        setState({ kind: 'error', message: 'Something went wrong on our side. Please try again, or call us.', fields: {} });
      }
    } catch {
      setState({ kind: 'error', message: 'Could not reach the server. Check your internet connection and try again.', fields: {} });
    }
  }

  if (state.kind === 'sent') {
    return (
      <div className="card p-8 text-center" role="status">
        <div aria-hidden="true" className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-2xl text-emerald-700">✓</div>
        <h2 className="text-2xl font-semibold">Thank you, we got your message</h2>
        <p className="mt-2 text-muted">Our team will reply to your email soon.</p>
        <button type="button" className="btn btn-outline mt-6" onClick={() => setState({ kind: 'idle' })}>
          Send another message
        </button>
      </div>
    );
  }

  const fields = state.kind === 'error' ? state.fields : {};
  const err = (name: string) => fields[name]?.[0];
  const sending = state.kind === 'sending';

  const input = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement>, hint?: string) => (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-semibold">
        {label}
        {hint && <span className="ml-1 font-normal text-muted">({hint})</span>}
      </label>
      <input
        id={name}
        name={name}
        className="field"
        aria-invalid={err(name) ? true : undefined}
        aria-describedby={err(name) ? `${name}-error` : undefined}
        {...props}
      />
      {err(name) && <p id={`${name}-error`} className="mt-1 text-sm text-orange-700">{err(name)}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="card space-y-5 p-6 sm:p-8">
      {state.kind === 'error' && (
        <p role="alert" className="rounded-xl bg-orange-50 px-4 py-3 text-sm font-semibold text-orange-800">{state.message}</p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {input('name', 'Your name', { type: 'text', required: true, autoComplete: 'name', maxLength: 120 })}
        {input('email', 'Email', { type: 'email', required: true, autoComplete: 'email', maxLength: 190 })}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {input('phone', 'Mobile number', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', maxLength: 25, placeholder: '+91 98765 43210' }, 'optional')}
        {input('subject', 'Subject', { type: 'text', maxLength: 150, placeholder: 'Wedding, birthday, corporate…' }, 'optional')}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">How can we help?</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          minLength={10}
          maxLength={3000}
          className="field resize-y"
          placeholder="Tell us the date, place and what you have in mind."
          aria-invalid={err('message') ? true : undefined}
          aria-describedby={err('message') ? 'message-error' : undefined}
        />
        {err('message') && <p id="message-error" className="mt-1 text-sm text-orange-700">{err('message')}</p>}
      </div>

      {/* Honeypot: hidden from people, bots fill it in and Laravel drops the message. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button type="submit" className="btn btn-primary w-full sm:w-auto disabled:opacity-60" disabled={sending}>
        {sending ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
