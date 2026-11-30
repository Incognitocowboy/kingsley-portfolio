import { useRef, useState } from 'react';
import { contactTypes, links } from '../data/content';

// Messages are delivered to your inbox by Web3Forms (https://web3forms.com):
// it maps the access key below to the inbox you signed up with. The key is
// safe to be public. links.email is shown as a direct fallback.
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

type Toast = { text: string; ok: boolean } | null;

const mail = <a href={`mailto:${links.email}`}>{links.email}</a>;

export default function Contact() {
  const [type, setType] = useState(contactTypes[0]);
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<Toast>(null);

  // Success fades on its own; errors stay until dismissed or the next send.
  const timer = useRef<number>();
  const show = (t: Toast) => {
    clearTimeout(timer.current);
    setToast(t);
    if (t?.ok) timer.current = window.setTimeout(() => setToast(null), 5000);
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!ACCESS_KEY) { show({ text: 'The form isn’t working right now.', ok: false }); return; }

    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setSending(true);
    show(null);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio: ${type} request from ${data.name}`,
          from_name: 'Kingsley Portfolio',
          replyto: data.email,
          type,
          ...data,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || `HTTP ${res.status}`);
      show({ text: 'Message sent. I’ll get back to you within 48 hours.', ok: true });
      form.reset(); setType(contactTypes[0]);
    } catch {
      show({ text: 'Your message didn’t send. Try again in a moment.', ok: false });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="book">
      <div className="book reveal">
        <div>
          <h3>Let's build something that <em>slaps</em>.</h3>
          <p>Open to full-time roles, contract work and interesting side projects. Tell me what you're building and I'll get back within 48 hours.</p>
          <p className="direct">Prefer email? {mail}</p>
        </div>
        <form onSubmit={submit}>
          {/* spam honeypot: real people never fill this in */}
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} />
          <label>Name<input type="text" name="name" required placeholder="Your name" /></label>
          <label>Email<input type="email" name="email" required placeholder="you@company.com" /></label>
          <label>Company<input type="text" name="company" placeholder="Where you work" /></label>
          <div className="field" role="group" aria-labelledby="about-label">
            <span id="about-label">What's this about?</span>
            <div className="chips">
              {contactTypes.map((t) => (
                <button key={t} type="button" aria-pressed={t === type} className={`btn chip${t === type ? ' sel' : ''}`} onClick={() => setType(t)}>{t}</button>
              ))}
            </div>
          </div>
          <label>Details<textarea name="message" rows={3} required placeholder="The project, the stack, the timeline…" /></label>
          <button className="btn hotpink" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send request →'}</button>
        </form>
      </div>
      <div className={`toast${toast ? ' show' : ''}${toast && !toast.ok ? ' err' : ''}`} role={toast && !toast.ok ? 'alert' : 'status'} aria-live="polite">
        {toast && (
          <>
            <span>{toast.text}{!toast.ok && <> You can also email me at {mail}.</>}</span>
            {!toast.ok && <button type="button" className="toast-x" onClick={() => show(null)}>Dismiss</button>}
          </>
        )}
      </div>
    </section>
  );
}
