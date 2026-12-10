import fs from 'fs';
import path from 'path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import {
  DASHBOARD_ROUTES,
  INDEXABLE_ROBOTS,
  OG_IMAGE,
  OG_IMAGE_ALT,
  ROUTE_META,
  SITE_NAME,
  SITE_URL,
  canonicalUrlFor,
  resolveRouteMeta,
  type RouteMeta,
} from './src/lib/seoMeta';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function renderRouteHtml(template: string, meta: RouteMeta, routePath: string): string {
  const canonical = canonicalUrlFor(meta.path ?? routePath);
  const indexable = meta.index !== false;
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(
      /<meta name="description" content="[^"]*" \/>/,
      `<meta name="description" content="${description}" />`
    )
    .replace(
      /<meta name="robots" content="[^"]*" \/>/,
      `<meta name="robots" content="${indexable ? INDEXABLE_ROBOTS : 'noindex, nofollow'}" />`
    )
    .replace(
      /<meta property="og:title" content="[^"]*" \/>/,
      `<meta property="og:title" content="${title}" />`
    )
    .replace(
      /<meta property="og:description" content="[^"]*" \/>/,
      `<meta property="og:description" content="${description}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*" \/>/,
      `<meta property="og:url" content="${canonical}" />`
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*" \/>/,
      `<meta name="twitter:title" content="${title}" />`
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*" \/>/,
      `<meta name="twitter:description" content="${description}" />`
    );

  if (indexable) {
    html = html.replace(
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="${canonical}" />`
    );

    const webPage = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: meta.title,
      description: meta.description,
      url: canonical,
      inLanguage: 'en-ZA',
      isPartOf: { '@id': `${SITE_URL}/#website` },
    };
    html = html.replace(
      '</head>',
      `    <script type="application/ld+json">${jsonLd(webPage)}</script>\n  </head>`
    );

    if (routePath !== '/') {
      const breadcrumb = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: meta.staticContent?.heading ?? meta.title,
            item: canonical,
          },
        ],
      };
      html = html.replace(
        '</head>',
        `    <script type="application/ld+json">${jsonLd(breadcrumb)}</script>\n  </head>`
      );
    }
  } else {
    html = html.replace(/\s*<link rel="canonical" href="[^"]*" \/>/, '');
  }

  // Readable fallback for crawlers and visitors that do not run JavaScript.
  const content = meta.staticContent;
  const fallbackHeading = escapeHtml(content?.heading ?? meta.title);
  const fallbackParagraphs = (content?.paragraphs ?? [description])
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join('');
  const fallbackBullets = content?.bullets?.length
    ? `<ul>${content.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join('')}</ul>`
    : '';
  const fallback = `<noscript><main style="max-width:42rem;margin:3rem auto;padding:0 1.25rem;font-family:Inter,system-ui,sans-serif;line-height:1.6"><h1 style="font-size:2rem;line-height:1.15;margin:0 0 1rem">${fallbackHeading}</h1>${fallbackParagraphs}${fallbackBullets}<p><a href="/">Home</a> · <a href="/features">Features</a> · <a href="/pricing">Pricing</a> · <a href="/contact">Contact</a></p></main></noscript>`;
  html = html.replace('<div id="root"></div>', `<div id="root"></div>${fallback}`);

  // Fail the build if the template changes in a way that silently leaves the
  // homepage meta on every route again.
  if (!html.includes(`<title>${title}</title>`)) {
    throw new Error(`SEO: title was not replaced for ${routePath}`);
  }
  if (indexable && !html.includes(`<link rel="canonical" href="${canonical}" />`)) {
    throw new Error(`SEO: canonical was not replaced for ${routePath}`);
  }
  if (!indexable && html.includes('rel="canonical"')) {
    throw new Error(`SEO: canonical was not removed for noindex route ${routePath}`);
  }

  return html;
}

function render404Html(): string {
  return `<!doctype html>
<html lang="en-ZA">
<head>
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5Q4TW93X"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
  </script>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Page not found | My Business OS</title>
  <meta name="description" content="The page you are looking for does not exist or has moved." />
  <meta name="robots" content="noindex, nofollow" />
  <meta name="theme-color" media="(prefers-color-scheme: light)" content="#f7f8fa" />
  <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0a0c0f" />
  <link rel="icon" type="image/svg+xml" href="/icons/favicon.svg" />
  <style>
    :root { color-scheme: light dark; }
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f7f8fa; color: #0f172a; font-family: Inter, system-ui, -apple-system, sans-serif; }
    main { max-width: 34rem; padding: 2rem; text-align: center; }
    .code { margin: 0; font-size: .75rem; font-weight: 700; letter-spacing: .22em; text-transform: uppercase; color: #64748b; }
    h1 { margin: .5rem 0 1rem; font-size: clamp(2rem, 5vw, 3rem); line-height: 1.1; }
    p { margin: 0 0 1rem; color: #475569; line-height: 1.6; }
    nav a { display: inline-block; margin: .35rem .5rem; color: #4f46e5; font-weight: 600; text-decoration: none; }
    nav a:hover { text-decoration: underline; }
    @media (prefers-color-scheme: dark) {
      body { background: #020617; color: #e2e8f0; }
      p { color: #94a3b8; }
      nav a { color: #818cf8; }
    }
  </style>
</head>
<body>
  <main>
    <p class="code">404</p>
    <h1>Page not found</h1>
    <p>The page you are looking for does not exist or has moved.</p>
    <nav aria-label="Helpful links">
      <a href="/">Home</a>
      <a href="/features">Features</a>
      <a href="/pricing">Pricing</a>
      <a href="/contact">Contact</a>
    </nav>
  </main>
</body>
</html>`;
}

function writeRouteFile(distDir: string, routePath: string, html: string): void {
  const relative = routePath === '/' ? 'index.html' : `${routePath.replace(/^\/+/, '')}.html`;
  const target = path.join(distDir, relative);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
}

function seoRoutesPlugin(): Plugin {
  return {
    name: 'my-business-os-seo-routes',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const templatePath = path.join(distDir, 'index.html');
      if (!fs.existsSync(templatePath)) return;

      const template = fs.readFileSync(templatePath, 'utf8');

      for (const [routePath, meta] of Object.entries(ROUTE_META)) {
        writeRouteFile(distDir, routePath, renderRouteHtml(template, meta, routePath));
      }
      for (const route of DASHBOARD_ROUTES) {
        writeRouteFile(distDir, route.path, renderRouteHtml(template, resolveRouteMeta(route.path), route.path));
      }

      fs.writeFileSync(path.join(distDir, '404.html'), render404Html());

      const lastmod = new Date().toISOString().slice(0, 10);
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.entries(ROUTE_META)
  .filter(([, meta]) => meta.index !== false)
  .map(
    ([routePath, meta]) => `  <url>
    <loc>${canonicalUrlFor(routePath)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${meta.changefreq ?? 'monthly'}</changefreq>
    <priority>${(meta.priority ?? 0.5).toFixed(1)}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);

      console.log(
        `[seo] generated ${Object.keys(ROUTE_META).length + DASHBOARD_ROUTES.length} route shells, 404.html and sitemap.xml`
      );
      console.log(`[seo] site ${SITE_NAME} (${SITE_URL}) · OG ${OG_IMAGE} · ${OG_IMAGE_ALT}`);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      seoRoutesPlugin(),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            const normalized = id.replace(/\\/g, '/');
            if (!normalized.includes('/node_modules/')) return undefined;
            if (normalized.includes('/node_modules/@supabase/')) return 'vendor-supabase';
            if (normalized.includes('/node_modules/posthog')) return 'vendor-posthog';
            if (
              normalized.includes('/node_modules/motion') ||
              normalized.includes('/node_modules/framer-motion')
            ) {
              return 'vendor-motion';
            }
            if (
              normalized.includes('/node_modules/recharts') ||
              normalized.includes('/node_modules/d3-') ||
              normalized.includes('/node_modules/victory-vendor')
            ) {
              return 'vendor-charts';
            }
            if (
              normalized.includes('/node_modules/react/') ||
              normalized.includes('/node_modules/react-dom/') ||
              normalized.includes('/node_modules/react-router') ||
              normalized.includes('/node_modules/scheduler/')
            ) {
              return 'vendor-react';
            }
            return undefined;
          },
        },
      },
    },
  };
});
