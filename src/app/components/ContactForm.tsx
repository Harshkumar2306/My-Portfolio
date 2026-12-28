'use client';

import { useState, type FormEvent } from 'react';

const emailAddress = 'kumarharsh2306@gmail.com';

export default function ContactForm() {
  const [status, setStatus] = useState('');
  const [pending, setPending] = useState(false);
  const [draftURL, setDraftURL] = useState('');
  const [draftText, setDraftText] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
      website: String(data.get('website') ?? ''),
    };
    const subject = 'Portfolio inquiry from ' + payload.name;
    const body = payload.message + '\n\n— ' + payload.name + ' (' + payload.email + ')';
    setDraftText(subject + '\n\n' + body);
    setDraftURL('mailto:' + emailAddress + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body));
    setPending(true);
    setStatus('Sending…');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      });
      if (!response.ok) {
        setStatus(response.status === 503 ? 'Direct delivery is not configured. Open your email app below, or copy your message.' : 'Could not send your message. Your draft is saved here; try again or use email.');
        return;
      }
      setStatus('Message sent. Thank you for reaching out!');
      setDraftURL('');
      setDraftText('');
      form.reset();
    } catch {
      setStatus('Connection unavailable. Your draft is still here; open your email app or copy it.');
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="portfolio-contact-form">
      <div>
        <label className="label" htmlFor="contact-name">NAME</label>
        <input id="contact-name" name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className="hud-input" />
      </div>
      <div>
        <label className="label" htmlFor="contact-email">EMAIL</label>
        <input id="contact-email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@company.com" className="hud-input" />
      </div>
      <div>
        <label className="label" htmlFor="contact-message">MESSAGE</label>
        <textarea id="contact-message" name="message" required maxLength={3000} rows={4} placeholder="What are you working on?" className="hud-input" />
      </div>
      <div className="contact-trap" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" className="submit-btn" disabled={pending}>{pending ? 'SENDING…' : 'SEND MESSAGE'}</button>
      {status && <p role="status" className="body-text contact-status">{status}</p>}
      {draftURL && !pending && <div className="contact-fallback">
        <a href={draftURL} className="resume-nav-link label">OPEN EMAIL APP</a>
        <button type="button" className="resume-nav-link label" onClick={async () => {
          try { await navigator.clipboard.writeText(draftText); setStatus('Draft copied. Paste it into your email app.'); }
          catch { setStatus('Copy unavailable. Select the message in the form instead.'); }
        }}>COPY DRAFT</button>
      </div>}
      <a className="direct-email" href={'mailto:' + emailAddress}>{emailAddress}</a>
    </form>
  );
}
