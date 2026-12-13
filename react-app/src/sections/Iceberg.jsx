const DEEP = [
  ['📨', 'API', 'the messenger that carries data up and down', 'api'],
  ['🧠', 'Server (Backend)', 'decides which posts you see and checks your password', 'be'],
  ['🗄️', 'Database', 'remembers every photo, like and comment — forever', 'db'],
];

export default function Iceberg() {
  return (
    <section className="section" id="iceberg">
      <header className="sec-head" data-reveal>
        <span className="kicker">01 · Two sides</span>
        <h2>Every app is an <span className="grad">iceberg</span></h2>
        <p>What you see on your screen is just the tip. The biggest part works quietly underwater, on computers far away.</p>
      </header>

      <div className="ice-scene" data-reveal>
        <div className="sky"><span className="sun" /></div>
        <div className="ice-tip" />
        <span className="ice-label">👀 Frontend — what you see &amp; tap</span>
        <div className="sea">
          <div className="wave w1" /><div className="wave w2" />
          <div className="ice-body" />
          <span className="fish f1">🐟</span><span className="fish f2">🐠</span>
          <ul className="deep-list">
            {DEEP.map(([icon, t, d, c], i) => (
              <li key={t} className={`deep ${c}`} style={{ '--d': `${0.5 + i * 0.35}s` }}>
                <span className="deep-icon">{icon}</span>
                <span><b>{t}</b><br />{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
