const scope = self.registration.scope;
const cachePrefix = `deepak-cv:${scope}:`;
const cacheName = `${cachePrefix}v2`;
const portfolioPage = new URL('index.html', scope).href;
const stylesheet = new URL('portfolio.css', scope).href;
const localAssets = [
  'index.html',
  'portfolio.css',
  'manifest.webmanifest',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'ChatGPT Image May 5, 2026, 03_11_50 PM.png',
  'Deepak Kumar Singh - Software Developer Resume (1).pdf'
].map(path => new URL(path, scope).href);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(localAssets.map(url => new Request(url, { cache: 'reload' })));
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(cachePrefix) && key !== cacheName)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function loadLatest(request, cacheKey) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (response.ok) {
      try {
        await cache.put(cacheKey, response.clone());
      } catch (error) {
        console.warn('Could not update the offline portfolio.', error);
      }
    }
    return response;
  } catch {
    return (await cache.match(cacheKey)) || Response.error();
  }
}

async function loadAsset(request) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (response.ok || response.type === 'opaque') {
    try {
      await cache.put(request, response.clone());
    } catch (error) {
      console.warn('Could not cache a portfolio asset.', error);
    }
  }
  return response;
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const pageUrl = url.origin + url.pathname;
  if (request.mode === 'navigate' && (pageUrl === scope || pageUrl === portfolioPage)) {
    event.respondWith(loadLatest(request, portfolioPage));
  } else if (url.href === stylesheet) {
    event.respondWith(loadLatest(request, stylesheet));
  } else if (localAssets.includes(url.href) ||
    (request.destination === 'font' && url.origin === 'https://fonts.gstatic.com') ||
    (request.destination === 'style' && url.origin === 'https://fonts.googleapis.com')) {
    event.respondWith(loadAsset(request));
  }
});
