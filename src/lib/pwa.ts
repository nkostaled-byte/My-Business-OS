/**
 * Mobile-only PWA lifecycle: install prompt capture, install action, and
 * service-worker registration. Desktop browsers keep the existing web app
 * behaviour (no service worker, no install UI).
 */

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

let deferredPrompt: BeforeInstallPromptEvent | null = null;
const installListeners = new Set<(available: boolean) => void>();

export function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
  );
}

export function isStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function notifyInstallListeners(): void {
  const available = deferredPrompt !== null && !isStandalone();
  installListeners.forEach((listener) => listener(available));
}

/** Remove service workers and caches left by the previous PWA setup. */
async function removeLegacyPwaState(): Promise<void> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;

  try {
    const registrations = await navigator.serviceWorker.getRegistrations();
    const legacyRegistrations = registrations.filter((registration) => {
      const scriptUrl =
        registration.active?.scriptURL ||
        registration.waiting?.scriptURL ||
        registration.installing?.scriptURL ||
        '';
      return /\/(?:sw|service-worker|registerSW)\.js(?:$|\?)/i.test(scriptUrl);
    });
    await Promise.all(legacyRegistrations.map((registration) => registration.unregister()));

    if ('caches' in window) {
      const pwaCacheNames = (await caches.keys()).filter(
        (name) =>
          name === 'cloudinary-images' ||
          name === 'google-fonts' ||
          name.startsWith('workbox-precache-') ||
          name.startsWith('workbox-runtime-'),
      );
      await Promise.all(pwaCacheNames.map((name) => caches.delete(name)));
    }
  } catch (error) {
    console.warn('[PWA] Legacy service-worker cleanup failed:', error);
  }
}

export function subscribeInstallPrompt(listener: (available: boolean) => void): () => void {
  installListeners.add(listener);
  listener(deferredPrompt !== null && !isStandalone());
  return () => {
    installListeners.delete(listener);
  };
}

export async function promptInstall(): Promise<void> {
  const promptEvent = deferredPrompt;
  if (!promptEvent) return;
  try {
    await promptEvent.prompt();
    await promptEvent.userChoice;
  } catch (error) {
    console.warn('[PWA] Install prompt failed:', error);
  } finally {
    deferredPrompt = null;
    notifyInstallListeners();
  }
}

export async function initMobilePwa(): Promise<void> {
  const mobile = isMobileDevice();

  if (mobile) {
    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      deferredPrompt = event as BeforeInstallPromptEvent;
      notifyInstallListeners();
    });

    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      notifyInstallListeners();
    });
  }

  await removeLegacyPwaState();

  if (!mobile || !import.meta.env.PROD || !('serviceWorker' in navigator)) return;

  navigator.serviceWorker.register('/pwa-sw.js', { scope: '/' }).catch((error) => {
    console.warn('[PWA] Service worker registration failed:', error);
  });
}
