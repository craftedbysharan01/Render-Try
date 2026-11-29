import { useLayoutEffect, useRef } from 'react';
import { Trash, Cloud, Trophy } from '@phosphor-icons/react';
import { SIGNUP, DEMO, CUSTOMERS, TRUST, Logo } from '../shared.jsx';
import Prompt from './Prompt.jsx';
import HeroChart from './HeroChart.jsx';
import Island from './Island.jsx';
import Chapters from './Chapters.jsx';
import RunScrub from './RunScrub.jsx';
import Mosaic from './Mosaic.jsx';
import { gsap, ScrollTrigger, REDUCED } from './motion.js';
import './v3.css';

function Nav() {
  return (
    <header className="nav">
      <div className="nav-in">
        <a href="./" className="nav-brand" aria-label="Revolte home"><Logo /></a>
        <nav aria-label="Main" className="nav-links">
          <a href="#">Platform</a><a href="#">Solutions</a><a href="#">Workflows</a><a href="#">Pricing</a><a href="#">Enterprise</a><a href="#">Docs</a>
        </nav>
        <div className="nav-act">
          <a href="https://console.revolte.ai/auth/signin" className="nav-sign">Sign in</a>
          <a href={DEMO} className="btn btn-s nav-demo">Book a demo</a>
          <a href={SIGNUP} className="btn btn-p">Start free</a>
        </div>
      </div>
    </header>
  );
}

function logoSrc(f) { return f === 'DCB.svg' ? 'dcb-white.png' : f; }

function Hero() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (REDUCED()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-in]', { opacity: 0, filter: 'blur(3px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'tele', stagger: 0.1, clearProps: 'filter' });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section className="hero" ref={ref} aria-labelledby="hero-h">
      <div className="wrap hero-in">
        <p className="hero-cat" data-in>The AI SDLC Platform for engineering teams</p>
        <h1 id="hero-h" data-in>Your always-on Software Factory</h1>
        <p className="hero-sub" data-in>Hand it a ticket. It plans, builds, tests and ships, and stops once for your sign-off.</p>
        <div className="hero-prompt" data-in><Prompt id="hero-prompt" /></div>
        <a href={DEMO} className="btn btn-s hero-demo" data-in>Book a demo</a>
      </div>
      <div className="wrap hero-chart"><HeroChart /></div>
      <div className="wrap">
        <ul className="logos" aria-label="Teams that run on Revolte">
          {CUSTOMERS.slice(0, 6).map(([f, n]) => (
            <li key={f}><img src={`./logos/${logoSrc(f)}`} alt={n} className={f === 'DCB.svg' ? 'raster' : undefined} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const TRUST_ICONS = [null, null, Trash, Cloud];
const TRUST_IMG = ['aicpa.svg', 'gdpr-1.svg'];
function Trust() {
  return (
    <section className="trust" aria-labelledby="trust-h">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="trust-h" data-reveal>Built to be reviewed</h2>
          <p data-reveal>It runs in your cloud, keeps no code, and leaves a record of every change for your auditors.</p>
        </div>
        <div className="tg" data-reveal>
          {TRUST.map(([t, d], i) => {
            const Ic = TRUST_ICONS[i];
            return (
              <div key={t} className="tg-c">
                <span className="tg-ic">{Ic ? <Ic size={26} weight="light" aria-hidden="true" /> : <img src={`./logos/${TRUST_IMG[i]}`} alt="" className="tg-badge" />}</span>
                <b>{t}</b><span>{d}</span>
              </div>
            );
          })}
          <div className="tg-c tg-w2">
            <span className="tg-ic"><Trophy size={26} weight="light" aria-hidden="true" /></span>
            <b>TiE50 Global Finalist 2026</b><span>Selected from startups worldwide.</span>
          </div>
          <div className="tg-c tg-w2">
            <span className="tg-ic"><img src="./logos/producthunt.svg" alt="" className="tg-ph" /></span>
            <b>Product Hunt #4 Product of the Day</b><span>Voted by the people who build software.</span>
          </div>
          <div className="tg-c tg-w2 tg-int">
            <span className="tg-ic tg-logos"><img src="./logos/jira.svg" alt="Jira" /><img src="./logos/github.svg" alt="GitHub" /><img src="./logos/figma.svg" alt="Figma" /></span>
            <b>Jira, GitHub and Figma native</b><span>Runs start from the ticket, the issue or the frame your team already uses.</span>
          </div>
          <div className="tg-c tg-w2 tg-int">
            <span className="tg-ic tg-logos"><img src="./logos/mcp.svg" alt="" className="tg-mcp" /></span>
            <b>Everything else through MCP</b><span>Connect any tool that speaks the Model Context Protocol.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    ['Platform', ['Overview', 'Workflows', 'Harness', 'Governance', 'Integrations']],
    ['Solutions', ['Use cases', 'Developers', 'Platform teams', 'Engineering leaders']],
    ['Resources', ['Docs', 'Manifesto', 'Customers', 'Changelog', 'Trust Center']],
    ['Company', ['About', 'Contact', 'Partners', 'Newsroom']],
  ];
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-cols">
          {cols.map(([h, ls]) => (
            <nav key={h} aria-label={h}><b>{h}</b>{ls.map(l => <a key={l} href="#">{l}</a>)}</nav>
          ))}
        </div>
        <p className="foot-legal">2026 Revolte. SOC 2 Type 2, GDPR, zero code retention.</p>
      </div>
      <div className="foot-mark" aria-hidden="true"><Logo /></div>
    </footer>
  );
}

export default function App() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (REDUCED()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach(el => { if (el.getBoundingClientRect().top > innerHeight) gsap.set(el, { opacity: 0, filter: 'blur(3px)' }); });
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%', once: true,
        onEnter: els => gsap.to(els, { opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'tele', stagger: 0.1, clearProps: 'filter' }),
      });
    }, ref);
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => { clearTimeout(t); ctx.revert(); };
  }, []);
  return (
    <div className="v3" ref={ref}>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Island />
        <Chapters />
        <RunScrub />
        <Trust />
        <Mosaic />
      </main>
      <Footer />
    </div>
  );
}
