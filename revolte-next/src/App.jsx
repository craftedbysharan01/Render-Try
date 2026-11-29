import { useEffect, useState } from 'react';
import { ScrollTrigger } from './shared.jsx';
import Ledger from './v/Ledger.jsx';
import NightShift from './v/NightShift.jsx';
import PrintRoom from './v/PrintRoom.jsx';
import ControlSurface from './v/ControlSurface.jsx';
import Daylight from './v/Daylight.jsx';

const DIRS = [
  ['1', 'Ledger', Ledger],
  ['2', 'Night shift', NightShift],
  ['3', 'Print room', PrintRoom],
  ['4', 'Control surface', ControlSurface],
  ['5', 'Daylight', Daylight],
];
const read = () => (location.hash.match(/^#\/?(\d)/) || [])[1] || '1';

export default function App() {
  const [cur, setCur] = useState(read);
  useEffect(() => {
    const on = () => { setCur(read()); window.scrollTo(0, 0); };
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  useEffect(() => {
    document.title = `Revolte: ${DIRS.find(d => d[0] === cur)[1]}`;
    const id = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => clearTimeout(id);
  }, [cur]);
  const Page = DIRS.find(d => d[0] === cur)[2];
  return (
    <>
      <Page key={cur} />
      <nav className="switch" aria-label="Design directions">
        {DIRS.map(([n, name]) => <a key={n} href={`#/${n}`} aria-current={n === cur ? 'page' : undefined}><b>{n}</b><span>{name}</span></a>)}
      </nav>
    </>
  );
}
