import { useEffect, useState } from 'react';
import { ScrollTrigger } from './shared.jsx';
import Base from './Base.jsx';

/* One baseline, two themes. The address decides the theme: #/light or #/dark. */
const read = () => (/dark/.test(location.hash) ? 'dark' : 'light');

export default function App() {
  const [theme, setTheme] = useState(read);
  useEffect(() => {
    const on = () => setTheme(read());
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  useEffect(() => {
    document.title = `Revolte: baseline, ${theme}`;
    document.body.style.background = theme === 'dark' ? '#0a0a0a' : '#ffffff';
    const id = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => clearTimeout(id);
  }, [theme]);
  return (
    <>
      <Base theme={theme} onTheme={() => { location.hash = theme === 'dark' ? '#/light' : '#/dark'; }} />
      <nav className="switch" aria-label="Theme">
        <a href="#/light" aria-current={theme === 'light' ? 'page' : undefined}>Plain white</a>
        <a href="#/dark" aria-current={theme === 'dark' ? 'page' : undefined}>Plain black</a>
      </nav>
    </>
  );
}
