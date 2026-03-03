const CACHE_NAME = 'suisui-v1.0.0';
const API_CACHE_NAME = 'suisui-api-v1';

// 静态资源列表
const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
];

// 需要缓存的 API 路径
const CACHEABLE_APIS = [
  '/api/user',
  '/api/health',
  '/api/family',
  '/api/notifications',
];

// 安装事件 - 缓存静态资源
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] 缓存静态资源');
      return cache.addAll(STATIC_ASSETS).catch(err => {
        console.log('[SW] 部分资源缓存失败:', err);
      });
    })
  );
  self.skipWaiting();
});

// 激活事件 - 清理旧缓存
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME && name !== API_CACHE_NAME)
          .map((name) => {
            console.log('[SW] 删除旧缓存:', name);
            return caches.delete(name);
          })
      );
    })
  );
  self.clients.claim();
});

// 判断是否为可缓存的 API 请求
function isCacheableAPI(url) {
  return CACHEABLE_APIS.some(api => url.pathname.startsWith(api));
}

// 请求处理
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // 只处理 GET 请求
  if (request.method !== 'GET') {
    return;
  }

  // API 请求 - 网络优先策略
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // 缓存成功的 GET API 响应
          if (response.ok && isCacheableAPI(url)) {
            const cacheCopy = response.clone();
            caches.open(API_CACHE_NAME).then((cache) => {
              cache.put(request, cacheCopy);
            });
          }
          return response;
        })
        .catch(() => {
          // 网络失败时，尝试从缓存读取
          return caches.match(request).then((cached) => {
            if (cached) {
              console.log('[SW] 从缓存返回 API 数据:', url.pathname);
              return cached;
            }
            // 返回离线响应
            return new Response(
              JSON.stringify({ success: false, error: '离线状态，请稍后重试' }),
              {
                status: 503,
                headers: { 'Content-Type': 'application/json' }
              }
            );
          });
        })
    );
    return;
  }

  // 静态资源 - 缓存优先策略
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) {
        // 后台更新缓存
        fetch(request).then((response) => {
          if (response.ok) {
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, response);
            });
          }
        }).catch(() => {});
        return cached;
      }

      // 缓存未命中，从网络获取
      return fetch(request)
        .then((response) => {
          // 缓存新资源
          if (response.ok) {
            const cacheCopy = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, cacheCopy);
            });
          }
          return response;
        })
        .catch(() => {
          // 离线时返回首页
          if (request.mode === 'navigate') {
            return caches.match('/');
          }
          return new Response('离线状态', { status: 503 });
        });
    })
  );
});

// 后台同步事件
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-health-data') {
    event.waitUntil(syncHealthData());
  }
});

// 同步健康数据（占位）
async function syncHealthData() {
  console.log('[SW] 后台同步健康数据');
  // 实际同步逻辑需要配合 IndexedDB 实现
}

// 推送通知事件
self.addEventListener('push', (event) => {
  if (!event.data) return;

  const data = event.data.json();
  const options = {
    body: data.body || '您有新的消息',
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    vibrate: [100, 50, 100],
    data: {
      url: data.url || '/',
    },
  };

  event.waitUntil(
    self.registration.showNotification(data.title || '岁岁', options)
  );
});

// 通知点击事件
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  event.waitUntil(
    clients.matchAll({ type: 'window' }).then((clientList) => {
      // 如果已有窗口，聚焦
      for (const client of clientList) {
        if (client.url === event.notification.data.url && 'focus' in client) {
          return client.focus();
        }
      }
      // 否则打开新窗口
      if (clients.openWindow) {
        return clients.openWindow(event.notification.data.url);
      }
    })
  );
});
