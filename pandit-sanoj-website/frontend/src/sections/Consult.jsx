import { consultLink, PANDIT_WHATSAPP } from '../whatsapp.js';

export default function Consult({ user, onCta }) {
  const link = user
    ? consultLink({ name: user.name, phone: user.phone, service: 'General consultation' })
    : `https://wa.me/${PANDIT_WHATSAPP}`;

  return (
    <section id="consult" className="consult">
      <div className="wrap">
        <div className="eyebrow">परामर्श</div>
        <h2>Book a consultation</h2>
        <div className="big-phone">+91 80131 49084</div>
        <p>Call or WhatsApp with your birth details, or create an account and your request reaches Panditji directly.</p>
        {user ? (
          <a className="btn solid" href={link} target="_blank" rel="noopener noreferrer">
            Message Panditji on WhatsApp
          </a>
        ) : (
          <button className="btn solid" onClick={onCta}>Create account &amp; send request</button>
        )}
      </div>
    </section>
  );
}
