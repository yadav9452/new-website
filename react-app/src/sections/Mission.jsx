const IDEAS = ['🧱 HTML builds it', '🎨 CSS decorates it', '⚡ JavaScript makes it work', '👀 Frontend = what you see', '🧠 Backend = the hidden brain', '🗄️ Database = the memory', '💬 APIs = apps chatting', '📦 JSON = the language of data'];
const TASKS = [
  'Pick your favourite website',
  'Change its headline with Inspect — take a screenshot 📸',
  'Name one thing its backend must be doing',
  'Open an API link and find one value in its JSON',
];

export default function Mission() {
  return (
    <section className="section mission" id="mission">
      <div className="marquee" aria-label={IDEAS.join(', ')}>
        <div className="marquee-track" aria-hidden="true">{[...IDEAS, ...IDEAS].map((t, i) => <span key={i}>{t}</span>)}</div>
      </div>

      <div className="mission-card" data-reveal>
        <div className="mission-inner">
          <span className="kicker">08 · Your mission</span>
          <h2>Become a <span className="grad">Website Detective</span> 🕵️</h2>
          <ol className="task-list">
            {TASKS.map((t, i) => <li key={t} style={{ '--d': `${0.2 + i * 0.15}s` }}><span>{i + 1}</span>{t}</li>)}
          </ol>
          <p className="mission-foot">Share your most surprising find in the next class. The best detective wins bragging rights! 🏆</p>
        </div>
      </div>

      <h2 className="thanks" data-reveal><span className="grad">Thank you!</span> 🙌</h2>
    </section>
  );
}
