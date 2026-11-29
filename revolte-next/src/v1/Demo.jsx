import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUp, Check, CircleNotch } from '@phosphor-icons/react';
import { REDUCE } from '../shared.jsx';
import { toSignup } from '../common.jsx';

/* Three scripted runs. Each is honest about what Revolte does: plan, parallel agents, a diff, tests, then a stop for a named person. */
export const SCENARIOS = [
  {
    pill: 'Fix a bug',
    seg: [['Fix '], ['PAY-482', 'jira'], [' in '], ['acme/payments', 'github'], [': a retried card capture charges the customer twice']],
    plan: ['Read PAY-482 and 2,184 files', 'Reproduce it with a failing test', 'Add an idempotency key to capture', 'Run the suite and re-scan'],
    lanes: ['Mapped the retry path', 'payments-api patched', 'Red to green', 'Clean re-scan'],
    diff: [['-', 'await gateway.capture(order)'], ['+', 'await gateway.capture(order, { idempotencyKey })']],
    tests: '214 passed',
    file: 'CaptureService.java',
  },
  {
    pill: 'Upgrade a framework',
    seg: [['Upgrade Spring Boot to 3.3 across '], ['acme/payments-*', 'github'], [' services for '], ['PLAT-219', 'jira']],
    plan: ['Found 7 services on Spring Boot 2.7', 'Upgrade in waves of two', 'Move javax imports to jakarta', 'Run every service suite'],
    lanes: ['7 services, 3 waves', 'Wave 1 upgraded', '1,382 passed so far', 'No new findings'],
    diff: [['-', '<version>2.7.18</version>'], ['+', '<version>3.3.4</version>']],
    tests: '1,382 passed',
    file: 'pom.xml',
  },
  {
    pill: 'Build from a design',
    seg: [['Build the checkout flow from '], ['Checkout v4', 'figma'], [' in '], ['acme/web', 'github'], [' for '], ['WEB-77', 'jira']],
    plan: ['Read 6 frames in Checkout v4', 'Match them to existing components', 'Build three steps and the routes', 'Add tests for each step'],
    lanes: ['6 frames mapped', 'Checkout steps built', '96 passed', 'Accessibility checked'],
    diff: [['+', '<CheckoutStep step="payment" />'], ['+', "{ path: '/checkout/:step', element: <Checkout /> }"]],
    tests: '96 passed',
    file: 'Checkout.tsx',
  },
];

const ROLES = ['Plan', 'Build', 'Test', 'Review'];
const LOGO = { jira: 'jira.svg', github: 'github.svg', figma: 'figma.svg' };
export const plain = s => s.seg.map(x => x[0]).join('');

/* Timings in ms, derived from one clock so the whole run pauses and resumes exactly. */
const CHAR = 40;
function times(s) {
  const type = plain(s).length * CHAR;
  const fire = type + 450;
  const open = fire + 160;
  return {
    type, fire, open,
    plan: open + 420, // first plan row, then every 500ms
    lane: open + 650,
    diff: open + 2500,
    test: open + 3050,
    gate: open + 3650,
    close: open + 3650 + 2900,
    end: open + 3650 + 2900 + 700,
  };
}
const ease = p => 1 - Math.pow(1 - Math.min(1, Math.max(0, p)), 3); // close to .22,1,.36,1
const clamp = p => Math.min(1, Math.max(0, p));

function Typed({ s, n, caret }) {
  let left = n;
  return (
    <>
      {s.seg.map(([txt, kind], i) => {
        if (left <= 0) return null;
        const part = txt.slice(0, left);
        left -= txt.length;
        if (!kind) return <span key={i}>{part}</span>;
        return <span key={i} className={`v1-ent v1-ent-${kind}`}><img src={`./logos/${LOGO[kind]}`} alt="" />{part}</span>;
      })}
      {caret && <i className="v1-caret" />}
    </>
  );
}

/* The run window. `t` is ms since the scenario started; everything is a pure function of it. */
function Run({ s, t, T }) {
  const planOn = k => t >= T.plan + k * 500;
  const planDone = k => t >= T.plan + k * 500 + 700;
  const lane = k => clamp((t - T.lane - k * 180) / (2200 + k * 260));
  return (
    <div className="v1-run">
      <div className="v1-run-body">
        <ol className="v1-plan">
          {s.plan.map((p, k) => (
            <li key={p} className={planOn(k) ? 'on' : ''}>
              <span className={`v1-tick${planDone(k) ? ' done' : ''}`}>{planDone(k) ? <Check size={11} weight="bold" /> : <CircleNotch size={11} weight="bold" />}</span>
              {p}
            </li>
          ))}
        </ol>
        <ul className="v1-lanes">
          {ROLES.map((r, k) => {
            const p = lane(k);
            return (
              <li key={r} className={t >= T.lane + k * 180 ? 'on' : ''}>
                <span className="v1-role">{r}</span>
                <span className="v1-lane-t">{p >= 1 ? s.lanes[k] : p > 0 ? 'Working' : 'Queued'}</span>
                <span className="v1-bar"><i style={{ transform: `scaleX(${p})` }} /></span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="v1-run-foot">
        <div className={`v1-diff${t >= T.diff ? ' on' : ''}`}>
          <span className="v1-file">{s.file}</span>
          {s.diff.map(([m, l], k) => <code key={k} className={m === '+' ? 'add' : 'del'}><b>{m}</b>{l}</code>)}
        </div>
        <div className={`v1-tests${t >= T.test ? ' on' : ''}`}><Check size={12} weight="bold" />{s.tests}<span>0 failed</span></div>
      </div>
      <div className={`v1-gate${t >= T.gate ? ' on' : ''}`}>
        <span className="v1-gate-dot" />
        Waiting for sign-off: Meera O.
        <span className="v1-gate-av">MO</span>
      </div>
    </div>
  );
}

/* The hero prompt: a real, labelled textarea. While idle it runs a scripted example; any hover or focus hands it to the visitor. */
export function DemoPrompt({ id = 'v1-hero-prompt', onReady }) {
  const box = useRef(null);
  const inner = useRef(null);
  const ta = useRef(null);
  const [mode, setMode] = useState(REDUCE ? 'static' : 'wait'); // wait | demo | edit | static
  const [idx, setIdx] = useState(0);
  const [t, setT] = useState(REDUCE ? 1e9 : 0);
  const [val, setVal] = useState('');
  const [runH, setRunH] = useState(0);
  const vis = useRef(true);
  const resume = useRef(0);
  const s = SCENARIOS[idx];
  const T = times(s);

  // Measure the run window once laid out; its rows reserve space so the height is stable.
  useLayoutEffect(() => {
    const el = inner.current;
    const ro = new ResizeObserver(() => {
      setRunH(el.scrollHeight);
      box.current?.parentElement?.style.setProperty('--run-h', el.scrollHeight + 'px');
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Start after the hero intro has placed the box.
  useEffect(() => {
    if (REDUCE) return;
    const id = setTimeout(() => setMode(m => (m === 'wait' ? 'demo' : m)), 1900);
    return () => clearTimeout(id);
  }, []);

  // Pause while off-screen.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { vis.current = e.isIntersecting; }, { threshold: 0.15 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  // One clock for the script. It only advances while the demo is visible and the tab is open.
  useEffect(() => {
    if (mode !== 'demo') return;
    let raf, last = performance.now();
    const loop = now => {
      const dt = Math.min(64, now - last);
      last = now;
      if (vis.current && !document.hidden) {
        setT(prev => prev + dt);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [mode, idx]);

  // Next scenario once this one has played out.
  useEffect(() => {
    if (mode === 'demo' && t >= T.end) { setIdx(i => (i + 1) % SCENARIOS.length); setT(0); }
  }, [t, mode, T.end]);

  const takeOver = () => {
    clearTimeout(resume.current);
    if (mode === 'demo' || mode === 'wait') { setMode('edit'); setT(0); }
  };
  const maybeResume = () => {
    if (REDUCE) return;
    clearTimeout(resume.current);
    resume.current = setTimeout(() => {
      const focused = document.activeElement === ta.current;
      if (!focused && !ta.current.value && box.current && !box.current.matches(':hover')) {
        setIdx(i => (i + 1) % SCENARIOS.length);
        setT(0);
        setMode('demo');
      }
    }, 2200);
  };
  useEffect(() => () => clearTimeout(resume.current), []);

  const demo = mode === 'demo' || mode === 'wait';
  const n = demo ? Math.min(plain(s).length, Math.floor(t / CHAR)) : 0;
  const fired = demo && t >= T.fire && t < T.fire + 220;
  // Open and close the run window: 500ms out, 400ms back, both eased.
  let open = 0;
  if (mode === 'static') open = 1;
  else if (demo) open = t < T.close ? ease((t - T.open) / 500) : 1 - ease((t - T.close) / 400);
  const fade = demo && t > T.close + 400 ? 1 - clamp((t - T.close - 400) / 250) : 1;
  const running = demo && t >= T.open && t < T.close;
  const go = e => { e.preventDefault(); toSignup(val.trim() || plain(s)); };

  return (
    <form
      ref={box}
      className={`v1-box is-${mode}${running ? ' is-running' : ''}`}
      onSubmit={go}
      onPointerEnter={takeOver}
      onPointerLeave={maybeResume}
      onFocusCapture={takeOver}
      onBlurCapture={maybeResume}
    >
      <label className="sr" htmlFor={id}>Describe the work for Revolte</label>
      <div className="v1-field">
        <textarea
          id={id}
          ref={ta}
          rows={2}
          value={val}
          onChange={e => setVal(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.currentTarget.form.requestSubmit(); } }}
          placeholder={demo ? '' : mode === 'static' ? plain(SCENARIOS[0]) : 'Describe a ticket, an upgrade or a design to build'}
        />
        {demo && (
          <div className={`v1-typed${running || t >= T.close ? ' dim' : ''}`} aria-hidden="true" style={{ opacity: fade }}>
            <Typed s={s} n={n} caret={t < T.fire} />
          </div>
        )}
      </div>
      <div className="v1-runwrap" aria-hidden="true" style={{ height: runH * open, opacity: Math.min(1, open * 1.6) }}>
        <div ref={inner}><Run s={s} t={mode === 'static' ? 1e9 : t} T={T} /></div>
      </div>
      <div className="v1-boxfoot">
        {running || mode === 'static' ? (
          <span className="v1-from" aria-hidden="true">
            <span className="v1-tag">Example run</span>
            <span>{mode === 'static' || t >= T.gate ? 'Stopped for sign-off' : '4 agents, each in its own sandbox'}</span>
          </span>
        ) : (
          <span className="v1-from">
            <img src="./logos/jira.svg" alt="" /><img src="./logos/github.svg" alt="" /><img src="./logos/figma.svg" alt="" />
            <span>Starts from Jira, GitHub or Figma</span>
          </span>
        )}
        <button type="submit" className={`v1-send${fired ? ' fire' : ''}`}>
          Start free<ArrowUp size={15} weight="bold" />
        </button>
      </div>
    </form>
  );
}

/* Suggestions under the box: real buttons that fill the prompt for editing. */
export function Suggestions({ target = 'v1-hero-prompt' }) {
  const fill = s => {
    const el = document.getElementById(target);
    if (!el) return;
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set;
    setter.call(el, plain(s));
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.focus();
  };
  return (
    <div className="v1-sugg" role="group" aria-label="Example requests">
      {SCENARIOS.map(s => <button key={s.pill} type="button" onClick={() => fill(s)}>{s.pill}</button>)}
    </div>
  );
}
