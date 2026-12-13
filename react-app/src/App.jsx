import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { motion, useScroll, useSpring } from 'motion/react';
import Hero from './sections/Hero.jsx';
import Iceberg from './sections/Iceberg.jsx';
import BuildLab from './sections/BuildLab.jsx';
import OrderFlow from './sections/OrderFlow.jsx';
import Game from './sections/Game.jsx';
import Apis from './sections/Apis.jsx';
import Journey from './sections/Journey.jsx';
import XRayLab from './sections/XRayLab.jsx';
import Mission from './sections/Mission.jsx';

const LINKS = [['#iceberg', 'Two sides'], ['#lab', 'Build'], ['#order', 'Pizza'], ['#game', 'Game'], ['#apis', 'APIs'], ['#journey', 'Journey'], ['#xray', 'X-ray']];

export default function App() {
  const [xray, setXray] = useState(false);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('theme', theme); }, [theme]);

  // Theme switch: the new theme grows as a circle from the button (View Transitions API), plain swap elsewhere.
  const toggleTheme = e => {
    const next = theme === 'dark' ? 'light' : 'dark';
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return setTheme(next);
    const b = e.currentTarget.getBoundingClientRect();
    const x = b.left + b.width / 2, y = b.top + b.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(() => {
      flushSync(() => setTheme(next));
      document.documentElement.dataset.theme = next;
    }).ready.then(() => document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 700, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: '::view-transition-new(root)' },
    ));
  };
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // Smooth scrolling (also smooths the #anchor nav links); skipped for reduced-motion users.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true });
    return () => lenis.destroy();
  }, []);

  // Fade-up reveal: any [data-reveal] element gets .in once it scrolls into view.
  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.18 });
    document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className={xray ? 'site xray' : 'site'}>
      <motion.div className="progress" style={{ scaleX: progress }} aria-hidden="true" />
      <nav className="nav">
        <a href="#top" className="nav-logo"><img src="/assets/upgrad-logo.png" alt="upGrad School of Technology" /></a>
        <div className="nav-links">{LINKS.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</div>
        <button className="theme-toggle" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
          <span className="sun-moon">{theme === 'dark' ? '🌙' : '☀️'}</span>
        </button>
        <button className="xray-toggle" aria-pressed={xray} onClick={() => setXray(x => !x)}>
          <span className="xray-dot" />X-ray {xray ? 'ON' : 'OFF'}
        </button>
      </nav>
      <main>
        <Hero onXray={() => setXray(x => !x)} xray={xray} />
        <Iceberg />
        <BuildLab />
        <OrderFlow />
        <Game />
        <Apis />
        <Journey />
        <XRayLab xray={xray} setXray={setXray} />
        <Mission />
      </main>
      <footer className="footer">
        <img src="/assets/upgrad-logo.png" alt="upGrad School of Technology" />
      </footer>
    </div>
  );
}
