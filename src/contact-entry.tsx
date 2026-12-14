import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Contact from './pages/Contact';

const rootEl = document.getElementById('contact-app-root');
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <Contact />
    </StrictMode>
  );
}
