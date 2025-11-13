import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

const app = createApp(App);
app.use(router);
app.mount("#app");

// ---- Service Worker 注册逻辑（含更新提示）----
if ("serviceWorker" in navigator) {
  if (import.meta.env.PROD) {
  // 当页面加载完成再注册，避免阻塞首屏
    window.addEventListener("load", async () => {
    try {
      const reg = await navigator.serviceWorker.register("/sw.js");
      console.log("[SW] 注册成功：", reg.scope);

      // 监听新 SW 安装（有新版本）
      reg.addEventListener("updatefound", () => {
        const newWorker = reg.installing;
        if (!newWorker) return;
        newWorker.addEventListener("statechange", () => {
          // state === 'installed' 且存在 controller，说明新版本已就绪（老版本仍在掌控页面）
          if (
            newWorker.state === "installed" &&
            navigator.serviceWorker.controller
          ) {
            console.log("[SW] 检测到新版本，提示用户刷新");
            const ok = confirm("发现新版本，是否立即更新？");
            if (ok) {
              // 通知 SW 立即激活新版本
              if (reg.waiting)
                reg.waiting.postMessage({ type: "SKIP_WAITING" });
            }
          }
        });
      });

      // 当有新 SW 成为激活态后，刷新页面以使用新缓存
      let refreshing = false;
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (refreshing) return;
        refreshing = true;
        window.location.reload();
      });
    } catch (e) {
      console.error("[SW] 注册失败：", e);
    }
    });
  } else {
    console.log('[SW] 开发模式下不注册 Service Worker')
    // 确保开发时不会意外缓存
    navigator.serviceWorker.getRegistrations().then(regs => {
      regs.forEach(r => r.unregister())
    })
  }
}
