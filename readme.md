🧭 Vue 3 + Vite + PWA Template

A Progressive Web App (PWA) template built with Vue 3 + Vite + Vue Router + Service Worker,
supporting offline mode, route fallback, and auto-update notification.

🚀 Features

⚡️ Vite + Vue 3 — Fast development experience

🧭 Vue Router (History mode) — Clean URLs without #

📦 Service Worker — Offline cache, route fallback, and version control

🔄 Auto Update Prompt — Detects new version and refreshes automatically

🌐 Offline.html Support — Fallback when network is unavailable

🧰 Ready for Deployment — Works with Vite Preview / Nginx / GitHub Pages

🛠️ Project Setup
# install dependencies
npm install

# development (no SW registration)
npm run dev

# production build
npm run build

# preview production build (with SW)
npm run preview

📦 Directory Structure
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

⚙️ Offline Behavior
状态	行为
在线访问	从网络加载，自动更新缓存
断网刷新	加载缓存的 /index.html
输入不存在路由	自动回退到 offline.html
新版本发布	弹窗提示刷新页面
🧩 Deployment

For production servers (e.g. Nginx):

location / {
  try_files $uri $uri/ /index.html;
}

🧠 License

MIT © 2025

💬 Author

Developed by [Ty]
If you like this project, ⭐️ it on GitHub!