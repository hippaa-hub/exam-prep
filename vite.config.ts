import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitest/config';

/** The repair script placed in the maths app under the old main-app script names (see tools/old-main-assets.json). */
const REPAIR = `// An old offline copy of the main Exam Prep app answered for this address. Remove it and reload.
(async () => {
  try {
    if (sessionStorage.getItem('maths-repair')) {
      document.body.innerHTML = '<p style="font:600 18px sans-serif;padding:24px">Please close the app completely and open it again.</p>';
      return;
    }
    sessionStorage.setItem('maths-repair', '1');
    const regs = navigator.serviceWorker ? await navigator.serviceWorker.getRegistrations() : [];
    await Promise.all(regs.map((r) => r.unregister()));
    if (window.caches) { const keys = await caches.keys(); await Promise.all(keys.map((k) => caches.delete(k))); }
  } catch (e) { /* reload anyway */ }
  location.replace(location.pathname.replace(/[^/]*$/, '') + '?fresh=' + Date.now());
})();
`;

// Two apps from the same code (Jenia, 24 Nov): the main "Exam Prep" at /exam-prep/, and "Prep Exam Maths"
// at /exam-prep/maths/, which shows only maths tests and has an orange icon. `vite build --mode maths` makes the second.
// Both are on the same site, so they share her saved progress.
// A third app, "exam-prepSCI" (Jenia, 28 Nov): `vite build --mode science` shows only science tests, with a green icon.
// It is published as its own site (hippaa-hub.github.io/exam-prepSCI/), outside the main app's service worker.
export default defineConfig(({ mode }) => {
  const maths = mode === 'maths';
  const science = mode === 'science';
  // A fourth app, "exam-prepHIS" (Jenia, 5 Dec): `vite build --mode history`, only the History of Georgia test, terracotta icon.
  const history = mode === 'history';
  // A fifth app, "exam-prepSPA" (Jenia, 13 Dec): `vite build --mode spanish`, only the Spanish speaking test, red icon.
  const spanish = mode === 'spanish';
  // A sixth app, "exam-prepIS" (Jenia, 13 Dec): `vite build --mode societies`, only the I&S "How Are Societies Governed?" test, teal icon.
  const societies = mode === 'societies';
  const icon = (name: string) => (maths ? `maths-${name}` : science ? `science-${name}` : history ? `history-${name}` : spanish ? `spanish-${name}` : societies ? `societies-${name}` : name);
  return {
  plugins: [
    react(),
    {
      name: 'app-name',
      transformIndexHtml: (html: string) => (maths
        ? html.replace(/<title>[^<]*<\/title>/, '<title>Prep Exam Maths</title>')
          .replace('content="Exam Prep"', 'content="Prep Exam Maths"')
          .replace('content="#5b5bd6"', 'content="#ff8a00"')
          .replace(/\.\/apple-touch-icon\.png/g, './maths-apple-touch-icon.png')
          .replace(/\.\/icon-192\.png/g, './maths-icon-192.png')
        : science
          ? html.replace(/<title>[^<]*<\/title>/, '<title>exam-prepSCI</title>')
            .replace('content="Exam Prep"', 'content="exam-prepSCI"')
            .replace('content="#5b5bd6"', 'content="#1f9d55"')
            .replace(/\.\/apple-touch-icon\.png/g, './science-apple-touch-icon.png')
            .replace(/\.\/icon-192\.png/g, './science-icon-192.png')
          : history
            ? html.replace(/<title>[^<]*<\/title>/, '<title>exam-prepHIS</title>')
              .replace('content="Exam Prep"', 'content="exam-prepHIS"')
              .replace('content="#5b5bd6"', 'content="#b5651d"')
              .replace(/\.\/apple-touch-icon\.png/g, './history-apple-touch-icon.png')
              .replace(/\.\/icon-192\.png/g, './history-icon-192.png')
            : spanish
              ? html.replace(/<title>[^<]*<\/title>/, '<title>exam-prepSPA</title>')
                .replace('content="Exam Prep"', 'content="exam-prepSPA"')
                .replace('content="#5b5bd6"', 'content="#d4203a"')
                .replace(/\.\/apple-touch-icon\.png/g, './spanish-apple-touch-icon.png')
                .replace(/\.\/icon-192\.png/g, './spanish-icon-192.png')
              : societies
                ? html.replace(/<title>[^<]*<\/title>/, '<title>exam-prepIS</title>')
                  .replace('content="Exam Prep"', 'content="exam-prepIS"')
                  .replace('content="#5b5bd6"', 'content="#0e7490"')
                  .replace(/\.\/apple-touch-icon\.png/g, './societies-apple-touch-icon.png')
                  .replace(/\.\/icon-192\.png/g, './societies-icon-192.png')
                : html),
    },
    maths && {
      name: 'repair-old-main-copies',
      generateBundle() {
        const { names } = JSON.parse(readFileSync(new URL('./tools/old-main-assets.json', import.meta.url), 'utf8')) as { names: string[] };
        for (const name of names) this.emitFile({ type: 'asset', fileName: `assets/${name}`, source: REPAIR });
      },
    },
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [icon('icon-192.png'), icon('icon-512.png'), icon('apple-touch-icon.png')],
      manifest: {
        id: maths ? 'prep-exam-maths' : science ? 'exam-prep-sci' : history ? 'exam-prep-his' : spanish ? 'exam-prep-spa' : societies ? 'exam-prep-is' : 'exam-prep',
        name: maths ? 'Prep Exam Maths' : science ? 'exam-prepSCI' : history ? 'exam-prepHIS' : spanish ? 'exam-prepSPA' : societies ? 'exam-prepIS' : "Adele's Exam Prep",
        short_name: maths ? 'Prep Exam Maths' : science ? 'exam-prepSCI' : history ? 'exam-prepHIS' : spanish ? 'exam-prepSPA' : societies ? 'exam-prepIS' : 'Exam Prep',
        description: maths ? 'Get ready for the maths test, a little every day.' : science ? 'Get ready for the science test, a little every day.' : history ? 'Get ready for the History of Georgia test, a little every day.' : spanish ? 'Get ready for the Spanish speaking test.' : societies ? 'Get ready for the I&S test: how societies are governed.' : 'Revise for the next exam, ten minutes a day.',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#f6f5fb',
        theme_color: maths ? '#ff8a00' : science ? '#1f9d55' : history ? '#b5651d' : spanish ? '#d4203a' : societies ? '#0e7490' : '#5b5bd6',
        icons: [
          { src: icon('icon-192.png'), sizes: '192x192', type: 'image/png' },
          { src: icon('icon-512.png'), sizes: '512x512', type: 'image/png' },
          { src: icon('icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,webp,woff2,mp4}'],
        // The main app must not answer for the maths app's address with its own page.
        // The maths app never shows the science games, so it does not download their pictures for offline use.
        ...(maths ? { globIgnores: [...JSON.parse(readFileSync(new URL('./tools/old-main-assets.json', import.meta.url), 'utf8')).names.map((n: string) => `assets/${n}`), 'art/**', 'img/**'] }
          // The history app keeps only its own pictures for offline use (h-*, g-*), not the science games' art.
          : spanish ? { globPatterns: ['**/*.{js,css,html,png,svg,woff2}', 'assets/*.webp', 'avatar/**'] }
          : societies ? { globPatterns: ['**/*.{js,css,html,png,svg,woff2}', 'assets/*.webp', 'avatar/**'] }
          : history ? { globPatterns: ['**/*.{js,css,html,png,svg,woff2}', 'assets/*.webp', 'avatar/**', 'img/h-*.webp', 'img/g-*.webp'] }
            : science ? { globIgnores: ['img/h-*', 'img/g-*'] }
              : { navigateFallbackDenylist: [/\/maths\//, /\/science\//, /\/history\//, /\/spanish\//, /\/societies\//], globIgnores: ['maths/**', 'science/**', 'history/**', 'spanish/**', 'societies/**', 'img/h-*', 'img/g-*'] }),
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
      },
    }),
  ],
  base: './',
  build: maths ? { outDir: 'dist/maths', emptyOutDir: true } : science ? { outDir: 'dist/science', emptyOutDir: true } : history ? { outDir: 'dist/history', emptyOutDir: true } : spanish ? { outDir: 'dist/spanish', emptyOutDir: true } : societies ? { outDir: 'dist/societies', emptyOutDir: true } : {},
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
  };
});
