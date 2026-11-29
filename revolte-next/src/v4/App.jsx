import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, REDUCE, DEMO, SIGNUP, TRUST, Logo } from '../shared.jsx';
import { Words, useReveal, EASE } from './util.jsx';
import { Hero, Prompt } from './Hero.jsx';
import { Frame } from './Frame.jsx';
import { Wheel } from './Wheel.jsx';
import { Jobs } from './Jobs.jsx';
import './v4.css';

function Nav() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const sts = [ScrollTrigger.create({ start: 120, end: 'max', onToggle: s => el.classList.toggle('solid', s.isActive) })];
    document.querySelectorAll('[data-nav="dark"]').forEach(sec => sts.push(ScrollTrigger.create({
      trigger: sec, start: 'top 36px', end: 'bottom 36px', onToggle: s => el.classList.toggle('dark', s.isActive),
    })));
    return () => sts.forEach(s => s.kill());
  }, []);
  return (
    <header className="nav" ref={ref}>
      <a href="./" className="nav-brand" aria-label="Revolte home"><Logo /></a>
      <nav aria-label="Main" className="nav-links">
        <a href="#platform">Platform</a><a href="#use-cases">Use cases</a><a href="#trust">Enterprise</a><a href="https://revolte.ai/pricing">Pricing</a><a href="https://revolte.ai/docs">Docs</a>
      </nav>
      <div className="nav-acts">
        <a href={SIGNUP} className="nav-signin">Sign in</a>
        <a href={DEMO} className="nav-demo">Book a demo</a>
        <a href={SIGNUP} className="btn btn-s">Start free</a>
      </div>
    </header>
  );
}

const STATEMENT = [
  ['Humans', 'k'], ['define', 'n'], ['intent.', 'k'], ['Revolte', 'k'], ['runs', 'n'], ['the', 'n'], ['lifecycle,', 'k'], ['from', 'n'], ['ticket', 'k'], ['to', 'n'], ['evidence,', 'k'],
  ['and', 'n'], ['stops', 'n'], ['once', 'n'], ['for', 'n'], ['a', 'c'], ['person', 'c'], ['to', 'c'], ['decide.', 'c'],
];
const FINAL = { n: '#4a4a4a', k: '#111111', c: '#ff4a3d' };

/* wonderful.ai statement: each word scrubs from light grey to ink as the block rises. */
function Statement() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray('.st-w');
      gsap.fromTo(words, { color: '#d9d9d9' }, {
        color: i => FINAL[words[i].dataset.k], ease: 'none', stagger: 0.12,
        scrollTrigger: { trigger: '.st-p', start: 'top 82%', end: 'top 28%', scrub: 0.6 },
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section className="st" ref={ref}>
      <p className="sr">Humans define intent. Revolte runs the lifecycle, from ticket to evidence, and stops once for a person to decide.</p>
      <p className="st-p" aria-hidden="true">
        {STATEMENT.map(([w, k], i) => <span key={i} className="st-w" data-k={k} style={{ color: FINAL[k] }}>{w}{' '}</span>)}
      </p>
    </section>
  );
}

/* Up to 8x: an odometer and a labelled illustration of one release cycle. */
const SEGS = [['Intake', 9], ['Build', 20], ['Review queue', 26], ['Rework', 18], ['Sign-off', 12, 'gate'], ['Release', 15]];
function Stat() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 70%', once: true } });
      tl.fromTo('.odo-col', { yPercent: 0, y: 0 }, { yPercent: -88.889, y: 0, duration: 1.6, ease: EASE })
        .fromTo('.cmp-bar', { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: EASE, stagger: 0.25 }, 0.2);
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section className="sx" ref={ref} aria-labelledby="sx-h">
      <div className="sx-card" style={{ backgroundImage: 'url(./img/f-amber.jpg)' }}>
        <div className="sx-num">
          <h2 id="sx-h" className="sr">Up to 8x faster release cycles</h2>
          <p className="sx-upto" aria-hidden="true">Up to</p>
          <p className="odo" aria-hidden="true">
            <span className="odo-win"><span className="odo-col">{[0, 1, 2, 3, 4, 5, 6, 7, 8].map(d => <span key={d}>{d}</span>)}</span></span><span>x</span>
          </p>
          <p className="sx-cap" aria-hidden="true">faster release cycles</p>
        </div>
        <figure className="cmp">
          <div className="cmp-row">
            <p>One release cycle today</p>
            <div className="cmp-bar">{SEGS.map(([n, w, g]) => <span key={n} style={{ flexGrow: w }} className={g}><em>{n}</em></span>)}</div>
          </div>
          <div className="cmp-row">
            <p>With Revolte running the lifecycle</p>
            <div className="cmp-bar short">{SEGS.map(([n, w, g]) => <span key={n} style={{ flexGrow: w }} className={g} />)}</div>
          </div>
          <figcaption>Illustration of the shape of one cycle, not measured customer data. The sign-off stays with a person.</figcaption>
        </figure>
      </div>
    </section>
  );
}

/* amperos-style theme flip: the page turns dark over ~300px of scroll. */
function Trust() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(document.documentElement, { '--bg': '#ffffff', '--fg': '#111111', '--fg2': '#575757', '--hair': 'rgba(17,17,17,.12)' },
        { '--bg': '#0a0a0a', '--fg': '#f4f4f2', '--fg2': '#a6a6a6', '--hair': 'rgba(255,255,255,.14)', ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top 95%', end: '+=300', scrub: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section className="tr" id="trust" ref={ref} data-nav="dark" aria-labelledby="tr-h">
      <div className="tr-head">
        <Words text="Built to be reviewed" id="tr-h" />
        <p>Security teams read the controls before anyone runs a workflow. Here is what they find.</p>
      </div>
      <ul className="tr-rows">
        {TRUST.map(([t, d], i) => (
          <li key={t}>
            <h3>{t}</h3><p>{d}</p>
            {i === 0 && <img src="./logos/aicpa.svg" alt="AICPA SOC" />}
            {i === 1 && <img src="./logos/gdpr-1.svg" alt="GDPR" />}
          </li>
        ))}
      </ul>
      <div className="tr-awards">
        <p><span className="mono">2026</span>TiE50 Global Finalist</p>
        <p><img src="./logos/producthunt.svg" alt="" />Product Hunt #4 Product of the Day</p>
        <a href="https://revolte.ai/trust" className="tr-link">Read the Trust Center</a>
      </div>
    </section>
  );
}

function Final({ value, onChange }) {
  return (
    <section className="fn" aria-labelledby="fn-h">
      <img className="fn-img" src="./img/f-sky.jpg" alt="" loading="lazy" />
      <div className="fn-in">
        <Words text="Give Revolte its first ticket" id="fn-h" />
        <p>Start free on one workflow. Your code stays in your cloud.</p>
        <div className="pc-wrap"><Prompt id="p-final" value={value} onChange={onChange} /></div>
        <a className="hero-demo" href={DEMO}>Book a demo</a>
      </div>
    </section>
  );
}

const COLS = [
  ['Platform', ['Overview', 'Workflows and agents', 'Harness', 'Context Management', 'IDP and Platform', 'Delivery Intelligence', 'Governance', 'Integrations']],
  ['Solutions', ['All use cases', 'Developers', 'Platform teams', 'Engineering leaders', 'Security and compliance']],
  ['Resources', ['Workflows', 'Manifesto', 'Guides', 'Blog', 'Customers', 'Changelog', 'Docs']],
  ['Company', ['About', 'Contact', 'Partners', 'Newsroom', 'Trust Center', 'Privacy', 'Terms']],
];
function Footer() {
  return (
    <footer className="ft" data-nav="dark">
      <div className="ft-top">
        <div className="ft-lead">
          <p>Your always-on Software Factory.</p>
          <a href={SIGNUP} className="btn btn-w">Start free</a>
        </div>
        {COLS.map(([h, ls]) => (
          <nav key={h} aria-label={h} className="ft-col"><h2>{h}</h2><ul>{ls.map(l => <li key={l}><a href="https://revolte.ai">{l}</a></li>)}</ul></nav>
        ))}
      </div>
      <p className="ft-legal">2026 Revolte. SOC 2 Type 2, GDPR, zero code retention.</p>
      <div className="ft-mark" aria-hidden="true"><Logo /></div>
    </footer>
  );
}

export default function App() {
  const scope = useRef(null), heroInput = useRef(null);
  const [heroVal, setHeroVal] = useState('');
  const [finalVal, setFinalVal] = useState('');
  useReveal(scope);
  useEffect(() => { const t = setTimeout(() => ScrollTrigger.refresh(), 600); return () => clearTimeout(t); }, []);
  const startWith = q => {
    setHeroVal(q);
    window.scrollTo({ top: 0, behavior: REDUCE ? 'auto' : 'smooth' });
    setTimeout(() => heroInput.current?.focus({ preventScroll: true }), REDUCE ? 0 : 700);
  };
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main" ref={scope}>
        <Hero value={heroVal} onChange={setHeroVal} inputRef={heroInput} />
        <Statement />
        <Frame />
        <Wheel />
        <Jobs onStart={startWith} />
        <Stat />
        <Trust />
        <Final value={finalVal} onChange={setFinalVal} />
      </main>
      <Footer />
    </>
  );
}
