import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';

const STATIONS = [
  ['📱', 'Frontend', 'the app on your phone', 'fe'],
  ['📨', 'API', 'the delivery messenger', 'api'],
  ['🧑‍🍳', 'Backend', 'the kitchen brain', 'be'],
  ['🗄️', 'Database', 'the giant notebook', 'db'],
];
// [ticket position %, which station is lit, ticket emoji, caption]
const STEPS = [
  [0, -1, '📝', 'Hungry? Tap “Place order” and follow the order ticket.'],
  [0, 0, '📝', '📱 Frontend: you tap “Order”. The app packs your order into a tiny message.'],
  [33.3, 1, '📝', '📨 API: the message flies over the internet — { "item": "Margherita", "qty": 1 }'],
  [66.6, 2, '📝', '🧑‍🍳 Backend: Is the restaurant open? ✔ Bill = ₹349 ✔ Payment worked? ✔'],
  [100, 3, '💾', '🗄️ Database: order #4821 saved — so you can see it in “Past orders” next month.'],
  [0, 0, '🍕', '🎉 Frontend: “Order placed! Arriving in 30 minutes.” All of that took under a second!'],
];

export default function OrderFlow() {
  const [step, setStep] = useState(0);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const run = () => {
    timers.current.forEach(clearTimeout);
    timers.current = STEPS.slice(1).map((_, i) => setTimeout(() => {
      setStep(i + 1);
      if (i + 1 === STEPS.length - 1) confetti({ particleCount: 140, spread: 80, origin: { y: 0.7 }, disableForReducedMotion: true });
    }, i * 1700));
  };
  const [pos, lit, emoji, caption] = STEPS[step];
  const running = step > 0 && step < STEPS.length - 1;

  return (
    <section className="section" id="order">
      <header className="sec-head" data-reveal>
        <span className="kicker">03 · Who does what</span>
        <h2>Follow a <span className="grad">pizza order</span> 🍕</h2>
        <p>Four teams work together every time you order food. Press the button and follow the ticket.</p>
      </header>

      <div className="order" data-reveal>
        <div className="track">
          <div className="track-line"><div className="track-fill" style={{ width: `${step === STEPS.length - 1 ? 100 : pos}%` }} /></div>
          <span className={`ticket ${step ? 'show' : ''}`} style={{ left: `${pos}%` }} aria-hidden="true">{emoji}</span>
          {STATIONS.map(([icon, t, d, c], i) => (
            <div key={t} className={`station ${c} ${lit === i ? 'lit' : ''}`} style={{ left: `${i * 33.3}%` }}>
              <span className="station-icon">{icon}</span>
              <b>{t}</b><small>{d}</small>
            </div>
          ))}
        </div>
        <p className="caption" aria-live="polite" key={step}>{caption}</p>
        <button className="btn btn-primary" onClick={run} disabled={running}>
          {running ? 'Cooking…' : step === STEPS.length - 1 ? 'Order again 🔁' : 'Place order 🍕'}
        </button>
      </div>
    </section>
  );
}
