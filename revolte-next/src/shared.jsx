import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { mountConsole, consoleProgress, LOGO } from './console.js';
import './console.css';

gsap.registerPlugin(ScrollTrigger);

export const SIGNUP = 'https://console.revolte.ai/auth/signup';
export const DEMO = 'https://revolte.ai/contact';
export const REDUCE = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export const CUSTOMERS = [
  ['fiserv.svg', 'Fiserv'], ['kaseya.svg', 'Kaseya'], ['DCB.svg', 'DCB Bank'], ['mohawk.svg', 'Mohawk'], ['lucid.svg', 'Lucid'],
  ['indium-1.svg', 'Indium'], ['hedge-legal-1.svg', 'Hedge Legal'], ['carbon-one.svg', 'Carbon One'], ['PAMS-logo.svg', 'PAMS'], ['hr-opal.svg', 'HR Opal'],
];

export const USE_CASES = [
  ['Plan and specify', 'Epics become stories, with cost and risk written down.', 2],
  ['Forward engineering', 'Stories built, tested and raised as reviewed pull requests.', 6],
  ['Quality engineering', 'Test suites generated, migrated and kept current.', 5],
  ['Non-functional assurance', 'Security and performance findings fixed and verified.', 6],
  ['Modernisation and migration', 'Frameworks, legacy code and databases moved with proof.', 3],
  ['Fleet operations', 'One change rolled across every repository in waves.', 5],
  ['Run and operate', 'Incidents triaged against the live codebase.', 4],
  ['One-off assessments', 'A ranked, evidenced backlog from a fixed-scope review.', 2],
];

export const COMPONENTS = [
  ['Workflows and agents', 'Compose, fork and run workflows you can edit node by node.'],
  ['Harness', 'Every run gets its own sandbox with scoped permissions.'],
  ['Context Management', 'Your services, owners and dependencies as one graph.'],
  ['IDP and Platform', 'A portal to browse workflows, run them and read evidence.'],
  ['Delivery Intelligence', 'Outcome, cost and cycle time for every run.'],
  ['Governance', 'Named approvers, sign-off gates and an audit record.'],
];

export const STORY = [
  ['Ticket', 'home', 'A Jira bug arrives', 'PAY-482: a retried card capture charges the customer twice. A trigger starts the run.'],
  ['Question', 'run', 'Revolte asks what matters', 'It reads the ticket and 2,184 files, then asks the one question that changes the fix.'],
  ['Fix', 'code', 'It reproduces, then fixes', 'A failing test proves the bug. The fix lands on a branch inside a sandbox.'],
  ['Sign-off', 'gate', 'A person decides', 'The run stops. A named approver sees the diff, the tests and the scan.'],
  ['Evidence', 'evidence', 'The record closes it', 'Red before, green after, a clean re-scan. The ticket closes on evidence.'],
];

export const TRUST = [
  ['SOC 2 Type 2', 'Independently audited controls.'],
  ['GDPR', 'Data handling published in the Trust Center.'],
  ['Zero code retention', 'Your code is read to do the work, then not kept.'],
  ['Bring your own cloud', 'Run agents in your cloud, close to your code.'],
];

export const PROMPTS = [
  'Fix PAY-482: a retried card capture charges the customer twice',
  'Upgrade Spring Boot to 3.3 across every payments service',
  'Fix every critical CVE before Friday',
  'Build the new checkout flow from the Figma file',
];

export function Logo({ className = '' }) {
  return <span className={`rv-logo ${className}`} role="img" aria-label="Revolte" dangerouslySetInnerHTML={{ __html: LOGO }} />;
}

/* A Revolte product screen, built as HTML and scaled to its slot. `progress` runs 0..1 through a run. */
export function ProductScreen({ name = 'run', progress = 0.3, live = false, className = '', label }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const root = mountConsole(el, name);
    consoleProgress(root, progress);
    if (label) { el.removeAttribute('aria-hidden'); el.setAttribute('role', 'img'); el.setAttribute('aria-label', label); }
    if (!live || REDUCE) return;
    let t = progress, vis = false;
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; });
    io.observe(el);
    const id = setInterval(() => { if (!vis || document.hidden) return; t += 0.012; if (t > 1.2) t = 0.1; consoleProgress(root, Math.min(t, 0.99)); }, 400);
    return () => { clearInterval(id); io.disconnect(); };
  }, [name, live]);
  return <div ref={ref} className={`product ${className}`} />;
}

/* The chat box: the way in. Typed example prompts until the visitor types their own. */
export function ChatBox({ className = '', cta = 'Start Free', chips = true }) {
  const [val, setVal] = useState('');
  const [ghost, setGhost] = useState(REDUCE ? PROMPTS[0] : '');
  useEffect(() => {
    if (REDUCE || val) return;
    let i = 0, n = 0, dir = 1, hold = 0, id;
    const tick = () => {
      const s = PROMPTS[i % PROMPTS.length];
      if (hold > 0) { hold--; } else {
        n += dir;
        if (n >= s.length) { dir = -1; hold = 34; }
        if (n <= 0 && dir === -1) { dir = 1; i++; hold = 6; }
      }
      setGhost(s.slice(0, Math.max(0, n)));
      id = setTimeout(tick, dir === 1 ? 38 : 14);
    };
    id = setTimeout(tick, 600);
    return () => clearTimeout(id);
  }, [val]);
  const go = e => { e.preventDefault(); const q = val || ghost; window.location.href = `${SIGNUP}?prompt=${encodeURIComponent(q)}`; };
  return (
    <form className={`chatbox ${className}`} onSubmit={go}>
      <label className="sr" htmlFor="rv-prompt">Describe the work for Revolte</label>
      <div className="cb-field">
        <textarea id="rv-prompt" rows={2} value={val} onChange={e => setVal(e.target.value)} />
        {!val && <div className="cb-ghost" aria-hidden="true">{ghost}<i /></div>}
      </div>
      <div className="cb-row">
        {chips && <div className="cb-chips" aria-hidden="true">
          <span><img src="./logos/github.svg" alt="" />acme/payments</span>
          <span><img src="./logos/jira.svg" alt="" />PAY-482</span>
        </div>}
        <button type="submit" className="cb-go">{cta}</button>
      </div>
    </form>
  );
}

/* DCB's logo is a raster file, so it gets its own white version on dark backgrounds. */
export function CustomerLogo({ file, name, dark }) {
  const raster = file === 'DCB.svg';
  return <img src={`./logos/${raster && dark ? 'dcb-white.png' : file}`} alt={name} loading="lazy" className={raster ? 'raster' : undefined} />;
}

export function LogoRow({ className = '', count = 6, dark = false }) {
  return (
    <div className={`logorow ${className}`}>
      {CUSTOMERS.slice(0, count).map(([f, n]) => <CustomerLogo key={f} file={f} name={n} dark={dark} />)}
    </div>
  );
}

export function Footer({ className = '' }) {
  return (
    <footer className={`foot ${className}`}>
      <div className="foot-in">
        <Logo />
        <nav aria-label="Footer">
          <a href="#">Platform</a><a href="#">Use cases</a><a href="#">Workflows</a><a href="#">Pricing</a><a href="#">Trust Center</a><a href="#">Docs</a>
        </nav>
        <span className="foot-legal">2026 Revolte. SOC 2 Type 2, GDPR, zero code retention.</span>
      </div>
    </footer>
  );
}

/* Entry animation for a hero: lead first, support follows. Children carry data-lead / data-sup. */
export function useHeroEntrance(scope) {
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('[data-lead]', { y: 28, opacity: 0, duration: 0.9, stagger: 0.09 })
        .from('[data-sup]', { y: 16, opacity: 0, duration: 0.7, stagger: 0.07 }, 0.18)
        .from('[data-art]', { y: 40, opacity: 0, duration: 1.1 }, 0.28);
    }, scope);
    return () => ctx.revert();
  }, []);
}

/* Scroll reveal for anything marked data-rise inside the scope. */
export function useRise(scope) {
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-rise]').forEach(el => {
        gsap.from(el, { y: 26, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
      });
    }, scope);
    return () => ctx.revert();
  }, []);
}

export { gsap, ScrollTrigger };
