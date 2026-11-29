import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Tray, Compass, Code, Flask, ShieldCheck, Signature, CloudArrowUp, SealCheck } from '@phosphor-icons/react';
import '@fontsource-variable/instrument-sans/wdth.css';
import { gsap, ScrollTrigger, REDUCE, DEMO, SIGNUP, CUSTOMERS, USE_CASES, Logo, ProductScreen } from '../shared.jsx';
import { useGhost, toSignup, LINE } from '../common.jsx';
import './white.css';

const ICONS = [Tray, Compass, Code, Flask, ShieldCheck, Signature, CloudArrowUp, SealCheck];

function Prompt({ id }) {
  const [val, setVal] = useState('');
  const ghost = useGhost(val);
  return (
    <form className="w-prompt" onSubmit={e => { e.preventDefault(); toSignup(val || ghost); }}>
      <label className="sr" htmlFor={id}>Describe the work for Revolte</label>
      <div className="w-prompt-f">
        <textarea id={id} rows={2} value={val} onChange={e => setVal(e.target.value)} />
        {!val && <div className="w-prompt-g" aria-hidden="true">{ghost}<i /></div>}
      </div>
      <div className="w-prompt-r">
        <span className="w-src" aria-hidden="true">
          <img src="./logos/jira.svg" alt="" /><img src="./logos/github.svg" alt="" className="inv" /><img src="./logos/figma.svg" alt="" />
          <em>Jira, GitHub and Figma</em>
        </span>
        <button type="submit" className="w-go">Start free<ArrowUp size={14} weight="bold" /></button>
      </div>
    </form>
  );
}

function Nav() {
  return (
    <header className="w-nav">
      <a href="#/white" className="w-brand" aria-label="Revolte home"><Logo /></a>
      <nav aria-label="Main" className="w-links">
        <a href="#platform">Platform</a><a href="#line">How it works</a><a href="#jobs">Use cases</a><a href="#enterprise">Enterprise</a><a href="#">Pricing</a><a href="#">Docs</a>
      </nav>
      <div className="w-acts">
        <a href={SIGNUP} className="w-signin">Sign in</a>
        <a href={DEMO} className="w-btn ghost">Book a demo</a>
        <a href={SIGNUP} className="w-btn">Start free</a>
      </div>
    </header>
  );
}

/* The signature: one ticket travels the whole line. Toggle shows how little an assistant covers. */
function Line() {
  const root = useRef(null);
  const [mode, setMode] = useState('factory');
  useLayoutEffect(() => {
    const el = root.current;
    const sts = [...el.querySelectorAll('.w-st')];
    const light = n => sts.forEach((s, i) => { s.classList.toggle('on', i <= n); s.classList.toggle('passed', i < n); });
    if (REDUCE) { light(7); return; }
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const tok = el.querySelector('.w-tok');
      const dist = () => sts[7].offsetLeft - sts[0].offsetLeft;
      light(0);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el.querySelector('.w-line-pin'), start: 'top top', end: '+=170%', pin: true, scrub: 0.6, invalidateOnRefresh: true,
          onUpdate: s => light(Math.min(7, Math.floor(s.progress * 8.2))),
        },
      });
      tl.to(tok, { x: dist, ease: 'none' });
      tl.to(el.querySelector('.w-rail i'), { scaleX: 1, ease: 'none' }, 0);
    });
    mm.add('(max-width: 899px)', () => {
      sts.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: 'top 72%', onEnter: () => light(i), onLeaveBack: () => light(i - 1) }));
    });
    return () => mm.revert();
  }, []);
  return (
    <section className="w-sec w-line" id="line" ref={root} data-mode={mode}>
      <div className="w-line-pin">
        <div className="w-wrap">
          <div className="w-line-head">
            <h2>One ticket in.<br />Shipped, proven software out.</h2>
            <div className="w-seg" role="group" aria-label="Compare coverage">
              <button type="button" aria-pressed={mode === 'assist'} onClick={() => setMode('assist')}>AI coding assistant</button>
              <button type="button" aria-pressed={mode === 'factory'} onClick={() => setMode('factory')}>Revolte</button>
            </div>
          </div>
          <p className="w-line-sub" aria-live="polite">
            {mode === 'factory'
              ? 'Revolte runs every station of the lifecycle and stops once, for a person to sign off.'
              : 'An assistant helps with one station. Your engineers still carry the ticket through the other seven.'}
          </p>
          <div className="w-track">
            <div className="w-rail" aria-hidden="true"><i /></div>
            <div className="w-tok" aria-hidden="true"><img src="./logos/jira.svg" alt="" />PAY-482</div>
            <ol className="w-sts">
              {LINE.map(([k, d, out], i) => {
                const I = ICONS[i];
                return (
                  <li key={k} className={`w-st${i === 5 ? ' gate' : ''}${i === 2 ? ' build' : ''}`}>
                    <span className="w-st-ic"><I size={22} weight="regular" /></span>
                    <b>{k}</b>
                    <p>{d}</p>
                    <code>{i === 5 ? <><span className="wait">{out}</span><span className="ok">Approved by Meera</span></> : out}</code>
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="w-ends">
            <span>In from <img src="./logos/jira.svg" alt="Jira" /><img src="./logos/github.svg" alt="GitHub" className="inv" /><img src="./logos/figma.svg" alt="Figma" /><img src="./logos/mcp.svg" alt="MCP" className="blk" /></span>
            <span>Out to your cloud <img src="./logos/aws-runon.svg" alt="AWS" className="blk" /><img src="./logos/gcloud.svg" alt="Google Cloud" /></span>
          </div>
        </div>
      </div>
    </section>
  );
}

const PARTS = [
  ['idp', 'IDP and Platform', 'rv-idp.svg', 'The portal your teams use to browse workflows, start runs and read evidence.', ['Workflow catalog', 'Self-serve runs', 'Evidence by service']],
  ['wf', 'Workflows and agents', 'rv-agentic-workflow.svg', 'Compose, fork and run workflows you can edit node by node.', ['33 ready workflows', 'Edit any step', 'Bring your own agents']],
  ['harness', 'Harness', 'rv-harness.svg', 'Every run gets its own sandbox with scoped permissions and a full log.', ['Isolated sandboxes', 'Scoped secrets', 'Replayable runs']],
  ['ctx', 'Context Management', 'rv-context.svg', 'Your services, owners and dependencies as one graph the agents read first.', ['Service graph', 'Owners and rules', 'Repo memory']],
  ['di', 'Delivery Intelligence', 'rv-delivery-intelligence.svg', 'Outcome, cost and cycle time for every run, by team and by service.', ['Cycle time', 'Cost per run', 'Outcome trends']],
  ['gov', 'Governance', 'rv-review-release.svg', 'Named approvers, sign-off gates and an audit record around everything above.', ['Sign-off gates', 'Policy as code', 'Audit record']],
];

function Platform() {
  const [on, setOn] = useState('gov');
  const p = PARTS.find(x => x[0] === on);
  const Block = ({ id }) => {
    const x = PARTS.find(y => y[0] === id);
    return (
      <button type="button" className={`w-blk b-${id}`} aria-pressed={on === id} onMouseEnter={() => setOn(id)} onFocus={() => setOn(id)} onClick={() => setOn(id)}>
        <img src={`./logos/${x[2]}`} alt="" /><span>{x[1]}</span>
      </button>
    );
  };
  return (
    <section className="w-sec" id="platform">
      <div className="w-wrap">
        <h2 className="w-h2" data-rise>Six parts. One platform.<br />Governance around all of it.</h2>
        <div className="w-plat" data-rise>
          <div className={`w-map${on === 'gov' ? ' gov-on' : ''}`}>
            <button type="button" className="w-gov" aria-pressed={on === 'gov'} onMouseEnter={() => setOn('gov')} onFocus={() => setOn('gov')} onClick={() => setOn('gov')}>
              <img src="./logos/rv-review-release.svg" alt="" />Governance
            </button>
            <Block id="idp" />
            <Block id="wf" />
            <Block id="harness" />
            <Block id="di" />
            <Block id="ctx" />
          </div>
          <div className="w-detail" aria-live="polite">
            <img src={`./logos/${p[2]}`} alt="" />
            <h3>{p[1]}</h3>
            <p>{p[3]}</p>
            <ul>{p[4].map(t => <li key={t}>{t}</li>)}</ul>
            <a href="#" className="w-more">Explore {p[1]}<ArrowUpRight size={14} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

const PINS = [
  ['The decision', 'Approve, or send it back with a note. Nothing merges without it.', 51, 67],
  ['The evidence', 'The failing test, the passing test and the clean scan, side by side.', 74, 30],
  ['The approver', 'A named person, set by policy for this service.', 22, 22],
];

function Gate() {
  return (
    <section className="w-sec w-gate">
      <div className="w-wrap">
        <h2 className="w-h2" data-rise>The run stops for a person.</h2>
        <p className="w-lede" data-rise>Every change waits at a sign-off gate. This is the one screen your lead sees before anything ships.</p>
        <div className="w-gate-grid">
          <figure className="w-screen" data-rise>
            <ProductScreen name="gate" progress={0.9} label="Revolte sign-off screen for ticket PAY-482, waiting for approval" />
            {PINS.map(([t, , x, y], i) => <span key={t} className="w-pin" style={{ left: `${x}%`, top: `${y}%` }} aria-hidden="true">{i + 1}</span>)}
          </figure>
          <aside className="w-gate-side" data-rise>
            <img src="./img/w-hands.jpg" alt="A reviewer at a laptop in morning light" loading="lazy" />
            <ol>{PINS.map(([t, d], i) => <li key={t}><span>{i + 1}</span><b>{t}</b><p>{d}</p></li>)}</ol>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* 8x shown as the release cycle itself shrinking: same work, one eighth of the calendar. */
function Cadence() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 70%', once: true } });
      tl.from('.w-bar.before i', { scaleX: 0, duration: 1.2, ease: 'power2.inOut' })
        .from('.w-bar.after i', { scaleX: 0, duration: 0.5, ease: 'power2.out' }, '+=0.15')
        .from('.w-cad-x', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' }, '-=0.2');
    }, ref);
    return () => ctx.revert();
  }, []);
  const weeks = Array.from({ length: 8 }, (_, i) => i + 1);
  return (
    <section className="w-sec w-cad" ref={ref}>
      <div className="w-wrap">
        <div className="w-cad-top">
          <h2 className="w-h2">Up to 8x faster<br />release cycles.</h2>
          <p className="w-cad-x" aria-hidden="true">8x</p>
        </div>
        <div className="w-cad-chart" role="img" aria-label="Illustration: a release cycle of eight weeks becomes about one week">
          <div className="w-weeks" aria-hidden="true">{weeks.map(w => <span key={w}>Week {w}</span>)}</div>
          <div className="w-bar before"><span>Ticket to release, by hand</span><i /></div>
          <div className="w-bar after"><span>With Revolte</span><i /></div>
        </div>
        <p className="w-note">Illustration of the same work on one calendar. Results depend on the team and the codebase.</p>
      </div>
    </section>
  );
}

function Jobs() {
  const [on, setOn] = useState(1);
  const u = USE_CASES[on];
  return (
    <section className="w-sec" id="jobs">
      <div className="w-wrap w-jobs">
        <div>
          <h2 className="w-h2" data-rise>33 workflows<br />across eight jobs.</h2>
          <div className="w-job-card" aria-live="polite" data-rise>
            <img src="./img/w-lead.jpg" alt="An engineering lead reviewing work in a bright studio" loading="lazy" />
            <small>{u[2]} workflows</small>
            <h3>{u[0]}</h3>
            <p>{u[1]}</p>
            <a href={SIGNUP} className="w-more">Start with {u[0].toLowerCase()}<ArrowUpRight size={14} /></a>
          </div>
        </div>
        <ul className="w-job-list" data-rise>
          {USE_CASES.map(([n], i) => (
            <li key={n}><button type="button" aria-pressed={on === i} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}>{n}</button></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Enterprise() {
  const T = [
    ['SOC 2 Type 2', 'Independently audited controls, report on request.', 'aicpa.svg'],
    ['GDPR', 'Data handling published in the Trust Center.', 'gdpr-1.svg'],
    ['Zero code retention', 'Your code is read to do the work, then not kept.'],
    ['Bring your own cloud', 'Agents run in your AWS or Google Cloud account, next to your code.'],
  ];
  return (
    <section className="w-sec" id="enterprise">
      <div className="w-wrap">
        <h2 className="w-h2" data-rise>Built for the teams<br />who have to say yes.</h2>
        <div className="w-ent">
          <img className="w-ent-img" src="./img/w-arch.jpg" alt="" loading="lazy" data-rise />
          <dl className="w-trust" data-rise>
            {T.map(([t, d, b]) => (
              <div key={t}>
                <dt>{b && <img src={`./logos/${b}`} alt="" />}{t}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="w-proof" data-rise>
          <div className="w-wall">
            {CUSTOMERS.map(([f, n]) => <img key={f} src={`./logos/${f === 'DCB.svg' ? 'dcb-white.png' : f}`} alt={n} loading="lazy" className={f === 'DCB.svg' ? 'raster' : undefined} />)}
          </div>
          <div className="w-awards">
            <span><img src="./logos/producthunt.svg" alt="" />Product Hunt, #4 Product of the Day</span>
            <span>TiE50 Global Finalist 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function White() {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.w-hero [data-a]', { y: 24, opacity: 0, duration: 0.9, stagger: 0.08 })
        .from('.w-logos img', { opacity: 0, duration: 0.6, stagger: 0.05 }, 0.5);
      gsap.utils.toArray('[data-rise]').forEach(el => gsap.from(el, { y: 28, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } }));
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <div className="W" ref={root}>
      <a href="#main" className="w-skip">Skip to content</a>
      <Nav />
      <main id="main">
        <section className="w-hero">
          <p className="w-cat" data-a>The AI SDLC Platform for engineering teams</p>
          <h1 data-a>Your always-on<br />Software Factory</h1>
          <p className="w-sub" data-a>Give Revolte a ticket. It plans, builds, tests and proves the change, then waits for your sign-off.</p>
          <div className="w-hero-p" data-a><Prompt id="w-p1" /></div>
          <p className="w-alt" data-a>Rolling out to a team? <a href={DEMO}>Book a demo</a></p>
          <div className="w-logos" aria-label="Customers">
            {CUSTOMERS.slice(0, 6).map(([f, n]) => <img key={f} src={`./logos/${f === 'DCB.svg' ? 'dcb-white.png' : f}`} alt={n} className={f === 'DCB.svg' ? 'raster' : undefined} />)}
          </div>
        </section>
        <Line />
        <Platform />
        <Gate />
        <Cadence />
        <Jobs />
        <Enterprise />
        <section className="w-sec w-cta">
          <div className="w-wrap">
            <h2 data-rise>Give the factory<br />its first ticket.</h2>
            <div data-rise className="w-cta-p"><Prompt id="w-p2" /></div>
            <p className="w-alt" data-rise>Or <a href={DEMO}>book a demo</a> with our team.</p>
          </div>
        </section>
      </main>
      <footer className="w-foot">
        <div className="w-wrap">
          <div className="w-foot-cols">
            <div><b>Platform</b><a href="#">Overview</a><a href="#">Workflows and agents</a><a href="#">Harness</a><a href="#">Context Management</a><a href="#">Governance</a></div>
            <div><b>Solutions</b><a href="#">Developers</a><a href="#">Platform teams</a><a href="#">Engineering leaders</a><a href="#">Security and compliance</a></div>
            <div><b>Resources</b><a href="#">Manifesto</a><a href="#">Customers</a><a href="#">Changelog</a><a href="#">Trust Center</a></div>
            <div><b>Company</b><a href="#">About</a><a href="#">Contact</a><a href="#">Partners</a><a href="#">Privacy</a></div>
          </div>
          <div className="w-foot-mark" aria-hidden="true"><Logo /></div>
          <p className="w-legal">2026 Revolte. SOC 2 Type 2 and GDPR.</p>
        </div>
      </footer>
    </div>
  );
}
