import {createRoot} from 'react-dom/client';
import App from './App.tsx';
// Fonts are bundled with the site (no Google Fonts), so they also work offline.
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/fraunces/600.css';
import '@fontsource/fraunces/700.css';
// Andika: made for children learning to read (l has a tail so it is never confused with I; a and g as taught).
import '@fontsource/andika/400.css';
import '@fontsource/andika/700.css';
import '@fontsource/cairo/400.css';
import '@fontsource/cairo/500.css';
import '@fontsource/cairo/600.css';
import '@fontsource/cairo/700.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import './index.css';
import { applyTheme } from './theme';

applyTheme();

createRoot(document.getElementById('root')!).render(<App />);

// Install support and offline use (only on the real https site, never in local development).
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && !import.meta.env.DEV) {
  const register = () => navigator.serviceWorker.register('./sw.js').catch(() => undefined);
  // The app starts after an async boot, so the page may already have finished loading.
  if (document.readyState === 'complete') void register();
  else window.addEventListener('load', () => void register(), { once: true });
}
