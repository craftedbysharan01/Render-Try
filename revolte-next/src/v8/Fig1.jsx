import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, REDUCE } from '../shared.jsx';
import { STAGES } from './data.js';
import { FigHead } from './parts.jsx';

/* The four interface fragments on the page. Each hangs off the stage that produces it. */
function Ticket() {
  return (
    <div className="af af-ticket">
      <p className="af-k"><img src="./logos/jira.svg" alt="" />PAY-482<span>Bug</span></p>
      <p className="af-t">Retried card capture charges the customer twice</p>
      <dl><div><dt>Component</dt><dd>payments-api</dd></div><div><dt>Priority</dt><dd>High</dd></div></dl>
    </div>
  );
}
function Scope() {
  return (
    <div className="af af-scope">
      <p className="af-k">sandbox r-3214<span>scoped</span></p>
      <ul>
        <li>no production access</li>
        <li>no mounted secrets</li>
        <li>torn down on exit</li>
      </ul>
    </div>
  );
}
function Gate() {
  return (
    <div className="af af-gate">
      <p className="af-k"><i className="dia" aria-hidden="true" />Waiting for sign-off</p>
      <p className="af-t">Meera Okafor, Platform lead</p>
      <dl>
        <div><dt>Diff</dt><dd>3 files, +41 &minus;12</dd></div>
        <div><dt>Tests</dt><dd>248 passed</dd></div>
        <div><dt>Scan</dt><dd>clean</dd></div>
        <div><dt>Reproduction</dt><dd>red, then green</dd></div>
      </dl>
    </div>
  );
}
function Signed() {
  return (
    <div className="af af-signed">
      <p className="af-k"><i className="sq" aria-hidden="true" />Approved 14:02</p>
      <p className="af-t">Meera Okafor signed off pull request #3172</p>
    </div>
  );
}
const ARTEFACTS = [Ticket, null, Scope, Gate, Signed];
const NOTE = [null, '2,184 files and 3 owners read', null, null, null];

/* Fig. 1. A token travels the line as you scroll; each stage it reaches gets its leader line, its annotation and its artefact. */
export function Fig1() {
  const root = useRef(null), pin = useRef(null), tok = useRef(null), fill = useRef(null), list = useRef(null);
  const [n, setN] = useState(REDUCE ? 5 : 0);
  const [count, setCount] = useState(REDUCE ? 212 : 0);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const mm = gsap.matchMedia();
    const modes = {
      /* Desktop: the figure pins and the token moves along the horizontal line. */
      '(min-width: 1100px) and (min-height: 740px)': () => {
        const st = ScrollTrigger.create({
          trigger: pin.current, start: 'top top', end: '+=300%', pin: true, scrub: 0.4, anticipatePin: 1,
          onUpdate: s => {
            const p = Math.min(1, Math.max(0, (s.progress - 0.04) / 0.8));
            tok.current.style.left = fill.current.style.width = `${p * 100}%`;
            setN(s.progress < 0.015 ? 0 : Math.min(5, Math.floor(p * 4 + 1.02)));
            setCount(Math.round(p * 212));
          },
        });
        return () => { st.kill(); tok.current.style.left = ''; fill.current.style.width = ''; };
      },
      /* Small screens: the line is vertical and nothing pins. */
      '(max-width: 1099px), (max-height: 739px)': () => {
        const st = ScrollTrigger.create({
          trigger: list.current, start: 'top 80%', end: 'bottom 55%', scrub: 0.3,
          onUpdate: s => {
            const h = list.current.offsetHeight, y = s.progress * h;
            tok.current.style.top = fill.current.style.height = `${y}px`;
            let k = 0;
            list.current.querySelectorAll('.an-col').forEach(c => { if (c.offsetTop <= y + 90) k++; });
            setN(s.progress > 0.99 ? 5 : k); setCount(Math.round(s.progress * 212));
          },
        });
        return () => { st.kill(); tok.current.style.top = ''; fill.current.style.height = ''; };
      },
    };
    Object.entries(modes).forEach(([q, fn]) => mm.add(q, fn));
    return () => mm.revert();
  }, []);
  return (
    <section className="fig f1" id="fig-1" ref={root} aria-labelledby="f1-h">
      <div className="f1-pin" ref={pin}>
        <div className="wrap">
          <FigHead n={1} id="f1-h" title="Anatomy of a run">
            Every workflow has the same five stages. This is one of them: a payments bug, followed from the ticket to the sign-off.
          </FigHead>
          <div className="an" style={{ '--n': n }}>
            <ol className="an-list" ref={list}>
              <li className="an-rail" aria-hidden="true"><i ref={fill} /><b ref={tok} /></li>
              {STAGES.map(([name, text], i) => {
                const A = ARTEFACTS[i], up = i % 2 === 0, on = n > i;
                return (
                  <li key={name} className={`an-col ${up ? 'up' : 'down'}${on ? ' on' : ''}${i === 3 ? ' gate' : ''}${i === 4 ? ' last' : ''}`} style={{ '--i': i }}>
                    <div className="an-note">
                      <p className="an-lab"><span>{String(i + 1).padStart(2, '0')}</span>{name}</p>
                      <p className="an-txt">{text}</p>
                    </div>
                    <span className="an-lead" aria-hidden="true" />
                    <span className="an-node" aria-hidden="true" />
                    <div className="an-art">
                      <span className="an-drop" aria-hidden="true" />
                      {A ? <A /> : <p className="an-datum">{NOTE[i]}</p>}
                    </div>
                  </li>
                );
              })}
            </ol>
            <p className="an-foot"><span>Every agent action logged</span><span className="num">Run R-3214, {String(count).padStart(3, '0')} of 212 actions</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}
