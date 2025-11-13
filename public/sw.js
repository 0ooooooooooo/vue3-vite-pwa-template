/**
 * Vue3 + Vite + Vue Router (History 模式)
 * 完整离线支持版 Service Worker
 * --------------------------------------------
 * 功能说明：
 * ✅ App Shell 预缓存（index.html、offline.html、manifest）
 * ✅ 所有导航请求离线回退到 index.html（解决 /about 空白问题）
 * ✅ 静态资源 .js / .css / 图片 Cache First
 * ✅ 接口请求 Network First
 * ✅ 版本管理 + 旧缓存清理 + 手动跳过等待
 */

// 缓存版本号，每次更新手动修改（触发重新安装）
const APP_VERSION = 'v2.0.0'
const APP_SHELL_CACHE = `app-shell-${APP_VERSION}`
const RUNTIME_CACHE = `runtime-${APP_VERSION}`

// 预缓存的基础文件（App Shell）
const APP_SHELL_FILES = [
  '/',
  '/index.html',
  '/offline.html',
  '/manifest.webmanifest'
]

// 工具函数
const SAME_ORIGIN = self.location.origin
const isSameOrigin = url => new URL(url, SAME_ORIGIN).origin === SAME_ORIGIN
const isStaticAsset = url => /\.(?:js|css|png|jpg|jpeg|gif|svg|webp|ico|woff2?|ttf)$/i.test(url)
const isApiRequest = req => /\/api\//.test(typeof req === 'string' ? req : req.url)

// ========== 安装阶段：预缓存基础资源 ==========
self.addEventListener('install', event => {
  console.log('[SW] 安装中，缓存基础文件...')
  event.waitUntil(
    caches.open(APP_SHELL_CACHE).then(cache => cache.addAll(APP_SHELL_FILES))
  )
  // 跳过等待阶段，立即激活新 SW
  self.skipWaiting()
})

// ========== 激活阶段：清理旧缓存 ==========
self.addEventListener('activate', event => {
  console.log('[SW] 激活新版本 Service Worker')
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(
        keys.map(key => {
          if (![APP_SHELL_CACHE, RUNTIME_CACHE].includes(key)) {
            console.log('[SW] 删除旧缓存：', key)
            return caches.delete(key)
          }
        })
      )
      // 立即接管所有客户端
      await self.clients.claim()
    })()
  )
})

// ========== 接收来自页面的消息（手动触发更新） ==========
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    console.log('[SW] 接收到跳过等待指令')
    self.skipWaiting()
  }
})

// ========== 拦截请求：按类型使用不同缓存策略 ==========
self.addEventListener('fetch', event => {
  
  const { request } = event

  // 只处理 GET 请求
  if (request.method !== 'GET') return

  const url = request.url

  // 🚫 跳过 Vite 的开发资源请求
  if (url.includes('@vite') || url.includes('hot') || url.includes('t=')) {
    return // 不处理这些请求
  }

  // ✅ 1. 导航请求（用户直接访问 /about、刷新页面等）
  if (request.mode === 'navigate') {
    event.respondWith(handleNavigationRequest(request))
    return
  }

  // ✅ 2. 同源静态资源：.js / .css / 图片等 → Cache First
  if (isSameOrigin(url) && isStaticAsset(url)) {
    event.respondWith(cacheFirst(request))
    return
  }

  // ✅ 3. API 请求 → Network First
  if (isApiRequest(request)) {
    event.respondWith(networkFirst(request))
    return
  }

  // ✅ 4. 其他请求 → 尝试网络，失败再查缓存
  event.respondWith(
    fetch(request).catch(() => caches.match(request))
  )
})

// ========== 策略实现部分 ==========

// ---- 导航请求（解决 /about 离线空白）----
async function handleNavigationRequest(request) {
  try {
    // 在线时优先网络请求最新页面
    const fresh = await fetch(request)
    // 可选：缓存最新 index.html
    const cache = await caches.open(RUNTIME_CACHE)
    cache.put('/index.html', fresh.clone())
    return fresh
  } catch (err) {
    // 🚨 网络断开时，回退到缓存的 index.html（保证 SPA 路由可渲染）
    const cache = await caches.open(APP_SHELL_CACHE)
    const cachedIndex = await cache.match('/index.html')
    if (cachedIndex) return cachedIndex
    // 如果APP_SHELL_FILES中没有缓存index.html
    // 若连 index.html 都没有，则返回 offline.html
    return caches.match('/offline.html')
  }
}

// ---- 静态资源：Cache First ----
async function cacheFirst(request) {
  const cached = await caches.match(request)
  if (cached) return cached

  try {
    const fresh = await fetch(request)
    const cache = await caches.open(RUNTIME_CACHE)
    cache.put(request, fresh.clone())
    return fresh
  } catch (err) {
    return new Response('/* offline static asset missing */', {
      status: 503,
      headers: { 'Content-Type': 'text/plain' }
    })
  }
}

// ---- 接口数据：Network First ----
async function networkFirst(request) {
  const cache = await caches.open(RUNTIME_CACHE)
  try {
    const fresh = await fetch(request)
    cache.put(request, fresh.clone())
    return fresh
  } catch (err) {
    const cached = await caches.match(request)
    if (cached) return cached
    return new Response(JSON.stringify({ error: 'offline' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}
