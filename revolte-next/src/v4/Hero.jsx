import { forwardRef, useLayoutEffect, useRef } from 'react';
import { ArrowUp } from '@phosphor-icons/react';
import { gsap, REDUCE, DEMO, CUSTOMERS, SIGNUP } from '../shared.jsx';
import { useGhost, toSignup } from '../common.jsx';
import { Words } from './util.jsx';

/* The prompt card: a real textarea, typed examples until the visitor types. */
export const Prompt = forwardRef(function Prompt({ id, value, onChange }, ref) {
  const ghost = useGhost(value);
  return (
    <form className="pc" onSubmit={e => { e.preventDefault(); toSignup(value || ghost); }}>
      <label className="sr" htmlFor={id}>Describe the work for Revolte</label>
      <div className="pc-f">
        <textarea ref={ref} id={id} rows={2} value={value} onChange={e => onChange(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.currentTarget.form.requestSubmit(); } }} />
        {!value && <div className="pc-g" aria-hidden="true">{ghost}<i /></div>}
      </div>
      <div className="pc-r">
        <span className="pc-src">
          <img src="./logos/jira.svg" alt="" /><img src="./logos/github.svg" alt="" /><img src="./logos/figma.svg" alt="" />
          <span>Reads Jira, GitHub and Figma</span>
        </span>
        <button type="submit" className="btn">Start free<ArrowUp size={14} weight="bold" aria-hidden="true" /></button>
      </div>
    </form>
  );
});

/* Load: the sky rises into view from the bottom behind a thin halftone edge; the dots only live in that edge band. */
function useHalftone(cvRef, imgRef) {
  useLayoutEffect(() => {
    const cv = cvRef.current, img = imgRef.current;
    if (REDUCE || !cv || !img) return;
    let raf = 0, dead = false;
    cv.style.opacity = '1';
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = cv.clientWidth, H = cv.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
    const CELL = W < 600 ? 7 : 9, gw = Math.ceil(W / CELL) + 1, gh = Math.ceil(H / CELL) + 1;
    const lum = new Float32Array(gw * gh).fill(0.5);
    const sample = () => {
      try {
        const off = document.createElement('canvas'); off.width = gw; off.height = gh;
        const o = off.getContext('2d', { willReadFrequently: true });
        const iw = img.naturalWidth, ih = img.naturalHeight, ir = iw / ih, cr = gw / gh;
        let sw = iw, sh = ih, sx = 0, sy = 0;
        if (ir > cr) { sw = ih * cr; sx = (iw - sw) / 2; } else { sh = iw / cr; sy = (ih - sh) / 2; }
        o.drawImage(img, sx, sy, sw, sh, 0, 0, gw, gh);
        const d = o.getImageData(0, 0, gw, gh).data;
        for (let i = 0; i < gw * gh; i++) lum[i] = (0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255;
      } catch { /* keep the flat 0.5 field */ }
    };
    const cx = W / 2, cy = H * 0.46, maxD = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy));
    const R0 = CELL * 0.74, DUR = 1150, BAND = Math.min(150, H * 0.18);
    const ease = x => 1 - Math.pow(1 - x, 3);
    let started = false;
    const start = () => {
      if (dead || started) return;
      started = true;
      sample();
      const t0 = performance.now();
      const frame = now => {
        const t = Math.min(1, (now - t0) / DUR);
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        for (let j = 0; j < gh; j++) {
          for (let i = 0; i < gw; i++) {
            const x = i * CELL, y = j * CELL;
            /* A soft front rises from the bottom; its edge dips a little at the sides. */
            const edge = (H + BAND) * (1 - ease(t)) - BAND + Math.pow((x - cx) / (W / 2), 2) * BAND * 0.35;
            const local = Math.min(1, Math.max(0, (y - edge) / BAND));
            const r = local >= 1 ? 0 : R0 * (1 - local);
            if (r > 0.25) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2); }
          }
        }
        ctx.fill();
        if (t < 1) raf = requestAnimationFrame(frame); else cv.style.opacity = '0';
      };
      raf = requestAnimationFrame(frame);
    };
    const fallback = setTimeout(start, 1200);
    (img.complete && img.naturalWidth ? Promise.resolve() : img.decode()).then(() => { clearTimeout(fallback); start(); }).catch(() => { clearTimeout(fallback); start(); });
    return () => { dead = true; cancelAnimationFrame(raf); clearTimeout(fallback); };
  }, []);
}

export function Hero({ value, onChange, inputRef }) {
  const root = useRef(null), cv = useRef(null), img = useRef(null);
  useHalftone(cv, img);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      const st = { trigger: root.current, start: 'top top', end: '+=300', scrub: true };
      gsap.to('.hero-copy', { y: -70, opacity: 0, ease: 'none', scrollTrigger: st });
      gsap.fromTo('.hero-grain', { opacity: 0.06, y: 0 }, { opacity: 0.16, y: -24, ease: 'none', scrollTrigger: st });
      gsap.from('.hero-sub, .pc-wrap, .hero-demo', { opacity: 0, y: 12, duration: 0.7, ease: 'power3.out', stagger: 0.08, delay: 0.7 });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section className="hero" ref={root} aria-labelledby="h1">
      <div className="hero-stick">
        <img ref={img} className="hero-img" src="./img/f-sky.jpg" alt="" fetchpriority="high" />
        <canvas ref={cv} className="hero-cv" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-copy">
          <div className="hero-mid">
            <p className="hero-cat">The AI SDLC Platform for engineering teams</p>
            <Words as="h1" id="h1" text="Your always-on Software Factory" lead />
            <div className="pc-wrap"><Prompt id="p-hero" value={value} onChange={onChange} ref={inputRef} /></div>
            <a className="hero-demo" href={DEMO}>Book a demo</a>
          </div>
          <div className="hero-logos">
            <p className="sr">Used by engineering teams at</p>
            <ul>
              {LOGOS.map(([f, n, h]) => (
                <li key={f}><img src={`./logos/${f}`} alt={n} style={{ height: h }} /></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export { SIGNUP };

/* Heights set from each mark's measured ink area and density so every logo carries the same visual weight. */
const LOGOS = [
  ['fiserv.svg', 'Fiserv', 23], ['kaseya.svg', 'Kaseya', 27], ['dcb-white.png', 'DCB Bank', 20],
  ['lucid.svg', 'Lucid', 21], ['PAMS-logo.svg', 'PAMS', 19.5],
  ['aws-runon.svg', 'AWS', 28], ['gcloud.svg', 'Google Cloud', 16],
];
