import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { INDEXABLE_ROBOTS, canonicalUrlFor, resolveRouteMeta } from './seoMeta';

export { SITE_NAME, SITE_URL } from './seoMeta';

function upsertMeta(key: string, content: string, attribute: 'name' | 'property' = 'name'): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href: string | null): void {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!href) {
    element?.remove();
    return;
  }
  if (!element) {
    element = document.createElement('link');
    element.rel = 'canonical';
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

/** Apply metadata for the current route. Must be used inside <BrowserRouter>. */
export function usePageMeta(): void {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = resolveRouteMeta(pathname);
    const canonicalUrl = canonicalUrlFor(meta.path ?? pathname);
    const isIndexable = meta.index !== false;

    document.title = meta.title;
    upsertMeta('description', meta.description);
    upsertMeta('robots', isIndexable ? INDEXABLE_ROBOTS : 'noindex, nofollow');
    upsertMeta('og:title', meta.title, 'property');
    upsertMeta('og:description', meta.description, 'property');
    upsertMeta('og:url', canonicalUrl, 'property');
    upsertMeta('og:locale', 'en_ZA', 'property');
    upsertMeta('twitter:title', meta.title);
    upsertMeta('twitter:description', meta.description);
    upsertCanonical(isIndexable ? canonicalUrl : null);
  }, [pathname]);
}
