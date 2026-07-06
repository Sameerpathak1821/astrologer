import { useState } from 'react';
import { api, saveSession } from '../api.js';
import { consultLink } from '../whatsapp.js';

const SERVICES = [
  'Kundli making',
  'Marriage / Kundli Milan',
  'Puja & Anushthan',
  'Muhurat',
  'General consultation'
];

export default function AuthModal({ mode, onClose, onAuth, setMode }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: SERVICES[0], password: '' });
  const [msg, setMsg] = useState(null);      // {text, ok}
  const [waLink, setWaLink] = useState(null); // WhatsApp link shown after signup
  const [busy, setBusy] = useState(false);

  const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }));

  const submit = async () => {
    setMsg(null);
    setBusy(true);
    try {
      const result = mode === 'signup'
        ? await api.signup(form)
        : await api.login({ phone: form.phone, password: form.password });
      saveSession(result);
      if (mode === 'signup' && !result.user.isAdmin) {
        // Account is saved on the server; now offer to send the request
        // straight to Panditji's WhatsApp with details pre-filled.
        const link = consultLink(form);
        setWaLink(link);
        setMsg({ text: 'Account created. Send your request to Panditji on WhatsApp:', ok: true });
        onAuth(result.user, { keepOpen: true });
      } else {
        setMsg({ text: 'Logged in.', ok: true });
        setTimeout(() => onAuth(result.user), 700);
      }
    } catch (err) {
      setMsg({ text: err.message, ok: false });
    }
    setBusy(false);
  };

  return (
    <div className="veil open" role="dialog" aria-modal="true" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal">
        <button className="close" onClick={onClose} aria-label="Close">×</button>

        {waLink ? (
          <>
            <h3>Almost done</h3>
            <p className="sub">Your account is created. One tap sends your details to Panditji's WhatsApp. He replies on your number.</p>
            <a className="btn solid wa-btn" href={waLink} target="_blank" rel="noopener noreferrer">
              Send request on WhatsApp
            </a>
            <button className="btn ghost" style={{ width: '100%', marginTop: 10 }} onClick={onClose}>
              Skip, he can see my details on the dashboard
            </button>
          </>
        ) : (
          <>
            {mode === 'login' ? (
              <>
                <h3>Welcome back</h3>
                <p className="sub">Log in with your phone number.</p>
              </>
            ) : (
              <>
                <h3>Create your account</h3>
                <p className="sub">Your details go to Panditji, and you can message him on WhatsApp right after.</p>
              </>
            )}

            {mode === 'signup' && (
              <div className="field">
                <label htmlFor="name">Full name</label>
                <input id="name" type="text" value={form.name} onChange={set('name')} autoComplete="name" />
              </div>
            )}

            <div className="field">
              <label htmlFor="phone">Phone number</label>
              <input id="phone" type="tel" value={form.phone} onChange={set('phone')} placeholder="10-digit mobile" autoComplete="tel" />
            </div>

            {mode === 'signup' && (
              <>
                <div className="field">
                  <label htmlFor="email">Email (optional)</label>
                  <input id="email" type="email" value={form.email} onChange={set('email')} autoComplete="email" />
                </div>
                <div className="field">
                  <label htmlFor="service">Interested in</label>
                  <select id="service" value={form.service} onChange={set('service')}>
                    {SERVICES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </>
            )}

            <div className="field">
              <label htmlFor="password">Password</label>
              <input id="password" type="password" value={form.password} onChange={set('password')}
                placeholder={mode === 'signup' ? 'Min 4 characters' : ''}
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                onKeyDown={e => e.key === 'Enter' && submit()} />
            </div>

            <button className="btn solid" onClick={submit} disabled={busy}>
              {busy ? 'Please wait…' : mode === 'signup' ? 'Sign up' : 'Log in'}
            </button>

            {msg && <div className={`msg ${msg.ok ? 'ok' : 'err'}`}>{msg.text}</div>}

            <div className="swap">
              {mode === 'login'
                ? <>New here? <a onClick={() => setMode('signup')}>Create an account</a></>
                : <>Already have an account? <a onClick={() => setMode('login')}>Log in</a></>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
