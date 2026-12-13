const WORDS = ['What', 'happens', 'behind', 'the', 'screen?'];
const ORBIT = ['📸', '▶️', '🍕', '🎵', '🗺️', '💬'];

export default function Hero({ onXray, xray }) {
  // spotlight follows the mouse via CSS variables
  const move = e => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <section className="hero" id="top" onMouseMove={move}>
      <div className="hero-grid-floor" aria-hidden="true" />
      <div className="aurora" aria-hidden="true"><span /><span /><span /></div>
      <div className="hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title">
            {WORDS.map((w, i) => <span key={w} className={i > 1 ? 'word grad' : 'word'} style={{ '--i': i }}>{w}</span>).flatMap((el, i) => (i ? [' ', el] : [el]))}
          </h1>
          <p className="hero-sub">You tap a heart on Instagram, a pizza shows up, a video starts playing. Let’s open up the apps you use every day and see the machinery inside.</p>
          <div className="hero-cta">
            <a href="#iceberg" className="btn btn-primary">Start the tour ↓</a>
            <button className="btn btn-ghost" onClick={onXray}>{xray ? 'Turn X-ray off' : 'Try X-ray vision 🩻'}</button>
          </div>
        </div>

        <div className="hero-stage" aria-label="A web page split into its three layers: HTML, CSS and JavaScript">
          <div className="orbit" aria-hidden="true">{ORBIT.map((e, i) => <span key={e} style={{ '--k': i }}>{e}</span>)}</div>
          <div className="browser3d">
            <div className="plane plane-html">
              <span className="plane-tag">HTML · the skeleton</span>
              <div className="wire wire-bar" /><div className="wire wire-img" /><div className="wire wire-line" /><div className="wire wire-line short" /><div className="wire wire-btn" />
            </div>
            <div className="plane plane-css">
              <span className="plane-tag">CSS · the style</span>
              <div className="css-bar"><i /><i /><i /></div>
              <div className="css-img">🏔️</div>
              <div className="css-line" /><div className="css-line short" />
              <div className="css-btn">Like</div>
            </div>
            <div className="plane plane-js">
              <span className="plane-tag">JavaScript · the action</span>
              <span className="js-cursor">👆</span><span className="js-ripple" /><span className="js-heart">❤️</span>
              <span className="js-toast">+1 like!</span>
            </div>
          </div>
          <p className="stage-hint">Hover to pull the layers apart</p>
        </div>
      </div>
      <a href="#iceberg" className="scroll-cue" aria-label="Scroll down"><span /></a>
    </section>
  );
}
