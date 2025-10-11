const STATIC_CACHE = 'weather-static-v1'
const RUNTIME_CACHE = 'weather-runtime-v1'
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/icon.png',
  '/fonts/dm-sans-400.woff2',
  '/fonts/dm-sans-500.woff2',
  '/fonts/dm-sans-600.woff2',
  '/fonts/bricolage-grotesque-700.woff2',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .catch(() => undefined),
  )
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== STATIC_CACHE && key !== RUNTIME_CACHE)
            .map((key) => caches.delete(key)),
        ),
      ),
  )
  self.clients.claim()
})

const shouldHandleAsRuntime = (url) =>
  url.hostname.includes('open-meteo.com') || url.hostname.endsWith('ipapi.co')

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)

  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async (cache) => {
        const cached = await cache.match(request)
        if (cached) return cached

        const response = await fetch(request)
        if (response.ok) cache.put(request, response.clone())
        return response
      }),
    )
    return
  }

  if (shouldHandleAsRuntime(url)) {
    event.respondWith(
      caches.open(RUNTIME_CACHE).then(async (cache) => {
        const cached = await cache.match(request)
        if (cached) {
          event.waitUntil(
            fetch(request)
              .then((response) => {
                if (response.ok) cache.put(request, response.clone())
              })
              .catch(() => undefined),
          )
          return cached
        }

        try {
          const response = await fetch(request)
          if (response.ok) cache.put(request, response.clone())
          return response
        } catch (error) {
          if (cached) return cached
          throw error
        }
      }),
    )
  }
})
