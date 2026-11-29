import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUp } from '@phosphor-icons/react';
import { gsap, REDUCE, DEMO, SIGNUP, CUSTOMERS, COMPONENTS, TRUST, ProductScreen } from '../shared.jsx';
import { LINE, toSignup } from '../common.jsx';
import { useReveal, useOnEnter, useTyped, inView, EASE } from './parts.jsx';

function Head({ title, lede, className = '' }) {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <div ref={ref} className={`sh-head ${className}`}>
      <h3 data-rv>{title}</h3>
      {lede && <p data-rv className="lede">{lede}</p>}
    </div>
  );
}

/* I. The line: eight stations, one rule that draws as you read. */
export function LineChapter() {
  const wrap = useRef(null);
  useLayoutEffect(() => {
    const el = wrap.current, rule = el.querySelector('.line-rule i'), stn = el.querySelectorAll('.stn');
    const mark = p => stn.forEach((s, k) => s.toggleAttribute('data-on', p >= (k + 0.15) / 8 || REDUCE));
    if (REDUCE) { mark(1); return; }
    const mm = gsap.matchMedia();
    mm.add({ wide: '(min-width: 1280px)', narrow: '(max-width: 1279.98px)' }, c => {
      const prop = c.conditions.wide ? 'scaleX' : 'scaleY';
      gsap.fromTo(rule, { [prop]: 0 }, {
        [prop]: 1, ease: 'none',
        scrollTrigger: { trigger: el, start: c.conditions.wide ? 'top 70%' : 'top 60%', end: c.conditions.wide ? 'bottom 55%' : 'bottom 60%', scrub: 0.4, onUpdate: s => mark(s.progress), onRefresh: s => mark(s.progress) },
      });
    });
    return () => mm.revert();
  }, []);
  return (
    <>
      <Head title="One run, eight stations, one human decision" lede="Humans define intent. Revolte runs every station around it and stops once, at the gate, for a named person to sign off." />
      <div ref={wrap} className="line">
        <div className="line-rule" aria-hidden="true"><i /></div>
        <ol>
          {LINE.map(([n, d, o], k) => (
            <li key={n} className={k === 5 ? 'stn stn-gate' : 'stn'}>
              <span className="stn-dot" aria-hidden="true" />
              <h4>{n}</h4>
              <p>{d}</p>
              <span className="stn-out">{o}</span>
            </li>
          ))}
        </ol>
      </div>
      <p className="cap">The outputs above are from one real run shape: PAY-482, a retried card capture that charged a customer twice.</p>
    </>
  );
}

const GLYPHS = [
  <><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="12" cy="18" r="2.5" /><path d="M8.5 6h7M7.3 8.2l3.4 7.4M16.7 8.2l-3.4 7.4" /></>,
  <><rect x="3" y="3" width="18" height="18" rx="3" strokeDasharray="2.5 2.5" /><rect x="8" y="8" width="8" height="8" rx="1.5" /></>,
  <><circle cx="12" cy="12" r="2.5" /><circle cx="4.5" cy="5" r="1.8" /><circle cx="19.5" cy="5" r="1.8" /><circle cx="4.5" cy="19" r="1.8" /><circle cx="19.5" cy="19" r="1.8" /><path d="M6 6.4l4.2 4M18 6.4l-4.2 4M6 17.6l4.2-4M18 17.6l-4.2-4" /></>,
  <><rect x="3" y="3" width="7.5" height="7.5" rx="1.5" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" /></>,
  <><path d="M4 20V13M10 20V8M16 20v-5M22 20H2" /><path d="M4 9l6-4 6 5 5-4" /></>,
  <><path d="M12 2.8l7.5 3v5.6c0 4.6-3.2 8.2-7.5 9.8-4.3-1.6-7.5-5.2-7.5-9.8V5.8z" /><path d="M8.6 12.2l2.3 2.3 4.6-4.8" /></>,
];
const Glyph = ({ k }) => <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">{GLYPHS[k]}</svg>;

/* II. The platform: six parts as feature units, and the diagram of governance around the other five. */
export function PlatformChapter() {
  const gov = useRef(null);
  const [hi, setHi] = useState(-1);
  useOnEnter(gov,
    el => { gsap.set(el.querySelector('.gov-ring rect'), { strokeDashoffset: 1 }); gsap.set(el.querySelectorAll('.blk'), { opacity: 0.25 }); },
    el => {
      gsap.to(el.querySelectorAll('.blk'), { opacity: 1, duration: 0.5, stagger: 0.08, ease: EASE });
      gsap.to(el.querySelector('.gov-ring rect'), { strokeDashoffset: 0, duration: 1.6, delay: 0.35, ease: 'power3.inOut' });
    }, 'top 75%');
  const hov = k => ({ onMouseEnter: () => setHi(k), onMouseLeave: () => setHi(-1) });
  return (
    <>
      <Head title="Six parts that work as one factory" lede="Workflows run inside a harness, informed by your context, browsed in one portal and measured as they go. Governance wraps every one of them." />
      <div className="plat">
        <div ref={gov} className={`gov${hi === 5 ? ' gov-hi' : ''}`} role="img" aria-label="Diagram: Governance surrounds the other five parts: Workflows and agents, Harness, Context Management, IDP and Platform, and Delivery Intelligence.">
          <svg className="gov-ring" aria-hidden="true" focusable="false"><rect x="1" y="1" rx="18" pathLength="1" /></svg>
          <span className="gov-tag" {...hov(5)}><Glyph k={5} />Governance<em>around every run</em></span>
          <div className="gov-grid">
            {[0, 1, 2, 3, 4].map(k => (
              <div key={k} className={`blk blk-${k}${hi === k ? ' on' : ''}`} {...hov(k)}>
                <Glyph k={k} /><span>{COMPONENTS[k][0]}</span>
              </div>
            ))}
          </div>
        </div>
        <ul className="units">
          {COMPONENTS.map(([n, d], k) => (
            <li key={n} className={`unit${hi === k ? ' on' : ''}`} {...hov(k)}>
              <span className="unit-m"><Glyph k={k} /></span>
              <h4>{n}</h4>
              <p>{d}</p>
            </li>
          ))}
        </ul>
      </div>
      <p className="integr">
        <span className="integr-l"><img src="./logos/jira.svg" alt="Jira" /><img src="./logos/github.svg" alt="GitHub" /><img src="./logos/figma.svg" alt="Figma" /><img src="./logos/mcp.svg" alt="MCP" className="mono" /></span>
        Jira, GitHub and Figma native. Everything else connects through MCP.
      </p>
    </>
  );
}

const CLOUD = [
  ['Fix PAY-482: a retried card capture charges the customer twice', 'jira.svg', 'Jira, PAY-482', 'Forward engineering'],
  ['Upgrade Spring Boot to 3.3 across every payments service', 'github.svg', 'GitHub, 14 repositories', 'Modernisation and migration'],
  ['Fix every critical CVE before Friday', 'github.svg', 'GitHub, security alerts', 'Non-functional assurance'],
  ['Build the new checkout flow from the Figma file', 'figma.svg', 'Figma, Checkout v4', 'Forward engineering'],
  ['Generate tests for the billing service and keep them current', 'github.svg', 'GitHub, billing-svc', 'Quality engineering'],
  ['Roll the new logging library across all 40 repositories in waves', 'github.svg', 'GitHub, 40 repositories', 'Fleet operations'],
  ['Triage last night’s checkout incident against the live code', 'jira.svg', 'Jira, INC-219', 'Run and operate'],
];
/* Slot 0 is in focus; the rest sit behind at depth (x in % of the stage width). */
const SLOTS = [
  { x: 0, y: 0, s: 1, b: 0, o: 1, d: 0 },
  { x: -31, y: -190, s: 0.78, b: 3, o: 0.55, d: 0.6 },
  { x: 30, y: -205, s: 0.72, b: 4, o: 0.45, d: 0.8 },
  { x: -34, y: 165, s: 0.7, b: 5, o: 0.4, d: 0.9 },
  { x: 32, y: 175, s: 0.8, b: 2, o: 0.6, d: 0.5 },
  { x: -3, y: -265, s: 0.6, b: 6, o: 0.3, d: 1 },
  { x: 4, y: 262, s: 0.64, b: 5.5, o: 0.34, d: 1 },
];

const NOTES = [
  ['The run stops here. Nothing merges until a person approves.', '.gh'],
  ['The approver is named per service, so the right person decides.', '.who'],
  ['The evidence travels with the request: diff, tests, scan and reproduction.', '.card'],
];

/* III. The gate: the one product screen, then the prompts teams start from. */
export function GateChapter({ pickPrompt }) {
  const [order, setOrder] = useState(CLOUD.map((_, k) => k));
  const cloud = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      cloud.current.querySelectorAll('.pc-w').forEach(w => {
        gsap.fromTo(w, { y: () => 60 * +w.dataset.d }, { y: () => -60 * +w.dataset.d, ease: 'none', scrollTrigger: { trigger: cloud.current, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);
  const frame = useRef(null);
  useLayoutEffect(() => {
    const f = frame.current;
    const place = () => {
      const fr = f.getBoundingClientRect();
      f.querySelectorAll('.gate-pin').forEach((pin, k) => {
        const t = f.querySelector(`.product ${NOTES[k][1]}`);
        if (!t) { pin.hidden = true; return; }
        const r = t.getBoundingClientRect();
        pin.hidden = false;
        pin.style.left = `${r.left - fr.left - 22}px`;
        pin.style.top = `${r.top - fr.top + Math.min(r.height / 2, 14)}px`;
      });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(f);
    return () => ro.disconnect();
  }, []);
  const pick = k => {
    const s = order.indexOf(k);
    if (s > 0) { const n = order.slice(); [n[0], n[s]] = [n[s], n[0]]; setOrder(n); }
    pickPrompt(CLOUD[k][0]);
  };
  return (
    <>
      <Head title="One stop, by design" lede="Every run halts at the gate with the diff, the tests and the scan in front of a named approver. Nothing merges until that person says so." />
      <figure className="gatefig">
        <div ref={frame} className="gate-frame">
          <ProductScreen name="gate" progress={0.86} label="A Revolte run stopped at the sign-off gate. Tomas Kerr, Platform lead, is shown the diff, 248 passing tests, a clean security scan and the reproduction, with Approve and Send back options." />
          {NOTES.map((_, k) => <span key={k} className="gate-pin" aria-hidden="true">{k + 1}</span>)}
        </div>
        <figcaption>
          <ol className="gate-notes">
            {NOTES.map(([t], k) => <li key={k}><span className="gate-n" aria-hidden="true">{k + 1}</span>{t}</li>)}
          </ol>
        </figcaption>
      </figure>

      <Head className="cloud-head" title="What teams ask Revolte" lede="Choose a prompt to load it into the prompt bar, then press Start free." />
      <div ref={cloud} className="cloud">
        {CLOUD.map(([t, logo, src, uc], k) => {
          const slot = order.indexOf(k), S = SLOTS[slot];
          return (
            <div key={k} className="pc-w" data-d={S.d} style={{ zIndex: 10 - slot }}>
              <button type="button" className={`pc${slot === 0 ? ' pc-on' : ''}`} onClick={() => pick(k)} aria-label={`${t}, ${uc}`}
                style={{ '--x': S.x, '--y': `${S.y}px`, '--s': S.s, '--b': `${S.b}px`, '--o': S.o }}>
                <span className="pc-src" data-t={src}><img src={`./logos/${logo}`} alt="" /></span>
                <span className="pc-t" data-t={t} />
                <span className="pc-uc" data-t={uc} />
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}

/* IV. The proof: the one stat, rolled once, beside a labelled illustration. */
export function ProofChapter() {
  const stat = useRef(null);
  useOnEnter(stat,
    el => { gsap.set(el.querySelector('.odo-col'), { yPercent: 70 }); gsap.set(el.querySelectorAll('.cad-b i'), { scaleY: 0 }); },
    el => {
      gsap.fromTo(el.querySelector('.odo-col'), { yPercent: 70 }, { yPercent: 0, duration: 1.6, ease: EASE });
      gsap.to(el.querySelectorAll('.cad-a i'), { scaleY: 1, duration: 0.5, stagger: 0.45, ease: EASE });
      gsap.to(el.querySelectorAll('.cad-b i'), { scaleY: 1, duration: 0.4, stagger: 0.055, delay: 0.2, ease: EASE });
    }, 'top 78%');
  const ticks = n => Array.from({ length: n }, (_, k) => <i key={k} style={{ left: `${((k + 0.5) / n) * 100}%` }} />);
  return (
    <>
      <div ref={stat} className="proof">
        <p className="stat">
          <span className="sr">Up to 8x faster release cycles</span>
          <span className="stat-pre" aria-hidden="true">Up to</span>
          <span className="stat-big" aria-hidden="true">
            <span className="odo"><span className="odo-col">{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => <span key={d}>{d}</span>)}</span></span>x
          </span>
          <span className="stat-post" aria-hidden="true">faster release cycles</span>
        </p>
        <figure className="cad">
          <div className="cad-row"><span className="cad-l">Before</span><div className="cad-t cad-a">{ticks(3)}</div></div>
          <div className="cad-row"><span className="cad-l">With Revolte</span><div className="cad-t cad-b">{ticks(24)}</div></div>
          <div className="cad-axis" aria-hidden="true"><span>Week 1</span><span>Week 13</span></div>
          <figcaption>Illustration of release cadence over one quarter, not customer data. Each mark is one release.</figcaption>
        </figure>
      </div>
      <Head title="Running at" />
      <ul className="wall">
        {CUSTOMERS.map(([f, n]) => (
          <li key={f}><img src={`./logos/${f === 'DCB.svg' ? 'dcb-white.png' : f}`} alt={n} loading="lazy" className={f === 'DCB.svg' ? 'inv' : undefined} /></li>
        ))}
      </ul>
      <ul className="awards">
        <li><span className="aw-mark" aria-hidden="true">TiE50</span><span><b>TiE50 Global Finalist</b><small>2026</small></span></li>
        <li><img src="./logos/producthunt.svg" alt="" className="aw-ph" /><span><b>Product Hunt</b><small>#4 Product of the Day</small></span></li>
      </ul>
    </>
  );
}

/* V. Built to be reviewed: the four answers a security review asks for first. */
export function ReviewChapter() {
  const extra = [
    ['./logos/aicpa.svg', 'AICPA SOC 2 badge'],
    ['./logos/gdpr-1.svg', 'GDPR badge'],
    null, null,
  ];
  return (
    <>
      <Head title="The questions a security review asks first" lede="Answered before the first run, so the pilot is about the work and not the paperwork." />
      <ul className="trust">
        {TRUST.map(([n, d], k) => (
          <li key={n}>
            <h4>{n}</h4>
            <p>{d}</p>
            <span className="trust-b">{extra[k] && <img src={extra[k][0]} alt={extra[k][1]} />}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

/* Close: the prompt again, in a frame that echoes the intro. */
export function Close() {
  const ref = useRef(null);
  const [val, setVal] = useState('');
  const [focus, setFocus] = useState(false);
  const [seen, setSeen] = useState(false);
  useEffect(() => inView(ref.current, setSeen), []);
  const ghost = useTyped(!val && !focus && seen);
  useOnEnter(ref,
    el => gsap.set(el.querySelectorAll('.cf-l'), { scaleX: 0, scaleY: 0 }),
    el => gsap.to(el.querySelectorAll('.cf-l'), { scaleX: 1, scaleY: 1, duration: 1.1, stagger: 0.08, ease: 'power3.inOut' }), 'top 75%');
  return (
    <section ref={ref} className="close" aria-labelledby="close-h">
      <span className="cf-l cf-t" aria-hidden="true" /><span className="cf-l cf-b" aria-hidden="true" />
      <span className="cf-l cf-ls" aria-hidden="true" /><span className="cf-l cf-rs" aria-hidden="true" />
      <div className="close-in">
        <h2 id="close-h">Give Revolte its first ticket</h2>
        <form className="pf pf-close" onSubmit={e => { e.preventDefault(); const q = val.trim() || ghost; q ? toSignup(q) : (location.href = SIGNUP); }}>
          <div className="pf-in">
            <label className="sr" htmlFor="v2-prompt-close">Describe the work for Revolte</label>
            <div className="pf-field">
              <textarea id="v2-prompt-close" name="prompt" rows={2} value={val} onChange={e => setVal(e.target.value)} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} />
              {!val && <div className="pf-ghost" aria-hidden="true">{ghost}{!REDUCE && <i />}</div>}
            </div>
            <div className="pf-row">
              <span className="pf-src"><span>Runs in your cloud. Stops for your sign-off.</span></span>
              <button type="submit" className="cta cta-ink pf-go">Start free<ArrowUp size={14} weight="bold" aria-hidden="true" /></button>
            </div>
          </div>
        </form>
        <p className="close-alt">Want to see it on your own codebase first? <a className="cta cta-line" href={DEMO}>Book a demo</a></p>
      </div>
    </section>
  );
}
