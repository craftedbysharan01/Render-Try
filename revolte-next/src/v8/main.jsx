import { createRoot } from 'react-dom/client';
import App from './App.jsx';

/* Self-hosted faces from Fontshare (ITF Free Font License): Satoshi for everything, Zodiak for the reading room only. Registered at runtime so the build leaves the files alone. */
const faces = [['Satoshi', 'satoshi-1', '300 900', 'normal'], ['Satoshi', 'satoshi-2', '300 900', 'italic'], ['Zodiak', 'zodiak-1', '100 900', 'normal'], ['Zodiak', 'zodiak-2', '100 900', 'italic']];
const css = faces.map(([f, file, w, s]) => `@font-face{font-family:'${f}';src:url('fonts/${file}.woff2') format('woff2');font-weight:${w};font-style:${s};font-display:swap}`).join('');
document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

createRoot(document.getElementById('root')).render(<App />);
