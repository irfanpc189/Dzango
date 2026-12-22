// The standalone SSR rendering checks do not run inside the Next App Router.
// Keep production components unchanged and provide only the router surface
// SiteHeader needs for its optional prefetch hint.
const Module = require('node:module');
const originalLoad = Module._load;

Module._load = function load(request, parent, isMain) {
  // The standalone renderer checks markup. Next handles the film styles in browser tests.
  if (request === './film-chapter.css' && parent?.filename.endsWith('FilmChapter.tsx')) return {};
  if (request === 'next/navigation') {
    const actual = originalLoad.call(this, request, parent, isMain);
    return { ...actual, useRouter: () => ({ prefetch: async () => {} }) };
  }
  return originalLoad.call(this, request, parent, isMain);
};
