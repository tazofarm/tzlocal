// src/router/index.ts
// 역할: Ionic Vue 라우터 정의 (/ -> /login 리다이렉트, /login 페이지 라우팅)

import { createRouter, createWebHistory } from '@ionic/vue-router';

const routes = [
  { path: '/', redirect: '/login' },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/features/auth/pages/LoginPage.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;