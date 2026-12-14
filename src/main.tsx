import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Begin waking the shared scoreboard while the static portfolio renders.
if (import.meta.env.PROD && import.meta.env.VERCEL) {
  void fetch('/api/backend-wake', { cache: 'no-store', signal: AbortSignal.timeout(75_000) }).catch(() => {});
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
