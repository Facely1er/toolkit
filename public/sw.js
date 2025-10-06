// Service Worker for CyberCaution Resources Center
// Provides offline functionality and performance improvements

const CACHE_NAME = 'cybercaution-resources-v1';
const STATIC_CACHE = 'cybercaution-static-v1';

// Assets to cache on install
const STATIC_ASSETS = [
  '/',
  '/toolkit',
  '/resources',
  '/documentation',
  '/guides',
  '/manifest.json',
  '/cybercaution.png'
];

// API endpoints to cache
const API_CACHE_PATTERNS = [
  /^https:\/\/api\.cybercaution\.com/,
  /^https:\/\/.*\.supabase\.co/
];

// Install event - cache static assets
self.addEventListener('install', event => {
  event.waitUntil(
    Promise.all([
      caches.open(STATIC_CACHE).then(cache => cache.addAll(STATIC_ASSETS)),
      self.skipWaiting()
    ])
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    Promise.all([
      caches.keys().then(cacheNames => {
        return Promise.all(
          cacheNames
            .filter(cacheName => 
              cacheName !== CACHE_NAME && 
              cacheName !== STATIC_CACHE
            )
            .map(cacheName => caches.delete(cacheName))
        );
      }),
      self.clients.claim()
    ])
  );
});

// Fetch event - serve from cache with network fallback
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') {
    return;
  }

  // Skip chrome-extension requests
  if (url.protocol === 'chrome-extension:') {
    return;
  }

  // Handle different types of requests
  if (url.pathname.endsWith('.js') || 
      url.pathname.endsWith('.css') || 
      url.pathname.endsWith('.png') || 
      url.pathname.endsWith('.jpg') || 
      url.pathname.endsWith('.svg')) {
    // Static assets - cache first strategy
    event.respondWith(cacheFirst(request, STATIC_CACHE));
  } else if (API_CACHE_PATTERNS.some(pattern => pattern.test(url.href))) {
    // API requests - network first with cache fallback
    event.respondWith(networkFirst(request, CACHE_NAME));
  } else {
    // HTML pages - network first with cache fallback
    event.respondWith(networkFirst(request, CACHE_NAME));
  }
});

// Cache first strategy for static assets
async function cacheFirst(request, cacheName) {
  try {
    const cache = await caches.open(cacheName);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
      // Update cache in background
      fetch(request).then(response => {
        if (response.ok) {
          cache.put(request, response.clone());
        }
      }).catch(() => {
        // Ignore network errors for background updates
      });
      
      return cachedResponse;
    }

    // Not in cache, fetch from network
    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    // Return offline page for navigation requests
    if (request.destination === 'document') {
      return caches.match('/offline.html') || new Response('Offline');
    }
    throw error;
  }
}

// Network first strategy for dynamic content
async function networkFirst(request, cacheName) {
  try {
    const response = await fetch(request);
    
    if (response.ok) {
      const cache = await caches.open(cacheName);
      cache.put(request, response.clone());
    }
    
    return response;
  } catch (error) {
    // Network failed, try cache
    const cache = await caches.open(cacheName);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // No cache available
    if (request.destination === 'document') {
      return caches.match('/offline.html') || new Response('Offline');
    }
    
    throw error;
  }
}

// Background sync for analytics and form submissions
self.addEventListener('sync', event => {
  if (event.tag === 'analytics-sync') {
    event.waitUntil(syncAnalytics());
  }
});

async function syncAnalytics() {
  // Sync queued analytics data when connection is restored
  try {
    const queuedData = await getQueuedAnalytics();
    for (const data of queuedData) {
      await fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
    }
    await clearQueuedAnalytics();
  } catch (error) {
    console.warn('Failed to sync analytics:', error);
  }
}

// Utility functions for analytics queue
async function getQueuedAnalytics() {
  // Implementation would retrieve queued data from IndexedDB
  return [];
}

async function clearQueuedAnalytics() {
  // Implementation would clear queued data from IndexedDB
}