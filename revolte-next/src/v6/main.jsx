import { createRoot } from 'react-dom/client';
import App from './App.jsx';

/* Self-hosted Fontshare faces, registered at runtime so Vite leaves the files alone. */
const FACES = [
  ['Zodiak', 'zodiak-1', 'normal', '100 900'],
  ['Zodiak', 'zodiak-2', 'italic', '100 900'],
  ['Switzer', 'switzer-1', 'normal', '100 900'],
];
const css = FACES.map(([f, file, style, w]) =>
  `@font-face{font-family:"${f}";src:url('fonts/${file}.woff2') format('woff2');font-style:${style};font-weight:${w};font-display:swap}`).join('\n');
const tag = document.createElement('style');
tag.textContent = css;
document.head.appendChild(tag);

createRoot(document.getElementById('root')).render(<App />);
