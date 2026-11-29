import { forwardRef, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUp } from '@phosphor-icons/react';
import { ScrollTrigger, REDUCE, PROMPTS } from '../shared.jsx';
import { useGhost, toSignup } from '../common.jsx';

/* A small 3D-style object set inside a heading. It opens a gap in the line as the heading enters. */
export function HeadIcon({ src }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const el = ref.current;
    el.classList.add('wait');
    const st = ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => el.classList.remove('wait') });
    return () => { st.kill(); el.classList.remove('wait'); };
  }, []);
  return <span className="hi" ref={ref} aria-hidden="true"><img src={`./img/${src}`} alt="" /></span>;
}

/* Is this element on screen? Used to pause typed examples while they are out of view. */
function useOnScreen(ref) {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting));
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return on;
}

/* The prompt. One shared value runs through the hero, the docked pill and the final prompt. */
export const Prompt = forwardRef(function Prompt({ id, val, setVal, variant = 'hero', ghost: wantGhost = true, children }, fieldRef) {
  const form = useRef(null);
  const on = useOnScreen(form);
  const ghost = useGhost(val || (on && wantGhost ? '' : ' '));
  const shown = wantGhost && !val ? (ghost.trim() ? ghost : '') : '';
  const submit = e => { e.preventDefault(); toSignup(val.trim() || shown || PROMPTS[0]); };
  const key = e => { if (e.key === 'Enter' && !e.shiftKey) submit(e); };
  const dock = variant === 'dock';
  return (
    <form className={`pr pr-${variant}`} onSubmit={submit} ref={form}>
      <label className="sr" htmlFor={id}>Describe the work for Revolte</label>
      <div className="pr-f">
        <textarea id={id} ref={fieldRef} rows={dock ? 1 : 2} value={val} onChange={e => setVal(e.target.value)} onKeyDown={key}
          placeholder={dock ? 'Describe the work, or pick a request' : undefined} />
        {!dock && !val && <div className="pr-g" aria-hidden="true">{shown}<i className="caret" /></div>}
      </div>
      <div className="pr-r">
        {children}
        <button type="submit" className="btn pri">Start free<ArrowUp size={14} weight="bold" /></button>
      </div>
    </form>
  );
});
