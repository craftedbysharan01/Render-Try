import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUp } from '@phosphor-icons/react';
import { gsap, ScrollTrigger, REDUCE, DEMO, SIGNUP, CUSTOMERS, Logo } from '../shared.jsx';
import { toSignup } from '../common.jsx';
import { Tear, useTyped, inView, EASE, ROMAN } from './parts.jsx';
import { LineChapter, PlatformChapter, GateChapter, ProofChapter, ReviewChapter, Close } from './Chapters.jsx';
import './v2.css';

const CHAPTERS = [
  { name: 'The line', size: 'a', img: 'junction', m: true, sub: 'Eight stations from ticket to evidence, and one of them is a person.', Body: LineChapter },
  { name: 'The platform', size: 'b', img: 'k-metal', sub: 'Six parts, one system, and governance around all of it.', Body: PlatformChapter },
  { name: 'The gate', size: 'a', img: 'signal', m: true, sub: 'The run stops. A named person reads the change and decides.', Body: GateChapter },
  { name: 'The proof', size: 'a', img: 'port', m: true, sub: 'Release cycles up to 8x faster, with every decision on the record.', Body: ProofChapter },
  { name: 'Built to be reviewed', size: 'c', img: 'k-shoulder', sub: 'Audited, private by default, and running in your cloud.', Body: ReviewChapter },
];

const DESK = '(min-width: 900px)';

/* Header and docked index switch to white type over a photograph and back to ink over paper. */
function paintTone(head, ix) {
  const sample = (x, y) => {
    const hit = document.elementsFromPoint(x, y).find(el => !el.closest('.chrome, .ix, .pf-hero, .pill'));
    return hit && hit.closest('.photo, .opener') ? 'dark' : 'light';
  };
  head.dataset.tone = sample(innerWidth - 40, 30) === 'dark' && sample(40, 30) === 'dark' ? 'dark' : 'light';
  const docked = ix.classList.contains('ix-docked');
  ix.querySelectorAll('button').forEach(b => {
    if (!docked) { delete b.dataset.tone; return; }
    const r = b.getBoundingClientRect();
    b.dataset.tone = sample(r.left + 4, r.top + r.height / 2);
  });
}

/* The one prompt: centred in the frame at rest, docked into the top bar after the first scroll. */
function Prompt({ formRef, innerRef, taRef, val, setVal, docked, flash }) {
  const [focus, setFocus] = useState(false);
  const ghost = useTyped(!val && !focus && !docked);
  const go = e => { e.preventDefault(); const q = val.trim() || (!docked ? ghost : ''); q ? toSignup(q) : (location.href = SIGNUP); };
  return (
    <form ref={formRef} className={`pf pf-hero${flash ? ' pf-flash' : ''}`} onSubmit={go}>
      <div ref={innerRef} className="pf-in">
        <label className="sr" htmlFor="v2-prompt">Describe the work for Revolte</label>
        <div className="pf-field">
          <textarea ref={taRef} id="v2-prompt" name="prompt" rows={2} value={val} onChange={e => setVal(e.target.value)}
            onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.currentTarget.form.requestSubmit(); } }} />
          {!val && <div className="pf-ghost" aria-hidden="true">{docked ? 'Describe the work for Revolte' : ghost}{!docked && !REDUCE && <i />}</div>}
        </div>
        <div className="pf-row">
          <span className="pf-src">
            <img src="./logos/jira.svg" alt="" /><img src="./logos/github.svg" alt="" /><img src="./logos/figma.svg" alt="" />
            <span>Starts from a Jira ticket, a GitHub issue or a Figma file</span>
          </span>
          <button type="submit" className="cta cta-ink pf-go">Start free<ArrowUp size={14} weight="bold" aria-hidden="true" /></button>
        </div>
      </div>
    </form>
  );
}

function Index({ ixRef, active, jump, docked }) {
  return (
    <nav ref={ixRef} className="ix" aria-label="Chapters">
      <ol>
        {CHAPTERS.map((c, k) => (
          <li key={c.name}>
            <button type="button" className={k === active ? 'on' : undefined} aria-current={docked && k === active ? 'true' : undefined} onClick={() => jump(k)}>
              <span className="ix-n">{c.name}</span><span className="ix-r" aria-hidden="true">{ROMAN[k]}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* Construction lines drawn around the frame on load, from the frame's measured box. */
function useConstruction(introRef, frameRef, svgRef) {
  const [lines, setLines] = useState(null);
  useLayoutEffect(() => {
    const measure = () => {
      const a = introRef.current.getBoundingClientRect(), f = frameRef.current.getBoundingClientRect();
      const x0 = f.left - a.left, y0 = f.top - a.top, x1 = x0 + f.width, y1 = y0 + f.height;
      const div = frameRef.current.querySelector('.fr-div');
      const yd = div ? div.getBoundingClientRect().top - a.top : null;
      setLines({ w: a.width, h: a.height, x0, y0, x1, y1, yd });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(introRef.current); ro.observe(frameRef.current);
    return () => ro.disconnect();
  }, []);
  const drawn = useRef(false);
  useLayoutEffect(() => {
    if (!lines || drawn.current) return;
    drawn.current = true;
    const svg = svgRef.current;
    if (REDUCE) return;
    const tl = gsap.timeline({ defaults: { ease: EASE } });
    tl.fromTo(svg.querySelectorAll('.cl-far'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, stagger: 0.07, ease: 'power3.inOut' }, 0)
      .fromTo(svg.querySelectorAll('.cl-box'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, stagger: 0.06, ease: 'power3.inOut' }, 0.15)
      .fromTo(svg.querySelectorAll('.cl-tick'), { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.04 }, 0.9);
  }, [lines]);
  return lines;
}

export default function App() {
  const rootRef = useRef(null), introRef = useRef(null), frameRef = useRef(null), svgRef = useRef(null);
  const formRef = useRef(null), innerRef = useRef(null), taRef = useRef(null), ixRef = useRef(null);
  const pfSlot = useRef(null), ixSlot = useRef(null), headRef = useRef(null);
  const [val, setVal] = useState('');
  const [docked, setDocked] = useState(false);
  const [active, setActive] = useState(-1);
  const [flash, setFlash] = useState(false);
  const [note, setNote] = useState('');
  const dockRef = useRef(false);
  const lines = useConstruction(introRef, frameRef, svgRef);

  /* Intro: the frame's content arrives inside the lines. The prompt is usable from the first frame. */
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: EASE, duration: 0.8 } });
      tl.from('.fr-cat', { opacity: 0, y: 10 }, 0.25)
        .from('.fr-h1 .hl', { opacity: 0, y: 26, filter: 'blur(8px)', stagger: 0.1, duration: 0.9, clearProps: 'filter' }, 0.35)
        .from('.pf-in', { opacity: 0, y: 12, duration: 0.7 }, 0.5)
        .from('.ix li', { opacity: 0, x: -8, stagger: 0.06, duration: 0.6 }, 0.8)
        .from('.fr-lede', { opacity: 0, y: 10 }, 0.95)
        .from('.logos li', { opacity: 0, y: 8, stagger: 0.04, duration: 0.6 }, 1.15);
    }, introRef);
    return () => ctx.revert();
  }, []);

  /* Keep the prompt's and index's places in the frame while they are docked. */
  const holdSlots = useCallback(() => {
    if (dockRef.current) return;
    pfSlot.current.style.height = formRef.current.offsetHeight + 'px';
    ixSlot.current.style.height = matchMedia(DESK).matches ? ixRef.current.offsetHeight + 'px' : '';
  }, []);

  /* The dock: a threshold, not a scrub. FLIP from wherever each element is on screen now. */
  const applyDock = useCallback((on, animate) => {
    const desk = matchMedia(DESK).matches;
    const form = formRef.current, ix = ixRef.current, inner = innerRef.current;
    const f0 = form.getBoundingClientRect(), i0 = ix.getBoundingClientRect();
    gsap.killTweensOf([form, ix, inner]);
    gsap.set([form, ix, inner], { clearProps: 'transform,width,height,opacity' });
    if (on) holdSlots();
    dockRef.current = on;
    rootRef.current.classList.toggle('is-docked', on);
    ix.classList.toggle('ix-docked', on && desk);
    setDocked(on);
    paintTone(headRef.current, ix);
    if (!animate || REDUCE) {
      if (animate) gsap.fromTo([form, desk ? ix : null].filter(Boolean), { opacity: 0 }, { opacity: 1, duration: 0.25 });
      return;
    }
    const f1 = form.getBoundingClientRect();
    gsap.fromTo(form,
      { x: f0.left - f1.left, y: f0.top - f1.top, width: f0.width, height: f0.height },
      { x: 0, y: 0, width: f1.width, height: f1.height, duration: 0.6, ease: EASE, clearProps: 'transform,width,height' });
    gsap.fromTo(inner, { opacity: 0 }, { opacity: 1, duration: 0.28, delay: 0.16, ease: 'power2.out' });
    if (desk) {
      const i1 = ix.getBoundingClientRect();
      gsap.fromTo(ix, { x: i0.left - i1.left, y: i0.top - i1.top }, { x: 0, y: 0, duration: 0.6, ease: EASE, clearProps: 'transform' });
    }
  }, [holdSlots]);

  useEffect(() => {
    holdSlots();
    let raf = 0;
    const tone = () => {
      raf = 0;
      const y = scrollY;
      if (!dockRef.current && y > 100) applyDock(true, true);
      else if (dockRef.current && y < 40) applyDock(false, true);
      paintTone(headRef.current, ixRef.current);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tone); };
    const onResize = () => { holdSlots(); applyDock(dockRef.current, false); onScroll(); };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onResize);
    tone();
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onResize); cancelAnimationFrame(raf); };
  }, [applyDock, holdSlots]);

  /* Which chapter is open: from the photo's reveal to the sheet's exit. */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.chap').forEach((el, k) => {
        ScrollTrigger.create({
          trigger: el, start: () => `top+=${innerHeight * 0.5} top`, end: 'bottom center',
          onToggle: s => setActive(a => (s.isActive ? k : a === k ? -1 : a)),
        });
      });
      if (!REDUCE) {
        gsap.utils.toArray('.photo img').forEach(img => {
          gsap.fromTo(img, { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img.closest('.chap'), start: 'top top', end: () => `+=${innerHeight * 2.2}`, scrub: true } });
        });
      }
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const jump = useCallback(k => {
    const el = document.getElementById(`chap-${k + 1}`);
    const top = el.getBoundingClientRect().top + scrollY + innerHeight * 1.12;
    scrollTo({ top, behavior: REDUCE ? 'auto' : 'smooth' });
    el.querySelector('.giant').focus({ preventScroll: true });
  }, []);

  const pickPrompt = useCallback(text => {
    setVal(text);
    setFlash(true);
    setNote(`Added to the prompt bar: ${text}`);
    setTimeout(() => setFlash(false), 900);
  }, []);

  return (
    <div ref={rootRef} className="v2">
      <main id="main">
        <section ref={introRef} className="intro sheet" aria-labelledby="h1">
          <a className="skip" href="#main">Skip to content</a>
          <header ref={headRef} className="chrome" data-tone="light">
            <a className="chrome-logo" href="./" aria-label="Revolte home"><Logo /></a>
            <div className="chrome-cta">
              <a className="lnk" href={DEMO}>Book a demo</a>
              <a className="cta cta-ink" href={SIGNUP}>Start free</a>
            </div>
          </header>

          <nav className="pill" aria-label="Chapters" inert={!docked}>
            <ol>
              {CHAPTERS.map((c, k) => (
                <li key={c.name}>
                  <button type="button" className={k === active ? 'on' : undefined} aria-current={k === active ? 'true' : undefined} onClick={() => jump(k)} aria-label={`Chapter ${ROMAN[k]}, ${c.name}`}>
                    <span aria-hidden="true">{ROMAN[k]}</span>{k === active && <em aria-hidden="true">{c.name}</em>}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
          <svg ref={svgRef} className="cons" aria-hidden="true" focusable="false" width={lines?.w || 0} height={lines?.h || 0}>
            {lines && <>
              <line className="cl-far" pathLength="1" x1="0" x2={lines.w} y1={lines.y0} y2={lines.y0} />
              <line className="cl-far" pathLength="1" x1={lines.w} x2="0" y1={lines.y1} y2={lines.y1} />
              <line className="cl-far" pathLength="1" x1={lines.x0} x2={lines.x0} y1="0" y2={lines.h} />
              <line className="cl-far" pathLength="1" x1={lines.x1} x2={lines.x1} y1={lines.h} y2="0" />
              <rect className="cl-box" pathLength="1" x={lines.x0} y={lines.y0} width={lines.x1 - lines.x0} height={lines.y1 - lines.y0} />
              {lines.yd != null && <line className="cl-box" pathLength="1" x1={lines.x0} x2={lines.x1} y1={lines.yd} y2={lines.yd} />}
              {[[lines.x0, lines.y0], [lines.x1, lines.y0], [lines.x0, lines.y1], [lines.x1, lines.y1]].map(([x, y], k) => (
                <path key={k} className="cl-tick" d={`M${x - 7} ${y}h14M${x} ${y - 7}v14`} />
              ))}
            </>}
          </svg>
          <div className="stage">
            <div ref={frameRef} className={`frame${lines ? ' is-drawn' : ''}`}>
              <div className="fr-head">
                <p className="fr-cat">The AI SDLC Platform for engineering teams</p>
                <h1 id="h1" className="fr-h1"><span className="hl">Your always-on</span> <span className="hl">Software Factory</span></h1>
              </div>
              <div ref={pfSlot} className="pf-slot">
                <Prompt formRef={formRef} innerRef={innerRef} taRef={taRef} val={val} setVal={setVal} docked={docked} flash={flash} />
              </div>
              <div className="fr-div" />
              <div className="fr-foot">
                <div ref={ixSlot} className="ix-slot"><Index ixRef={ixRef} active={docked ? active : -1} jump={jump} docked={docked} /></div>
                <p className="fr-lede">Humans define intent. Revolte runs the lifecycle, from the ticket to the evidence, and stops once for a named person to sign off.</p>
              </div>
            </div>
          </div>
          <div className="logos">
            <p className="sr">Teams running on Revolte</p>
            <ul>
              {CUSTOMERS.slice(0, 8).map(([f, n]) => (
                <li key={f}><img src={`./logos/${f === 'DCB.svg' ? 'dcb-white.png' : f}`} alt={n} className={f === 'DCB.svg' ? 'inv' : undefined} /></li>
              ))}
            </ul>
          </div>
          <Tear seed={11} side="bottom" />
        </section>

        {CHAPTERS.map((c, k) => (
          <section key={c.name} id={`chap-${k + 1}`} className={`chap chap-${k + 1}`} aria-labelledby={`ct-${k + 1}`}>
            <div className="photo-track" aria-hidden="true"><div className="photo">
              <picture>
                {c.m && <source media="(max-width: 760px)" srcSet={`./img/${c.img}-m.jpg`} />}
                <img src={`./img/${c.img}.jpg`} alt="" loading={k ? 'lazy' : 'eager'} decoding="async" />
              </picture>
              <div className="scrim" />
              <div className="photo-frame"><span className="photo-meta">Chapter {ROMAN[k]} of V</span></div>
            </div></div>
            <header className="opener">
              <div className="opener-in wrap">
                <h2 id={`ct-${k + 1}`} className={`giant giant-${c.size}`} tabIndex={-1}>{c.name}</h2>
                <p className="sub">{c.sub}</p>
              </div>
            </header>
            <div className="sheet">
              <Tear seed={k * 7 + 3} side="top" />
              <div className="sheet-in wrap">
                <c.Body pickPrompt={pickPrompt} />
                {k === 4 && <Close />}
              </div>
              {k < 4 && <Tear seed={k * 5 + 29} side="bottom" />}
            </div>
          </section>
        ))}
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <div className="foot-row">
            <p>2026 Revolte. SOC 2 Type 2, GDPR, zero code retention, bring your own cloud.</p>
            <p className="foot-links"><a className="lnk" href={SIGNUP}>Start free</a><a className="lnk" href={DEMO}>Book a demo</a></p>
          </div>
          <div className="foot-mark"><Logo /></div>
        </div>
      </footer>

      <p className="sr" role="status" aria-live="polite">{note}</p>
    </div>
  );
}
