import { useEffect, useState } from 'react';
import { ScrollTrigger } from './shared.jsx';
import White from './w/White.jsx';
import Black from './k/Black.jsx';

/* Two separate directions, not two themes. The address picks one: #/white or #/black. */
const read = () => (/black|dark/.test(location.hash) ? 'black' : 'white');

export default function App() {
  const [v, setV] = useState(read);
  useEffect(() => {
    const on = () => { const n = read(); setV(o => { if (o !== n) scrollTo(0, 0); return n; }); };
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  useEffect(() => {
    document.title = v === 'black' ? 'Revolte: Black' : 'Revolte: White';
    document.body.style.background = v === 'black' ? '#000' : '#fff';
    const id = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => clearTimeout(id);
  }, [v]);
  return (
    <>
      {v === 'black' ? <Black key="k" /> : <White key="w" />}
      <nav className={`switch ${v}`} aria-label="Version">
        <a href="#/white" aria-current={v === 'white' ? 'page' : undefined}>White</a>
        <a href="#/black" aria-current={v === 'black' ? 'page' : undefined}>Black</a>
      </nav>
    </>
  );
}
