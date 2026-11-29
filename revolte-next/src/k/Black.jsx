import { useLayoutEffect, useRef, useState } from 'react';
import { Plus, Minus, ArrowRight } from '@phosphor-icons/react';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/jetbrains-mono';
import { gsap, REDUCE, DEMO, SIGNUP, CUSTOMERS, USE_CASES, Logo, ProductScreen } from '../shared.jsx';
import { useGhost, toSignup } from '../common.jsx';
import './black.css';

function Prompt({ id }) {
  const [val, setVal] = useState('');
  const ghost = useGhost(val);
  return (
    <form className="k-prompt" onSubmit={e => { e.preventDefault(); toSignup(val || ghost); }}>
      <label className="sr" htmlFor={id}>Describe the work for Revolte</label>
      <span className="k-caret" aria-hidden="true">&gt;</span>
      <div className="k-prompt-f">
        <textarea id={id} rows={2} value={val} onChange={e => setVal(e.target.value)} />
        {!val && <div className="k-prompt-g" aria-hidden="true">{ghost}<i /></div>}
      </div>
      <button type="submit" className="k-go">Start free<ArrowRight size={15} /></button>
    </form>
  );
}

/* A 24-hour dial behind the hero: the factory's day. Every mark is a run; the coral ones waited for a person. */
function Dial() {
  const runs = [0.4, 1.1, 1.9, 2.6, 3.4, 4.8, 5.5, 6.9, 7.7, 8.2, 9.6, 10.4, 11.3, 12.6, 13.2, 14.7, 15.5, 16.1, 17.4, 18.8, 19.3, 20.6, 21.7, 22.4, 23.3];
  const gates = [8.2, 13.2, 17.4];
  const pt = (h, r) => { const a = (h / 24) * Math.PI * 2 - Math.PI / 2; return [500 + r * Math.cos(a), 500 + r * Math.sin(a)]; };
  return (
    <svg className="k-dial" viewBox="0 0 1000 1000" aria-hidden="true">
      <circle cx="500" cy="500" r="470" className="d-ring" />
      <circle cx="500" cy="500" r="380" className="d-ring" />
      {Array.from({ length: 96 }, (_, i) => {
        const h = i / 4, big = i % 4 === 0;
        const [x1, y1] = pt(h, 470), [x2, y2] = pt(h, big ? 446 : 458);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={big ? 'd-hr' : 'd-q'} />;
      })}
      {['00', '06', '12', '18'].map((t, i) => { const [x, y] = pt(i * 6, 420); return <text key={t} x={x} y={y} className="d-t">{t}</text>; })}
      {runs.map(h => { const [x1, y1] = pt(h, 392), [x2, y2] = pt(h, 368); return <line key={h} x1={x1} y1={y1} x2={x2} y2={y2} className={gates.includes(h) ? 'd-gate' : 'd-run'} />; })}
      <g className="d-sweep"><line x1="500" y1="500" x2="500" y2="40" /></g>
    </svg>
  );
}

const SHIFT = [
  ['18:40', 'Assigned', 'Meera assigns PAY-482 from Jira and logs off for the night.', 'jira.svg'],
  ['18:41', 'Plan', 'Revolte reads 2,184 files and maps the payment retry path.'],
  ['img', './img/k-office.jpg', 'The office at 03:00. The work keeps moving.'],
  ['21:16', 'Reproduce', 'A failing test proves the duplicate charge on main.'],
  ['23:52', 'Build', 'The fix lands on a branch inside sandbox r-3214.'],
  ['02:08', 'Test', 'The full suite passes. The new test turns green.'],
  ['03:30', 'Secure', 'A re-scan of the change finds nothing new.'],
  ['img', './img/k-shoulder.jpg', 'The first thing Meera opens in the morning.'],
  ['08:57', 'Sign-off', 'Meera reads the diff, the tests and the scan, then approves.', null, true],
  ['09:04', 'Shipped', 'Merged, deployed, and the ticket closes on evidence.'],
];

function Shift() {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const track = root.current.querySelector('.k-track');
      const dist = () => track.scrollWidth - window.innerWidth + 64;
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current.querySelector('.k-shift-pin'), start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true } });
      tl.to(track, { x: () => -dist(), ease: 'none' }).to(root.current.querySelector('.k-clock i'), { scaleX: 1, ease: 'none' }, 0);
    });
    return () => mm.revert();
  }, []);
  return (
    <section className="k-shift" ref={root} id="shift">
      <div className="k-shift-pin">
        <div className="k-shift-head">
          <h2>It works the night shift.</h2>
          <p>Assign a ticket at the end of the day. In the morning it is fixed, tested, scanned and waiting for you.</p>
        </div>
        <ol className="k-track">
          {SHIFT.map((s, i) => s[0] === 'img'
            ? <li key={i} className="k-card img"><img src={s[1]} alt="" loading="lazy" /><span>{s[2]}</span></li>
            : (
              <li key={i} className={`k-card${s[4] ? ' gate' : ''}`}>
                <time>{s[0]}</time>
                <b>{s[3] && <img src={`./logos/${s[3]}`} alt="" />}{s[1]}</b>
                <p>{s[2]}</p>
              </li>
            ))}
        </ol>
        <div className="k-clock" aria-hidden="true"><span>18:00</span><div><i /></div><span>09:00</span></div>
      </div>
    </section>
  );
}

function Statement() {
  const ref = useRef(null);
  const text = 'A coding assistant waits for you to type. A software factory takes the ticket, runs the whole lifecycle, and stops only where a person has to decide.';
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.k-st-w', { opacity: 0.14 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'bottom 45%', scrub: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section className="k-sec k-statement" ref={ref}>
      <p><span className="sr">{text}</span>{text.split(' ').map((w, i) => <span key={i} className="k-st-w" aria-hidden="true">{w} </span>)}</p>
    </section>
  );
}

const SYSTEMS = [
  ['Workflows and agents', 'rv-agentic-workflow.svg', 'Compose, fork and run workflows you can edit node by node.', ['33 ready workflows across eight jobs', 'Edit, reorder or replace any step', 'Bring your own agents and models']],
  ['Harness', 'rv-harness.svg', 'Every run gets its own sandbox with scoped permissions.', ['One isolated sandbox per run', 'Secrets scoped to the task', 'Every command logged and replayable']],
  ['Context Management', 'rv-context.svg', 'Your services, owners and dependencies as one graph.', ['Service and dependency graph', 'Owners, rules and conventions', 'Memory that carries across runs']],
  ['IDP and Platform', 'rv-idp.svg', 'A portal to browse workflows, run them and read evidence.', ['Workflow catalog for every team', 'Self-serve runs with guardrails', 'Evidence filed by service']],
  ['Delivery Intelligence', 'rv-delivery-intelligence.svg', 'Outcome, cost and cycle time for every run.', ['Cycle time by team and service', 'Cost per run and per outcome', 'Where work stalls, and why']],
  ['Governance', 'rv-review-release.svg', 'Named approvers, sign-off gates and an audit record, around every run.', ['Sign-off gates set by policy', 'Approvers named per service', 'A full audit record']],
];

function Systems() {
  const [open, setOpen] = useState(1);
  return (
    <section className="k-sec" id="platform">
      <div className="k-wrap">
        <div className="k-sys-head">
          <h2 className="k-h2" data-rise>Six systems.<br />One factory.</h2>
          <p data-rise>One platform for the whole lifecycle, from intent to evidence.</p>
        </div>
        <ul className="k-sys">
          {SYSTEMS.map(([n, ic, d, facts], i) => {
            const on = open === i;
            return (
              <li key={n} className={on ? 'on' : ''} data-rise>
                <button type="button" aria-expanded={on} aria-controls={`sys-${i}`} onClick={() => setOpen(on ? -1 : i)}>
                  <span className="k-sys-n">{n}</span>
                  <span className="k-sys-d">{d}</span>
                  <span className="k-sys-t" aria-hidden="true">{on ? <Minus size={18} /> : <Plus size={18} />}</span>
                </button>
                <div className="k-sys-body" id={`sys-${i}`} role="region" aria-label={n} hidden={!on}>
                  <img src={`./logos/${ic}`} alt="" />
                  <ul>{facts.map(f => <li key={f}>{f}</li>)}</ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* 8x as a year of releases: a barcode of six marks becomes forty-eight. */
function Cadence() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 65%', once: true } });
      tl.from('.k-bc.before i.r', { scaleY: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out' })
        .from('.k-bc.after i.r', { scaleY: 0, duration: 0.35, stagger: 0.022, ease: 'power2.out' }, '+=0.1')
        .from('.k-8x', { opacity: 0, duration: 0.8 }, '-=0.6');
    }, ref);
    return () => ctx.revert();
  }, []);
  const weeks = Array.from({ length: 52 }, (_, i) => i);
  const before = new Set([7, 16, 25, 34, 43, 51]);
  const after = new Set(weeks.filter(w => w % 13 !== 12).slice(0, 48));
  return (
    <section className="k-sec k-cad" ref={ref}>
      <div className="k-wrap">
        <p className="k-8x" aria-hidden="true">8x</p>
        <h2 className="k-h2">Up to 8x faster release cycles.</h2>
        <div className="k-bars" role="img" aria-label="Illustration: about six releases a year by hand, about forty-eight with Revolte">
          <div className="k-bc before"><span>By hand</span><div>{weeks.map(w => <i key={w} className={before.has(w) ? 'r' : ''} />)}</div></div>
          <div className="k-bc after"><span>With Revolte</span><div>{weeks.map(w => <i key={w} className={after.has(w) ? 'r' : ''} />)}</div></div>
          <div className="k-months" aria-hidden="true">{['Jan', 'Apr', 'Jul', 'Oct', 'Dec'].map(m => <span key={m}>{m}</span>)}</div>
        </div>
        <p className="k-note">Illustration: one mark per release across a year. Results depend on the team and the codebase.</p>
      </div>
    </section>
  );
}

export default function Black() {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from('.k-dial', { opacity: 0, scale: 0.94, duration: 2.2 })
        .from('.k-hero [data-a]', { y: 30, opacity: 0, duration: 1.2, stagger: 0.09 }, 0.15)
        .from('.k-cells li', { opacity: 0, duration: 0.6, stagger: 0.04 }, 0.7);
      gsap.utils.toArray('[data-rise]').forEach(el => gsap.from(el, { y: 24, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <div className="K" ref={root}>
      <a href="#k-main" className="k-skip">Skip to content</a>
      <header className="k-nav">
        <a href="#/black" aria-label="Revolte home" className="k-brand"><Logo /></a>
        <nav aria-label="Main" className="k-links"><a href="#platform">Platform</a><a href="#shift">How it works</a><a href="#trust">Enterprise</a><a href="#">Pricing</a><a href="#">Docs</a></nav>
        <div className="k-acts"><a href={SIGNUP} className="k-signin">Sign in</a><a href={DEMO} className="k-btn line">Book a demo</a><a href={SIGNUP} className="k-btn">Start free</a></div>
      </header>
      <main id="k-main">
        <section className="k-hero">
          <Dial />
          <div className="k-hero-in">
            <p className="k-cat" data-a>The AI SDLC Platform for engineering teams</p>
            <h1 data-a>Your always-on<br />Software Factory</h1>
            <p className="k-sub" data-a>It takes the ticket, runs the lifecycle around the clock, and stops once for your sign-off.</p>
            <div className="k-hero-p" data-a><Prompt id="k-p1" /></div>
            <p className="k-alt" data-a>Rolling out to a team? <a href={DEMO}>Book a demo</a></p>
          </div>
          <ul className="k-cells" aria-label="Customers">
            {CUSTOMERS.slice(0, 6).map(([f, n]) => <li key={f}><img src={`./logos/${f === 'DCB.svg' ? 'dcb-white.png' : f}`} alt={n} className={f === 'DCB.svg' ? 'raster' : ''} /></li>)}
          </ul>
        </section>
        <Shift />
        <Statement />
        <Systems />
        <section className="k-sec k-run">
          <div className="k-wrap">
            <div className="k-run-head">
              <h2 className="k-h2" data-rise>Watch a run<br />while it works.</h2>
              <p data-rise>Plan, sandboxes and checks in one view. When it needs a decision, it asks, and it waits.</p>
            </div>
            <figure className="k-screen" data-rise><ProductScreen name="run" progress={0.35} live label="Revolte run screen working on ticket PAY-482" /></figure>
          </div>
        </section>
        <div className="k-marquee" aria-hidden="true">
          <div>{[0, 1].map(k => <span key={k}>{USE_CASES.map(([n]) => <em key={n}>{n}</em>)}</span>)}</div>
        </div>
        <p className="sr">Use cases: {USE_CASES.map(u => u[0]).join(', ')}.</p>
        <Cadence />
        <section className="k-sec k-trust" id="trust">
          <img className="k-metal" src="./img/k-metal.jpg" alt="" loading="lazy" />
          <div className="k-wrap">
            <h2 className="k-h2" data-rise>Runs in your cloud.<br />Keeps none of your code.</h2>
            <dl className="k-tgrid" data-rise>
              <div><dt>SOC 2 Type 2</dt><dd>Independently audited controls.</dd></div>
              <div><dt>GDPR</dt><dd>Data handling published in the Trust Center.</dd></div>
              <div><dt>Zero code retention</dt><dd>Read to do the work, then not kept.</dd></div>
              <div><dt>Bring your own cloud</dt><dd>Agents run in your AWS or Google Cloud account.</dd></div>
            </dl>
            <div className="k-awards" data-rise><span>TiE50 Global Finalist 2026</span><span>Product Hunt #4 Product of the Day</span><span>Jira, GitHub and Figma native. Everything else through MCP.</span></div>
          </div>
        </section>
        <section className="k-sec k-cta">
          <div className="k-wrap">
            <h2 data-rise>Assign the first ticket tonight.</h2>
            <div className="k-cta-p" data-rise><Prompt id="k-p2" /></div>
            <p className="k-alt" data-rise>Or <a href={DEMO}>book a demo</a> with our team.</p>
          </div>
        </section>
      </main>
      <footer className="k-foot">
        <div className="k-foot-cols">
          <div><b>Platform</b><a href="#">Overview</a><a href="#">Harness</a><a href="#">Governance</a><a href="#">Integrations</a></div>
          <div><b>Solutions</b><a href="#">Developers</a><a href="#">Platform teams</a><a href="#">Engineering leaders</a></div>
          <div><b>Resources</b><a href="#">Manifesto</a><a href="#">Changelog</a><a href="#">Trust Center</a></div>
          <div><b>Company</b><a href="#">About</a><a href="#">Contact</a><a href="#">Privacy</a></div>
        </div>
        <div className="k-foot-mark" aria-hidden="true"><Logo /></div>
        <p className="k-legal">2026 Revolte</p>
      </footer>
    </div>
  );
}
