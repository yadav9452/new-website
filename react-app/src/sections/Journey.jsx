import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

/* Mini looping animations shown on the back of each card. They only play while the card is flipped. */
const TapScene = () => (
  <div className="sc sc-tap">
    <div className="sc-search"><span className="sc-typed">football boots</span><span className="sc-go">🔍</span></div>
    <span className="sc-ring" /><span className="sc-finger">👆</span>
  </div>
);
const PackScene = () => (
  <div className="sc sc-pack">
    <span className="sc-word w1">football</span><span className="sc-word w2">boots</span>
    <span className="sc-box">📦</span>
    <code className="sc-label">{'{ "search": "football boots" }'}</code>
  </div>
);
const DnsScene = () => (
  <div className="sc sc-dns">
    <div className="sc-contacts">
      <div className="sc-list">
        <div>👩 Mom</div><div>🧑 Best friend</div><div>🏫 School</div>
        <div className="hit">🛒 shop.com → 142.250.1.1</div><div>⚽ Coach</div>
      </div>
    </div>
    <span className="sc-mag">🔍</span>
  </div>
);
const NetScene = () => (
  <div className="sc sc-net">
    <div className="sc-route"><span>📱</span><div className="sc-wire"><span className="sc-pkt">🔒</span></div><span>🖥️</span></div>
    <code className="sc-scramble"><span className="plain">football boots</span><span className="secret">x9#@!k$2&amp;q%z</span></code>
  </div>
);
const CheckScene = () => (
  <div className="sc sc-check">
    <span className="sc-brain">🧠</span>
    <ul>{['Are you logged in?', 'Are you allowed?', 'Does the request make sense?'].map((t, i) => (
      <li key={t} style={{ '--d': `${0.4 + i * 0.7}s` }}>{t} <b>✔</b></li>
    ))}</ul>
  </div>
);
const DbScene = () => (
  <div className="sc sc-db">
    {[['🧦 Socks', 0], ['⚽ Football boots · Nike', 1], ['🎒 School bag', 0], ['⚽ Football boots · Puma', 1], ['🧢 Cap', 0]].map(([t, hit], i) => (
      <div key={t} className={hit ? 'row hit' : 'row'} style={{ '--d': `${0.3 + i * 0.45}s` }}>{t}</div>
    ))}
    <span className="sc-scan" />
  </div>
);
const BackScene = () => (
  <div className="sc sc-net sc-return">
    <div className="sc-route"><span>📱</span><div className="sc-wire"><span className="sc-pkt">📦</span></div><span>🖥️</span></div>
    <pre className="sc-json">{'[ "Nike boots ₹2,499",\n  "Puma boots ₹1,999" ]'}</pre>
  </div>
);
const ScreenScene = () => (
  <div className="sc sc-screen">
    {['⚽ Nike boots · ₹2,499', '⚽ Puma boots · ₹1,999', '⚽ Adidas boots · ₹2,199'].map((t, i) => (
      <div key={t} className="res" style={{ '--d': `${0.6 + i * 0.5}s` }}><span>{t}</span></div>
    ))}
  </div>
);

const STEPS = [
  ['👆', 'You tap “Search”', 'You type “football boots” and tap the button.', 'fe', TapScene, 'Your fingers do the first job!'],
  ['📱', 'The app packs your question', 'JavaScript grabs your words and wraps them in a request.', 'fe', PackScene, 'Your words get packed into a tiny parcel of data.'],
  ['📖', 'It finds the address', 'Like looking up a friend in your contacts, the browser finds the server’s address.', 'net', DnsScene, 'Every website has a number address. This lookup is called DNS.'],
  ['🔒', 'It flies across the internet — locked', 'Your request travels through cables and Wi-Fi, scrambled so nobody can read it.', 'net', NetScene, 'Scrambled on the way (HTTPS), so nobody in between can read it.'],
  ['🧠', 'The server checks', 'Who are you? Are you allowed? What exactly are you looking for?', 'be', CheckScene, 'The backend is like a security guard and a brain in one.'],
  ['🗄️', 'The database searches', 'It digs through millions of products and finds the matches.', 'db', DbScene, 'Millions of rows searched in a blink.'],
  ['📦', 'The answer flies back as JSON', 'A neat package of results travels all the way back.', 'api', BackScene, 'The response travels back as JSON.'],
  ['✨', 'Your screen updates', 'JavaScript drops the results onto the page. Done — in under a second!', 'fe', ScreenScene, 'Results pop onto your screen. Done!'],
];

export default function Journey() {
  const ref = useRef(null);
  const [open, setOpen] = useState([]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 55%'] });
  // the track is as tall as the rail, so y: 0%→100% moves the packet top→bottom using only transforms
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const toggle = i => setOpen(o => (o.includes(i) ? o.filter(x => x !== i) : [...o, i]));

  return (
    <section className="section" id="journey">
      <header className="sec-head" data-reveal>
        <span className="kicker">06 · One tap</span>
        <h2>The amazing journey of <span className="grad">one tap</span></h2>
        <p>Scroll slowly and ride along with your request 📦. <b>Tap any card to flip it</b> and watch that step happen.</p>
      </header>
      <div className="timeline" ref={ref}>
        <div className="tl-rail" aria-hidden="true">
          <motion.div className="tl-fill" style={{ scaleY: scrollYProgress }} />
          <motion.div className="tl-track" style={{ y }}><span className="tl-packet">📦</span></motion.div>
        </div>
        {STEPS.map(([icon, t, d, c, Scene, caption], i) => (
          <div key={t} className={`tl-step ${i % 2 ? 'right' : 'left'}`} data-reveal>
            <button className={`tl-flip ${c} ${open.includes(i) ? 'flipped' : ''}`} onClick={() => toggle(i)}
              aria-pressed={open.includes(i)} aria-label={`Step ${i + 1}: ${t}. ${open.includes(i) ? caption : 'Tap to see it happen.'}`}>
              <span className="tl-flip-inner">
                <span className="tl-face tl-card front-face">
                  <span className="tl-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="tl-icon">{icon}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                  <small className="tl-hint">Tap to see it happen ↻</small>
                </span>
                <span className="tl-face tl-card back-face" aria-hidden="true">
                  <Scene />
                  <small className="tl-caption">{caption}</small>
                </span>
              </span>
            </button>
          </div>
        ))}
      </div>
      <p className="big-quote" data-reveal>⚡ 8 steps. Thousands of kilometres. <span className="grad">Less than one second.</span></p>
    </section>
  );
}
