import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';

const CARDS = [
  ['✍️', 'Typing a caption before you post', 'Frontend', 'fe', 'It happens right on your phone — nothing is sent yet.'],
  ['🙅', 'Saying “this username is already taken”', 'Backend', 'be', 'The server has to check with everyone else’s accounts.'],
  ['🎵', 'Remembering your playlists for years', 'Database', 'db', 'Saved safely, even if you lose your phone.'],
  ['⏩', 'Playing a video at 2× speed', 'Frontend', 'fe', 'Your phone’s player does it — the video file doesn’t change.'],
  ['🔥', 'Deciding if your streak is still alive', 'Backend', 'be', 'Only the server can be trusted to count fairly.'],
  ['📝', 'Keeping your exam results safe', 'Database', 'db', 'Stored records that must never get lost.'],
];

export default function Game() {
  const [flipped, setFlipped] = useState([]);
  const flip = i => setFlipped(f => (f.includes(i) ? f.filter(x => x !== i) : [...f, i]));
  useEffect(() => {
    if (flipped.length === CARDS.length) confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 }, disableForReducedMotion: true });
  }, [flipped.length]);
  return (
    <section className="section" id="game">
      <header className="sec-head" data-reveal>
        <span className="kicker">04 · Game time</span>
        <h2>Frontend, Backend or <span className="grad">Database?</span></h2>
        <p>Shout your answer first, then tap the card to flip it. Flip all six for a surprise! 🎉</p>
      </header>
      <div className="flip-grid" data-reveal>
        {CARDS.map(([icon, q, a, c, why], i) => (
          <button key={q} className={`flip ${flipped.includes(i) ? 'flipped' : ''}`} style={{ '--d': `${i * 0.08}s` }}
            onClick={() => flip(i)} aria-label={flipped.includes(i) ? `${q}: ${a}. ${why}` : `${q}. Tap to reveal the answer`}>
            <span className="flip-inner">
              <span className="flip-face front"><span className="flip-icon">{icon}</span><b>{q}</b><small>Tap to flip ↻</small></span>
              <span className={`flip-face back ${c}`}><span className="flip-answer">{a}</span><small>{why}</small></span>
            </span>
          </button>
        ))}
      </div>
      <div className="score" aria-live="polite">{flipped.length} / {CARDS.length} flipped</div>
    </section>
  );
}
