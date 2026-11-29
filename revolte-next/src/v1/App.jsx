import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUp, Check, List } from '@phosphor-icons/react';
import { gsap, ScrollTrigger, REDUCE, DEMO, SIGNUP, CUSTOMERS, COMPONENTS, Logo, ProductScreen } from '../shared.jsx';
import { LINE, toSignup } from '../common.jsx';
import { DemoPrompt, Suggestions } from './Demo.jsx';
import { Chaos } from './Chaos.jsx';
import { Receipt } from './Receipt.jsx';
import { Words } from './util.jsx';
import './v1.css';

const EASE = 'cubic-bezier(.22,1,.36,1)';

/* The one reveal on the page: headings sharpen in word by word as they enter. Content stays visible if this never runs. */
function useWordReveal(scope) {
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-words]').forEach(el => {
        const words = el.querySelectorAll('.w');
        ScrollTrigger.create({
          trigger: el, start: 'top 90%', once: true,
          onEnter: () => gsap.fromTo(words, { opacity: 0, y: 16, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, ease: EASE, stagger: 0.04, clearProps: 'filter,transform' }),
        });
      });
    }, scope);
    return () => ctx.revert();
  }, []);
}

function Nav() {
  return (
    <header className="v1-nav">
      <a href="#top" className="v1-nav-logo" aria-label="Revolte home"><Logo /></a>
      <nav aria-label="Main" className="v1-nav-links">
        <a href="#platform">Platform</a><a href="#line">Use cases</a><a href="#run">Workflows</a><a href="#">Pricing</a><a href="#">Docs</a>
      </nav>
      <div className="v1-nav-act">
        <a href="https://console.revolte.ai/auth/signin" className="v1-nav-sign">Sign in</a>
        <a href={DEMO} className="v1-btn v1-btn-ghost v1-nav-demo">Book a demo</a>
        <a href={SIGNUP} className="v1-btn v1-btn-solid">Start free</a>
      </div>
    </header>
  );
}

function CustomerRow() {
  return (
    <ul className="v1-logos" aria-label="Teams using Revolte">
      {CUSTOMERS.slice(0, 6).map(([f, n]) => (
        <li key={f}><img src={`./logos/${f === 'DCB.svg' ? 'dcb-white.png' : f}`} alt={n} className={f === 'DCB.svg' ? 'raster' : ''} /></li>
      ))}
    </ul>
  );
}

function Hero() {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: EASE } });
      tl.fromTo('.v1-h1 .w', { opacity: 0, y: 16, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, stagger: 0.04, clearProps: 'filter,transform' })
        .fromTo('.v1-hero-sup', { opacity: 0, y: 12, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, stagger: 0.1, clearProps: 'filter,transform' }, 0.35)
        .fromTo('.v1-stage', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, clearProps: 'transform' }, 0.9)
        .fromTo('.v1-hero-trust', { opacity: 0 }, { opacity: 1, duration: 0.7 }, 1.3);
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section className="v1-hero" ref={root} id="top">
      <Words as="h1" className="v1-h1" reveal={false}>Your always-on Software Factory</Words>
      <p className="v1-cat v1-hero-sup">The AI SDLC Platform for engineering teams</p>
      <p className="v1-sub v1-hero-sup">Describe the work. Revolte plans, builds, tests and secures it, then stops for a person to sign off.</p>
      <div className="v1-stage" id="hero-prompt">
        <DemoPrompt />
        <Suggestions />
      </div>
      <div className="v1-hero-trust">
        <p className="v1-rollout">Rolling out to a team? <a href={DEMO}>Book a demo</a></p>
        <CustomerRow />
      </div>
    </section>
  );
}

/* A compact prompt docked at the bottom once the hero prompt has scrolled away; hidden again at the closing prompt. */
function Dock() {
  const [show, setShow] = useState(false);
  const [val, setVal] = useState('');
  useEffect(() => {
    const hero = document.getElementById('hero-prompt');
    const end = document.getElementById('cta-prompt');
    const st = { past: false, end: false, focus: false };
    const upd = () => setShow(st.past && !st.end && !st.focus);
    const onFocus = e => { st.focus = e.detail; upd(); };
    window.addEventListener('v1-focus', onFocus);
    const a = new IntersectionObserver(([e]) => { st.past = !e.isIntersecting && e.boundingClientRect.top < 0; upd(); });
    const b = new IntersectionObserver(([e]) => { st.end = e.isIntersecting || e.boundingClientRect.top < 0; upd(); });
    hero && a.observe(hero); end && b.observe(end);
    return () => { a.disconnect(); b.disconnect(); window.removeEventListener('v1-focus', onFocus); };
  }, []);
  return (
    <form className={`v1-dock${show ? ' on' : ''}`} onSubmit={e => { e.preventDefault(); toSignup(val.trim() || 'Fix PAY-482: a retried card capture charges the customer twice'); }} aria-hidden={!show} inert={!show ? '' : undefined}>
      <label className="sr" htmlFor="v1-dock-in">Describe the work for Revolte</label>
      <input id="v1-dock-in" type="text" autoComplete="off" value={val} onChange={e => setVal(e.target.value)} placeholder="Give Revolte a ticket" />
      <button type="submit" className="v1-dock-go">Start free<ArrowUp size={14} weight="bold" /></button>
    </form>
  );
}

/* The one full product screen. The frame opens with scroll while the screen inside holds still. */
const CALLOUTS = [
  ['The plan comes first', 'It reads the ticket and the code, then writes down what it will do.', { left: '71.6%', top: '29%' }],
  ['Agents work in sandboxes', 'Each agent gets scoped access to one branch, for one run.', { left: '71.6%', top: '15.5%' }],
  ['A person signs off', 'Nothing merges until Meera approves the diff, the tests and the scan.', { left: '71.6%', top: '65%' }],
];
function Frame() {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const el = root.current;
      el.classList.add('pop-wait');
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el.querySelector('.v1-frame-pin'), start: 'top top', end: '+=150%', pin: true, scrub: 0.6, invalidateOnRefresh: true,
          onUpdate: self => el.classList.toggle('pop', self.progress > 0.78),
          onToggle: self => window.dispatchEvent(new CustomEvent('v1-focus', { detail: self.isActive })),
        },
      });
      const win = el.querySelector('.v1-frame-win');
      const head = el.querySelector('.v1-head');
      const top0 = () => head.offsetTop + head.offsetHeight + 36;
      tl.fromTo(win, { width: '52vw', top: top0 }, { width: '92vw', top: 84, ease: 'power2.out', duration: 0.78 })
        .fromTo(el.querySelector('.v1-frame-inner'), { scale: 1.1 }, { scale: 1, ease: 'power2.out', duration: 0.78 }, 0)
        .fromTo(head, { opacity: 1, y: 0 }, { opacity: 0, y: -40, ease: 'power1.out', duration: 0.28 }, 0)
        .to({}, { duration: 0.22 });
      return () => el.classList.remove('pop-wait', 'pop');
    });
    return () => mm.revert();
  }, []);
  return (
    <section className="v1-frame" ref={root} id="run">
      <div className="v1-frame-pin">
        <div className="v1-head v1-head-c">
          <Words>One run, from ticket to sign-off</Words>
          <p>Every step is planned, sandboxed, tested and logged. It stops once, for a named person.</p>
        </div>
        <div className="v1-frame-win">
          <div className="v1-frame-inner">
            <ProductScreen name="run" progress={0.55} live label="Revolte run view: the PAY-482 fix with its plan, four agent lanes and a sign-off step" />
            {CALLOUTS.map(([h], i) => <span key={h} className="v1-mark" style={{ ...CALLOUTS[i][2], '--d': `${i * 90}ms` }} aria-hidden="true">{i + 1}</span>)}
          </div>
        </div>
        <ol className="v1-callouts">
          {CALLOUTS.map(([h, p], i) => (
            <li key={h} style={{ '--d': `${i * 90 + 60}ms` }}><span className="v1-num" aria-hidden="true">{i + 1}</span><div><h3>{h}</h3><p>{p}</p></div></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* Small diagrams for the platform tiles: drawn, not screenshots. */
const DIAG = {
  'Workflows and agents': (
    <svg viewBox="0 0 220 64" aria-hidden="true"><g className="dg-l"><path d="M24 32h40M104 32h28M168 20h28M168 44h28M150 32v-12h18M150 32v12h18" /></g>
      <g className="dg-n"><rect x="4" y="22" width="20" height="20" rx="5" /><rect x="64" y="22" width="40" height="20" rx="5" /><rect x="132" y="22" width="18" height="20" rx="5" /><rect x="196" y="10" width="20" height="20" rx="5" /><rect x="196" y="34" width="20" height="20" rx="5" /></g></svg>
  ),
  Harness: (
    <svg viewBox="0 0 220 64" aria-hidden="true"><g className="dg-l"><rect x="6" y="8" width="62" height="48" rx="8" strokeDasharray="3 4" /><rect x="79" y="8" width="62" height="48" rx="8" strokeDasharray="3 4" /><rect x="152" y="8" width="62" height="48" rx="8" strokeDasharray="3 4" /></g>
      <g className="dg-n"><circle cx="37" cy="32" r="7" /><circle cx="110" cy="32" r="7" /><circle cx="183" cy="32" r="7" /></g></svg>
  ),
  'Context Management': (
    <svg viewBox="0 0 220 64" aria-hidden="true"><g className="dg-l"><path d="M110 32 40 14M110 32 40 50M110 32l70-18M110 32l70 18M110 32V6M40 14l-28 18M180 50l28-12" /></g>
      <g className="dg-n"><circle cx="110" cy="32" r="8" /><circle cx="40" cy="14" r="5" /><circle cx="40" cy="50" r="5" /><circle cx="180" cy="14" r="5" /><circle cx="180" cy="50" r="5" /><circle cx="110" cy="6" r="4" /><circle cx="12" cy="32" r="4" /><circle cx="208" cy="38" r="4" /></g></svg>
  ),
  'IDP and Platform': (
    <svg viewBox="0 0 220 64" aria-hidden="true"><g className="dg-l"><rect x="20" y="6" width="180" height="52" rx="8" /><path d="M20 20h180" /></g>
      <g className="dg-n"><rect x="30" y="28" width="48" height="22" rx="4" /><rect x="86" y="28" width="48" height="22" rx="4" /><rect x="142" y="28" width="48" height="22" rx="4" /></g></svg>
  ),
  'Delivery Intelligence': (
    <svg viewBox="0 0 220 64" aria-hidden="true"><g className="dg-l"><path d="M6 58h208" /></g>
      <g className="dg-n">{[30, 22, 26, 16, 18, 10, 12, 6].map((h, i) => <rect key={i} x={10 + i * 26} y={h} width="14" height={58 - h} rx="3" />)}</g></svg>
  ),
};
const ICON = { 'Workflows and agents': 'rv-agentic-workflow.svg', Harness: 'rv-harness.svg', 'Context Management': 'rv-context.svg', 'IDP and Platform': 'rv-idp.svg', 'Delivery Intelligence': 'rv-delivery-intelligence.svg', Governance: 'rv-review-release.svg' };

function Corners() { return <span className="v1-corners" aria-hidden="true"><i /><i /><i /><i /></span>; }

function Platform() {
  const parts = COMPONENTS.filter(c => c[0] !== 'Governance');
  const gov = COMPONENTS.find(c => c[0] === 'Governance');
  return (
    <section className="v1-plat" id="platform">
      <div className="v1-head">
        <Words>What the factory is made of</Words>
        <p>Five parts do the work. Governance wraps every one of them, so each run has an owner, a gate and a record.</p>
      </div>
      <div className="v1-gov">
        <ul className="v1-tiles">
          {parts.map(([name, desc], i) => (
            <li key={name} className={i === 0 ? 'wide' : ''}>
              <a href="#" className="v1-tile">
                <Corners />
                <span className="v1-tile-top"><img src={`./logos/${ICON[name]}`} alt="" /><h3>{name}</h3></span>
                <span className="v1-tile-d">{desc}</span>
                <span className="v1-diag">{DIAG[name]}</span>
              </a>
            </li>
          ))}
        </ul>
        <a href="#" className="v1-tile v1-tile-gov">
          <Corners />
          <span className="v1-tile-top"><img src={`./logos/${ICON.Governance}`} alt="" /><h3>{gov[0]}</h3></span>
          <span className="v1-tile-d">{gov[1]}</span>
          <span className="v1-govline" aria-hidden="true">
            {LINE.map(([n]) => <span key={n} className={n === 'Sign-off' ? 'g' : ''}>{n}</span>)}
          </span>
        </a>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section className="v1-trust">
      <div className="v1-head">
        <Words>Built to pass your security review</Words>
        <p>Revolte reads your code to do the work, in your cloud if you want it there, and keeps a record of every decision.</p>
      </div>
      <dl className="v1-trust-list">
        <div><dt><img src="./logos/aicpa.svg" alt="" />SOC 2 Type 2</dt><dd>Controls audited by an independent firm.</dd></div>
        <div><dt><img src="./logos/gdpr-1.svg" alt="" />GDPR</dt><dd>Data handling published in the Trust Center.</dd></div>
        <div><dt><span className="v1-glyph" aria-hidden="true">0</span>Zero code retention</dt><dd>Code is read for the run, then not kept.</dd></div>
        <div><dt><span className="v1-glyph" aria-hidden="true"><img src="./logos/aws-runon.svg" alt="" /></span>Bring your own cloud</dt><dd>Agents run in your AWS or Google Cloud account.</dd></div>
      </dl>
      <div className="v1-awards">
        <span>TiE50 Global Finalist 2026</span>
        <span><img src="./logos/producthunt.svg" alt="" />Product Hunt #4 Product of the Day</span>
        <a href="#">Visit the Trust Center</a>
      </div>
    </section>
  );
}

/* Closing prompt, with artefacts and results converging on it from both sides. */
const MOSAIC = [
  [['PAY-482', 'Closed on evidence'], ['Tests', '214 passed'], ['Re-scan', 'No new findings'], ['Deploy', 'Staging, 09:04']],
  [['Sign-off', 'Waiting for Meera O.', 'gate'], ['Upgrade', '7 services on Spring Boot 3.3'], ['PR #1842', 'Merged'], ['Context', '2,184 files read']],
  [['CVE-2024-38816', 'Fixed and verified'], ['Sandbox', 'r-3214, scoped to one branch'], ['Evidence', 'Filed to the ticket'], ['Checkout v4', 'Built from 6 frames']],
  [['Release cycle', 'Up to 8x faster'], ['Flaky tests', 'Quarantined, 3 fixed'], ['Approved', 'Meera O., 08:57', 'gate'], ['Wave 2', '4 of 7 services']],
];
function Final() {
  const root = useRef(null);
  const [val, setVal] = useState('');
  useLayoutEffect(() => {
    if (REDUCE) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const cols = root.current.querySelectorAll('.v1-mcol');
      cols.forEach((c, i) => {
        const dir = i % 2 ? -1 : 1;
        gsap.fromTo(c, { y: 140 * dir }, { y: -10 * dir, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'center center', scrub: 0.6 } });
      });
      gsap.fromTo(root.current.querySelector('.v1-mos-l'), { x: -90 }, { x: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'center center', scrub: 0.6 } });
      gsap.fromTo(root.current.querySelector('.v1-mos-r'), { x: 90 }, { x: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'center center', scrub: 0.6 } });
    });
    return () => mm.revert();
  }, []);
  const col = (items, i) => (
    <div className="v1-mcol" key={i}>
      {items.map(([k, v, g]) => <div key={k + v} className={`v1-mcard${g ? ' gate' : ''}`}><span>{k}</span><b>{v}</b></div>)}
    </div>
  );
  return (
    <section className="v1-final" ref={root}>
      <div className="v1-mos v1-mos-l" aria-hidden="true">{MOSAIC.slice(0, 2).map(col)}</div>
      <div className="v1-final-c">
        <Words>Give it the next ticket</Words>
        <p>Start free with real work, or book a demo to plan a rollout with your team.</p>
        <form className="v1-box v1-box-end is-edit" id="cta-prompt" onSubmit={e => { e.preventDefault(); toSignup(val.trim() || 'Fix PAY-482: a retried card capture charges the customer twice'); }}>
          <label className="sr" htmlFor="v1-end-prompt">Describe the work for Revolte</label>
          <div className="v1-field">
            <textarea id="v1-end-prompt" rows={2} value={val} onChange={e => setVal(e.target.value)} placeholder="Paste a ticket link or describe the change" />
          </div>
          <div className="v1-boxfoot">
            <span className="v1-from"><img src="./logos/jira.svg" alt="" /><img src="./logos/github.svg" alt="" /><img src="./logos/figma.svg" alt="" /><span>Starts from Jira, GitHub or Figma</span></span>
            <button type="submit" className="v1-send">Start free<ArrowUp size={15} weight="bold" /></button>
          </div>
        </form>
        <a href={DEMO} className="v1-btn v1-btn-ghost v1-final-demo">Book a demo</a>
      </div>
      <div className="v1-mos v1-mos-r" aria-hidden="true">{MOSAIC.slice(2).map(col)}</div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="v1-foot">
      <div className="v1-foot-in">
        <nav aria-label="Footer" className="v1-foot-nav">
          <div><h3>Platform</h3><a href="#">Overview</a><a href="#">Workflows and agents</a><a href="#">Harness</a><a href="#">Governance</a><a href="#">Integrations</a></div>
          <div><h3>Solutions</h3><a href="#">Forward engineering</a><a href="#">Quality engineering</a><a href="#">Modernisation</a><a href="#">Fleet operations</a></div>
          <div><h3>Resources</h3><a href="#">Docs</a><a href="#">Manifesto</a><a href="#">Changelog</a><a href="#">Customers</a></div>
          <div><h3>Company</h3><a href="#">About</a><a href="#">Contact</a><a href="#">Trust Center</a><a href="#">Privacy</a></div>
        </nav>
        <p className="v1-foot-legal">2026 Revolte. SOC 2 Type 2, GDPR, zero code retention.</p>
      </div>
      <div className="v1-foot-mark" aria-hidden="true"><Logo /></div>
    </footer>
  );
}

export default function App() {
  const root = useRef(null);
  useWordReveal(root);
  useEffect(() => { document.title = 'Revolte: your always-on Software Factory'; }, []);
  return (
    <div className="v1" ref={root}>
      <a href="#main" className="v1-skip">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Chaos />
        <Frame />
        <Platform />
        <Receipt />
        <Trust />
        <Final />
      </main>
      <Footer />
      <Dock />
    </div>
  );
}
