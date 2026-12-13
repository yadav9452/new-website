import { useState } from 'react';

const TRICK = 'document.designMode = "on"';
const KEYS = ['F12', 'Ctrl + Shift + I', 'Cmd + Option + I', 'Right-click → Inspect'];
const MISSIONS = [
  ['🕵️', 'Rename the headline', 'Right-click any heading → Inspect → double-click the text and write your own news.'],
  ['🎨', 'Repaint the page', 'In the Styles panel on the right, click any colour and pick a crazy new one.'],
  ['✏️', 'Edit everything', 'Open the Console tab, paste the magic line below, press Enter — now type anywhere on the page!'],
];

function CopyLine() {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(TRICK); setDone(true); setTimeout(() => setDone(false), 1800); }
    catch { window.prompt('Copy this line:', TRICK); }
  };
  return (
    <div className="terminal">
      <div className="term-bar"><i /><i /><i /><span>Console</span></div>
      <div className="term-line"><span className="prompt">&gt;</span><span className="typed">{TRICK}</span></div>
      <button className="copy" onClick={copy}>{done ? 'Copied! ✔' : 'Copy'}</button>
    </div>
  );
}

export default function XRayLab({ xray, setXray }) {
  return (
    <section className="section" id="xray">
      <header className="sec-head" data-reveal>
        <span className="kicker">07 · Your superpower</span>
        <h2>Your browser has <span className="grad">X-ray vision</span> 🩻</h2>
        <p>Every browser hides a tool called <b>DevTools</b> that shows how any website is built. Every page is just boxes inside boxes — see for yourself:</p>
      </header>

      <div className="xray-switch-wrap" data-reveal>
        <button className="big-switch" role="switch" aria-checked={xray} onClick={() => setXray(!xray)}>
          <span className="knob" />
        </button>
        <div>
          <b>{xray ? 'X-ray is ON — scroll around! 👀' : 'Flip the switch to X-ray this whole website'}</b>
          <p>Green boxes show every element. Labels like &lt;h2&gt; and &lt;button&gt; are real HTML tag names.</p>
        </div>
      </div>

      <div className="keys" data-reveal>
        <span>Open DevTools with</span>
        {KEYS.map(k => <kbd key={k}>{k}</kbd>)}
      </div>

      <div className="mission-grid" data-reveal>
        {MISSIONS.map(([icon, t, d], i) => (
          <div key={t} className="mcard" style={{ '--d': `${i * 0.15}s` }}>
            <span className="mcard-num">{i + 1}</span>
            <span className="mcard-icon">{icon}</span>
            <h3>{t}</h3><p>{d}</p>
          </div>
        ))}
      </div>
      <div data-reveal><CopyLine /></div>
      <p className="note" data-reveal>🤫 <b>Did you just hack the website?</b> Nope! You only changed the copy on <b>your</b> screen. Press refresh and everything is back.</p>
    </section>
  );
}
