type PostHogClient = typeof import('posthog-js').default;

const POSTHOG_KEY =
  import.meta.env.VITE_POSTHOG_PROJECT_TOKEN || 'phc_ocm7qvzrbykv9pi6Q7RhunfuPaEryjWyMMqo88fWyEwk';
const POSTHOG_HOST = import.meta.env.VITE_POSTHOG_HOST || 'https://eu.i.posthog.com';

let client: PostHogClient | null = null;
let loading: Promise<PostHogClient | null> | null = null;
const pending: Array<(ph: PostHogClient) => void> = [];

function flush(ph: PostHogClient): void {
  client = ph;
  const queued = pending.splice(0);
  for (const call of queued) call(ph);
}

/**
 * Load posthog-js after the app has rendered. Keeping the package out of the
 * entry chunk cuts ~83 KB gzip from the first marketing page load.
 */
export function loadPostHog(): Promise<PostHogClient | null> {
  if (client) return Promise.resolve(client);
  if (loading) return loading;

  loading = import('posthog-js')
    .then(({ default: ph }) => {
      if (!POSTHOG_KEY || !POSTHOG_HOST) {
        console.warn('[PostHog] Missing project token or host. Analytics disabled.');
        return null;
      }
      ph.init(POSTHOG_KEY, {
        api_host: POSTHOG_HOST,
        capture_pageview: false,
        capture_pageleave: true,
        persistence: 'localStorage',
      });
      flush(ph);
      if (import.meta.env.DEV) {
        console.log('[PostHog] Initialized deferred analytics');
      }
      return ph;
    })
    .catch((error) => {
      console.warn('[PostHog] Failed to load analytics:', error);
      return null;
    });

  return loading;
}

const posthog = {
  get __loaded() {
    return client?.__loaded ?? false;
  },
  capture: (...args: Parameters<PostHogClient['capture']>) => {
    if (client) client.capture(...args);
    else pending.push((ph) => ph.capture(...args));
  },
  identify: (...args: Parameters<PostHogClient['identify']>) => {
    if (client) client.identify(...args);
    else pending.push((ph) => ph.identify(...args));
  },
  reset: (...args: Parameters<PostHogClient['reset']>) => {
    if (client) client.reset(...args);
    else pending.push((ph) => ph.reset(...args));
  },
};

export default posthog;
