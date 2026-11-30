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

/* primero-style load: the sky arrives as a dithered white point cloud on flat blue, then resolves to the photo. */
function useDither(cvRef, imgRef) {
  useLayoutEffect(() => {
    const cv = cvRef.current, img = imgRef.current;
    if (REDUCE || !cv || !img) return;
    let raf = 0, started = false, dead = false;
    cv.style.opacity = '1';
    const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + 0.5) / 16);
    const finish = () => { cv.style.transition = 'opacity .5s'; cv.style.opacity = '0'; };
    const fallback = setTimeout(() => { if (!started) finish(); }, 2500);
    const run = () => {
      if (dead) return;
      started = true;
      const W = cv.clientWidth, H = cv.clientHeight, CELL = 3;
      const gw = Math.ceil(W / CELL), gh = Math.ceil(H / CELL);
      const off = document.createElement('canvas'); off.width = gw; off.height = gh;
      const o = off.getContext('2d', { willReadFrequently: true });
      const iw = img.naturalWidth, ih = img.naturalHeight, ir = iw / ih, cr = gw / gh;
      let sw = iw, sh = ih, sx = 0, sy = 0;
      if (ir > cr) { sw = ih * cr; sx = (iw - sw) / 2; } else { sh = iw / cr; sy = (ih - sh) / 2; }
      o.drawImage(img, sx, sy, sw, sh, 0, 0, gw, gh);
      const d = o.getImageData(0, 0, gw, gh).data;
      const n = gw * gh, lum = new Float32Array(n);
      let lo = 1, hi = 0;
      for (let i = 0; i < n; i++) { const v = (0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255; lum[i] = v; if (v < lo) lo = v; if (v > hi) hi = v; }
      for (let i = 0; i < n; i++) lum[i] = Math.pow((lum[i] - lo) / Math.max(0.01, hi - lo), 1.6);
      cv.width = gw * 2; cv.height = gh * 2;
      const ctx = cv.getContext('2d');
      const id = ctx.createImageData(gw * 2, gh * 2), u = new Uint32Array(id.data.buffer);
      const BLUE = (255 << 24) | (214 << 16) | (112 << 8) | 52, WHITE = 0xffffffff, rw = gw * 2;
      const t0 = performance.now();
      const frame = now => {
        const t = (now - t0) / 1200;
        const p = Math.min(1, t / 0.62), dens = 1 - Math.pow(1 - p, 3);
        u.fill(BLUE);
        for (let y = 0; y < gh; y++) {
          const row = y * gw, by = (y & 3) * 4;
          for (let x = 0; x < gw; x++) {
            const v = lum[row + x] * dens * 1.25 + (Math.random() < 0.004 ? 1 : 0);
            if (v > BAYER[by + (x & 3)]) u[(y * 2) * rw + x * 2] = WHITE;
          }
        }
        ctx.putImageData(id, 0, 0);
        if (t > 0.6) cv.style.opacity = String(Math.max(0, 1 - (t - 0.6) / 0.4));
        if (t < 1) raf = requestAnimationFrame(frame); else cv.style.opacity = '0';
      };
      raf = requestAnimationFrame(frame);
    };
    (img.complete && img.naturalWidth ? Promise.resolve() : img.decode()).then(run).catch(finish);
    return () => { dead = true; cancelAnimationFrame(raf); clearTimeout(fallback); };
  }, []);
}

export function Hero({ value, onChange, inputRef }) {
  const root = useRef(null), cv = useRef(null), img = useRef(null);
  useDither(cv, img);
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
              <li className="hero-runs">
                <span>Runs on</span>
                {RUNS.map(([f, n, h]) => <img key={f} src={`./logos/${f}`} alt={n} style={{ height: h }} />)}
              </li>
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
  ['lucid.svg', 'Lucid', 21], ['carbon-one.svg', 'Carbon One', 17.5], ['PAMS-logo.svg', 'PAMS', 19.5],
];
const RUNS = [['aws-runon.svg', 'AWS', 28], ['gcloud.svg', 'Google Cloud', 15.5]];
