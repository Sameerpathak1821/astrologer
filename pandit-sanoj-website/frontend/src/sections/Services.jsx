const SERVICES = [
  {
    glyph: 'जन्म', title: 'Kundli Nirman', hint: 'Detailed horoscope',
    body: 'Complete janam kundli prepared from your birth date, time, and place. Planetary positions, dashas, yogas, and doshas explained in plain language, with a written summary you can keep.'
  },
  {
    glyph: 'विवाह', title: 'Kundli Milan', hint: 'Marriage & compatibility',
    body: 'Guna Milan and full chart matching for marriage proposals. Mangal dosha checked honestly, remedies suggested only where the tradition actually prescribes them. Doubts about an existing match are welcome too.'
  },
  {
    glyph: 'पूजा', title: 'Puja & Anushthan', hint: 'Rituals & remedies',
    body: 'Graha shanti, Satyanarayan katha, griha pravesh, navagraha puja, and remedial anushthans performed with proper vidhi. At your home or arranged at a temple, in Delhi NCR and online.'
  },
  {
    glyph: 'काल', title: 'Muhurat', hint: 'Auspicious timing',
    body: 'Auspicious timing for weddings, engagements, griha pravesh, business openings, and vehicle purchase. The right work at the wrong hour rarely goes as planned. Timing is the cheapest remedy there is.'
  }
];

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <div className="eyebrow">सेवाएँ</div>
        <h2>Services</h2>
        <p className="lede">
          Every consultation begins with your birth details and ends with something practical.
          No vague reassurance, no fear. What the chart says, what it does not, and what can
          reasonably be done.
        </p>
        <div className="svc-grid">
          {SERVICES.map(s => (
            <div className="svc" key={s.title}>
              <span className="glyph">{s.glyph}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <div className="hint">{s.hint}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
