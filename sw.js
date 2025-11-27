// Service Worker for Indian Financial Advisor PWA
// Provides offline functionality, caching, and background sync

const CACHE_NAME = 'fin-advisor-v1.2';
const STATIC_CACHE = 'static-v1.2';
const DYNAMIC_CACHE = 'dynamic-v1.2';

// Files to cache immediately (App Shell)
const STATIC_FILES = [
    '/',
    '/index.html',
    '/style.css',
    '/app.js',
    '/portfolio_visualizer.js',
    '/financial_health_score.js',
    '/manifest.json',
    // External resources that should be cached
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css',
    'https://cdn.jsdelivr.net/npm/chart.js@3.9.1/dist/chart.min.js'
];

// Install event - cache static resources
self.addEventListener('install', event => {
    console.log('Service Worker: Installing...');
    
    event.waitUntil(
        caches.open(STATIC_CACHE)
            .then(cache => {
                console.log('Service Worker: Caching App Shell');
                return cache.addAll(STATIC_FILES);
            })
            .then(() => {
                console.log('Service Worker: App Shell Cached');
                self.skipWaiting(); // Force activation
            })
            .catch(error => {
                console.error('Service Worker: Error caching files', error);
            })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
    console.log('Service Worker: Activating...');
    
    event.waitUntil(
        caches.keys()
            .then(cacheNames => {
                return Promise.all(
                    cacheNames.map(cacheName => {
                        if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
                            console.log('Service Worker: Clearing Old Cache:', cacheName);
                            return caches.delete(cacheName);
                        }
                    })
                );
            })
            .then(() => {
                console.log('Service Worker: Activated');
                self.clients.claim(); // Take control of all clients
            })
    );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', event => {
    const { request } = event;
    const url = new URL(request.url);

    // Handle different types of requests
    if (request.method === 'GET') {
        // API requests - cache with network-first strategy
        if (url.pathname.startsWith('/api/')) {
            event.respondWith(networkFirstStrategy(request));
        }
        // Static files - cache-first strategy
        else if (STATIC_FILES.some(file => url.pathname.endsWith(file))) {
            event.respondWith(cacheFirstStrategy(request));
        }
        // Other requests - stale-while-revalidate
        else {
            event.respondWith(staleWhileRevalidateStrategy(request));
        }
    }
});

// Cache-first strategy (for static files)
async function cacheFirstStrategy(request) {
    try {
        const cacheResponse = await caches.match(request);
        if (cacheResponse) {
            return cacheResponse;
        }

        const networkResponse = await fetch(request);
        
        // Cache the response for future use
        if (networkResponse.status === 200) {
            const cache = await caches.open(STATIC_CACHE);
            cache.put(request, networkResponse.clone());
        }
        
        return networkResponse;
    } catch (error) {
        console.error('Cache-first strategy failed:', error);
        
        // Return offline fallback for HTML requests
        if (request.headers.get('accept').includes('text/html')) {
            return caches.match('/index.html');
        }
        
        throw error;
    }
}

// Network-first strategy (for API calls)
async function networkFirstStrategy(request) {
    try {
        const networkResponse = await fetch(request);
        
        // Cache successful API responses
        if (networkResponse.status === 200) {
            const cache = await caches.open(DYNAMIC_CACHE);
            cache.put(request, networkResponse.clone());
        }
        
        return networkResponse;
    } catch (error) {
        console.log('Network failed, trying cache...');
        
        const cacheResponse = await caches.match(request);
        if (cacheResponse) {
            return cacheResponse;
        }
        
        // Return offline API response
        return new Response(
            JSON.stringify({
                status: 'offline',
                message: 'You are offline. Some features may not be available.',
                offline: true
            }),
            {
                status: 503,
                statusText: 'Service Unavailable',
                headers: { 'Content-Type': 'application/json' }
            }
        );
    }
}

// Stale-while-revalidate strategy (for other resources)
async function staleWhileRevalidateStrategy(request) {
    const cache = await caches.open(DYNAMIC_CACHE);
    const cacheResponse = await cache.match(request);
    
    // Fetch from network in background
    const networkResponsePromise = fetch(request)
        .then(networkResponse => {
            if (networkResponse.status === 200) {
                cache.put(request, networkResponse.clone());
            }
            return networkResponse;
        })
        .catch(() => {
            console.log('Network failed for:', request.url);
        });
    
    // Return cached version immediately if available
    return cacheResponse || networkResponsePromise;
}

// Background sync for offline actions
self.addEventListener('sync', event => {
    console.log('Service Worker: Background sync triggered');
    
    if (event.tag === 'financial-calculation') {
        event.waitUntil(syncFinancialCalculations());
    }
    
    if (event.tag === 'chat-messages') {
        event.waitUntil(syncChatMessages());
    }
});

// Sync financial calculations when back online
async function syncFinancialCalculations() {
    try {
        const calculations = await getStoredCalculations();
        
        for (const calc of calculations) {
            await fetch('/api/sync-calculation', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(calc)
            });
        }
        
        await clearStoredCalculations();
        console.log('Financial calculations synced');
    } catch (error) {
        console.error('Failed to sync calculations:', error);
    }
}

// Sync chat messages when back online
async function syncChatMessages() {
    try {
        const messages = await getStoredChatMessages();
        
        for (const message of messages) {
            await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(message)
            });
        }
        
        await clearStoredChatMessages();
        console.log('Chat messages synced');
    } catch (error) {
        console.error('Failed to sync chat messages:', error);
    }
}

// Push notification handling
self.addEventListener('push', event => {
    if (!event.data) return;
    
    const data = event.data.json();
    const options = {
        body: data.body || 'New financial insights available!',
        icon: '/icons/icon-192x192.png',
        badge: '/icons/badge-72x72.png',
        vibrate: [100, 50, 100],
        data: data.data || {},
        actions: [
            {
                action: 'open',
                title: 'Open App',
                icon: '/icons/action-open.png'
            },
            {
                action: 'dismiss',
                title: 'Dismiss',
                icon: '/icons/action-dismiss.png'
            }
        ],
        requireInteraction: true,
        tag: 'financial-notification'
    };
    
    event.waitUntil(
        self.registration.showNotification(data.title || 'Financial Advisor', options)
    );
});

// Handle notification clicks
self.addEventListener('notificationclick', event => {
    event.notification.close();
    
    if (event.action === 'open') {
        event.waitUntil(
            clients.openWindow('/index.html')
        );
    }
    // Dismiss action - notification already closed
});

// Message handling from main thread
self.addEventListener('message', event => {
    const { type, data } = event.data;
    
    switch (type) {
        case 'STORE_CALCULATION':
            storeCalculationForSync(data);
            break;
        case 'STORE_CHAT_MESSAGE':
            storeChatMessageForSync(data);
            break;
        case 'GET_CACHE_STATUS':
            getCacheStatus().then(status => {
                event.ports[0].postMessage({ type: 'CACHE_STATUS', data: status });
            });
            break;
    }
});

// Helper functions for IndexedDB operations
function openDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open('FinAdvisorDB', 1);
        
        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve(request.result);
        
        request.onupgradeneeded = () => {
            const db = request.result;
            
            if (!db.objectStoreNames.contains('calculations')) {
                db.createObjectStore('calculations', { keyPath: 'id', autoIncrement: true });
            }
            
            if (!db.objectStoreNames.contains('chatMessages')) {
                db.createObjectStore('chatMessages', { keyPath: 'id', autoIncrement: true });
            }
        };
    });
}

async function storeCalculationForSync(calculation) {
    const db = await openDB();
    const transaction = db.transaction(['calculations'], 'readwrite');
    const store = transaction.objectStore('calculations');
    
    calculation.timestamp = Date.now();
    calculation.synced = false;
    
    await store.add(calculation);
}

async function storeChatMessageForSync(message) {
    const db = await openDB();
    const transaction = db.transaction(['chatMessages'], 'readwrite');
    const store = transaction.objectStore('chatMessages');
    
    message.timestamp = Date.now();
    message.synced = false;
    
    await store.add(message);
}

async function getStoredCalculations() {
    const db = await openDB();
    const transaction = db.transaction(['calculations'], 'readonly');
    const store = transaction.objectStore('calculations');
    
    return new Promise((resolve, reject) => {
        const request = store.getAll();
        request.onsuccess = () => {
            const calculations = request.result.filter(calc => !calc.synced);
            resolve(calculations);
        };
        request.onerror = () => reject(request.error);
    });
}

async function getStoredChatMessages() {
    const db = await openDB();
    const transaction = db.transaction(['chatMessages'], 'readonly');
    const store = transaction.objectStore('chatMessages');
    
    return new Promise((resolve, reject) => {
        const request = store.getAll();
        request.onsuccess = () => {
            const messages = request.result.filter(msg => !msg.synced);
            resolve(messages);
        };
        request.onerror = () => reject(request.error);
    });
}

async function clearStoredCalculations() {
    const db = await openDB();
    const transaction = db.transaction(['calculations'], 'readwrite');
    const store = transaction.objectStore('calculations');
    
    await store.clear();
}

async function clearStoredChatMessages() {
    const db = await openDB();
    const transaction = db.transaction(['chatMessages'], 'readwrite');
    const store = transaction.objectStore('chatMessages');
    
    await store.clear();
}

async function getCacheStatus() {
    const cacheNames = await caches.keys();
    const cacheStatus = {};
    
    for (const cacheName of cacheNames) {
        const cache = await caches.open(cacheName);
        const requests = await cache.keys();
        cacheStatus[cacheName] = requests.length;
    }
    
    return {
        caches: cacheStatus,
        offline: !navigator.onLine
    };
}

// Periodic background fetch (if supported)
if ('periodicSync' in self.registration) {
    self.addEventListener('periodicsync', event => {
        if (event.tag === 'market-data-sync') {
            event.waitUntil(syncMarketData());
        }
    });
}

async function syncMarketData() {
    try {
        const response = await fetch('/api/market/data');
        const data = await response.json();
        
        // Cache the latest market data
        const cache = await caches.open(DYNAMIC_CACHE);
        cache.put('/api/market/data', new Response(JSON.stringify(data)));
        
        console.log('Market data synced in background');
    } catch (error) {
        console.error('Failed to sync market data:', error);
    }
}

// Skip waiting and claim clients immediately
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

console.log('Service Worker: Loaded and Ready');