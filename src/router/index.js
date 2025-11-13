import { createRouter, createWebHistory } from 'vue-router'


const Home = () => import('../views/Home.vue')
const About = () => import('../views/About.vue')


const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/about', name: 'about', component: About },
]


const router = createRouter({
  history: createWebHistory(),
  routes,
// 可选：刷新/前进后退时还原滚动
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    return { top: 0 }
  },
})


export default router