import { useLayoutEffect, useRef } from 'react';
import { Check, X, Warning, FileText, GitPullRequest, Rocket, ShieldWarning, Seal } from '@phosphor-icons/react';
import { gsap, REDUCE } from '../shared.jsx';
import { LINE } from '../common.jsx';
import { Words } from './util.jsx';

/* Eleven artefacts from eleven places. Each belongs to one station of the line. Scatter is x%, y% (card centre), rotation, scale. */
const CARDS = [
  { st: 0, kind: 'Jira', logo: 'jira.svg', t: 'PAY-482', d: 'Retried capture charges twice', at: [9, 16, -6, 1] },
  { st: 0, kind: 'GitHub issue', logo: 'github.svg', t: '#311 Timeout on retry', d: 'Opened by support', at: [31, 9, 4, 0.9] },
  { st: 1, kind: 'Spec', icon: FileText, t: 'Payments retry spec', d: 'v3, 4 open comments', at: [66, 10, -3, 0.95] },
  { st: 1, kind: 'Figma', logo: 'figma.svg', t: 'Checkout v4 / Payment', d: 'Frame 12 of 18', at: [89, 20, 7, 1.02], frame: true },
  { st: 2, kind: 'Pull request', icon: GitPullRequest, t: 'PR #1842', d: 'Add idempotency key, +42 -7', at: [7, 52, 5, 0.92] },
  { st: 3, kind: 'CI', icon: X, t: 'Build failed on main', d: 'CaptureIdempotencyTest', at: [92, 50, -5, 0.95], bad: true },
  { st: 3, kind: 'Test report', icon: Warning, t: '3 flaky tests', d: 'checkout-e2e fails 14% of runs', at: [15, 84, -4, 1] },
  { st: 4, kind: 'Scanner', icon: ShieldWarning, t: 'CVE-2024-38816', d: 'High, in spring-webmvc', at: [37, 78, 6, 0.88] },
  { st: 5, kind: 'Sign-off', icon: Check, t: 'Approved by Meera', d: 'Meera O., platform lead', at: [61, 84, -7, 1.04], gate: true },
  { st: 6, kind: 'Deploy', icon: Rocket, t: 'Deployed to staging', d: 'payments-api 2.14.1', at: [84, 80, 4, 0.9] },
  { st: 7, kind: 'Evidence', icon: Seal, t: 'Evidence record', d: 'Red before, green after, clean scan', at: [49, 93, 3, 0.86] },
];

function Card({ c }) {
  const I = c.icon;
  return (
    <div className={`v1-art${c.gate ? ' gate' : ''}${c.bad ? ' bad' : ''}`}>
      <span className="v1-art-k">{c.logo ? <img src={`./logos/${c.logo}`} alt="" /> : <I size={13} weight="bold" />}{c.kind}</span>
      <b>{c.t}</b>
      <span className="v1-art-d">{c.d}</span>
      {c.frame && <span className="v1-art-frame"><i /><i /><i /></span>}
    </div>
  );
}

export function Chaos() {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const el = root.current;
      el.classList.add('is-live');
      const stage = el.querySelector('.v1-chaos-stage');
      const cards = gsap.utils.toArray(el.querySelectorAll('.v1-art-wrap'));
      const slots = el.querySelectorAll('.v1-slot');
      const head = el.querySelector('.v1-chaos-head');
      const geo = () => {
        const s = stage.getBoundingClientRect();
        const per = {};
        return cards.map((card, i) => {
          const c = CARDS[i];
          const r = slots[c.st].getBoundingClientRect();
          const k = per[c.st] = (per[c.st] ?? -1) + 1;
          const w = card.offsetWidth, h = card.offsetHeight;
          const sc = r.width / w;
          return {
            sx: s.width * c.at[0] / 100 - w / 2, sy: s.height * c.at[1] / 100 - h / 2,
            tx: r.left - s.left, ty: r.top - s.top + k * (h * sc + 8), sc,
          };
        });
      };
      let G = geo();
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el.querySelector('.v1-chaos-pin'), start: 'top top', end: '+=200%', pin: true, scrub: 0.7, invalidateOnRefresh: true,
          onRefreshInit: () => { gsap.set(cards, { clearProps: 'transform' }); G = geo(); },
        },
      });
      cards.forEach((card, i) => {
        const c = CARDS[i];
        tl.fromTo(card,
          { x: () => G[i].sx, y: () => G[i].sy, rotation: c.at[2], scale: c.at[3], transformOrigin: '0 0' },
          { x: () => G[i].tx, y: () => G[i].ty, rotation: 0, scale: () => G[i].sc, ease: 'power2.inOut', duration: 0.62 }, 0.08 + i * 0.012);
      });
      tl.fromTo(head, { y: () => stage.offsetHeight * 0.3 }, { y: 0, ease: 'power2.inOut', duration: 0.6 }, 0.08)
        .fromTo(el.querySelectorAll('.v1-st-h'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, stagger: 0.025, duration: 0.2, ease: 'power1.out' }, 0.55)
        .fromTo(el.querySelector('.v1-line-rail'), { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: 'power1.inOut' }, 0.5)
        .to({}, { duration: 0.2 });
      return () => el.classList.remove('is-live');
    });
    mm.add('(max-width: 899px)', () => {
      gsap.fromTo(root.current.querySelectorAll('.v1-line > li'), { opacity: 0, y: 12 }, {
        opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.07,
        scrollTrigger: { trigger: root.current.querySelector('.v1-line'), start: 'top 85%', once: true },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="v1-chaos" ref={root} id="line">
      <div className="v1-chaos-pin">
        <div className="v1-chaos-stage">
          <div className="v1-chaos-head">
            <Words>Your lifecycle is scattered across tools. Revolte runs it as one line.</Words>
          </div>
          <div className="v1-line-wrap">
            <span className="v1-line-rail" aria-hidden="true" />
            <ol className="v1-line">
              {LINE.map(([name, desc, out], i) => (
                <li key={name} className={name === 'Sign-off' ? 'gate' : ''}>
                  <div className="v1-st-h">
                    <span className="v1-st-n">{i + 1}</span>
                    <h3>{name}</h3>
                    <p>{desc}</p>
                  </div>
                  <div className="v1-slot" />
                  <ul className="v1-st-chips" aria-label={`${name} artefacts`}>
                    {CARDS.filter(c => c.st === i).map(c => <li key={c.t} className={c.gate ? 'gate' : ''}>{c.t}</li>)}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
          <div className="v1-arts" aria-hidden="true">
            {CARDS.map(c => <div className="v1-art-wrap" key={c.t}><Card c={c} /></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
