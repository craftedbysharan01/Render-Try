import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ShieldCheck, Trash, Cloud, Trophy } from '@phosphor-icons/react';
import { gsap, ScrollTrigger, REDUCE, DEMO, SIGNUP, TRUST, Logo } from '../shared.jsx';
import { Words, useReveal, useMagnet, EASE, SLOW } from './util.jsx';
import { Hero, Prompt, DemoLink } from './Hero.jsx';
import { Thread } from './Thread.jsx';
import { Arch } from './Arch.jsx';
import { Parts } from './Parts.jsx';
import { Wall } from './Wall.jsx';
import './v6.css';

function Nav() {
  const ref = useRef(null);
  useEffect(() => {
    const st = ScrollTrigger.create({ start: 40, end: 'max', onToggle: s => ref.current.classList.toggle('solid', s.isActive) });
    return () => st.kill();
  }, []);
  return (
    <header className="nav" ref={ref}>
      <a href="./" className="nav-brand" aria-label="Revolte home"><Logo /></a>
      <nav aria-label="Main" className="nav-links">
        <a href="#platform">Platform</a><a href="#use-cases">Use cases</a><a href="#trust">Enterprise</a><a href="https://revolte.ai/pricing">Pricing</a><a href="https://revolte.ai/docs">Docs</a>
      </nav>
      <div className="nav-acts">
        <a href={DEMO} className="nav-demo">Book a demo</a>
        <a href={SIGNUP} className="btn btn-s" data-magnet>Start free</a>
      </div>
    </header>
  );
}

const STATEMENT = [
  ['Humans', 'k'], ['define', 'n'], ['intent.', 'k'], ['Revolte', 'k'], ['runs', 'n'], ['the', 'n'], ['lifecycle,', 'k'], ['from', 'n'], ['ticket', 'k'], ['to', 'n'], ['evidence,', 'k'],
  ['and', 'n'], ['stops', 'n'], ['once', 'n'], ['for', 'n'], ['a', 'c'], ['person', 'c'], ['to', 'c'], ['decide.', 'c'],
];
const FINAL = { n: '#5f5a55', k: '#0e0e0f', c: '#ff4a3d' };

function Statement() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray('.st-w');
      /* Starts at #8f8983, the lightest warm grey that still reads at 3:1 for large text. */
      gsap.fromTo(words, { color: '#8f8983' }, {
        color: i => FINAL[words[i].dataset.k], ease: 'none', stagger: 0.12,
        scrollTrigger: { trigger: '.st-p', start: 'top 80%', end: 'top 26%', scrub: 0.6 },
      });
      gsap.fromTo('.st-rule', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.st-p', start: 'top 80%', end: 'top 26%', scrub: 0.6 } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section className="st" ref={ref}>
      <div className="st-aside" aria-hidden="true"><span className="st-rule" /></div>
      <p className="sr">Humans define intent. Revolte runs the lifecycle, from ticket to evidence, and stops once for a person to decide.</p>
      <p className="st-p" aria-hidden="true">
        {STATEMENT.map(([w, k], i) => <span key={i} className={`st-w${w === 'decide.' ? ' it' : ''}`} data-k={k} style={{ color: FINAL[k] }}>{w}{' '}</span>)}
      </p>
    </section>
  );
}

/* Up to 8x: one cinematic moment. The digit rolls up to 8 beside the porcelain sphere. */
function Stat() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 62%', once: true } })
        .fromTo('.odo-col', { yPercent: 0 }, { yPercent: -88.889, duration: 2.2, ease: SLOW })
        .fromTo('.sx-cap, .sx-upto', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1, ease: EASE, stagger: 0.1 }, 0.5);
      gsap.fromTo('.sx-img', { scale: 1.16, yPercent: -6 }, { scale: 1.02, yPercent: 6, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo('.sx-plate', { clipPath: 'inset(12% 10% 12% 10% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 90%', end: 'top 20%', scrub: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section className="sx" ref={ref} aria-labelledby="sx-h">
      <div className="sx-plate"><img className="sx-img" src="./img/m-w-delivery.jpg" alt="" loading="lazy" /></div>
      <div className="sx-num">
        <h2 id="sx-h" className="sr">Up to 8x faster release cycles</h2>
        <p className="sx-upto" aria-hidden="true">Up to</p>
        <p className="odo" aria-hidden="true">
          <span className="odo-win"><span className="odo-col">{[0, 1, 2, 3, 4, 5, 6, 7, 8].map(d => <span key={d}>{d}</span>)}</span></span><em>x</em>
        </p>
        <p className="sx-cap" aria-hidden="true">faster release cycles</p>
        <p className="sx-note">Revolte runs the lifecycle between the ticket and the release. The sign-off still belongs to a person.</p>
      </div>
    </section>
  );
}

const TRUST_IC = [null, null, Trash, Cloud];
function Trust() {
  return (
    <section className="tr" id="trust" aria-labelledby="tr-h">
      <div className="tr-head">
        <Words text="Built to be / *reviewed*" id="tr-h" />
        <p data-rise>It runs in your cloud, keeps no code, and leaves a record of every change for your auditors.</p>
      </div>
      <div className="tg" data-rise>
        {TRUST.map(([t, d], i) => {
          const Ic = TRUST_IC[i];
          return (
            <div key={t} className="tg-c">
              <span className="tg-ic">{Ic ? <Ic size={28} weight="light" aria-hidden="true" /> : <img src={`./logos/${i === 0 ? 'aicpa.svg' : 'gdpr-1.svg'}`} alt={i === 0 ? 'AICPA SOC' : 'GDPR'} className="tg-badge" />}</span>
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
      </div>
      <div className="tr-foot" data-rise>
        <p><ShieldCheck size={18} weight="light" aria-hidden="true" />Controls, sub-processors and reports are published in the Trust Center.</p>
        <a href="https://revolte.ai/trust" className="tr-link">Read the Trust Center</a>
      </div>
    </section>
  );
}

function Final({ value, onChange }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.fn-img', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'center center', scrub: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section className="fn" ref={ref} aria-labelledby="fn-h">
      <div className="fn-plate">
        <div className="fn-media"><img className="fn-img" src="./img/m-w-hero.jpg" alt="" loading="lazy" /></div>
        <div className="fn-in">
          <Words text="Give Revolte its / first *ticket*" id="fn-h" />
          <p>Start free on one workflow. Your code stays in your cloud.</p>
          <div className="pc-wrap"><Prompt id="p-final" value={value} onChange={onChange} /></div>
          <DemoLink />
        </div>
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
          <p>Your always-on <em>Software Factory.</em></p>
          <a href={SIGNUP} className="btn" data-magnet>Start free</a>
        </div>
        {COLS.map(([h, ls]) => (
          <nav key={h} aria-label={h} className="ft-col"><h2>{h}</h2><ul>{ls.map(l => <li key={l}><a href="https://revolte.ai">{l}</a></li>)}</ul></nav>
        ))}
      </div>
      <p className="ft-legal"><span>2026 Revolte</span><span>SOC 2 Type 2</span><span>GDPR</span><span>Zero code retention</span></p>
      <div className="ft-mark" aria-hidden="true"><Logo /></div>
    </footer>
  );
}

export default function App() {
  const scope = useRef(null), heroInput = useRef(null);
  const [heroVal, setHeroVal] = useState('');
  const [finalVal, setFinalVal] = useState('');
  useReveal(scope);
  useMagnet(scope);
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
    <div ref={scope}>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero value={heroVal} onChange={setHeroVal} inputRef={heroInput} />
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
    </div>
  );
}
