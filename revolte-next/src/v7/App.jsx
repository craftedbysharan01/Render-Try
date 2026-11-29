import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ShieldCheck, Trash, Cloud, Trophy, LockKey } from '@phosphor-icons/react';
import { gsap, ScrollTrigger, REDUCE, DEMO, SIGNUP, TRUST, Logo } from '../shared.jsx';
import { Words, useReveal, EASE } from './util.jsx';
import { Hero, Logos, Prompt } from './Hero.jsx';
import { Thread } from './Thread.jsx';
import { Arch } from './Arch.jsx';
import { Parts } from './Parts.jsx';
import { Wall } from './Wall.jsx';
import './v7.css';

function Nav() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const st = ScrollTrigger.create({ start: 80, end: 'max', onToggle: s => el.classList.toggle('solid', s.isActive) });
    return () => st.kill();
  }, []);
  return (
    <header className="nav" ref={ref}>
      <div className="nav-pill">
        <a href="./" className="nav-brand" aria-label="Revolte home"><Logo /></a>
        <nav aria-label="Main" className="nav-links">
          <a href="#platform">Platform</a><a href="#use-cases">Use cases</a><a href="#trust">Enterprise</a><a href="https://revolte.ai/pricing">Pricing</a><a href="https://revolte.ai/docs">Docs</a>
        </nav>
        <div className="nav-acts">
          <a href={DEMO} className="nav-demo">Book a demo</a>
          <a href={SIGNUP} className="btn btn-s">Start free</a>
        </div>
      </div>
    </header>
  );
}

const STATEMENT = [
  ['Humans', 'k'], ['define', 'n'], ['intent.', 'k'], ['Revolte', 'k'], ['runs', 'n'], ['the', 'n'], ['lifecycle,', 'k'], ['from', 'n'], ['ticket', 'k'], ['to', 'n'], ['evidence,', 'k'],
  ['and', 'n'], ['stops', 'n'], ['once', 'n'], ['for', 'n'], ['a', 'c'], ['person', 'c'], ['to', 'c'], ['decide.', 'c'],
];
const FINAL = { n: '#a8a6a0', k: '#f2f1ee', c: '#ff4a3d' };

/* Fields' statement, inverted: each word scrubs from graphite to light as the block rises. */
function Statement() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray('.st-w');
      gsap.fromTo(words, { color: '#2b2a29' }, {
        color: i => FINAL[words[i].dataset.k], ease: 'none', stagger: 0.12,
        scrollTrigger: { trigger: '.st-p', start: 'top 82%', end: 'top 30%', scrub: 0.6 },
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

/* Up to 8x: one cinematic numeral, lit by the same rim light as the photographs, over the sphere. */
const SEGS = [['Intake', 9], ['Build', 20], ['Review queue', 26], ['Rework', 18], ['Sign-off', 12, 'gate'], ['Release', 15]];
function Stat() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.sx-img', { scale: 1.12, opacity: 0.2 }, { scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'center center', scrub: true } });
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.sx-num', start: 'top 72%', once: true } });
      tl.fromTo('.odo', { '--d': 0 }, { '--d': 8, duration: 1.8, ease: EASE })
        .fromTo('.sx-glow', { '--x': '-30%' }, { '--x': '58%', duration: 2.4, ease: 'power2.inOut' }, 0.6)
        .fromTo('.cmp-bar', { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: EASE, stagger: 0.25 }, 0.4);
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section className="sx" ref={ref} aria-labelledby="sx-h">
      <img className="sx-img" src="./img/m-b-delivery.jpg" alt="" loading="lazy" />
      <div className="sx-in">
        <div className="sx-num">
          <h2 id="sx-h" className="sr">Up to 8x faster release cycles</h2>
          <p className="sx-upto" aria-hidden="true">Up to</p>
          <p className="odo sx-glow" aria-hidden="true">
            <span className="odo-win"><span className="odo-col">{[0, 1, 2, 3, 4, 5, 6, 7, 8].map(d => <span key={d}>{d}</span>)}</span></span><span className="odo-x">x</span>
          </p>
          <p className="sx-cap" aria-hidden="true">faster release cycles</p>
        </div>
        <figure className="cmp">
          <div className="cmp-row">
            <p><span>One release cycle today</span><span className="mono">100%</span></p>
            <div className="cmp-bar">{SEGS.map(([n, w, g]) => <span key={n} style={{ flexGrow: w }} className={g}><em>{n}</em></span>)}</div>
          </div>
          <div className="cmp-row">
            <p><span>With Revolte running the lifecycle</span><span className="mono">up to 8x shorter</span></p>
            <div className="cmp-bar short">{SEGS.map(([n, w, g]) => <span key={n} style={{ flexGrow: w }} className={g} />)}</div>
          </div>
          <figcaption>Illustration of the shape of one cycle, not measured customer data. The sign-off stays with a person.</figcaption>
        </figure>
      </div>
    </section>
  );
}

/* Telemetry's enterprise grid, machined: four controls, then recognition and integrations, on one hairline lattice. */
const TRUST_IC = [null, null, Trash, Cloud];
const TRUST_IMG = ['aicpa.svg', 'gdpr-1.svg'];
function Trust() {
  return (
    <section className="tr" id="trust" aria-labelledby="tr-h">
      <div className="tr-head">
        <Words text="Built to be reviewed" id="tr-h" />
        <p>It runs in your cloud, keeps no code, and leaves a record of every change for your auditors.</p>
      </div>
      <div className="tg">
        {TRUST.map(([t, d], i) => {
          const Ic = TRUST_IC[i];
          return (
            <div key={t} className="tg-c">
              <span className="tg-ic">{Ic ? <Ic size={28} weight="light" aria-hidden="true" /> : <img src={`./logos/${TRUST_IMG[i]}`} alt="" className="tg-badge" />}</span>
              <span className="tg-pn" aria-hidden="true">C-0{i + 1}</span>
              <h3>{t}</h3><p>{d}</p>
            </div>
          );
        })}
        <div className="tg-c tg-w2">
          <span className="tg-ic"><Trophy size={28} weight="light" aria-hidden="true" /></span>
          <h3>TiE50 Global Finalist 2026</h3><p>Selected from startups worldwide.</p>
        </div>
        <div className="tg-c tg-w2">
          <span className="tg-ic"><img src="./logos/producthunt.svg" alt="" className="tg-ph" /></span>
          <h3>Product Hunt #4 Product of the Day</h3><p>Voted by the people who build software.</p>
        </div>
        <div className="tg-c tg-w2">
          <span className="tg-ic"><ShieldCheck size={28} weight="light" aria-hidden="true" /></span>
          <h3>A named person signs every change</h3><p>Approvers are set per workflow. The run cannot ship without them.</p>
        </div>
        <div className="tg-c tg-w2">
          <span className="tg-ic"><LockKey size={28} weight="light" aria-hidden="true" /></span>
          <h3>Short-lived, scoped access</h3><p>Each sandbox gets only the permissions its run needs, then they expire.</p>
        </div>
      </div>
      <a href="https://revolte.ai/trust" className="tr-link">Read the Trust Center</a>
    </section>
  );
}

function Final({ value, onChange }) {
  return (
    <section className="fn" aria-labelledby="fn-h">
      <div className="fn-plate" aria-hidden="true"><img src="./img/m-b-hero.jpg" alt="" loading="lazy" /><div className="hero-sweep" style={{ '--m': 'url(./img/m-b-hero.jpg)' }} /></div>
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
    <footer className="ft">
      <div className="ft-top">
        <div className="ft-lead">
          <p>Your always-on Software Factory.</p>
          <a href={SIGNUP} className="btn btn-go">Start free</a>
        </div>
        {COLS.map(([h, ls]) => (
          <nav key={h} aria-label={h} className="ft-col"><h2>{h}</h2><ul>{ls.map(l => <li key={l}><a href="https://revolte.ai">{l}</a></li>)}</ul></nav>
        ))}
      </div>
      <p className="ft-legal"><span>2026 Revolte. SOC 2 Type 2, GDPR, zero code retention.</span><span className="mono">RV-07, machined in your cloud</span></p>
      <div className="ft-mark" aria-hidden="true"><Logo /></div>
    </footer>
  );
}

export default function App() {
  const scope = useRef(null), heroInput = useRef(null);
  const [heroVal, setHeroVal] = useState('');
  const [finalVal, setFinalVal] = useState('');
  useReveal(scope);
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
      <main id="main" ref={scope}>
        <Hero value={heroVal} onChange={setHeroVal} inputRef={heroInput} />
        <Logos />
        <Statement />
        <Thread />
        <Arch />
        <Parts />
        <Wall onStart={startWith} />
        <Stat />
        <Trust />
        <Final value={finalVal} onChange={setFinalVal} />
      </main>
      <Footer />
    </>
  );
}
