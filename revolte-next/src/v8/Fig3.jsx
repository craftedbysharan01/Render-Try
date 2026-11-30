import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, REDUCE } from '../shared.jsx';
import { PARTS } from './data.js';
import { FigHead } from './parts.jsx';

/* Axonometric geometry, in pixels of the drawing. The plane is flattened (A across, B down) so every exploded plate shows its whole top face. */
const S = 180, T = 10, M = 24, G = 98, A = 0.9, B = 0.3;
const SF = S + 2 * M;
const CX = 14 + SF * A, Y0 = Math.round(2 * M * B + 14 + 10), YMID = Y0 + 2 * G;
const VW = 540, VH = Math.round(Y0 + 5 * G - 2 * M * B + 2 * SF * B + 12);
export const ROW = G, FIRST = Y0 + S * B;

const rhomb = (y, s = S, x = CX) => `M${x} ${y} L${x + s * A} ${y + s * B} L${x} ${y + 2 * s * B} L${x - s * A} ${y + s * B}Z`;
const sides = y => `M${CX - S * A} ${y + S * B} v${T} L${CX} ${y + 2 * S * B + T} L${CX + S * A} ${y + S * B + T} v${-T} M${CX} ${y + 2 * S * B} v${T}`;

/* What is etched on each plate's top face, drawn flat on a 180 square and projected by the group's matrix. */
const ETCH = [
  /* Workflows and agents: steps, a branch, a gate. */
  <g key="0"><path d="M30 90 H50 M68 90 H84 M102 90 L114 62 H126 M102 90 L114 118 H126 M144 62 H154 V118 H144" /><rect x="50" y="81" width="18" height="18" /><rect x="84" y="81" width="18" height="18" /><rect x="126" y="53" width="18" height="18" /><rect x="126" y="109" width="18" height="18" /><circle cx="25" cy="90" r="5" /></g>,
  /* Harness: sandboxes, each closed; one being torn down. */
  <g key="1"><rect x="28" y="28" width="54" height="54" /><rect x="98" y="28" width="54" height="54" /><rect x="28" y="98" width="54" height="54" /><rect x="98" y="98" width="54" height="54" strokeDasharray="3 3" /><path d="M42 55 h26 M112 55 h26 M42 125 h26" /></g>,
  /* Context Management: one graph. */
  <g key="2"><path d="M42 50 L90 76 L138 42 M90 76 L62 126 L120 138 L90 76 M120 138 L146 98 L138 42" /><circle cx="42" cy="50" r="6" /><circle cx="90" cy="76" r="9" /><circle cx="138" cy="42" r="6" /><circle cx="62" cy="126" r="6" /><circle cx="120" cy="138" r="6" /><circle cx="146" cy="98" r="6" /></g>,
  /* IDP and Platform: a catalogue of tiles. */
  <g key="3"><rect x="28" y="28" width="36" height="36" /><rect x="72" y="28" width="36" height="36" /><rect x="116" y="28" width="36" height="36" /><rect x="28" y="72" width="36" height="36" /><rect x="72" y="72" width="36" height="36" /><rect x="116" y="72" width="36" height="36" /><path d="M28 124 H152 M28 138 H112 M28 152 H132" /></g>,
  /* Delivery Intelligence: a measured trend. */
  <g key="4"><path d="M30 152 H152 M30 152 V28" /><path d="M40 132 L64 118 L88 124 L112 86 L136 52" /><circle cx="64" cy="118" r="4" /><circle cx="88" cy="124" r="4" /><circle cx="112" cy="86" r="4" /><circle cx="136" cy="52" r="5" /></g>,
];

/* Fig. 3. Five plates separate as you scroll; Governance is the case that holds them. */
export function Fig3() {
  const root = useRef(null), svg = useRef(null);
  const [hot, setHot] = useState(-1), [pinned, setPinned] = useState(-1);
  const act = hot >= 0 ? hot : pinned;
  useLayoutEffect(() => {
    const el = svg.current;
    const plates = [...el.querySelectorAll('.iso-plate')], leads = [...el.querySelectorAll('.iso-lead')];
    const q = s => el.querySelector(s);
    /* e runs 0 (stacked) to 1 (exploded). */
    const layout = e => {
      const gap = 14 + (G - 14) * e;
      const y = i => YMID + (i - 2) * gap;
      plates.forEach((p, i) => p.setAttribute('transform', `translate(0 ${y(i) - (Y0 + i * G)})`));
      const top = y(0) - 2 * M * B - 14, bot = y(4) + T + 8 + (G - 2 * M * B - T - 8) * e, s = SF, w = s * A, h = s * B;
      q('.case-top').setAttribute('d', rhomb(top, s));
      q('.case-bot').setAttribute('d', rhomb(bot, s));
      q('.case-v').setAttribute('d', `M${CX - w} ${top + h} V${bot + h} M${CX} ${top + 2 * h} V${bot + 2 * h} M${CX + w} ${top + h} V${bot + h}`);
      q('.case-b').setAttribute('d', `M${CX} ${top} V${bot}`);
    };
    if (REDUCE) { layout(1); return; }
    const state = { e: 0 };
    layout(0);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 78%', end: 'top 12%', scrub: 0.5 } });
      tl.to(state, { e: 1, duration: 1, ease: 'power1.inOut', onUpdate: () => layout(state.e) })
        .fromTo(leads, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.3, stagger: 0.07, ease: 'none' }, 0.72)
        .fromTo('.iso-dot', { opacity: 0 }, { opacity: 1, duration: 0.1, stagger: 0.07 }, 0.72)
        .fromTo('.pl li', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.07, ease: 'power2.out' }, 0.8);
    }, root);
    return () => ctx.revert();
  }, []);
  const lx = CX + S * A, cw = SF * A;
  return (
    <section className="fig f3" id="fig-3" ref={root} aria-labelledby="f3-h">
      <div className="wrap">
        <FigHead n={3} id="f3-h" title="Six parts, one factory">
          Five layers do the work. Governance is the case around all of them, so nothing runs outside it.
        </FigHead>
        <div className={`iso${act >= 0 ? ' has-hot' : ''}`} style={{ '--row': `${ROW}px`, '--first': `${FIRST}px`, '--vh': VH, '--vw': VW }}>
          <svg ref={svg} className="iso-svg" viewBox={`0 0 ${VW} ${VH}`} role="img" aria-label="Exploded drawing of the platform: five stacked layers inside a governance case">
            <g className={`iso-case${act === 5 ? ' hot' : ''}`}>
              <path className="case-bot" /><path className="case-b" />
            </g>
            {[4, 3, 2, 1, 0].map(i => (
              <g key={i} className={`iso-plate${act === i ? ' hot' : ''}`}>
                <path className="pl-side" d={sides(Y0 + i * G)} />
                <path className="pl-top" d={rhomb(Y0 + i * G)} />
                <g className="pl-etch" transform={`matrix(${A} ${B} ${-A} ${B} ${CX} ${Y0 + i * G})`}>{ETCH[i]}</g>
              </g>
            ))}
            <g className={`iso-case${act === 5 ? ' hot' : ''}`}>
              <path className="case-v" /><path className="case-top" />
            </g>
            {PARTS.map((p, i) => {
              const y = Math.round(Y0 + i * G + S * B) + 0.5, x = i === 5 ? CX + cw : lx;
              return (
                <g key={i}>
                  <path className="iso-lead" d={`M${x} ${y} H${VW}`} pathLength="1" />
                  <circle className="iso-dot" cx={x} cy={y} r="3" />
                  <text className="iso-ix" x={VW - 2} y={y - 8} textAnchor="end">{i + 1}</text>
                </g>
              );
            })}
          </svg>
          <ol className="pl">
            {PARTS.map(([name, text], i) => (
              <li key={name} className={act === i ? 'hot' : ''}>
                <button type="button" aria-pressed={pinned === i} onClick={() => setPinned(pinned === i ? -1 : i)}
                  onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(-1)} onFocus={() => setHot(i)} onBlur={() => setHot(-1)}>
                  <span className="pl-ix" aria-hidden="true">{i + 1}</span>
                  <span className="pl-n">{name}</span>
                  <span className="pl-t">{text}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <ul className="ig">
          <li><span>Native</span><span className="ig-l"><img src="./logos/jira.svg" alt="" />Jira<img src="./logos/github.svg" alt="" className="inv" />GitHub<img src="./logos/figma.svg" alt="" />Figma</span></li>
          <li><span>Everything else</span><span className="ig-l"><img src="./logos/mcp.svg" alt="" />through MCP</span></li>
          <li><span>Runs in</span><span className="ig-l"><img src="./logos/aws-runon.svg" alt="AWS" className="wide" /><img src="./logos/gcloud.svg" alt="Google Cloud" className="wide g" /></span></li>
        </ul>
      </div>
    </section>
  );
}
