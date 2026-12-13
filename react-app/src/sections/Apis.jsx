import { useState } from 'react';

// Colour JSON like a code editor: keys, strings, numbers, booleans.
function Json({ value }) {
  const text = JSON.stringify(value, null, 2);
  const parts = text.split(/("(?:\\.|[^"\\])*"(?:\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?)/g);
  return (
    <pre className="json">
      {parts.map((p, i) => {
        if (i % 2 === 0) return p;
        const cls = p.endsWith(':') ? 'k' : p.startsWith('"') ? 's' : /true|false|null/.test(p) ? 'b' : 'n';
        return <span key={i} className={cls}>{p}</span>;
      })}
    </pre>
  );
}

const CITIES = { Delhi: [28.61, 77.21], Mumbai: [19.08, 72.88], Pune: [18.52, 73.86], Bengaluru: [12.97, 77.59], Kolkata: [22.57, 88.36] };

function useApi() {
  const [state, setState] = useState({ loading: false, data: null, error: '' });
  const call = async (url, pick = j => j) => {
    setState(s => ({ ...s, loading: true, error: '' }));
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error(`status ${r.status}`);
      setState({ loading: false, data: pick(await r.json()), error: '' });
    } catch (e) {
      setState({ loading: false, data: null, error: `The request failed (${e.message}). Check the internet and try again.` });
    }
  };
  return [state, call];
}

export default function Apis() {
  const [dog, callDog] = useApi();
  const [weather, callWeather] = useApi();
  const [imgReady, setImgReady] = useState(false);

  const askDog = () => { setImgReady(false); callDog('https://dog.ceo/api/breeds/image/random'); };
  const askWeather = city => {
    const [lat, lon] = CITIES[city];
    callWeather(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m`,
      j => ({ city, temperature: j.current.temperature_2m, wind_kmh: j.current.wind_speed_10m, time: j.current.time }));
  };

  return (
    <section className="section" id="apis">
      <header className="sec-head" data-reveal>
        <span className="kicker">05 · APIs</span>
        <h2>An API is <span className="grad">two apps chatting</span></h2>
        <p>Apps don’t do everything themselves. They ask other apps for help — using an API. Here’s what that chat looks like:</p>
      </header>

      <div className="chat-wrap" data-reveal>
        <div className="phone-chat">
          <div className="chat-top">🌦️ Weather app  ⇄  🖥️ Weather server</div>
          <div className="bubble me" style={{ '--d': '0.3s' }}>Hi! What’s the temperature in Pune right now? <em>← request</em></div>
          <div className="bubble them typing" style={{ '--d': '1.1s' }}><i /><i /><i /></div>
          <div className="bubble them" style={{ '--d': '2.4s' }}>Here you go! <em>← response</em>
            <Json value={{ city: 'Pune', temperature: 27, sunny: true }} />
          </div>
          <div className="bubble me" style={{ '--d': '3.4s' }}>Thanks! <em>(shows “27°C ☀️” on your screen)</em></div>
        </div>
        <div className="api-facts">
          <div className="fact"><b>❓ The question</b> is called a <mark>request</mark>.</div>
          <div className="fact"><b>📦 The answer</b> is called a <mark>response</mark>.</div>
          <div className="fact"><b>🔤 The answer is written in JSON</b> — simple <code>"name": value</code> pairs that every app can read.</div>
          <div className="fact"><b>📲 You use APIs all day:</b> “Sign in with Google”, UPI, live cricket scores, maps in cab apps.</div>
        </div>
      </div>

      <h3 className="sub-title" data-reveal>🧪 Your turn — call a <span className="grad">real API</span>, live</h3>
      <div className="play-grid" data-reveal>
        <div className="play-card">
          <div className="play-head"><span>🐶 Random Dog API</span><code>GET dog.ceo/api/breeds/image/random</code></div>
          <button className="btn btn-primary" onClick={askDog} disabled={dog.loading}>{dog.loading ? 'Asking…' : 'Send request 🚀'}</button>
          {dog.loading && <div className="shimmer" />}
          {dog.data && <>
            <Json value={dog.data} />
            <img src={dog.data.message} alt="A random dog sent by the API" className={`dog ${imgReady ? 'ready' : ''}`} onLoad={() => setImgReady(true)} />
          </>}
          {dog.error && <p className="api-error" role="alert">⚠️ {dog.error}</p>}
        </div>
        <div className="play-card">
          <div className="play-head"><span>🌡️ Weather API</span><code>GET api.open-meteo.com/v1/forecast</code></div>
          <div className="city-row">
            {Object.keys(CITIES).map(c => <button key={c} className="pill-btn" onClick={() => askWeather(c)} disabled={weather.loading}>{c}</button>)}
          </div>
          {weather.loading && <div className="shimmer" />}
          {weather.data && <>
            <div className="temp">{weather.data.temperature}°C <small>in {weather.data.city}</small></div>
            <Json value={weather.data} />
          </>}
          {weather.error && <p className="api-error" role="alert">⚠️ {weather.error}</p>}
        </div>
      </div>
    </section>
  );
}
