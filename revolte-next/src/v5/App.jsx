import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Cloud, EyeSlash } from '@phosphor-icons/react';
import { ScrollTrigger, REDUCE, DEMO, SIGNUP, CUSTOMERS, USE_CASES, Logo, ProductScreen } from '../shared.jsx';
import { Prompt, HeadIcon } from './bits.jsx';
import Thread from './Thread.jsx';
import Hub from './Hub.jsx';
import './v5.css';

const RECENT = [
  ['Fix PAY-482 duplicate charges', 'Fix PAY-482: a retried card capture charges the customer twice'],
  ['Upgrade Spring Boot to 3.3', 'Upgrade Spring Boot to 3.3 across every payments service'],
  ['Fix flaky checkout tests', 'Find and fix the flaky tests in the checkout suite'],
  ['Weekly dependency audit', 'Audit dependencies in every repository and fix what is outdated'],
];

/* One realistic request per job, in the words an engineer would use. */
const ASKS = [
  'Turn epic PAY-12 into stories with cost and risk written down',
  'Build the saved cards story from the Figma file and raise a pull request',
  'Write integration tests for the refunds service and keep them current',
  'Fix every critical CVE in payments-api before Friday',
  'Move the billing service from Java 11 to Java 21, with proof nothing changed',
  'Roll the new logging library out to all 40 repositories in waves',
  'Triage last night’s checkout latency incident against the live code',
  'Assess the billing monolith and rank what to fix first',
];

function Nav() {
  return (
    <header className="nav">
      <div className="nav-in">
        <a href="./" className="nav-brand" aria-label="Revolte home"><Logo /></a>
        <nav aria-label="Main" className="nav-links">
          <a href="#platform">Platform</a><a href="#ask">Solutions</a><a href="#thread">Workflows</a><a href="#">Pricing</a><a href="#proof">Enterprise</a><a href="#">Docs</a>
        </nav>
        <div className="nav-acts">
          <a href={SIGNUP} className="nav-sign">Sign in</a>
          <a href={DEMO} className="btn sec-btn sm">Book a demo</a>
          <a href={SIGNUP} className="btn pri sm">Start free</a>
        </div>
      </div>
    </header>
  );
}

function Logos() {
  return (
    <ul className="logos" aria-label="Teams using Revolte">
      {CUSTOMERS.slice(0, 6).map(([f, n]) => (
        <li key={f}>{f === 'DCB.svg' ? <img src="./logos/dcb-white.png" alt={n} className="inv" /> : <img src={`./logos/${f}`} alt={n} />}</li>
      ))}
    </ul>
  );
}

export default function App() {
  const [val, setVal] = useState('');
  const [dock, setDock] = useState(false);
  const heroF = useRef(null), dockF = useRef(null), finalF = useRef(null);
  const heroBox = useRef(null), finalBox = useRef(null);
  const state = useRef({ heroGone: false, finalOn: false });

  /* The docked prompt shows once the hero prompt has scrolled away, and hides while the final prompt is in view. */
  useEffect(() => {
    const s = state.current;
    const upd = () => setDock(s.heroGone && !s.finalOn);
    const a = new IntersectionObserver(([e]) => { s.heroGone = !e.isIntersecting && e.boundingClientRect.top < 0; upd(); });
    const b = new IntersectionObserver(([e]) => { s.finalOn = e.isIntersecting; upd(); });
    a.observe(heroBox.current); b.observe(finalBox.current);
    return () => { a.disconnect(); b.disconnect(); };
  }, []);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('mo', !REDUCE);
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    const cyc = document.querySelector('.cyc');
    const st = REDUCE ? null : ScrollTrigger.create({ trigger: cyc, start: 'top 85%', onEnter: () => cyc.classList.add('in'), onLeaveBack: () => cyc.classList.remove('in') });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => { clearTimeout(t); st?.kill(); };
  }, []);

  /* Put a request into whichever prompt is in reach, and focus it. */
  const ask = q => {
    setVal(q);
    const s = state.current;
    const f = s.finalOn ? finalF.current : s.heroGone ? dockF.current : heroF.current;
    requestAnimationFrame(() => { f?.focus({ preventScroll: true }); f?.setSelectionRange(q.length, q.length); });
  };

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">
        {/* Hero */}
        <section className="hero" aria-labelledby="hero-h">
          <p className="cat e1">The AI SDLC Platform for engineering teams</p>
          <h1 id="hero-h" className="e2">Your always-on Software Factory</h1>
          <p className="sub e3">Describe the work. Revolte runs the lifecycle and stops once for a named person to sign off.</p>
          <div className="hero-box e4" ref={heroBox}>
            <Prompt id="p-hero" val={val} setVal={setVal} ref={heroF}>
              <span className="pr-src" aria-hidden="true">
                <img src="./logos/jira.svg" alt="" /><img src="./logos/github.svg" alt="" className="inv" /><img src="./logos/figma.svg" alt="" />
                <em>Jira, GitHub and Figma</em>
              </span>
            </Prompt>
            <div className="recent">
              <span className="recent-l" id="recent-l">Recent tasks</span>
              <ul aria-labelledby="recent-l">
                {RECENT.map(([short, full]) => (
                  <li key={short}><button type="button" onClick={() => ask(full)}>{short}</button></li>
                ))}
              </ul>
            </div>
          </div>
          <a href={DEMO} className="hero-demo e5">Book a demo</a>
          <div className="hero-proof e5"><Logos /></div>
        </section>

        <Thread />

        <Hub />

        {/* Jobs */}
        <section className="sec ask" id="ask" aria-labelledby="ask-h">
          <div className="wrap">
            <header className="sec-head">
              <h2 id="ask-h">Ask it anything <HeadIcon src="i-flask.png" /> you would ask your team</h2>
              <p>One request for each job Revolte does. Pick one to put it in the prompt.</p>
            </header>
            <ul className="asks">
              {USE_CASES.map(([job, , n], i) => (
                <li key={job}>
                  <button type="button" onClick={() => ask(ASKS[i])}>
                    <span className="a-job">{job}<em>{n} workflows</em></span>
                    <span className="a-q">{ASKS[i]}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* The one product screen */}
        <section className="sec screen" aria-labelledby="screen-h">
          <div className="wrap">
            <h2 id="screen-h" className="screen-h">This is where every thread starts.</h2>
            <div className="frame">
              <ProductScreen name="home" progress={0} label="The Revolte console start screen, asking what Revolte should work on" />
            </div>
          </div>
        </section>

        {/* Proof */}
        <section className="sec proof" id="proof" aria-labelledby="proof-h">
          <div className="wrap proof-g">
            <div className="stat">
              <h2 id="proof-h">Up to 8x faster release cycles</h2>
              <figure className="cyc">
                <div className="cyc-row">
                  <span className="cyc-l">Without Revolte</span>
                  <span className="cyc-t one"><i /></span>
                  <span className="cyc-v">1 release</span>
                </div>
                <div className="cyc-row">
                  <span className="cyc-l">With Revolte</span>
                  <span className="cyc-t eight">{Array.from({ length: 8 }, (_, k) => <i key={k} style={{ '--k': k }} />)}</span>
                  <span className="cyc-v">up to 8</span>
                </div>
                <figcaption>Illustration of the claim over the same period, not measured customer data.</figcaption>
              </figure>
            </div>
            <div className="trust">
              <h3>Built to be reviewed</h3>
              <ul>
                <li><img src="./logos/aicpa.svg" alt="" /><b>SOC 2 Type 2</b><span>Independently audited controls</span></li>
                <li><img src="./logos/gdpr-1.svg" alt="" /><b>GDPR</b><span>Data handling published in the Trust Center</span></li>
                <li><span className="ti"><EyeSlash size={20} /></span><b>Zero code retention</b><span>Code is read to do the work, then not kept</span></li>
                <li><span className="ti"><Cloud size={20} /></span><b>Bring your own cloud</b><span>Agents run in your cloud, next to your code</span></li>
              </ul>
              <p className="awards"><span><img src="./logos/producthunt.svg" alt="" />Product Hunt, #4 Product of the Day</span><span>TiE50 Global Finalist 2026</span></p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="sec final" aria-labelledby="final-h">
          <div className="wrap final-in">
            <h2 id="final-h">What should Revolte work on first?</h2>
            <div className="final-box" ref={finalBox}>
              <Prompt id="p-final" val={val} setVal={setVal} variant="final" ref={finalF} />
            </div>
            <a href={DEMO} className="hero-demo">Book a demo</a>
          </div>
        </section>
      </main>

      <div className={`dock ${dock ? 'on' : ''}`} inert={!dock} aria-hidden={!dock}>
        <Prompt id="p-dock" val={val} setVal={setVal} variant="dock" ghost={false} ref={dockF} />
      </div>

      <footer className="foot">
        <div className="wrap foot-g">
          <p className="foot-l">Your always-on Software Factory.</p>
          <nav aria-label="Footer" className="foot-n">
            <a href="#platform">Platform</a><a href="#ask">Use cases</a><a href="#thread">Workflows</a><a href="#">Pricing</a><a href="#">Trust Center</a><a href="#">Docs</a><a href={DEMO}>Contact</a>
          </nav>
          <p className="foot-legal">2026 Revolte. SOC 2 Type 2, GDPR, zero code retention.</p>
        </div>
        <div className="foot-mark" aria-hidden="true"><Logo /></div>
      </footer>
    </>
  );
}
