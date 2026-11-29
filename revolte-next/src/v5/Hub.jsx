import { useState } from 'react';
import { COMPONENTS } from '../shared.jsx';

/* Each platform part, the moment of the thread it powers, and which side of the miniature it sits on.
   Order follows the thread from top to bottom. */
const MAP = [
  [3, 'Start the thread', 'Fix PAY-482', 'eng'],
  [2, 'Read 2,184 files', 'Jira and GitHub', ''],
  [0, 'Plan in four steps', 'One question asked', ''],
  [1, 'Fix and test in a sandbox', 'Red to green', ''],
  [5, 'Named sign-off', 'Meera Oduya', 'g'],
  [4, 'File the run record', 'Outcome, cost, cycle time', ''],
];

export default function Hub() {
  const [hot, setHot] = useState(-1);
  const [pin, setPin] = useState(-1);
  const act = hot >= 0 ? hot : pin;
  return (
    <section className="sec hub" id="platform" aria-labelledby="hub-h">
      <div className="wrap">
        <header className="sec-head">
          <h2 id="hub-h">What powers this thread</h2>
          <p>Six parts of the platform, each behind one moment of the run. Point at a part to see where it works.</p>
        </header>
        <div className="hub-g" data-act={act >= 0 ? '' : undefined}>
          <ol className="hub-mini" aria-label="The thread in miniature">
            {MAP.map(([, moment, detail, kind], r) => (
              <li key={moment} className={`hm ${r % 2 ? 'r' : 'l'} ${kind} ${act === r ? 'on' : ''}`} style={{ gridRow: r + 1 }}>
                <span>{moment}<small>{detail}</small></span>
              </li>
            ))}
          </ol>
          {MAP.map(([ci, moment], r) => {
            const [name, desc] = COMPONENTS[ci];
            return (
              <button key={name} type="button" className={`hp ${r % 2 ? 'r' : 'l'} ${act === r ? 'on' : ''}`} style={{ gridRow: r + 1 }}
                aria-pressed={pin === r}
                onMouseEnter={() => setHot(r)} onMouseLeave={() => setHot(-1)} onFocus={() => setHot(r)} onBlur={() => setHot(-1)}
                onClick={() => setPin(pin === r ? -1 : r)}>
                <span className="hp-n">{name}</span>
                <span className="hp-d">{desc}</span>
                <span className="hp-m">Powers: {moment}</span>
                <i className="cn" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
