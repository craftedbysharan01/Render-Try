import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Play, Pause } from '@phosphor-icons/react';
import { gsap, REDUCE } from '../shared.jsx';
import { mountConsole, consoleProgress } from '../console.js';
import { Words } from './util.jsx';

const STAGES = ['Understanding the ticket', 'Asking the one question', 'Reproducing the bug', 'Fixing in a sandbox', 'Verifying the fix', 'Waiting for sign-off'];

/* The one product screen ('run'), live while on screen. Pauses on hover and focus; "Watch a run" replays it from the ticket. */
function RunScreen({ playing, setPlaying, frameRef }) {
  const ref = useRef(null), rootRef = useRef(null), t = useRef(0.34);
  const [stage, setStage] = useState(2);
  useLayoutEffect(() => {
    const el = ref.current;
    rootRef.current = mountConsole(el, 'run');
    el.removeAttribute('aria-hidden'); el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'Revolte run screen for ticket PAY-482: plan steps on the left, four sandboxes running, and a sign-off gate at the end');
    consoleProgress(rootRef.current, t.current);
  }, []);
  useEffect(() => {
    if (REDUCE) return;
    let vis = false, hover = false;
    const fr = frameRef.current;
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; }, { threshold: 0.3 });
    io.observe(ref.current);
    const on = () => { hover = true; }, off = () => { hover = false; };
    fr.addEventListener('pointerenter', on); fr.addEventListener('pointerleave', off);
    fr.addEventListener('focusin', on); fr.addEventListener('focusout', off);
    const id = setInterval(() => {
      if (!playing || !vis || hover || document.hidden) return;
      t.current += 0.0125;
      if (t.current > 1.15) t.current = 0.02;
      const v = Math.min(t.current, 0.99);
      consoleProgress(rootRef.current, v);
      setStage(Math.min(5, Math.floor(v * 6)));
    }, 380);
    return () => { clearInterval(id); io.disconnect(); fr.removeEventListener('pointerenter', on); fr.removeEventListener('pointerleave', off); fr.removeEventListener('focusin', on); fr.removeEventListener('focusout', off); };
  }, [playing]);
  RunScreen.restart = () => { t.current = 0.02; consoleProgress(rootRef.current, 0.02); setStage(0); };
  return (
    <>
      <div ref={ref} className="product gf-product" />
      <p className="gf-stage" aria-live="off"><i className={stage === 5 ? 'gate' : ''} />{STAGES[stage]}</p>
    </>
  );
}

export function Frame() {
  const root = useRef(null), frame = useRef(null);
  const [playing, setPlaying] = useState(!REDUCE);
  const [started, setStarted] = useState(false);
  useLayoutEffect(() => {
    const el = root.current;
    if (REDUCE) { el.classList.add('settled'); return; }
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      el.classList.remove('settled');
      const tl = gsap.timeline({ scrollTrigger: {
        trigger: el.querySelector('.gf-pin'), start: 'top top', end: '+=150%', pin: true, scrub: 0.4, anticipatePin: 1,
        onUpdate: s => el.classList.toggle('settled', s.progress > 0.7),
      } });
      tl.fromTo('.gf-frame', { width: '52%', height: '58vh' }, { width: '92%', height: '80vh', ease: 'power2.out', duration: 0.7 }, 0)
        .fromTo('.gf-media', { scale: 1.1 }, { scale: 1, ease: 'power2.out', duration: 0.7 }, 0)
        .fromTo('.gf-inner', { scale: 1.1 }, { scale: 1, ease: 'power2.out', duration: 0.7 }, 0)
        .to({}, { duration: 0.3 });
      return () => el.classList.add('settled');
    });
    mm.add('(max-width: 899px)', () => { el.classList.add('settled'); });
    return () => mm.revert();
  }, []);
  const watch = () => {
    if (!started) { setStarted(true); RunScreen.restart?.(); setPlaying(true); return; }
    setPlaying(p => !p);
  };
  const label = !started ? 'Watch a run' : playing ? 'Pause the run' : 'Resume the run';
  return (
    <section className="gf" ref={root} aria-labelledby="gf-h">
      <div className="gf-pin">
        <Words text="One run, from ticket to evidence" id="gf-h" className="gf-h" />
        <div className="gf-frame" ref={frame}>
          <img className="gf-media" src="./img/f-graphite.jpg" alt="" />
          <div className="gf-inner"><RunScreen playing={playing} setPlaying={setPlaying} frameRef={frame} /></div>
          <ul className="gf-notes">
            <li className="n1">Reads PAY-482 and 2,184 files first</li>
            <li className="n2">Four sandboxes work in parallel</li>
            <li className="n3">Stops once for a named approver</li>
          </ul>
          <button type="button" className="gf-play" onClick={watch}>
            <span className="gf-ic">{started && playing ? <Pause size={14} weight="fill" /> : <Play size={14} weight="fill" />}</span>{label}
          </button>
        </div>
      </div>
    </section>
  );
}
