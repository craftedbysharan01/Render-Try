import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react';
import { Pause, Play } from '@phosphor-icons/react';
import { ISLAND } from './data.js';

const T = { duration: 0.42, ease: [0.22, 1, 0.36, 1] };

function Glyph({ g }) {
  if (g === 'plan') return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 4h10M3 8h7M3 12h4" /></svg>;
  if (g === 'lanes') return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.5h9M2 6.5h12M2 9.5h6M2 12.5h10" /></svg>;
  if (g === 'check') return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg>;
  if (g === 'gate') return <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="5.5" r="2.5" /><path d="M3.5 14a4.5 4.5 0 0 1 9 0" /></svg>;
  return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" /></svg>;
}

/* The factory status island: a compact pill cycling through what one workspace is doing. */
export default function Island() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(reduce ? 3 : 0);
  const [playing, setPlaying] = useState(!reduce);
  const [hold, setHold] = useState(false);
  const [vis, setVis] = useState(false);
  const ref = useRef(null);
  const meas = useRef(null);
  const [tw, setTw] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting));
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || hold || !vis) return;
    const id = setTimeout(() => setI(n => (n + 1) % ISLAND.length), 2500);
    return () => clearTimeout(id);
  }, [i, playing, hold, vis]);

  const s = ISLAND[i];
  /* The pill's width follows the message: measure a hidden copy, then transition the width. */
  useLayoutEffect(() => { if (meas.current) setTw(Math.ceil(meas.current.getBoundingClientRect().width)); }, [i]);
  const gate = s.g === 'gate';
  return (
    <MotionConfig reducedMotion="user">
      <section className="isl" aria-labelledby="isl-h" ref={ref}>
        <h2 id="isl-h" className="sr">What the factory is doing now</h2>
        <div className="isl-pill-wrap" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
          onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          <div className={`isl-pill${gate ? ' gate' : ''}`}>
            <span className="isl-live" aria-hidden="true"><i /></span>
            <span className="isl-txt" style={tw ? { width: tw } : undefined}>
              <span className="isl-msg isl-meas" ref={meas} aria-hidden="true"><Glyph g={s.g} />{s.t}</span>
              <AnimatePresence initial={false}>
                <motion.span key={i} className="isl-msg"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, filter: 'blur(4px)', y: 6 }}
                  animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, filter: 'blur(4px)', y: -6 }}
                  transition={T}>
                  <Glyph g={s.g} />{s.t}
                </motion.span>
              </AnimatePresence>
            </span>
            <button type="button" className="isl-btn" onClick={() => {
              if (reduce && !playing) { setI(n => (n + 1) % ISLAND.length); return; }
              setPlaying(p => !p);
            }} aria-label={reduce ? 'Show the next status' : playing ? 'Pause status updates' : 'Play status updates'}>
              {playing ? <Pause size={13} weight="fill" /> : <Play size={13} weight="fill" />}
            </button>
          </div>
        </div>
        <p className="isl-cap">Always on. The factory keeps working between your meetings, and stops once for a person.</p>
      </section>
    </MotionConfig>
  );
}
