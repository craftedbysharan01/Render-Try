import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, REDUCE } from '../shared.jsx';
import { Words, EASE } from './util.jsx';
import { Wire } from './Wires.jsx';

/* Salt's platform plan, rebuilt: Governance draws itself around five parts, the node track runs,
   the harness cycles through run sandboxes. */
const RUNS = ['R-3212', 'R-3213', 'R-3214', 'R-3215'];
const TRACK = ['Trigger', 'Plan', 'Build', 'Test', 'Sign-off'];

function useCycle(n, ms, ref) {
  const [i, setI] = useState(2);
  useEffect(() => {
    if (REDUCE) return;
    let vis = false;
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; });
    io.observe(ref.current);
    const id = setInterval(() => { if (vis && !document.hidden) setI(v => (v + 1) % n); }, ms);
    return () => { clearInterval(id); io.disconnect(); };
  }, []);
  return i;
}

export function Arch() {
  const root = useRef(null);
  const run = useCycle(RUNS.length, 1700, root);
  useLayoutEffect(() => {
    if (REDUCE) { root.current.classList.add('drawn'); return; }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.ar-plan', start: 'top 72%', once: true }, onComplete: () => root.current?.classList.add('drawn') });
      tl.fromTo('.ar-frame rect', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, ease: EASE })
        .fromTo('.ar-gov', { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.7, ease: EASE }, 0.3)
        .fromTo('.ar-c', { opacity: 0, y: 28, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: EASE, stagger: { each: 0.1, from: 'center' }, clearProps: 'transform' }, 0.35)
        .fromTo('.ar-int > div', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8, ease: EASE, stagger: 0.08 }, 1.1);
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section className="ar" id="platform" ref={root} aria-labelledby="ar-h">
      <div className="ar-head">
        <Words text="One platform, laid out / like the *work* itself" id="ar-h" />
        <p data-rise>Every run passes through the same five parts. Governance sits around all of them, so nothing ships without a named decision.</p>
      </div>
      <div className="ar-plan">
        <svg className="ar-frame" aria-hidden="true" preserveAspectRatio="none"><rect x="0.5" y="0.5" rx="28" pathLength="1" /></svg>
        <p className="ar-gov"><img src="./logos/security-batch.svg" alt="" />Governance around everything: gates, named approvers, audit record</p>
        <div className="ar-grid">
          <article className="ar-c ar-idp">
            <img className="ar-i" src="./logos/rv-idp.svg" alt="" />
            <div><h3>IDP and Platform</h3><p>A portal for golden paths. Browse workflows, run them and read the evidence they leave.</p></div>
            <span className="ar-tag mono">Surface</span>
          </article>
          <article className="ar-c ar-cx">
            <span className="ar-tag mono">Understand</span>
            <h3>Context Management</h3>
            <p>Services, owners and dependencies as one graph that every run reads first.</p>
            <Wire kind="graph" className="ar-wire" />
          </article>
          <article className="ar-c ar-wf">
            <span className="ar-tag mono">Compose</span>
            <h3>Workflows and agents</h3>
            <p>Compose, fork and run workflows you can edit node by node.</p>
            <Wire kind="orbit" className="ar-wire ar-wire-wf" />
            <div className="ar-track" aria-label="A workflow: trigger, plan, build, test, sign-off" role="img">
              <span className="ar-line"><i /></span>
              {TRACK.map((s, i) => <span key={s} className={`ar-node${i === 4 ? ' gate' : ''}`} style={{ '--i': i }}><b />{s}</span>)}
            </div>
          </article>
          <article className="ar-c ar-di">
            <span className="ar-tag mono">Measure</span>
            <h3>Delivery Intelligence</h3>
            <p>Outcome, cost and cycle time for every run, by workflow and team.</p>
            <Wire kind="bars" className="ar-wire" />
          </article>
          <article className="ar-c ar-hx">
            <img className="ar-i" src="./logos/rv-harness.svg" alt="" />
            <div><h3>Revolte Harness</h3><p>A sandbox per run with scoped permissions, in your cloud or ours. Torn down on every exit.</p></div>
            <ul className="ar-sbx mono" aria-label={`Run sandboxes, ${RUNS[run]} active`}>
              {RUNS.map((r, i) => <li key={r} className={i === run ? 'on' : ''}>{r}</li>)}
            </ul>
            <span className="ar-tag mono">Execute</span>
          </article>
        </div>
      </div>
      <div className="ar-int">
        <div><p className="mono">Native</p><ul><li><img src="./logos/jira.svg" alt="" />Jira</li><li><img src="./logos/github.svg" alt="" />GitHub</li><li><img src="./logos/figma.svg" alt="" />Figma</li></ul></div>
        <div><p className="mono">Everything else</p><ul><li><img src="./logos/mcp.svg" alt="" className="ink" />MCP</li></ul></div>
        <div><p className="mono">Runs in</p><ul><li><img src="./logos/aws-runon.svg" alt="AWS" className="tall" /></li><li><img src="./logos/gcloud.svg" alt="Google Cloud" /></li></ul></div>
      </div>
    </section>
  );
}
