import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// If any remote photo fails to load, hide the broken-image icon / alt text so
// the page falls back to its background colour instead of looking broken.
document.addEventListener(
  'error',
  (e) => {
    const t = e.target;
    if (t instanceof HTMLImageElement) t.style.visibility = 'hidden';
  },
  true
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Brand splash: show for ~1.6s on the first visit of a session, then fade out.
const splash = document.getElementById('splash');
if (splash) {
  const hide = () => {
    splash.classList.add('hide');
    window.setTimeout(() => splash.remove(), 800);
    try {
      sessionStorage.setItem('noire-splash', '1');
    } catch {
      /* storage unavailable — splash simply shows again next time */
    }
  };
  const minShow = new Promise((r) => window.setTimeout(r, 1600));
  const loaded = new Promise<void>((r) =>
    document.readyState === 'complete' ? r() : window.addEventListener('load', () => r(), { once: true })
  );
  const cap = new Promise((r) => window.setTimeout(r, 4000));
  Promise.race([Promise.all([minShow, loaded]), cap]).then(hide);
}
