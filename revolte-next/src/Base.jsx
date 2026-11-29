import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowUp, ChartLineUp, CheckCircle, Compass, Cube, Graph, Hammer, Moon, Pulse, RocketLaunch, ShieldCheck, Stack, Sun, TestTube, TreeStructure, UserCircle,
} from '@phosphor-icons/react';
import SpotlightCard from './bits/SpotlightCard.jsx';
import { CustomerLogo, CUSTOMERS, DEMO, gsap, Logo, ProductScreen, PROMPTS, REDUCE, SIGNUP, useRise } from './shared.jsx';
import './baseline.css';

/* Baseline homepage. One structure, two themes (plain white, plain black).
   Rules: centred prompt hero, one product screen, four small UI fragments, everything else is an infographic that explains. */

const useInView = (threshold = 0.35) => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(REDUCE);
  useEffect(() => {
    if (REDUCE) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
};

/* ---------- Hero prompt: centred, the way in ---------- */
function Prompt({ id = 'p' }) {
  const [val, setVal] = useState('');
  const [ghost, setGhost] = useState(REDUCE ? PROMPTS[0] : '');
  useEffect(() => {
    if (REDUCE || val) return;
    let i = 0, n = 0, dir = 1, hold = 0, t;
    const tick = () => {
      const s = PROMPTS[i % PROMPTS.length];
      if (hold > 0) hold--; else { n += dir; if (n >= s.length) { dir = -1; hold = 36; } if (n <= 0 && dir === -1) { dir = 1; i++; hold = 6; } }
      setGhost(s.slice(0, Math.max(0, n)));
      t = setTimeout(tick, dir === 1 ? 36 : 12);
    };
    t = setTimeout(tick, 500);
    return () => clearTimeout(t);
  }, [val]);
  const go = e => { e.preventDefault(); location.href = `${SIGNUP}?prompt=${encodeURIComponent(val || ghost)}`; };
  return (
    <form className="b-prompt" onSubmit={go}>
      <label className="sr" htmlFor={id}>Describe the engineering work</label>
      <div className="b-prompt-f">
        <textarea id={id} rows={2} value={val} onChange={e => setVal(e.target.value)} />
        {!val && <div className="b-prompt-g" aria-hidden="true">{ghost}<i /></div>}
      </div>
      <div className="b-prompt-r">
        <span className="b-chip"><img className="inv" src="./logos/github.svg" alt="" />acme/payments</span>
        <span className="b-chip hide-s">Workflow: auto</span>
        <span className="b-tools hide-s" aria-hidden="true"><img src="./logos/jira.svg" alt="" /><img className="inv" src="./logos/github.svg" alt="" /><img src="./logos/figma.svg" alt="" /></span>
        <button type="submit" className="b-go">Start Free<i><ArrowUp weight="bold" size={13} /></i></button>
      </div>
    </form>
  );
}

/* ---------- Infographic 1: the lifecycle, one step versus all of it ---------- */
const STAGES = [
  ['Plan', Compass, 'Stories and a plan', 'plan.md'],
  ['Build', Hammer, 'Code on a branch', 'PR #3172'],
  ['Test', TestTube, 'Red before, green after', '248 passed'],
  ['Secure', ShieldCheck, 'Scan and fix', '0 findings'],
  ['Sign-off', UserCircle, 'A named person approves', 'Approved'],
  ['Release', RocketLaunch, 'Merged and shipped', 'v2.14'],
  ['Operate', Pulse, 'Watched in production', 'Runbook'],
];
function Lifecycle() {
  const [ref, seen] = useInView(0.4);
  const [mode, setMode] = useState('assistant');
  const [at, setAt] = useState(-1);
  const touched = useRef(false);
  useEffect(() => {
    if (!seen || REDUCE) { if (REDUCE) { setMode('revolte'); setAt(STAGES.length); } return; }
    if (mode === 'assistant') {
      setAt(1);
      if (touched.current) return;
      const t = setTimeout(() => setMode('revolte'), 2600);
      return () => clearTimeout(t);
    }
    let i = -1, t;
    const step = () => {
      i++; if (i > STAGES.length + 2) i = 0;
      setAt(Math.min(i, STAGES.length));
      t = setTimeout(step, i === 4 ? 1700 : i >= STAGES.length ? 900 : 620);
    };
    step();
    return () => clearTimeout(t);
  }, [seen, mode]);
  const pick = m => { touched.current = true; setMode(m); };
  return (
    <div className={`b-lc ${mode}`} ref={ref}>
      <div className="b-seg" role="tablist" aria-label="Compare">
        <button role="tab" aria-selected={mode === 'assistant'} onClick={() => pick('assistant')}>AI coding assistant</button>
        <button role="tab" aria-selected={mode === 'revolte'} onClick={() => pick('revolte')}>Revolte</button>
      </div>
      <div className="b-lc-row">
        <div className="b-lc-io">
          <small>Intent in</small>
          <span><img src="./logos/jira.svg" alt="Jira" /><img className="inv" src="./logos/github.svg" alt="GitHub" /><img src="./logos/figma.svg" alt="Figma" /><img className="blk" src="./logos/mcp.svg" alt="MCP" /></span>
        </div>
        <ol className="b-lc-track" style={{ '--n': STAGES.length, '--at': Math.max(0, Math.min(at, STAGES.length - 1)) }}>
          <i className="b-lc-line" aria-hidden="true" />
          <i className={`b-lc-dot${at >= 0 ? ' on' : ''}`} aria-hidden="true" />
          {STAGES.map(([name, Icon, what, proof], k) => {
            const lit = mode === 'revolte' ? k <= at : k === 1;
            const gate = k === 4;
            return (
              <li key={name} className={`${lit ? 'lit' : ''}${gate ? ' gate' : ''}${mode === 'revolte' && k === at ? ' now' : ''}`}>
                <span className="ic"><Icon size={18} /></span>
                <b>{name}</b>
                <em>{mode === 'revolte' || k === 1 ? what : 'By hand'}</em>
                <span className="pf">{mode === 'revolte' && k < at ? <><CheckCircle size={12} weight="fill" />{proof}</> : ' '}</span>
              </li>
            );
          })}
        </ol>
        <div className="b-lc-io out">
          <small>Evidence out</small>
          <span className={mode === 'revolte' && at >= STAGES.length ? 'ok' : ''}>Pull request, test report, audit record</span>
        </div>
      </div>
      <p className="b-lc-cap" aria-live="polite">
        {mode === 'assistant'
          ? 'A coding assistant helps with one step. You carry the ticket to it and the code away from it.'
          : 'Revolte carries the work through every step, stops for a named approver, and files the evidence.'}
      </p>
    </div>
  );
}

/* ---------- Four small UI fragments: how one run works ---------- */
function RunSteps() {
  const [ref, seen] = useInView(0.3);
  const [k, setK] = useState(-1);
  useEffect(() => {
    if (!seen) return;
    if (REDUCE) { setK(4); return; }
    let i = -1, t;
    const step = () => { i = i >= 4 ? 0 : i + 1; setK(i); t = setTimeout(step, i === 4 ? 2600 : 1500); };
    step();
    return () => clearTimeout(t);
  }, [seen]);
  const st = n => (k > n ? 'done' : k === n ? 'now' : '');
  return (
    <ol className="b-steps" ref={ref}>
      <li className={st(0)}>
        <div className="b-ui">
          <div className="u-tk"><img src="./logos/jira.svg" alt="" /><span>PAY-482</span><i>Bug</i></div>
          <p className="u-ti">Retried card capture charges the customer twice</p>
          <div className="u-ln"><i /><i /><i /></div>
        </div>
        <h3>You set the intent</h3><p>A ticket, a prompt or a schedule starts the run.</p>
      </li>
      <li className={st(1)}>
        <div className="b-ui">
          <div className="u-lane"><span>reproduce</span><b><i /></b></div>
          <div className="u-lane"><span>fix</span><b><i /></b></div>
          <div className="u-lane"><span>test</span><b><i /></b></div>
          <small>Sandbox r-3214, scoped to this run</small>
        </div>
        <h3>Agents work in a sandbox</h3><p>Each run gets its own, and it is torn down after.</p>
      </li>
      <li className={st(2)}>
        <div className="b-ui">
          <div className="u-rg"><span className="r">Red before</span><span className="g">Green after</span></div>
          <div className="u-num"><b>248</b><span>passed, 0 failed</span></div>
        </div>
        <h3>Evidence closes the work</h3><p>A failing test first, then proof that it passes.</p>
      </li>
      <li className={`gate ${st(3)}`}>
        <div className="b-ui">
          <div className="u-who"><span>TK</span><div><b>Tomas Kerr</b><small>Platform lead</small></div></div>
          <div className="u-act"><span className="ap">{k > 3 ? 'Approved' : 'Approve'}</span><span>Send back</span></div>
        </div>
        <h3>You sign off</h3><p>Nothing merges until a named person approves.</p>
      </li>
    </ol>
  );
}

/* ---------- The one product screen, annotated ---------- */
const NOTES = [
  ['The run', 'Every run has a name, an owner and a status.', 12, 5],
  ['The gate', 'Work stops here until a person decides.', 62, 20],
  ['What the approver sees', 'The diff, the tests, the scan and the reproduction.', 62, 52],
  ['The decision', 'Approve, or send it back with a note.', 51, 67],
];
function Annotated() {
  const [on, setOn] = useState(1);
  return (
    <div className="b-anno">
      <div className="b-anno-s">
        <ProductScreen name="gate" progress={0.86} label="The Revolte console: a run waiting for a named approver" />
        {NOTES.map(([t, , x, y], k) => (
          <button key={t} className={`b-pin${k === on ? ' on' : ''}`} style={{ left: `${x}%`, top: `${y}%` }} onMouseEnter={() => setOn(k)} onFocus={() => setOn(k)} onClick={() => setOn(k)} aria-label={t}>{k + 1}</button>
        ))}
      </div>
      <ol className="b-anno-l">
        {NOTES.map(([t, b], k) => (
          <li key={t} className={k === on ? 'on' : ''} onMouseEnter={() => setOn(k)}><span>{k + 1}</span><div><b>{t}</b><p>{b}</p></div></li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- Infographic 2: the platform, drawn the way it is built ---------- */
const LAYERS = [
  ['gov', 'Governance', ShieldCheck, 'Wraps everything. Named approvers, sign-off gates and an audit record for every agent action.'],
  ['idp', 'IDP and Platform', Stack, 'The front door. Browse workflows, run them and read the evidence they leave.'],
  ['ctx', 'Context Management', Graph, 'Your services, owners and dependencies as one graph that every run reads first.'],
  ['wf', 'Workflows and agents', TreeStructure, 'The work itself. Compose, fork and run workflows you can edit node by node.'],
  ['di', 'Delivery Intelligence', ChartLineUp, 'Outcome, cost and cycle time for every run, by workflow and team.'],
  ['har', 'Harness', Cube, 'A sandbox per run with scoped permissions, in your cloud or ours.'],
];
function Platform() {
  const [ref, seen] = useInView(0.35);
  const [on, setOn] = useState('wf');
  const hold = useRef(false);
  useEffect(() => {
    if (!seen || REDUCE) return;
    const order = ['wf', 'har', 'ctx', 'di', 'idp', 'gov'];
    let i = 0;
    const id = setInterval(() => { if (hold.current) return; i = (i + 1) % order.length; setOn(order[i]); }, 2600);
    return () => clearInterval(id);
  }, [seen]);
  const L = Object.fromEntries(LAYERS.map(l => [l[0], l]));
  const cell = (id, extra = '') => {
    const [, name, Icon] = L[id];
    return (
      <button key={id} className={`b-pl-c ${id}${on === id ? ' on' : ''} ${extra}`} onMouseEnter={() => { hold.current = true; setOn(id); }} onFocus={() => { hold.current = true; setOn(id); }} onClick={() => setOn(id)} aria-pressed={on === id}>
        <Icon size={18} /><span>{name}</span>
      </button>
    );
  };
  return (
    <div className="b-plat" ref={ref} onMouseLeave={() => { hold.current = false; }}>
      <div className={`b-pl${on === 'gov' ? ' govon' : ''}`}>
        <button className={`b-pl-gov${on === 'gov' ? ' on' : ''}`} onMouseEnter={() => { hold.current = true; setOn('gov'); }} onFocus={() => setOn('gov')} onClick={() => setOn('gov')} aria-pressed={on === 'gov'}>
          <ShieldCheck size={15} /><span>Governance</span><em>Gates</em><em>Named approvers</em><em>Audit record</em>
        </button>
        <div className="b-pl-in">
          {cell('idp', 'wide')}
          <div className="b-pl-mid">{cell('ctx')}{cell('wf', 'main')}{cell('di')}</div>
          {cell('har', 'wide')}
        </div>
        <div className="b-pl-int">
          <span>Native</span><img src="./logos/jira.svg" alt="Jira" /><img className="inv" src="./logos/github.svg" alt="GitHub" /><img src="./logos/figma.svg" alt="Figma" />
          <span>Everything else</span><img className="blk" src="./logos/mcp.svg" alt="MCP" />
        </div>
      </div>
      <div className="b-pl-d" aria-live="polite">
        <small>{on === 'gov' ? 'Around everything' : on === 'har' ? 'Underneath' : on === 'idp' ? 'On top' : 'In the middle'}</small>
        <h3>{L[on][1]}</h3>
        <p>{L[on][3]}</p>
        <a href="#">Read about {L[on][1]}</a>
      </div>
    </div>
  );
}

/* ---------- Infographic 3: eight use cases against the lifecycle ---------- */
const COLS = ['Plan', 'Build', 'Test', 'Secure', 'Release', 'Operate'];
const COVER = [
  ['Plan and specify', 'Epics become stories, with cost and risk written down.', [1, 0, 0, 0, 0, 0], 2],
  ['Forward engineering', 'Stories built, tested and raised as reviewed pull requests.', [0, 1, 1, 0, 0, 0], 6],
  ['Quality engineering', 'Test suites generated, migrated and kept current.', [0, 0, 1, 0, 0, 0], 5],
  ['Non-functional assurance', 'Security and performance findings fixed and verified.', [0, 0, 1, 1, 0, 0], 6],
  ['Modernisation and migration', 'Frameworks, legacy code and databases moved with proof.', [1, 1, 1, 0, 0, 0], 3],
  ['Fleet operations', 'One change rolled across every repository in waves.', [0, 1, 0, 1, 1, 0], 5],
  ['Run and operate', 'Incidents triaged against the live codebase.', [0, 0, 0, 0, 1, 1], 4],
  ['One-off assessments', 'A ranked, evidenced backlog from a fixed-scope review.', [1, 0, 0, 1, 0, 0], 2],
];
function Coverage() {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.from('.b-cv i.d', { scale: 0, opacity: 0, duration: 0.5, ease: 'back.out(2)', stagger: { each: 0.035, from: 'start' }, scrollTrigger: { trigger: root.current, start: 'top 75%', once: true } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <div className="b-cv" ref={root} role="table" aria-label="Use cases by lifecycle stage">
      <div className="b-cv-h" role="row"><span role="columnheader">Use case</span>{COLS.map(c => <span key={c} role="columnheader">{c}</span>)}<span role="columnheader">Workflows</span></div>
      {COVER.map(([name, body, dots, n]) => (
        <a className="b-cv-r" role="row" href="#" key={name}>
          <span role="cell"><b>{name}</b><em>{body}</em></span>
          {dots.map((d, i) => <span role="cell" key={i} aria-label={d ? COLS[i] : undefined}>{d ? <i className="d" /> : <i className="n" />}</span>)}
          <span role="cell" className="num">{n}</span>
        </a>
      ))}
    </div>
  );
}

/* ---------- Infographic 4: what "8x faster release cycles" means ---------- */
function Cadence() {
  const root = useRef(null);
  const num = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 72%', once: true } });
      const v = { n: 1 };
      tl.from('.b-cd .one i', { scaleX: 0, duration: 1.4, ease: 'power2.inOut' })
        .from('.b-cd .many i', { scaleX: 0, duration: 0.32, ease: 'power2.out', stagger: 0.16 }, 0.2)
        .to(v, { n: 8, duration: 1.3, ease: 'power1.inOut', onUpdate: () => { num.current.textContent = Math.round(v.n); } }, 0.2);
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <div className="b-cd" ref={root}>
      <div className="b-cd-n"><strong><span ref={num}>8</span>x</strong><p>Up to 8x faster release cycles.</p></div>
      <div className="b-cd-g">
        <div className="row one"><small>One release cycle today</small><div><i /></div></div>
        <div className="row many"><small>The same stretch with Revolte</small><div>{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</div></div>
        <em>Illustrative. Every cycle still ends at a human sign-off.</em>
      </div>
    </div>
  );
}

/* ---------- Page ---------- */
export default function Base({ theme, onTheme }) {
  const root = useRef(null);
  useRise(root);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.b-hero [data-a]', { y: 18, opacity: 0, duration: 0.8, stagger: 0.07 });
    }, root);
    return () => ctx.revert();
  }, []);
  const trust = [
    ['aicpa.svg', 'SOC 2 Type 2', 'Independently audited controls across the platform.'],
    ['gdpr-1.svg', 'GDPR', 'Data handling published in the Trust Center.'],
    [null, 'Zero code retention', 'Your code is read to do the work, then not kept.'],
    ['cloud', 'Bring your own cloud', 'Run agents in your cloud, close to your code.'],
  ];
  return (
    <div className="b" data-theme={theme} ref={root}>
      <a className="b-skip" href="#main">Skip to content</a>
      <header className="b-nav">
        <div className="b-w b-nav-in">
          <a href="#" aria-label="Revolte home"><Logo /></a>
          <nav aria-label="Main"><a href="#">Platform</a><a href="#">Solutions</a><a href="#">Workflows</a><a href="#">Pricing</a><a href="#">Enterprise</a><a href="#">Docs</a></nav>
          <div className="b-nav-r">
            <button className="b-th" onClick={onTheme} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>{theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}</button>
            <a className="b-btn ghost hide-s" href={DEMO}>Book a Demo</a>
            <a className="b-btn" href={SIGNUP}>Start Free</a>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="b-hero">
          <div className="b-w">
            <p className="b-kick" data-a>The AI SDLC platform for engineering teams</p>
            <h1 data-a>Your always-on Software Factory</h1>
            <p className="b-sub" data-a>Describe the engineering work. Revolte plans it, builds it, tests it and stops for your sign-off.</p>
            <div data-a><Prompt /></div>
            <p className="b-demo" data-a>Rolling out to a team? <a href={DEMO}>Book a demo</a></p>
            <div className="b-logos" data-a>
              {CUSTOMERS.slice(0, 5).map(([f, n]) => <CustomerLogo key={f} file={f} name={n} dark={theme === 'dark'} />)}
            </div>
          </div>
        </section>

        <section className="b-sec">
          <div className="b-w">
            <h2 data-rise>An AI SDLC platform runs the whole lifecycle. <span>Not one step of it.</span></h2>
            <div data-rise><Lifecycle /></div>
          </div>
        </section>

        <section className="b-sec">
          <div className="b-w">
            <h2 data-rise>One run, start to finish. <span>A trigger, a sandbox, evidence and a gate.</span></h2>
            <RunSteps />
          </div>
        </section>

        <section className="b-sec">
          <div className="b-w">
            <h2 data-rise>The run stops for a person. <span>This is the screen they see.</span></h2>
            <div data-rise><Annotated /></div>
          </div>
        </section>

        <section className="b-sec">
          <div className="b-w">
            <h2 data-rise>One platform behind every workflow. <span>Governance wraps all of it.</span></h2>
            <div data-rise><Platform /></div>
          </div>
        </section>

        <section className="b-sec">
          <div className="b-w">
            <h2 data-rise>Eight use cases across the lifecycle. <span>Each one is a set of workflows.</span></h2>
            <div data-rise><Coverage /></div>
          </div>
        </section>

        <section className="b-sec">
          <div className="b-w"><Cadence /></div>
        </section>

        <section className="b-sec">
          <div className="b-w">
            <h2 data-rise>Built for the enterprise. <span>Every agent action is permissioned, approved and recorded.</span></h2>
            <div className="b-trust" data-rise>
              {trust.map(([img, t, d]) => (
                <SpotlightCard key={t} theme={theme} spotlightColor={theme === 'dark' ? 'rgba(255,255,255,.08)' : 'rgba(10,10,11,.05)'} borderGlow={0.25} className="b-trust-c">
                  <div className="ic">
                    {img === 'cloud' ? <><img className="blk" src="./logos/aws-runon.svg" alt="AWS" /><img className="blk" src="./logos/gcloud.svg" alt="Google Cloud" /></> : img ? <img src={`./logos/${img}`} alt="" /> : <ShieldCheck size={30} weight="light" />}
                  </div>
                  <h3>{t}</h3><p>{d}</p>
                </SpotlightCard>
              ))}
            </div>
            <div className="b-wall" data-rise>
              {CUSTOMERS.map(([f, n]) => <span key={f}><CustomerLogo file={f} name={n} dark={theme === 'dark'} /></span>)}
            </div>
            <p className="b-awards" data-rise><span>TiE50 Global Finalist 2026</span><span><img src="./logos/producthunt.svg" alt="" />#4 Product of the Day</span></p>
          </div>
        </section>

        <section className="b-cta">
          <div className="b-w">
            <h2 data-rise>What should your factory work on first?</h2>
            <div data-rise><Prompt id="p2" /></div>
            <p className="b-demo" data-rise>Free to start. <a href={DEMO}>Book a demo</a></p>
          </div>
        </section>
      </main>

      <footer className="b-foot">
        <div className="b-w b-foot-in">
          <div><Logo /><p>Your always-on Software Factory. The AI SDLC platform for engineering teams.</p></div>
          {[
            ['Platform', ['Overview', 'Workflows and agents', 'Harness', 'Context Management', 'Governance']],
            ['Solutions', ['Forward engineering', 'Quality engineering', 'Modernisation', 'Fleet operations', 'All use cases']],
            ['Resources', ['Docs', 'Guides', 'Changelog', 'Trust Center', 'Blog']],
            ['Company', ['Customers', 'Pricing', 'Contact', 'Book a demo']],
          ].map(([h, ls]) => <nav key={h} aria-label={h}><h4>{h}</h4>{ls.map(l => <a key={l} href="#">{l}</a>)}</nav>)}
        </div>
        <div className="b-w b-foot-b"><span>2026 Revolte</span><span>SOC 2 Type 2, GDPR, zero code retention, BYOC</span></div>
      </footer>
    </div>
  );
}
