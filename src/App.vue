<template>
  <main class="wrap">
    <h1>Vue 3 + Vite + PWA（Service Worker）</h1>
    <nav>
      <RouterLink to="/">首页11</RouterLink>
      <span> | </span>
      <RouterLink to="/about">关于</RouterLink>
    </nav>
    <RouterView />
  </main>
</template>

<script setup></script>

<style>
.wrap {
  max-width: 860px;
  margin: 40px auto;
  padding: 0 16px;
  line-height: 1.6;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial,
    "Apple Color Emoji", "Segoe UI Emoji";
}
nav a {
  text-decoration: none;
}
nav a.router-link-active {
  font-weight: bold;
}
</style>
