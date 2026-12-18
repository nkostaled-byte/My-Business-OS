import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import { loadPostHog } from './lib/posthog';
import { initMobilePwa } from './lib/pwa';
import App from './App.tsx';
import './index.css';

void initMobilePwa();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Every motion animation honours the OS "reduce motion" setting */}
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>,
);

// Load analytics after the first render so it stays out of the entry chunk.
void loadPostHog();
