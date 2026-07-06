export default function Hero({ user, onCta }) {
  return (
    <header className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <p className="shloka">
            यथा शिखा मयूराणां नागानां मणयो यथा ।<br />
            तद्वद् वेदाङ्गशास्त्राणां ज्योतिषं मूर्धनि स्थितम् ॥
            <small>As the crest to the peacock, so is Jyotish the crown of the Vedangas</small>
          </p>
          <h1>The planets keep their schedule.<br /><em>Read it before you decide.</em></h1>
          <p className="hero-sub">
            Pandit Sanoj Pathak offers traditional Vedic guidance for the decisions that matter:
            marriage, career, family, and the timing of what comes next. Kundli prepared and read
            by hand, not by software alone.
          </p>
          <div className="hero-cta">
            <button className="btn solid" onClick={onCta}>Book a consultation</button>
            <span className="hero-phone">Call or WhatsApp <b>+91&nbsp;80131&nbsp;49084</b></span>
          </div>
          <div className="hero-tags">
            <div><div className="k">कुण्डली</div><div className="v">Kundli making</div></div>
            <div><div className="k">विवाह</div><div className="v">Marriage matching</div></div>
            <div><div className="k">पूजा</div><div className="v">Puja &amp; anushthan</div></div>
            <div><div className="k">काल</div><div className="v">Muhurat selection</div></div>
          </div>
          {user && (
            <div className="member-note">
              {user.isAdmin
                ? 'Namaste Panditji. Your customer dashboard is ready — open it from the top right.'
                : `Namaste ${user.name}. Your details have been shared with Panditji. He will contact you on ${user.phone}.`}
            </div>
          )}
        </div>

        <figure className="portrait">
          <img src={`${import.meta.env.BASE_URL}panditji.jpeg`} alt="Pandit Sanoj Pathak" />
          <figcaption>
            <span className="p-name">Pandit Sanoj Pathak</span>
            <span className="p-role">Vedic Astrologer · ज्योतिषाचार्य</span>
          </figcaption>
        </figure>
      </div>
    </header>
  );
}
