import { createRoot } from 'react-dom/client';
import App from './App.jsx';

/* Self-hosted Fontshare faces (ITF Free Font License), registered at runtime so the build leaves the files alone. */
const faces = [['General Sans', 'general-sans-1', '200 700'], ['Switzer', 'switzer-1', '100 900']];
const css = faces.map(([f, file, w]) => `@font-face{font-family:'${f}';src:url('fonts/${file}.woff2') format('woff2');font-weight:${w};font-style:normal;font-display:swap}`).join('');
document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

createRoot(document.getElementById('root')).render(<App />);
