# 🧭 Vue 3 + Vite + PWA Template

A **Progressive Web App (PWA)** template built with **Vue 3**, **Vite**,
**Vue Router**, and a custom **Service Worker**, supporting **offline
mode**, **route fallback**, and **auto-update notifications**.

------------------------------------------------------------------------

## 🚀 Features

-   ⚡️ **Vite + Vue 3** --- Fast and modern development experience\
-   🧭 **Vue Router (History mode)** --- Clean URLs without `#`\
-   📦 **Service Worker** --- Offline caching, route fallback, and
    version control\
-   🔄 **Auto Update Prompt** --- Detects new versions and refreshes
    automatically\
-   🌐 **Offline.html Support** --- Fallback page when network is
    unavailable\
-   🧰 **Ready for Deployment** --- Works with Vite Preview, Nginx, or
    GitHub Pages

------------------------------------------------------------------------

## 🛠️ Project Setup

``` bash
# Install dependencies
npm install

# Development (no Service Worker registration)
npm run dev

# Build for production
npm run build

# Preview production build (with Service Worker)
npm run preview
```

------------------------------------------------------------------------

## 📦 Directory Structure

    project/
    ├─ public/
    │  ├─ manifest.webmanifest      # PWA manifest
    │  ├─ offline.html              # Offline fallback page
    │  └─ sw.js                     # Service Worker
    ├─ src/
    │  ├─ main.js                   # App entry & SW registration
    │  ├─ router/                   # Vue Router setup
    │  └─ views/                    # Example pages
    └─ vite.config.js

------------------------------------------------------------------------

## ⚙️ Offline Behavior

  状态             行为
  ---------------- ---------------------------
  在线访问         从网络加载，自动更新缓存
  断网刷新         加载缓存的 `/index.html`
  输入不存在路由   自动回退到 `offline.html`
  新版本发布       弹窗提示刷新页面

------------------------------------------------------------------------

## 🧩 Deployment

Example **Nginx** configuration:

``` nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

------------------------------------------------------------------------

## 🧠 License

[MIT License](./LICENSE) © 2025

------------------------------------------------------------------------

## 💬 Author

Developed by **\[Ty\]**\
If you like this project, ⭐️ it on [GitHub](https://github.com)!
