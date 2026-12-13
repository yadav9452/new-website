import { useState } from 'react';

const STAGES = [
  { key: 'html', label: 'HTML', icon: '🧱', color: 'var(--api)', title: 'Step 1 · HTML gives the content',
    text: 'Just the words, the picture and the button. No colours, no design — like the walls of a house before painting.',
    code: '<h2>Priya Sharma</h2>\n<p>Class 10 · loves football</p>\n<button>Follow</button>' },
  { key: 'css', label: '+ CSS', icon: '🎨', color: 'var(--db)', title: 'Step 2 · CSS makes it beautiful',
    text: 'Same content — now with colours, round corners, shadows and a layout. This is the paint and furniture.',
    code: '.card {\n  background: linear-gradient(purple, pink);\n  border-radius: 24px;\n  box-shadow: 0 20px 40px #0006;\n}' },
  { key: 'js', label: '+ JavaScript', icon: '⚡', color: 'var(--amber)', title: 'Step 3 · JavaScript makes it work',
    text: 'Now the button really does something. Go on, click Follow on the card!',
    code: 'button.onclick = () => {\n  followers = followers + 1;\n  button.text = "Following ✓";\n};' },
];

export default function BuildLab() {
  const [stage, setStage] = useState(0);
  const [following, setFollowing] = useState(false);
  const s = STAGES[stage];
  return (
    <section className="section" id="lab">
      <header className="sec-head" data-reveal>
        <span className="kicker">02 · The three languages</span>
        <h2>Build a web page in <span className="grad">3 clicks</span></h2>
        <p>Every page you’ve ever seen is made of three languages working together. Press the buttons and watch.</p>
      </header>

      <div className="lab" data-reveal>
        <div className="lab-tabs" role="tablist">
          {STAGES.map((t, i) => (
            <button key={t.key} role="tab" aria-selected={stage === i} className="lab-tab" style={{ '--c': t.color }}
              onClick={() => { setStage(i); setFollowing(false); }}>{t.icon} {t.label}</button>
          ))}
        </div>
        <div className="lab-body">
          <div className="lab-preview">
            <div className={`profile stage-${s.key}`}>
              <div className="profile-pic">⚽</div>
              <h3>Priya Sharma</h3>
              <p>Class 10 · loves football</p>
              <p className="followers" key={following}>{following ? 129 : 128} followers</p>
              <button onClick={() => stage === 2 && setFollowing(f => !f)}>{following ? 'Following ✓' : 'Follow'}</button>
            </div>
          </div>
          <div className="lab-explain" key={s.key}>
            <h3 style={{ color: s.color }}>{s.title}</h3>
            <p>{s.text}</p>
            <pre className="code-window"><span className="dots"><i /><i /><i /></span>{s.code}</pre>
          </div>
        </div>
        <div className="house-strip">
          <span>🏠 Think of a house:</span>
          <span className={stage >= 0 ? 'on' : ''}>🧱 HTML = walls</span>
          <span className={stage >= 1 ? 'on' : ''}>🎨 CSS = paint</span>
          <span className={stage >= 2 ? 'on' : ''}>💡 JavaScript = electricity</span>
        </div>
      </div>
    </section>
  );
}
