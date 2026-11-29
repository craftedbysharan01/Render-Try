import { createRoot } from 'react-dom/client';
import App from './App.jsx';

/* Self-hosted Fontshare faces, registered at runtime so Vite leaves the files alone. */
const FACES = [
  ['Clash Grotesk', 'clash-grotesk-1', '200 700'],
  ['Satoshi', 'satoshi-1', '300 900'],
];
const css = FACES.map(([f, file, w]) => `@font-face{font-family:"${f}";src:url('fonts/${file}.woff2') format('woff2');font-weight:${w};font-style:normal;font-display:swap}`).join('');
const st = document.createElement('style');
st.textContent = css;
document.head.appendChild(st);

createRoot(document.getElementById('root')).render(<App />);
