export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="about-grid">
          <div>
            <div className="eyebrow">परिचय</div>
            <h2>About Pandit Sanoj Pathak</h2>
            <p>
              Astrology has survived every technology invented to replace it, mostly because the
              questions it answers have not changed. Whom to marry, when to begin, what to do when
              a good plan keeps failing. These are old questions, and they deserve an old
              discipline, practiced carefully.
            </p>
            <p>
              Pandit Sanoj Pathak works in the classical Vedic tradition: the kundli is calculated
              precisely, but the reading is done by a person who has seen thousands of charts and
              knows the difference between what a yoga promises and what a life delivers.
              Consultations are unhurried, confidential, and honest, including when the honest
              answer is that no remedy is needed at all.
            </p>
            <p>Available for consultations in person and over phone or video, and for pujas at your residence.</p>
          </div>
          <dl className="cred">
            <img className="cred-photo" src={`${import.meta.env.BASE_URL}panditji.jpeg`} alt="Pandit Sanoj Pathak" />
            <dt>Name</dt><dd>Pandit Sanoj Pathak</dd>
            <dt>Practice</dt><dd>Vedic astrology, kundli &amp; muhurat, puja and anushthan</dd>
            <dt>Consultations</dt><dd>In person · Phone · Video</dd>
            <dt>Languages</dt><dd>Hindi · English</dd>
            <dt>Phone / WhatsApp</dt><dd>+91 80131 49084</dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
