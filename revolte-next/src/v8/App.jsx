import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger, REDUCE, DEMO, SIGNUP, Logo } from '../shared.jsx';
import { Hero, Prompt, Horizon } from './Hero.jsx';
import { Fig1 } from './Fig1.jsx';
import { Fig2 } from './Fig2.jsx';
import { Fig3 } from './Fig3.jsx';
import { Fig4 } from './Fig4.jsx';
import { Fig5 } from './Fig5.jsx';
import { ESSAYS, COLS } from './data.js';
import './v8.css';

function Nav() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const sts = [ScrollTrigger.create({ start: 80, end: 'max', onToggle: s => el.classList.toggle('solid', s.isActive) })];
    document.querySelectorAll('[data-nav="dark"]').forEach(sec => sts.push(ScrollTrigger.create({
      trigger: sec, start: 'top 32px', end: 'bottom 32px', onToggle: s => el.classList.toggle('dark', s.isActive),
    })));
    return () => sts.forEach(s => s.kill());
  }, []);
  return (
    <header className="nav dark" ref={ref}>
      <div className="nav-in">
        <a href="./" className="nav-brand" aria-label="Revolte home"><Logo /></a>
        <nav aria-label="Main" className="nav-links">
          <a href="#fig-3">Platform</a><a href="#fig-5">Workflows</a><a href="#trust">Enterprise</a><a href="https://revolte.ai/pricing">Pricing</a><a href="https://revolte.ai/docs">Docs</a>
        </nav>
        <div className="nav-acts">
          <a href={DEMO} className="nav-demo">Book a demo</a>
          <a href={SIGNUP} className="btn btn-s">Start free</a>
        </div>
      </div>
    </header>
  );
}

/* The one place the page teaches at length, so it is set like a book: Zodiak, a narrow measure, no boxes. */
function Reading() {
  return (
    <section className="rr" aria-labelledby="rr-h">
      <div className="wrap rr-in">
        <header>
          <h2 id="rr-h">Why we build it this way</h2>
          <p>Three decisions we would make again, and the reasoning behind each one.</p>
        </header>
        <ol>
          {ESSAYS.map(([t, body]) => (
            <li key={t}>
              <h3>{t}</h3>
              <p>{body}</p>
              <a href="https://revolte.ai/blog" aria-label={`Read the essay: ${t}`}>Read the essay</a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section className="tr paper" id="trust" aria-labelledby="tr-h">
      <div className="wrap">
        <div className="tr-head">
          <h2 id="tr-h">The short version for your security team</h2>
          <a href="https://revolte.ai/trust">Read the Trust Center</a>
        </div>
        <ul className="tr-row">
          <li><img src="./logos/aicpa.svg" alt="" /><h3>SOC 2 Type 2</h3><p>Independently audited controls.</p></li>
          <li><img src="./logos/gdpr-1.svg" alt="" /><h3>GDPR</h3><p>Data handling published in the Trust Center.</p></li>
          <li><h3>Zero code retention</h3><p>Your code is read to do the work, then not kept.</p></li>
          <li><h3>Bring your own cloud</h3><p>Agents run in your cloud, close to your code.</p></li>
        </ul>
        <p className="tr-aw">TiE50 Global Finalist 2026<span aria-hidden="true" />Product Hunt #4 Product of the Day</p>
      </div>
    </section>
  );
}

function Closing({ value, onChange }) {
  return (
    <section className="cl" data-nav="dark" aria-labelledby="cl-h">
      <div className="cl-in">
        <h2 id="cl-h">Give Revolte its first ticket</h2>
        <div className="pc-wrap"><Prompt id="p-final" value={value} onChange={onChange} /></div>
        <a className="hero-demo" href={DEMO}>Book a demo</a>
      </div>
      <Horizon compact />
    </section>
  );
}

function Footer() {
  return (
    <footer className="ft" data-nav="dark">
      <div className="wrap">
        <div className="ft-top">
          <div className="ft-lead">
            <p>Your always-on Software Factory</p>
            <a href={SIGNUP} className="btn btn-w">Start free</a>
          </div>
          {COLS.map(([h, ls]) => (
            <nav key={h} aria-label={h} className="ft-col"><h2>{h}</h2><ul>{ls.map(l => <li key={l}><a href="https://revolte.ai">{l}</a></li>)}</ul></nav>
          ))}
        </div>
        <p className="ft-legal"><span>2026 Revolte</span><span>SOC 2 Type 2, GDPR, zero code retention, bring your own cloud</span></p>
        <div className="ft-mark" aria-hidden="true"><Logo /></div>
      </div>
    </footer>
  );
}

export default function App() {
  const heroInput = useRef(null);
  const [heroVal, setHeroVal] = useState('');
  const [finalVal, setFinalVal] = useState('');
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => clearTimeout(t);
  }, []);
  const startWith = q => {
    setHeroVal(q);
    window.scrollTo({ top: 0, behavior: REDUCE ? 'auto' : 'smooth' });
    setTimeout(() => heroInput.current?.focus({ preventScroll: true }), REDUCE ? 0 : 900);
  };
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero value={heroVal} onChange={setHeroVal} inputRef={heroInput} />
        <div className="paper">
          <Fig1 />
          <Fig2 />
          <Fig3 />
          <Fig4 />
          <Fig5 onStart={startWith} />
        </div>
        <Reading />
        <Trust />
        <Closing value={finalVal} onChange={setFinalVal} />
      </main>
      <Footer />
    </>
  );
}
