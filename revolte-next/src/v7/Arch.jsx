import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, REDUCE } from '../shared.jsx';
import { Words, EASE } from './util.jsx';
import { Wire } from './Wires.jsx';

const TRACK = ['Trigger', 'Plan', 'Build', 'Test', 'Sign-off'];
const RUNS = ['R-3212', 'R-3213', 'R-3214', 'R-3215'];

/* Twelve weeks of cycle time, drawn as hairline bars. */
function Spark() {
  const v = [44, 40, 37, 31, 28, 22, 19, 15, 12, 10, 8, 6];
  return (
    <svg className="ar-spark" viewBox="0 0 240 64" aria-hidden="true">
      <path d="M0 63.5h240" className="ax" />
      {v.map((h, i) => <rect key={i} x={i * 20 + 4} y={63 - h * 1.3} width="12" height={h * 1.3} className={i === 11 ? 'hot' : ''} />)}
    </svg>
  );
}

/* Salt's platform plan, rebuilt: Governance frames five parts; the frame draws itself, cells settle, the track runs, sandboxes cycle. */
export function Arch() {
  const root = useRef(null);
  const [run, setRun] = useState(2);
  useLayoutEffect(() => {
    const el = root.current;
    if (REDUCE) { el.classList.add('live'); return; }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.ar-frame', start: 'top 78%', once: true }, onComplete: () => el.classList.add('live') });
      tl.fromTo('.ar-line rect', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' })
        .fromTo('.ar-gov', { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.6, ease: EASE }, 0.5)
        .fromTo('.ar-c', { opacity: 0, y: 18, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: EASE, stagger: 0.09 }, 0.55)
        .fromTo('.ar-int > div', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.7, ease: EASE, stagger: 0.08 }, 1.1);
    }, el);
    return () => ctx.revert();
  }, []);
  useEffect(() => {
    if (REDUCE) return;
    let vis = false;
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; });
    io.observe(root.current);
    const id = setInterval(() => { if (vis && !document.hidden) setRun(r => (r + 1) % RUNS.length); }, 1800);
    return () => { clearInterval(id); io.disconnect(); };
  }, []);
  return (
    <section className="ar" id="platform" ref={root} aria-labelledby="ar-h">
      <div className="ar-head">
        <Words text="One platform behind every workflow" id="ar-h" />
        <p>Laid out like the work itself. Engineers meet it through the portal, agents run inside the harness, and governance sits around all of it.</p>
      </div>
      <div className="ar-frame">
        <svg className="ar-line" aria-hidden="true" preserveAspectRatio="none"><rect x="0.5" y="0.5" rx="22" pathLength="1" /></svg>
        <p className="ar-gov"><span>Governance around everything</span><span className="ar-gov-d">gates, named approvers, audit record</span></p>
        <div className="ar-grid">
          <article className="ar-c ar-idp">
            <div><span className="ar-tag">Surface</span><h3>IDP and Platform</h3></div>
            <p>A portal for golden paths. Browse workflows, run them and read the evidence they leave.</p>
            <ul className="ar-paths" aria-label="Golden paths">
              <li>spring-boot-3.3</li><li>fix-a-cve</li><li>new-service</li><li>test-suite</li>
            </ul>
          </article>
          <article className="ar-c ar-cx">
            <span className="ar-tag">Understand</span>
            <h3>Context Management</h3>
            <p>Services, owners and dependencies as one graph that every run reads first.</p>
            <Wire kind="graph" className="ar-w" zoom={1.3} />
          </article>
          <article className="ar-c ar-wf">
            <span className="ar-tag">Compose</span>
            <h3>Workflows and agents</h3>
            <p>Compose, fork and run workflows node by node. 33 ready in the library.</p>
            <Wire kind="orbit" className="ar-w ar-w-wide" zoom={1.25} />
            <div className="ar-track">
              <span className="ar-rail" aria-hidden="true"><i /></span>
              <ol aria-label="Workflow track">
                {TRACK.map((n, i) => <li key={n} className={i === TRACK.length - 1 ? 'gate' : ''} style={{ '--i': i }}><i aria-hidden="true" />{n}</li>)}
              </ol>
            </div>
          </article>
          <article className="ar-c ar-di">
            <span className="ar-tag">Measure</span>
            <h3>Delivery Intelligence</h3>
            <p>Outcome, cost and cycle time for every run, by workflow and team.</p>
            <Spark />
            <p className="ar-cap"><span>Cycle time</span><span>12 weeks</span></p>
          </article>
          <article className="ar-c ar-hx">
            <div className="ar-hx-t">
              <span className="ar-tag">Execute</span>
              <h3>Revolte Harness</h3>
              <p>A sandbox per run with scoped permissions, in your cloud or ours. Torn down on every exit path.</p>
            </div>
            <Wire kind="dome" className="ar-w ar-w-dome" />
            <ul className="ar-sbx" aria-label="Sandboxes">
              {RUNS.map((r, i) => <li key={r} className={i === run ? 'on' : i < run ? 'done' : ''}><i aria-hidden="true" />{r}<span className="sr">{i === run ? ', running' : i < run ? ', torn down' : ', queued'}</span></li>)}
            </ul>
          </article>
        </div>
      </div>
      <div className="ar-int">
        <div><p>Native</p><ul><li><img src="./logos/jira.svg" alt="" />Jira</li><li><img src="./logos/github.svg" alt="" />GitHub</li><li><img src="./logos/figma.svg" alt="" />Figma</li></ul></div>
        <div><p>Everything else</p><ul><li><img src="./logos/mcp.svg" alt="" className="inv" />MCP</li></ul></div>
        <div><p>Runs in</p><ul><li><img src="./logos/aws-runon.svg" alt="AWS" className="aws" /></li><li><img src="./logos/gcloud.svg" alt="Google Cloud" className="gc" /></li></ul></div>
      </div>
    </section>
  );
}
